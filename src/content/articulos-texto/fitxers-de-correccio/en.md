---
ruta: "calibration-frames"
---

## Capturing and processing light
Astrophotography is a fascinating discipline; it lets us observe objects we cannot perceive with the naked eye, although at best we may manage to make out faint whitish smudges.

This is because our eyes capture the light reaching them at each moment but are unable to "integrate" that light; that is, they cannot accumulate the information that reaches them over the time the observation lasts. That is why we cannot see the wonders of the nearby universe.

With the arrival of electronic chips, CCDs and more recently CMOS, we can enjoy cameras with impressive performance. Camera sensors are made up of arrays of light-sensitive diodes which, to simplify as much as possible, can store the photons that reach them and transform them into electrical signals that can in turn be converted into digital information for later processing.

The downside of this process is that the very operation of our chips generates small signal levels, which we call noise, independent of the photons we capture, and this noise is added to the information in our frames. It is generally called electronic noise because it is destructive interference with our signal.

The effect of this cumulative noise matters above all in deep-sky photography, where objects have apparent magnitudes above, say, mag. +6 and are generally very faint.

To remove the different types of noise or unwanted information from our Light files, we use what we call "calibration" files. We need them because electronic noise is random; we cannot model it, so we have to "photograph" it in order to correct it.

We have four different types of calibration files: Bias, Darks, Flats and DarkFlats; let's look at what each of them is and what it is for.

## Bias
As we mentioned, our camera sensors are made up of arrays of diodes that collect photons and convert them into electrical signals, which we then process digitally.

For this electronics to work, it needs a constant power supply; a tiny current is generated that produces interference we call "noise" (because it dirties or masks our useful signal); that small signal level is undesirable and inherent to the operation of our electronics.

It is also often called electronic read noise. To combat it, we take pictures with the lens covered (dark, black frames) at the fastest speed our camera is able to work at (the shortest exposure time).

This way we record the noise our camera produces simply by operating; at this speed no other type of noise can show up. It is also worth noting that Bias frames do not depend on the elements making up the optical path, because all we are after is an image of what the camera captures in darkness; covering our lens/telescope is enough.

There is nothing more complicated about our Bias frames, and later on we will see what they are used for.

The following figure shows two images with a gentle stretch; the first is a MasterBias from an uncooled Nikon D-90 OSC, and we can see the read noise with the typical vertical banding of these cameras. In the background, at the same zoom scale, a MasterBias from an ASI294MM cooled to -5ºC.

![MasterBias from an uncooled Nikon D90 showing vertical banding, and from an ASI294MM cooled to -5 °C with much less read noise](../../../assets/articulos/fitxers-de-correccio/masterbias-nikon-asi294mm.jpg)

In the latter, the read noise is much, much lower, just as we would expect

How many Bias frames should we take? 50 Bias frames can be a good number. A good time to take them is with the rig set up while we wait for it to get dark enough.

If we use an OSC (One Shot Color) camera, a single set of Bias frames will do. With a mono camera and LRGB filters, we will take one set of Bias frames for each binning used; that is, if we select binning 1 for L (or CLS) and binning 2 for R, G, B, we must take one set of Bias frames at binning 1 and one set at binning 2.

> Let's recall here that binning is a technique whereby, instead of recording each pixel individually (bin 1), we take 4 adjacent pixels (bin 2) and assign them to a single pixel. Resolution drops but sensitivity (the ability to capture photons) increases. It is common practice to shoot Luminance frames at bin 1 and chrominance frames at bin 2.

![Binning diagram: four adjacent physical pixels are summed into a single pixel](../../../assets/articulos/fitxers-de-correccio/binning.png)

To sum up, taking Bias frames means:

- Selecting the shortest possible exposure time
- Taking one set of Bias frames for each binning used
- Using the same sensitivity/gain as for the Lights
- The same temperature as the Lights
- Independence from the optical train

## Darks
In order to capture as many photons as possible with our camera, we lengthen the exposure time to perhaps 300 s or more (this is especially the case in deep sky).

As exposure times increase, the temperature of our chip rises because it works for longer without interruption; this produces an increase in thermal noise, so called because it depends on the temperature our chip reaches in that situation.

To combat it, we generate files that must be recorded with the lens covered (completely dark) and with an exposure time, an ISO/gain and an ambient temperature identical to those of our Lights.

We must keep the same ISO/gain because the noise depends on that value. The duration must be the same as that of our Lights because that way both suffer the same level of interference and we can cancel it out by simple subtraction.

The ambient temperature should be as close as possible to that of the Light sessions, but since these can last several hours, there will be a temperature difference of several degrees between the start and the end of the session.

We have at least a couple of options for when to take Darks. We can decide to take them immediately before our session, because the temperature will be somewhat higher than at the end and we may record a bit more noise.

If we take them at the end of the session, the temperature at that moment will be lower than it was for most of the session; in that situation we will capture less noise and therefore will not be able to cancel all of it.

So the first option seems better as far as noise removal is concerned.

Below I show three images to which we have applied a virtual stretch (ScreenTransferFunction); the one at the back is a 300 s Dark file from an OSC (Nikon D-90); the one in the middle is the MasterDark of the 300 s frames from the same OSC; the one at the front is the MasterDark of an ASI294MM with 360 s exposures.

![300 s Dark and MasterDark from a Nikon D90, and MasterDark from an ASI294MM at 360 s, all at the same zoom in PixInsight](../../../assets/articulos/fitxers-de-correccio/darks-nikon-asi294mm.jpg)

The zoom is the same in all three, and the first thing we see is that there is more thermal noise in the Nikon than in the ASI. We can also see how the MasterDark image takes into account, after "stacking", the information from some thirty Dark files. Were we expecting to see a black image?

In the next image we have applied a real but gentle stretch to the image from the cooled ASI294MM camera. We can see that the image at the back is uniformly dark, but in the one in front, which is a clone of the first, we have zoomed in and can see the pixels "excited" by thermal noise. These are 360 s captures.

![MasterDark from the ASI294MM with a gentle stretch and a zoomed view showing hot pixels caused by thermal noise](../../../assets/articulos/fitxers-de-correccio/masterdark-asi294mm-zoom.jpg)

Let me open a brief parenthesis here to mention an extra advantage we have when we own a cooled camera. Since we set the camera temperature almost independently of the ambient temperature, we can take Darks at the same temperature we select on the camera during our capture sessions.

Doing it this way, we can take Darks at any time. We can build a Dark library to use whenever we like (we can update it every three months, since electronics age, even if very slowly).

This saves us many minutes of waiting. The same approach can be applied to our Bias frames.

I use a temperature of -5ºC, but -10ºC is also used by many fellow astrophotographers. This choice, which is a personal one, has a technical limit: cameras, generally speaking, can usually bring the temperature down by 35ºC below ambient; so if it is 24ºC at the start of the session, very common in summer at a latitude of approx. 41N, the camera can, under normal conditions, go down to -11ºC. If we set a temperature of -5ºC we have a margin of 6ºC!!! and on top of that this means lower power draw from our battery if we are working off-grid!!.

> To close the parenthesis, a quick comment: cameras are cooled using Peltier cells; they are made of semiconductors that lower the temperature when an electric current passes through them; this phenomenon is called thermoelectric cooling; an explanatory diagram is shown below. The fan we see at the back of cooled cameras blows air over the heat sink on the hot side to help the heat exchange.

![Diagram of a Peltier cell: cooled surface on top and dissipated heat below](../../../assets/articulos/fitxers-de-correccio/peltier-esquema.png)

![Peltier module with heat sink, like the one that cools astronomy cameras](../../../assets/articulos/fitxers-de-correccio/peltier-modul.png)

The next question is: how many Darks should we take?

The answer would be as many as we can; but since they take a lot of time, as a rule of thumb we can say that between 20 and 50 Darks is a good number; specifically, I use 30 with good results because I consider that my camera, being cooled, does not generate much thermal noise. With an uncooled DSLR I take 50 Darks.

To sum up, taking Darks means:

- Selecting the same exposure time as the Lights
- Having the same temperature as for the Lights
- Using the same sensitivity/gain as for the Lights
- Independence from the optical train

## Flats
The purpose of flats is to detect the imperfections of our optical train. The optical train is made up of: lens/telescope + corrector lenses + filters of any kind + camera.

The imperfections can be optical, arising from the deformations of the lenses used, or they can be caused by foreign bodies such as dirt, dust, grease, anything stuck to an optical element, etc.

The former can produce effects at the edges called "vignetting", and the latter produce round marks around the impurity causing the interference.

The following figure shows a MasterFlat with the B (blue) filter. We can see the vignetting and a circular artefact caused by a dust mote. We can also see in the histogram that the curve sits at 50%.

![MasterFlat with the blue filter in PixInsight: vignetting, a circular dust shadow and the histogram at 50 %](../../../assets/articulos/fitxers-de-correccio/masterflat-vinyeteig.jpg)

If we apply a harsher stretch, we see more anomalies appear that we had not even noticed:

![The same MasterFlat with a stronger stretch, revealing more dust shadows marked with circles](../../../assets/articulos/fitxers-de-correccio/masterflat-estirat.jpg)

Since the impurities can be on any element and in any position, it is essential that no element of the optical train moves (rotates) between capturing our Lights and taking our Flats.

For the same reason we must take Flats every time we change a filter; also when using a filter wheel!!. If we are using L, R, G and B filters, we must take Flats with each of them.

Since we want to detect these defects, we have to take the exposures with light so that the defects show up as dark areas.

How long and how much light for Flats? Good question, and the answer is not obvious.

The first rule to respect is that we must get exposures with an ADU value between 40 and 50% of the histogram (many colleagues expose to 30% of the histogram); at those values the effects of the anomalies are clearly visible.

The exposure length depends on the light source we use, but I recommend exposure times of around 1 s; 0.8 s or 1.4 s can work.

Here again some colleagues expose for a few tenths of a second (in fact I have used these times myself), but 1 s gives me better results; the anomalies are better captured.

As for the light source, there are several options:

- You can use the bluish sky as the Sun is setting; it is a very uniform light and quite widely used. No adjustment possible to obtain the desired ADU/exposure time values.
- Another method is to use a tablet: point the telescope at the zenith, place the tablet on top and adjust the brightness until we get the desired ADU/exposure time values.
- Some people add a white T-shirt between the screen and the lens with the previous technique to diffuse/dim the light somewhat.
- Personally, I use a home-built flat box with an adjustable supply voltage to set the desired brightness. I put it on either when I have to stop at some point in the session because of clouds, or at the end of the session.
- Commercial flat boxes: they have the added advantage that they can be integrated into the program used to control the session (NINA, SGP, APT, etc.), so the adjustment is automatic. Price may be the only drawback of this option.

The question once again is: how many Flats should we take? Taking between 20 and 50 Flats is fine; I usually take 30 with good results.

To sum up, taking Flats means:

- Selecting the exposure time until the desired ADU value is reached
- Adjusting the light source until the target exposure time is reached
- Having the same temperature as for the Lights
- Using the same sensitivity/gain as for the Lights
- Keeping the optical train untouched
- Taking one set of flats for each filter without moving the optical train

## DarkFlats
Given how similar their name is to the files discussed so far, we can already guess that they have something to do with the two that make up their name,… and so they do.

These files are made by taking Darks (so with the lens covered) of the same duration and sensitivity as the flats.

They are especially important when the flats last >1 s, and less important if the flats last only a few tenths of a second. Their purpose is to cancel out the thermal noise generated while taking the flats.

To sum up, taking DarkFlats means:

- The same exposure time as used for the Flats
- For that reason, there will be as many sets as there are for the Flats
- The same temperature as the Flats
- The same sensitivity/gain as the Flats

## A clarifying example
With the overall picture we now have, let's suppose we run a session with LRGB filters and, to reinforce the luminance, a few Lights with an H-alpha filter (using 5 filters in total), shooting L and Ha at bin1 and RGB at bin2.

We could take:

- 50 Bias bin1
- 50 Bias bin2
- 40 Darks
- 30 Flats for L + 30 Flats for R + 30 Flats for G + 30 Flats for B + 30 Flats for Ha
- 30 DarkFlats for L + 30 DarkFlats for R + 30 DarkFlats for G + 30 DarkFlats for B + 30 DarkFlats for Ha

Stressing once again that each of the five sets of Flats/DarkFlats will have a different duration, for sure!!.

But it is not all that overwhelming in terms of the work of managing so many files! If we are working with OSC (colour) cameras, using for example a CLS filter, we would have:

- 50 Bias
- 40 Darks
- 30 Flats for CLS
- 30 DarkFlats for CLS

Although it may seem like a huge difference, it is not so much if we are a little organised; besides, bear in mind that there are widely used programs that handle multi-filter sessions like a fish in water; even multi-session ones!.

With all the calibration files done, all that remains is to apply them to our "Lights" files, which are the ones containing the useful information about our object, during the pre-processing phase, in order to remove as much noise as possible and move on to the post-processing phase.

## What do we do with the calibration files?
Calibration files are used in the pre-processing phase. The aim of this phase is to improve the quality and homogeneity of our Lights.

The goal of these operations is to be able to stack them and thereby improve the SNR (signal-to-noise ratio).

After the final stacking (integration), we will get some "Master" files with which we can start the post-processing phase.

To explain what is done with all these calibration files, I will use PixInsight terminology, but skipping the intermediate steps that are specific to this program and add nothing to what we are discussing.

As we have mentioned, the first thing stacking programs do is "combine" each family of files together to obtain master files that can be used to calibrate our Lights.

The basic operations stacking programs perform are essentially a calibration and subsequent integration of the calibration files (dozens of them) to obtain a single master of each type:

- 1 MasterDark file
- 1 MasterFlat file
- 1 MasterLight file for each filter used

With this in mind, the pre-processing phase will look something like this:

First, the Bias frames are used to calibrate the Dark files and are not used for anything else after that. Starting from the calibrated Darks, the next operation is to integrate them and create the MasterDark.

Next, the Flat files are calibrated using the MasterDark corresponding to their exposure time, as shown in the attached figure.

![Calibrating the flats: a 1.21 s Flat minus a 1.21 s MasterDark gives the calibrated Flat](../../../assets/articulos/fitxers-de-correccio/calibratge-flats.png)

Let's remember here that there are as many DarkFlats as we have Flats!!

Then the calibrated Flats are integrated to form the Master Flat.

The next process is to calibrate the Lights using the Dark and Flat masters. This is shown in the attached figure.

![Calibrating the lights: Light minus MasterDark, divided by the MasterFlat, gives the calibrated Light](../../../assets/articulos/fitxers-de-correccio/calibratge-lights.png)

Noise is removed by subtraction and the imperfections of the optical train by division.

After some intermediate processes, the calibrated lights (our frames) are integrated to generate the MasterLights, which are the result of stacking all our corrected Lights.

If we use OSC (One Shot Color) cameras we will get one MasterLight, and if we use mono cameras, one for each filter used.

## General tips
- Lights, Darks and Bias must be taken at the same temperature.
- The optical train must not be changed if our Flats are to be valid.
- For Bias frames, we can create a MasterBias with our stacking software (DSS, PixI, etc.) and reuse it in future sessions.
- For Darks, we can likewise create MasterDarks for each ISO/gain, bin and temperature matching our Lights, and reuse them as well.
- Flats are a hassle to take, but they are essential because the effect of dust is very hard to deal with without them.
- Make the most of cloudy spells during our sessions to take our calibration files, and so put the interruptions to good use.

Creating the MasterLights is the starting point for the final phase of processing.

That is the exciting post-processing phase; it is where we squeeze our data to get the best possible result as a reward for all the effort we put into the capture phase; but that is another story altogether,…..

Clear skies!!
