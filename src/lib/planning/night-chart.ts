  const svgNode = (name: string, attributes: Record<string, string>) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', name);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  };
export function renderNightChart(
    chart: SVGSVGElement,
    tooltip: HTMLElement | null,
    selectedNight: { samples: any[]; intervals: { astronomicalNight: { startUtc: string; endUtc: string }[] } },
    options: { initialIndex: number; showObject?: boolean; pinCursor?: boolean; threshold: number; describe: (sample: any) => string },
  ) {
    chart.replaceChildren();
    const samples = selectedNight.samples;
    const left = 58, right = 980, top = 18, bottom = 375;
    const x = (index: number) => left + index / (samples.length - 1) * (right - left);
    const y = (altitude: number) => bottom - (Math.max(-90, Math.min(90, altitude)) + 90) / 180 * (bottom - top);
    selectedNight.intervals.astronomicalNight.forEach((period: any) => {
      const startIndex = (Date.parse(period.startUtc) - Date.parse(samples[0].timestampUtc)) / 300000;
      const endIndex = (Date.parse(period.endUtc) - Date.parse(samples[0].timestampUtc)) / 300000;
      chart.append(svgNode('rect', { x: String(x(startIndex)), y: String(top), width: String(x(endIndex) - x(startIndex)), height: String(bottom - top), class: 'planning-chart__darkness' }));
    });
    [-90, -60, -30, 0, 30, 60, 90].forEach((tick) => {
      chart.append(svgNode('line', { x1: String(left), x2: String(right), y1: String(y(tick)), y2: String(y(tick)), class: tick === 30 ? 'planning-chart__reference-30' : 'planning-chart__grid' }));
      const label = svgNode('text', { x: '48', y: String(y(tick) + 4), 'text-anchor': 'end', class: 'planning-chart__label' }); label.textContent = `${tick}°`; chart.append(label);
    });
    if (options.threshold !== 30) chart.append(svgNode('line', { x1: String(left), x2: String(right), y1: String(y(options.threshold)), y2: String(y(options.threshold)), class: 'planning-chart__threshold' }));
    const path = (key: string, className: string, selectedSamples = samples) => chart.append(svgNode('polyline', { points: selectedSamples.map((sample: any) => `${x(samples.indexOf(sample))},${y(sample[key])}`).join(' '), class: className }));
    const nightSegments = (key: string, className: string) => {
      let segment: any[] = [];
      samples.forEach((sample: any, index: number) => {
        if (sample.isAstronomicalNight) segment.push(sample);
        if ((!sample.isAstronomicalNight || index === samples.length - 1) && segment.length) { if (segment.length > 1) path(key, className, segment); segment = []; }
      });
    };
    if (options.showObject) path('objectAltitudeDeg', 'planning-chart__object-context');
    path('moonAltitudeDeg', 'planning-chart__moon-context');
    if (options.showObject) nightSegments('objectAltitudeDeg', 'planning-chart__object');
    nightSegments('moonAltitudeDeg', 'planning-chart__moon');
    for (let hour = 0; hour <= 24; hour += 2) {
      const index = hour * 12;
      const label = svgNode('text', { x: String(x(index)), y: '403', 'text-anchor': 'middle', class: 'planning-chart__label' });
      label.textContent = `${samples[index].timestampUtc.slice(11, 16)}`; chart.append(label);
    }
    const utc = svgNode('text', { x: String(right), y: '422', 'text-anchor': 'end', class: 'planning-chart__utc' }); utc.textContent = 'UTC'; chart.append(utc);
    const cursor = svgNode('line', { x1: String(left), x2: String(left), y1: String(top), y2: String(bottom), class: 'planning-chart__cursor' }); chart.append(cursor);
    const showSample = (index: number, tooltipLeft: number) => {
      const sample = samples[index]; const cursorX = x(index); cursor.removeAttribute('hidden'); cursor.setAttribute('x1', String(cursorX)); cursor.setAttribute('x2', String(cursorX));
      if (tooltip && chart) {
        tooltip.hidden = false;
        tooltip.innerHTML = options.describe(sample);
        const edgePadding = 12;
        const desiredLeft = tooltipLeft / 100 * chart.clientWidth;
        const halfTooltipWidth = tooltip.offsetWidth / 2;
        const ordinateAxisWidth = chart.clientWidth * (left / 1000);
        const minimumLeft = ordinateAxisWidth + halfTooltipWidth + edgePadding;
        const maximumLeft = chart.clientWidth - halfTooltipWidth - edgePadding;
        tooltip.style.left = `${Math.max(minimumLeft, Math.min(maximumLeft, desiredLeft))}px`;
      }
    };
    const inspect = (event: MouseEvent) => {
      const rect = chart.getBoundingClientRect();
      const viewX = (event.clientX - rect.left) / rect.width * 1000;
      const index = Math.max(0, Math.min(samples.length - 1, Math.round((viewX - left) / (right - left) * (samples.length - 1))));
      showSample(index, (event.clientX - rect.left) / rect.width * 100);
    };
    if (options.pinCursor) {
      let tracking = false;
      chart.onpointerdown = null;
      chart.onclick = (event) => {
        inspect(event);
        tracking = !tracking;
      };
      chart.onpointermove = (event) => { if (tracking) inspect(event); };
    } else {
      chart.onclick = null;
      chart.onpointermove = inspect;
      chart.onpointerdown = (event) => { chart.setPointerCapture(event.pointerId); inspect(event); };
    }
    const safeInitialIndex = options.initialIndex >= 0 ? options.initialIndex : Math.floor(samples.length / 2);
    showSample(safeInitialIndex, x(safeInitialIndex) / 10);
}
