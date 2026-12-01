---
ruta: "introduction-to-astrophotography"
---

Here we describe the steps to follow when carrying out one of our astrophotography sessions, starting from the very beginning of the whole process, setting up the telescope; we will then go on to balancing the mount-telescope assembly, polar alignment, the preliminary preparations and synchronising our system with the celestial sphere.

## Requirements for astrophotography
We normally get into astrophotography once we have already taken a few steps in astronomy by observing the sky visually. Some of the gear we use for our visual observing sessions can also be used to venture into the world of astrophotography.

The typical case is to take the DSLR we normally use and connect it to our telescope… many of us started out that way.

But you need to bear in mind certain things that many of us have learned through failure.

As a general idea, you should know that the precision required is much greater than in visual observing because, unlike our eyes, which do not integrate the light that reaches them, our camera sensors record (detect and store) every trace of light (photons) that hits them, including the vibrations caused by gusts of wind (which produce streaks in the star trails) or flaws in our mount's guiding (bloated or elongated stars) and, of course, the presence of the Moon or other light sources (street lighting, nearby towns, etc.), which have a negative impact on our frames to the point of making them useless.

The first thing we have to bear in mind is not to overload the mount. For astrophotography work, our mount can be loaded with equipment (everything included) weighing no more than 60% of its maximum payload. A mount designed to carry 14 kg (a very common case) has its limit at 8.4 kg. If our equipment is heavier, we need to get a mount with a higher capacity.

Secondly, we need to make the whole setup as compact as possible, with all accessories and cables placed as close as possible to the mount's centre of gravity; further on we offer a few thoughts on these matters.

The third consideration is to have the tube + guide camera + software combination properly tuned and, above all, suited to the (optical) dimensions of our OTA (reflector, refractor, SC, etc.). This point is a prerequisite if we aspire to work on deep sky; other disciplines such as planetary imaging do not have this requirement. A total guiding error of <1” is where things start to become acceptable.

Finally, plan ahead the objects we are going to photograph (sizes, framing, altitudes, etc.), the conditions of the site where we are going to work (visibility, trees, buildings, etc.) and, crucially, have a good weather forecast.

## Setting up the telescope
First of all, we have to place the telescope tripod with the N pin pointing towards the Pole Star, that is, towards magnetic north (if we are not in a familiar location, a compass can help us if we set up during the day).

We have to make sure that the surface of the tripod head, where the mount sits, is level, using a bubble level and taking two readings at right angles to each other.

With the tripod properly levelled, we go on to install the mount; we make sure that all the tripod screws and the mount fixings are properly tightened. Next we install our main tube (OTA) and make sure the tube rings and the attachment to the dovetail plate are tight. We then go on to fit the rest of the components.

## Balancing
To balance correctly, we have to install all the accessories that will be used during the session: hub, mini PC, power supply/power distribution, focuser, main and guide cameras, filter wheel, dew heater bands, etc. To minimise inertia, all the hardware accessories should be placed as close as possible to the tube and as close as possible to the axis of rotation (adhesive Velcro strips help a lot here).

It is important to route all the cables exactly as we are going to use them during the session and to remove the caps from the OTA and the guide scope. First we balance the declination axis. While we move the Dec and RA axes, we have to check that the cables connecting the mount to the outside world do not snag or rub; bear in mind that a slightly snagged cable shows up dramatically in the guiding graphs, and so we will ruin the corresponding frame.

To balance the RA axis, we need to place the weights as close as possible to the axis of rotation in order to reduce the moment of inertia and make positioning/tracking easier for the corresponding motor.

Let's look at the following image, which shows two 5 kg counterweights in three different positions.

![Diagram of two 5 kg counterweights on the RA axis in three positions: at 3 and 20, at 8 and 15, and at 9 and 14 units from the centre](../../../assets/articulos/iniciacio-astrofotografia/equilibrat-contrapesos.png)

We can see that the weight balance is the same in every case, 115 u; but in the first arrangement the moment of inertia is much greater than in the second, 2,045 u > 1,445 u, and so it is a balance that makes operation more “critical”. We would choose the second position.

But we get an even smaller moment in the third case, 1,385 u, so that would be the one we finally choose.

Once both axes are balanced we can carry out the polar alignment, but first a thought.

We may have made these adjustments as evening falls so as to be ready once it gets dark (highly recommended); if so, we have time to shoot the darks and bias frames, which saves us from having to do them at the end of the session, when tiredness can lead us to make mistakes.

Darks must be taken at the same temperature as the lights. We can shoot the calibration frames at this point because the temperature will be higher than during the night, and so, especially the darks, they will be perfectly valid, since what we want to correct is the noise caused by the sensor temperature, and that will not be lower than during the imaging session.

If our camera has temperature control, we will most likely already have a library of darks taken at the same temperature we use in the session; the same goes for the bias frames.

We can also take the opportunity to shoot the flats, especially if we use the twilight sky to do so. It is important to bear in mind that after taking flats we cannot change the optical train, so not even rotate the camera.

If there is still time before it gets dark enough to see Polaris, it is a good idea to cover the objectives of the OTA and the guide scope to protect them. The time spent in this phase also lets our OTA reach thermal equilibrium before the imaging session, especially tubes that need a long time to cool down (e.g. a Maksutov).

## Polar alignment
Polar alignment on Polaris is essential for accurate tracking during our astrophotography session (in the southern hemisphere the adjustment is made using the asterism known as the Southern Cross, in the constellation of the same name). First of all, we have to check that our mount's latitude is set to that of our observing site.

There are several methods for polar alignment; the first is to set the position of Polaris using the polar scope (a small finder that screws in and is fixed to the RA axis, or polar axis). It is important to bear in mind that every time the polar scope is installed, and even when we first buy the telescope, we have to calibrate it properly using a distant terrestrial landmark, so that the reference point stays right in the centre of the eyepiece while the RA axis rotates through 360º.

![Screen of the Polar Scope Align Pro app showing where Polaris must sit within the polar scope reticle](../../../assets/articulos/iniciacio-astrofotografia/polar-scope-align-app.jpg)

The exact position of Polaris varies with the date and time, so as an aid we use an app that tells us its exact position at the moment of adjustment; using the mount's manual azimuth and altitude controls, we have to match the position shown in the app. In the attached photo we can see the screen of the “Polar Scope Align” app, which marks the position where we need to have Polaris.

A second, more automated way is to use QHY's “PoleMaster” system, which consists of a small camera that attaches mechanically to the mount in the hole used for the polar scope, plus dedicated PC software that lets us polar align in under 5 minutes; it is easy to use and, above all, very accurate.

There are other increasingly popular systems that can do the adjustment even without a direct view of Polaris, but we will not cover them here.

Once we have aligned our RA axis, the next step is to “synchronise” the software that drives our mount with the celestial dome so that our go-to systems find the desired objects without error.

To do this we align the mount using its built-in software: 2-star, 1-star, solar system, etc. This lets the mount know where it is so that the go-to works.

The method consists of slewing the mount with the go-to to a given alignment star (usually a very bright one, most likely suggested by the mount's software). With the mount on the star, we use the buttons on our hand controller or the PC to move the telescope slowly until the star sits in the centre of the screen of our DSLR or of the PC from which we control the camera (for a visual session we would use a reticle eyepiece).

We can do as many syncs as we like, and in particular, if we cross the meridian it is a good idea to do a new sync.

Another, more automated method is to use control software such as SGPPro, SharpCap, NINA, APT, etc., and with the “Plate Solving” function we can sync in a single step and with complete accuracy.

Let's expand a little on this last option; we mainly use three tools: a guiding program (e.g. PHD2), a planetarium program (e.g. CDC) and an astrophotography session control program (e.g. NINA).

We will use planetarium software such as Stellarium, Cartes du Ciel (CDC) or SkySafari Pro as an easy way to “drive” our mount; that way we can see “graphically” where our mount is pointing or where we are sending it. To keep the explanation simple, here we will use NINA and CDC (any other combination works just as well).

Cartes du Ciel (CDC) must be connected to our control software; they have to be able to talk to each other. It is just a matter of setting the parameters of whichever program we use, and it is not difficult.

First we select a bright, easily recognisable star in CDC (not strictly necessary) and give the “slew” command; once the mount has reached the position, we order a “Plate Solving” from NINA. NINA takes a photo and compares it using an “astrometric solver”, which returns the exact position of the centre of the photo (for example ASTAP {the program to use is configured in the session control program, NINA} or Astrometry). This true position is sent to our sky chart. CDC takes this value as the new position and syncs to it.

From this moment on, our control software and the celestial dome are “linked” in sync. If we now go to CDC, we will see that the position where the mount is no longer matches the initial one: we were not in the correct position! We select the desired star in CDC again and give the “slew” command; when it reports “in position”, we go to NINA, take a test shot and voilà, our star appears perfectly centred. Plate solving is so quick to use that it is advisable to do it every time we slew to a new object.

## Taking the exposures
Now that our mount points accurately at whatever part of the celestial dome we want, the next step is to start the astrophotography session.

The next step before we start firing our camera is to enable guiding. Perhaps the most widely used program is PHD2, although it is not the only one. We are not going to explain how it works, but it is worth remembering that the latest versions (e.g. 2.6.11) allow guiding with 10 stars: `/Guide/Advanced Setup/Guiding/`, and there tick “Use multiple stars”. The improvement in guiding is spectacular, possibly >0.3 in total error.

All that remains is to check the focus. It is a good idea to refocus several times during the session; perhaps once every 60 minutes or when changing filters (this is a must if they are not parfocal with one another, which tends to happen when you switch manufacturers!). You need to refocus because the expansion and contraction of the tube as the temperature changes affects the focal length.

If we use a program such as NINA, we can easily control our imaging “sequence” (the same goes for any of the programs mentioned above); we will not go into that here.

If we use a DSLR, we can also take individual shots with the camera's built-in timer or use an intervalometer, a method used by a large part of the photography community; it lets us program a sequence of shots, with a waiting time between them that can also be programmed.

The exposure parameters, time, ISO/gain sensitivity, as well as the methods for pre-processing and post-processing our astrophotographs, will be topics to discuss on other occasions.

Clear skies!!
