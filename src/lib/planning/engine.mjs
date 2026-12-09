import { Body, DefineStar, Equator, Horizon, Illumination, MoonPhase, Observer, SearchHourAngle } from 'astronomy-engine';

export const DEFAULT_LOCATION = Object.freeze({ name: 'L’Ampolla', latitudeDeg: 40.80194, longitudeDeg: 0.69361, elevationM: 0 });
export const SAMPLE_MINUTES = 5;
export const TWILIGHT_DEG = -18;
export const OBJECT_LIMIT_DEG = 30;
const STAR = Body.Star1;
const STEP_MS = SAMPLE_MINUTES * 60_000;

const horizontal = (body, date, observer) => {
  const equatorial = Equator(body, date, observer, true, true);
  return Horizon(date, observer, equatorial.ra, equatorial.dec, '');
};

const angularSeparation = (a, b) => {
  const rad = Math.PI / 180;
  const sine = Math.sin(a.altitude * rad) * Math.sin(b.altitude * rad)
    + Math.cos(a.altitude * rad) * Math.cos(b.altitude * rad) * Math.cos((a.azimuth - b.azimuth) * rad);
  return Math.acos(Math.max(-1, Math.min(1, sine))) / rad;
};

const round = (value, decimals = 4) => Number(value.toFixed(decimals));

function lunarPosition(date, observer) {
  const moon = horizontal(Body.Moon, date, observer);
  const sunAltitudeDeg = round(horizontal(Body.Sun, date, observer).altitude);
  return {
    moon,
    sample: {
      timestampUtc: date.toISOString(),
      moonAltitudeDeg: round(moon.altitude),
      moonAzimuthDeg: round(moon.azimuth),
      moonIlluminationFraction: round(Illumination(Body.Moon, date).phase_fraction, 6),
      moonPhaseDeg: round(MoonPhase(date), 4),
      sunAltitudeDeg,
      isAstronomicalNight: sunAltitudeDeg <= TWILIGHT_DEG,
      isMoonUp: round(moon.altitude) >= 0,
    },
  };
}

export function sampleInstant({ date, location, object, objectLimitDeg = OBJECT_LIMIT_DEG }) {
  const observer = new Observer(location.latitudeDeg, location.longitudeDeg, location.elevationM ?? 0);
  DefineStar(STAR, object.raDeg / 15, object.decDeg, 1000);
  const target = horizontal(STAR, date, observer);
  const { moon, sample } = lunarPosition(date, observer);
  const objectAltitudeDeg = round(target.altitude);
  return {
    ...sample,
    objectAltitudeDeg,
    objectAzimuthDeg: round(target.azimuth),
    moonSeparationDeg: round(angularSeparation(target, moon)),
    isObjectAbove30: objectAltitudeDeg > objectLimitDeg,
    isObjectAboveLimit: objectAltitudeDeg > objectLimitDeg,
    isEffective: sample.isAstronomicalNight && objectAltitudeDeg > objectLimitDeg,
  };
}

export function analyzeMoonNight({ nightDateUtc, location, sampleMinutes = SAMPLE_MINUTES }) {
  const observer = new Observer(location.latitudeDeg, location.longitudeDeg, location.elevationM ?? 0);
  const start = Date.parse(`${nightDateUtc}T12:00:00.000Z`);
  const samples = [];
  for (let timestamp = start; timestamp <= start + 86_400_000; timestamp += sampleMinutes * 60_000) {
    samples.push(lunarPosition(new Date(timestamp), observer).sample);
  }
  const astronomicalNight = thresholdIntervals(samples, (sample) => sample.sunAltitudeDeg, TWILIGHT_DEG, 'below');
  const moonUp = thresholdIntervals(samples, (sample) => sample.moonAltitudeDeg, 0, 'above');
  const moonDown = thresholdIntervals(samples, (sample) => sample.moonAltitudeDeg, 0, 'below');
  return {
    nightDateUtc,
    samples,
    intervals: { astronomicalNight, moonUp },
    astronomicalNightMinutes: totalMinutes(astronomicalNight),
    moonFreeMinutes: totalMinutes(intersectIntervals(astronomicalNight, moonDown)),
  };
}

const crossingTime = (left, right, selector, threshold) => {
  const a = selector(left);
  const b = selector(right);
  if (a === b) return new Date(left.timestampUtc).getTime();
  const ratio = Math.max(0, Math.min(1, (threshold - a) / (b - a)));
  return new Date(left.timestampUtc).getTime() + ratio * (new Date(right.timestampUtc).getTime() - new Date(left.timestampUtc).getTime());
};

export function thresholdIntervals(samples, selector, threshold, mode = 'above') {
  const active = (sample) => mode === 'above' ? selector(sample) > threshold : selector(sample) <= threshold;
  const intervals = [];
  let startMs = active(samples[0]) ? new Date(samples[0].timestampUtc).getTime() : null;
  for (let index = 1; index < samples.length; index += 1) {
    const previousActive = active(samples[index - 1]);
    const currentActive = active(samples[index]);
    if (previousActive === currentActive) continue;
    const boundary = crossingTime(samples[index - 1], samples[index], selector, threshold);
    if (currentActive) startMs = boundary;
    else if (startMs !== null) {
      intervals.push(makeInterval(startMs, boundary));
      startMs = null;
    }
  }
  if (startMs !== null) intervals.push(makeInterval(startMs, new Date(samples.at(-1).timestampUtc).getTime()));
  return intervals;
}

const makeInterval = (startMs, endMs) => ({
  startUtc: new Date(startMs).toISOString(),
  endUtc: new Date(endMs).toISOString(),
  durationMinutes: (endMs - startMs) / 60_000,
});

export function intersectIntervals(left, right) {
  const intersections = [];
  for (const a of left) for (const b of right) {
    const start = Math.max(Date.parse(a.startUtc), Date.parse(b.startUtc));
    const end = Math.min(Date.parse(a.endUtc), Date.parse(b.endUtc));
    if (end > start) intersections.push(makeInterval(start, end));
  }
  return intersections;
}

const totalMinutes = (intervals) => intervals.reduce((sum, interval) => sum + interval.durationMinutes, 0);
const inIntervals = (timestamp, intervals) => intervals.some(({ startUtc, endUtc }) => timestamp >= startUtc && timestamp <= endUtc);

function visibleMeridianCrossings(startMs, location, astronomicalNight) {
  if (!astronomicalNight.length || Math.abs(location.latitudeDeg) === 90) return [];
  const observer = new Observer(location.latitudeDeg, location.longitudeDeg, location.elevationM ?? 0);
  return [0, 12].flatMap(hourAngle => {
    const crossing = SearchHourAngle(STAR, observer, hourAngle, new Date(startMs));
    const timestampUtc = crossing.time.date.toISOString();
    if (crossing.hor.altitude <= 0 || !inIntervals(timestampUtc, astronomicalNight)) return [];
    const direction = crossing.hor.altitude > 89.99 ? 'zenith' : Math.cos(crossing.hor.azimuth * Math.PI / 180) > 0 ? 'north' : 'south';
    return [{ timestampUtc, direction }];
  }).sort((a, b) => a.timestampUtc.localeCompare(b.timestampUtc));
}
const bestMoment = (samples, intervals, moonUp) => {
  const candidates = samples.filter((sample) => inIntervals(sample.timestampUtc, intervals) && (moonUp === undefined || sample.isMoonUp === moonUp));
  if (!candidates.length) return null;
  const best = candidates.reduce((selected, sample) => sample.objectAltitudeDeg > selected.objectAltitudeDeg ? sample : selected);
  return {
    timestampUtc: best.timestampUtc,
    objectAltitudeDeg: best.objectAltitudeDeg,
    objectAzimuthDeg: best.objectAzimuthDeg,
    moonAltitudeDeg: best.moonAltitudeDeg,
    moonIlluminationFraction: best.moonIlluminationFraction,
    moonSeparationDeg: best.moonSeparationDeg,
  };
};

export function analyzeNight({ nightDateUtc, location, object, objectLimitDeg = OBJECT_LIMIT_DEG }) {
  const startMs = Date.parse(`${nightDateUtc}T12:00:00.000Z`);
  const samples = [];
  for (let timestamp = startMs; timestamp <= startMs + 86_400_000; timestamp += STEP_MS) {
    samples.push(sampleInstant({ date: new Date(timestamp), location, object, objectLimitDeg }));
  }
  const astronomicalNight = thresholdIntervals(samples, (sample) => sample.sunAltitudeDeg, TWILIGHT_DEG, 'below');
  const objectAbove30 = thresholdIntervals(samples, (sample) => sample.objectAltitudeDeg, objectLimitDeg, 'above');
  const moonDown = thresholdIntervals(samples, (sample) => sample.moonAltitudeDeg, 0, 'below');
  const moonUp = thresholdIntervals(samples, (sample) => sample.moonAltitudeDeg, 0, 'above');
  const effective = intersectIntervals(astronomicalNight, objectAbove30);
  const effectiveMoonDown = intersectIntervals(effective, moonDown);
  const effectiveMoonUp = intersectIntervals(effective, moonUp);
  const effectiveSamples = samples.filter((sample) => inIntervals(sample.timestampUtc, effective));
  const values = (key) => effectiveSamples.map((sample) => sample[key]);
  const range = (numbers) => numbers.length ? { min: Math.min(...numbers), max: Math.max(...numbers) } : null;
  return {
    nightDateUtc,
    samples,
    intervals: { astronomicalNight, objectAbove30, effective, effectiveMoonDown, effectiveMoonUp },
    astronomicalNightMinutes: totalMinutes(astronomicalNight),
    moonFreeMinutes: totalMinutes(intersectIntervals(astronomicalNight, moonDown)),
    maxObjectAltitudeDeg: samples.filter((sample) => sample.isAstronomicalNight).reduce((max, sample) => Math.max(max, sample.objectAltitudeDeg), -Infinity),
    timeAbove30Minutes: totalMinutes(objectAbove30),
    effectiveMinutes: totalMinutes(effective),
    effectiveMoonDownMinutes: totalMinutes(effectiveMoonDown),
    effectiveMoonUpMinutes: totalMinutes(effectiveMoonUp),
    usefulCulmination: bestMoment(samples, effective),
    meridianCrossings: visibleMeridianCrossings(startMs, location, astronomicalNight),
    bestMoonDown: bestMoment(samples, effectiveMoonDown, false),
    bestMoonUp: bestMoment(samples, effectiveMoonUp, true),
    moonIlluminationRange: range(values('moonIlluminationFraction')),
    moonSeparationRangeDeg: range(values('moonSeparationDeg')),
    objectLimitDeg,
    status: astronomicalNight.length === 0 ? 'no-astronomical-night' : effective.length === 0 ? 'never-above-limit' : 'available',
  };
}

export function isoWeekStart(isoYear, isoWeek) {
  const januaryFourth = new Date(Date.UTC(isoYear, 0, 4));
  const monday = new Date(januaryFourth.getTime() - ((januaryFourth.getUTCDay() || 7) - 1) * 86_400_000);
  monday.setUTCDate(monday.getUTCDate() + (isoWeek - 1) * 7);
  return monday;
}

export function isoWeeksInYear(year) {
  const december28 = new Date(Date.UTC(year, 11, 28));
  const thursday = new Date(december28);
  thursday.setUTCDate(thursday.getUTCDate() + 4 - (thursday.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 1));
  return Math.ceil((((thursday - yearStart) / 86_400_000) + 1) / 7);
}

export function analyzeWeek({ isoYear, isoWeek, startDateUtc, location, object, objectLimitDeg = OBJECT_LIMIT_DEG }) {
  const start = startDateUtc ? new Date(`${startDateUtc}T00:00:00.000Z`) : isoWeekStart(isoYear, isoWeek);
  const nights = Array.from({ length: 7 }, (_, day) => {
    const date = new Date(start.getTime() + day * 86_400_000);
    return analyzeNight({ nightDateUtc: date.toISOString().slice(0, 10), location, object, objectLimitDeg });
  });
  return {
    isoYear,
    isoWeek,
    location,
    object,
    objectLimitDeg,
    weekStartUtc: start.toISOString(),
    weekEndUtc: new Date(start.getTime() + 7 * 86_400_000).toISOString(),
    nights,
    selectedNightDateUtc: nights.find((night) => night.status === 'available')?.nightDateUtc ?? nights[0].nightDateUtc,
    calculatedAtUtc: new Date().toISOString(),
    engineVersion: 'astronomy-engine@2.1.19',
  };
}
