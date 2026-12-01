---
ruta: "signal-to-noise-ratio-astrophotography"
---
## 1. Introduction: why noise matters in astrophotography
Astrophotography is more than a simple visual record of the cosmos; it is a way of connecting with the vastness of the universe and capturing details that often escape even the human eye. However, this art faces a constant challenge: noise.

Noise in astrophotography is not just a technical nuisance, but the main obstacle that separates a clear, vibrant image from a muddy, dull one. It is the interference that clouds the light signals that travel for millions of years before reaching our sensors.

Learning to identify, understand and minimise noise is not only crucial for improving our images, but also for making the most of the effort and time we invest in our sessions under the sky.

This article will not only guide you through the fundamental concepts, such as what light is and how it affects our images, but will also explore the roots of noise, its types, and how to measure and improve the signal-to-noise ratio (SNR).

Along the way, you will discover that every strategy for fighting noise is a step towards creating astrophotographs that do justice to the wonder we feel when we look at the stars.

## 2. What is light and how does it affect our images?
Light is a form of energy that travels through space as an electromagnetic wave.

Although we tend to associate "light" with what our eyes can see, this is actually only a small part of the electromagnetic spectrum. This spectrum also includes other waves that are invisible to us, such as X-rays, ultraviolet, infrared, microwaves and radio waves.

### 2.1 How we see light
Our eyes are designed to pick up certain wavelengths in the visible spectrum, roughly between 400 and 700 nanometres. This is possible thanks to two types of specialised cells in the retina:

- **Cones**, which detect colours (red, green and blue) and work best in bright light.
- **Rods**, which are more sensitive to dim light and allow us to see in the dark, although only in black and white.

When we look at the sky at night, it is the rods that help us make out the stars and other faint light sources. However, our astronomy cameras work differently: they can capture light beyond the visible range, such as infrared or ultraviolet, revealing details our eyes cannot perceive.

### 2.2 The dual nature of light
Light has a fascinating nature: it can behave as both a wave and a particle at the same time, in what is known as wave-particle duality.

- As a **wave**, light can form interference and diffraction patterns, which affects how it is focused in our telescopes.
- As a **particle**, light is made up of photons, tiny units of energy that travel from stars and galaxies to our telescopes.

### 2.3 Light in astrophotography
A photon is a particle of light that carries a specific amount of energy. These particles are what we want to detect with our sensors to form our image.

In astrophotography, every photon counts. Our camera sensors are designed to capture these photons and convert them into digital information, which is then processed to form an image. However, when working with extremely distant and faint objects, the photons we want to capture are often "drowned out" by noise.

## 3. What is noise in astrophotography?
In general terms, noise is defined as any signal that does not provide useful information about our target. In astrophotography, this translates into unwanted elements that "contaminate" our images and make it hard to clearly identify the celestial objects we want to capture.

Noise becomes an enemy that "dirties" our images and pulls us away from our goal, which is to capture the beauty of the cosmos in all its splendour.

Noise can show up in our photographs in several ways:

- Horizontal or vertical stripes that look like interference.
- A haze in the background that blurs subtle details.
- Bright or black dots that do not correspond to stars or real objects.

These effects not only detract from the aesthetic quality of our images, but can also hinder scientific analysis or the appreciation of important details in objects such as galaxies, nebulae or star clusters.

Noise is a constant in astrophotography because we are working with extremely faint signals coming from objects millions of light-years away. That is why learning to identify and reduce it is an essential part of any astrophotography project.

Let's look at these two photographs to identify and understand the effect of noise:

![Two crops of the same hydrogen-alpha capture in PixInsight, on the left with a background made grainy by noise and on the right after applying noise reduction](../../../assets/articulos/snr-en-astrofotografia-amateur/retalls-soroll-i-reduccio.jpg)

In the crop on the left, the visible graininess, especially in the background, clouds the image and significantly reduces the level of detail. In the crop on the right, by contrast, we have applied a noise reduction process that lets us see the content much more clearly.

We can compare this effect to the typical "grain" of old film photographs, when raising the ISO noticeably increased the unwanted texture in the image.

Another analogous example is the "static" you hear when tuning in to an AM station: a background hiss that makes listening difficult and often renders the message unintelligible.

After a long session under a clear sky, with the equipment correctly aligned and calibrated, and after several hours of acquisition, it is common to find unwanted defects when reviewing the images. Instead of well-defined structures —such as the arms of a galaxy or the edges of a nebula— we may find a uniform haze or scattered bright and dark dots that bear no real relation to the object observed.

This is due to noise, a random component introduced by multiple factors: the camera sensor, temperature, electronics, and even later processing. Noise degrades the signal-to-noise ratio (SNR) and limits our ability to extract real information from the sky background.

Understanding where it comes from, measuring its impact and applying effective reduction techniques (such as stacking, calibration with darks/bias/flats and specific software algorithms) is essential to improve the quality of the final image. Overcoming noise is not just an aesthetic matter, but an objective improvement in the reliability of the astronomical data being represented.

## 4. What is the signal-to-noise ratio (SNR)?
The signal-to-noise ratio, or SNR, is one of the most important concepts in astrophotography. In simple terms, it measures how much the useful light (signal) we want to capture exceeds the noise (unwanted interference).

A high SNR indicates that our image has more clear detail and less contamination, whereas a low SNR suggests that noise is dominating, making it hard to see the celestial objects. Optimising the SNR is therefore key to obtaining sharp, spectacular images of the night sky.

Understanding noise and its causes is the first step towards reducing it and obtaining clearer, more detailed images.

### 4.1 Understanding the signal-to-noise ratio: the key to good astrophotography
The signal-to-noise ratio (SNR) is an essential indicator in astrophotography because it tells us how much useful light (signal) we can capture compared with the unwanted interference (noise). But why is it so important?

#### The impact of SNR on our images
A high SNR means that the useful signal from the astronomical object clearly stands out above the noise, allowing us to capture sharp, precise detail.

A low SNR, on the other hand, makes it difficult to distinguish the main object, making our image look blurry or overrun by blotches and unwanted artefacts.

**Practical example:** Imagine photographing a faint galaxy on a night with light pollution. If the noise (unwanted light) is too high compared with the signal (the light of the galaxy), the galaxy will be lost in the background glow. Conversely, if we manage to reduce the noise, the spiral arms and the details of the galaxy will begin to reveal themselves more clearly.

#### How SNR is calculated
SNR is defined as the ratio between the intensity of the useful signal and the intensity of the noise.

Mathematically:

*SNR = Signal intensity / Noise intensity*

A high value indicates a cleaner image with better-defined detail.

#### Factors that affect SNR
1. **Exposure length:** The longer you let the sensor collect light, the more useful photons you accumulate, improving the SNR.
2. **Equipment quality:** Cooled cameras with low read noise sensors allow a better SNR.
3. **Sky conditions:** Light pollution and natural sky brightness have a negative impact on SNR. Shooting from dark sites noticeably improves image quality.
4. **Processing:** Techniques such as image stacking help increase the SNR by combining multiple exposures, reducing random noise.

#### An analogy for understanding SNR
Think of a conversation in a busy café. The signal is your friend's voice, while the noise is the background hubbub. If the place is very noisy (low SNR), you will struggle to understand what they are saying. But if you are in a quiet café (high SNR), their voice will come through clearly, letting you catch every detail.

#### Improving SNR: a step towards excellence
The foundation of good astrophotography is to maximise the useful signal and minimise the noise. In the following sections we will explore how to measure the signal-to-noise ratio (SNR) and apply practical strategies to optimise it, both during capture and in post-processing.

As an example, here is a narrowband image (hydrogen alpha) after applying noise reduction and a stretch with HistogramTransformation.

![Hydrogen-alpha nebula after noise reduction and stretching with HistogramTransformation, shown in PixInsight](../../../assets/articulos/snr-en-astrofotografia-amateur/ha-estirada-snr-inicial.jpg)

The initial SNR for this frame, measured with PixInsight's SNRView script, is 19.31 dB

To illustrate the impact of noise, we added synthetic noise with the NoiseGenerator process (uniform distribution, amplitudes 0.2 and 0.4):

![The same nebula with synthetic noise added with NoiseGenerator, amplitude 0.2 on the left and 0.4 on the right](../../../assets/articulos/snr-en-astrofotografia-amateur/ha-soroll-afegit-02-04.jpg)

- With added noise of 0.2 → **SNR: 9.75 dB**
- With added noise of 0.4 → **SNR: 6.70 dB**

The deterioration in visual quality is obvious, and it is quantified by the progressive drop in SNR. This example shows how even small variations in noise can significantly affect the clarity of an astronomical image.

> Note: We usually see SNR expressed in decibels (dB); this is because the ratio shown above for calculating SNR is measured as follows:
>
> *SNR (dB) = 10 log<sub>10</sub> (Signal power / Noise power)*
>
> This means that every 10 dB increase in SNR represents a tenfold increase in signal power relative to noise. Working on a logarithmic scale thus makes it easier to grasp the size of the improvements.
>
> The use of decibels is not exclusive to astrophotography; they are also used in telecommunications, audio and electronics. This makes it easier to carry concepts across disciplines and provides a common standard for working with signal-to-noise ratios.
>
> If you have an SNR of 10, that means the signal is 10 times stronger than the noise. If your SNR rises to 100, the signal is 100 times stronger. In decibels, according to the formula above, this translates into a change from 10 dB to 20 dB, which makes the improvement in image quality much more evident.

## 5. Types of noise: causes and examples
We can divide noise into the following types:

**Shot noise or photon noise:** This noise arises from the quantum nature of light. Light sources emit photons randomly, which introduces natural fluctuations in the intensity of the signal. This type of noise depends directly on the intensity of the signal we want to capture.

**Quantisation noise:** building a digital image requires taking a measurement of an analogue value (voltage) and converting it into a number. This digitisation process requires rounding, and that introduces a small deviation (noise) from the analogue value generated by the sensor.

**Read noise:** generated by the camera sensor's readout process. This type of noise is present in every frame, regardless of exposure time.

**Sky background noise:** unwanted light, such as light pollution or the brightness of the sky background (airglow). This noise can hide faint objects such as nebulae and galaxies.

**Thermal noise:** generated by the heating of the imaging sensor. The sensor converts photons of light into electrons, but as it heats up, the electronic circuits in our sensor release electrons that do not correspond to the photons of our image yet end up embedded in it, producing noise. This type of noise increases with long exposure times and higher temperatures.

> **Note:** This is the most relevant type of noise in astrophotography and the one we can act on most effectively through techniques such as sensor cooling or the use of dark frames.

**Others (light interference, ...):** For example, artificial lights that creep into the image during capture. We can also include satellites, fireballs,...

Now that we understand what noise is and how it affects our images, the next step is to learn how to measure and improve the signal-to-noise ratio (SNR). This will let us take control of the capture and post-processing workflow, optimising our images to bring out the subtlest details of the universe.

## 6. The nature of noise and how to measure SNR
### 6.1 The nature of noise
Noise in astrophotography has various causes and manifestations, but in essence it is a disturbance that is superimposed on the desired signal and makes it harder to capture precise detail in astronomical objects.

Understanding the nature of noise is key to developing effective strategies to minimise its impact.

#### 6.1.1 Noise as an intrinsic and external phenomenon
Noise can be divided into two broad categories according to its origin:

1. **Intrinsic noise:** This is inherent to the imaging system itself, such as the noise generated by the camera sensor or the digitisation process. This type of noise is present even under ideal observing conditions.
2. **External noise:** This comes from sources outside the imaging system, such as light pollution, sky brightness or environmental interference. This noise varies depending on observing conditions and the observer's location.

#### 6.1.2 The statistical properties of noise
An important characteristic of noise is its random nature. This means that:

- **It does not follow a regular pattern.** For example, thermal noise and shot noise show unpredictable fluctuations.
- **It can be modelled statistically.** Many forms of noise follow well-known statistical distributions, such as the Poisson distribution (in the case of photon noise) or the Gaussian distribution (in read noise).

These statistical properties are useful because they allow us to apply mathematical techniques and specialised software to reduce noise systematically.

#### 6.1.3 The physical impact of noise on images
Noise affects images in several ways, depending on its type and source:

- **Graininess:** It produces a visible "grain" effect in the background of images.
- **Streaks or bands:** In some cases, noise appears as horizontal or vertical lines (banding), especially in cameras with electronic sensors (more so in CCD than in CMOS).
- **Background haze:** A uniform but unwanted glow, usually caused by sky noise or light pollution.
- **Hot or cold pixels:** Bright or dark dots that do not correspond to the real signal and are caused by sensor defects or thermal noise.

#### 6.1.4 The relationship between noise and signal: photons as imperfect messengers
The quantum nature of light also influences noise:

- Photons do not reach our sensors uniformly, but arrive with statistical fluctuations. This phenomenon, known as shot noise, is unavoidable and depends on the intensity of the signal. The more particles of light (photons) we capture, the less significant the noise is relative to the total signal.
- Converting photons into digital data is not perfect either. The readout and digitisation processes introduce more noise, such as quantisation noise or read noise.

### 6.2 How to measure SNR
As we have already reasoned, measuring SNR is essential to assess and improve the quality of our images.

Although there are various ways of doing it, the basic process involves calculating the ratio between the useful signal (light coming from astronomical objects) and the noise (all unwanted interference).

#### 6.2.1 Method 1: measuring SNR directly on the image
A direct way to measure SNR is to analyse a noise-free area (for example, a patch of dark sky) and an area containing signal (the astronomical object we want to capture, such as a star or a nebula).

1. **Step 1: Select a background sample and a signal sample**
   - Choose a dark region of the image to measure the background noise. Here the signal value should be low, but noise should be predominant.
   - Select a region containing the astronomical object (for example, a star or a nebula) to measure the signal. Here, the light coming from the object will be more intense.
2. **Step 2: Calculate the mean and the standard deviation**
   - Calculate the mean of the pixel values in the two selected regions: one for the noise and the other for the signal.
   - Calculate the standard deviation of the pixels in each region. The standard deviation gives a measure of the spread of the pixel values, which indicates the amount of noise variability.
3. **Step 3: Calculate the SNR**

   In this case the SNR can be calculated using the formula:

   *SNR = Mean of the signal / Standard deviation of the noise*

   The resulting value will be the signal-to-noise ratio of the image. If the SNR is low, the image will be noisier, and if it is high, the signal will stand out more clearly against the noise.

Let's now look at an important property of the signal-to-noise ratio.

Starting from the definition:

- μ<sub>s</sub>: mean of the signal
- σ<sub>n</sub>: standard deviation of the noise

we have: SNR = μ<sub>s</sub> / σ<sub>n</sub>

When *N* independent frames are combined (for example, by averaging), signal and noise behave as follows:

- The mean signal stays constant:

  μ<sub>sN</sub> = μ<sub>s</sub>

- Random noise, assumed to be Gaussian and independent, is reduced according to:

  σ<sub>nN</sub> = σ<sub>n</sub> / sqrt(N), where **sqrt(N)** denotes the square root of N.

Therefore, the signal-to-noise ratio after combining N frames is:

SNR<sub>N</sub> = μ<sub>s</sub> / σ<sub>nN</sub> = μ<sub>s</sub> / σ<sub>n</sub> / sqrt(N) = (μ<sub>s</sub> / σ<sub>n</sub>) · sqrt(N)

In short:

SNR ∝ sqrt(N)

The signal-to-noise ratio is proportional to the square root of the number of frames. This fundamental relationship is what justifies stacking as a technique for increasing SNR. We will come back to this result later when we discuss the optimal number of frames to stack.

#### 6.2.2 Method 2: using a histogram
The histogram of an image can also give us useful information about SNR.

The X axis of the histogram represents pixel values, while the Y axis shows how frequently those values occur.

- **Signal:** In a good image, the signal values will be concentrated in a specific range of the histogram, especially at the higher values (since it is the light from the object that is being captured).
- **Noise:** Noise will be spread more widely across the histogram, especially in the shadows (dark areas).

A well-distributed histogram with a clear signal peak and a rapid fall-off of the noise indicates a good SNR.

Using the images shown in 4.1 and looking at their histograms in PixInsight, we get the following plots:

![HistogramTransformation histograms of the original image and of the versions with added noise of 0.2 and 0.4, each one wider than the last](../../../assets/articulos/snr-en-astrofotografia-amateur/histogrames-soroll.jpg)

where we can see how noise widens the histogram.

#### 6.2.3 Method 3: using image analysis software
Tools such as PixInsight, AstroImageJ, ASTAP or even some functions in Photoshop or GIMP can calculate the SNR of an image automatically.

These programs can carry out more detailed analyses and provide accurate SNR metrics for different areas of the image.

### 6.3 Why is it important to measure SNR?
Measuring SNR not only helps us assess the quality of our images, but also lets us optimise our capture and post-processing workflows. If our SNR is low, we know we need to:

- **Adjust the exposure:** Increasing the exposure time or the gain can help improve the signal.
- **Improve the equipment:** Using cameras with low-noise or cooled sensors can reduce thermal noise.
- **Use stacking techniques:** Stacking multiple images can improve SNR by combining several exposures and reducing random noise.

Measuring SNR is also essential for deciding which images to use for final processing. Images with a low SNR may not be useful for getting high-quality results, so we may need to reshoot or take a different approach.

## 7. SNR, maximising the signal: the art of reducing noise
The signal-to-noise ratio (SNR) is a crucial indicator for assessing the quality of our astrophotography images. It shows us how much useful signal (light coming from astronomical objects) we have compared with the noise (unwanted signals or interference).

To achieve sharp, detailed images of galaxies, nebulae and stars, we need to maximise the signal and minimise the noise.

A high SNR gives us a clear image, with fine, well-defined detail in astronomical objects. We can see complex structures in nebulae, stars and galaxies without noise getting too much in the way.

With a low SNR, the useful signal is masked by noise and we cannot properly define our object. This makes it harder to see detail and can make the final image less useful or even unusable.

**How to improve SNR**

### 7.1 Increase the exposure time
One of the most direct ways to improve SNR is to increase the exposure time.

By collecting more light over a longer period, the signal increases considerably, allowing us to capture more detail in the astronomical object we are photographing.

Although noise also increases with exposure time, it does so more slowly (roughly with the square root of the exposure time). In other words, the signal grows in proportion to time, while the noise grows more slowly.

**Practical tip:** If you double the exposure time, the signal will double, but the noise will only increase by 40%. This improves SNR significantly.

As an example of the above, let's look at three images: the first (image 05) with a 60-second exposure, the second (image 06) with 120 seconds, and the third (image 07) with 360 seconds.

As well as revealing more detail as the exposure time increases, there is also a visible reduction in noise. To check this, we measured the signal-to-noise ratio (SNR) on a portion of the frame, after first aligning the three images with StarAlignment, and got the following result:

60s → SNR: 32.89 dB

![Image 05: hydrogen-alpha nebula with a 60-second exposure, shown in PixInsight](../../../assets/articulos/snr-en-astrofotografia-amateur/exposicio-60s.jpg)

120s → SNR: 34.41 dB

![Image 06: the same nebula with a 120-second exposure, showing more detail and less noise](../../../assets/articulos/snr-en-astrofotografia-amateur/exposicio-120s.jpg)

360s → SNR: 35.26 dB

![Image 07: the same nebula with a 360-second exposure, the cleanest of the three](../../../assets/articulos/snr-en-astrofotografia-amateur/exposicio-360s.jpg)

### 7.2 Take many exposures and stack them
Image stacking is a fundamental technique in astrophotography. It consists of taking multiple exposures of the same object and then combining them to create a final image.

Stacking has two important effects:

- **The signal accumulates:** Additional exposures reinforce the signal, making the details of the astronomical object clearer.
- **The noise averages out:** Noise is random and tends to be distributed irregularly. When many images are stacked, the noise averages out towards zero, which reduces its impact on the final image.

**Useful software:** Programs such as DeepSkyStacker or PixInsight are excellent for stacking images efficiently, improving the quality of the final image.

The following graph shows in red how SNR increases and in blue how the SNR gain (∆SNR) decreases, both curves as a function of the number of exposures.

![Graph of SNR versus number of lights: SNR (in red) grows with the number of exposures while the gain ∆SNR (in blue) decreases](../../../assets/articulos/snr-en-astrofotografia-amateur/grafica-snr-nombre-lights.png)

We can estimate that it is worth continuing to add exposures as long as ∆SNR stays above 20 % of its initial value; this criterion puts us at around 35 or 40 exposures.

However, this decision has to be weighed up as a whole, since obviously taking 40 exposures of 60 seconds is not the same as taking 40 of 360 seconds.

### 7.3 Use calibration frames (dark frames, bias, flat frames)
- **Dark frames:** These are exposures taken with the camera covered, which captures the sensor's thermal noise. By subtracting these dark frames from the captured images, we remove the thermal noise.
- **Bias frames:** These are taken with a very short exposure and help correct the sensor's read noise.
- **Flat frames:** These capture the imperfections of the optical system, such as vignetting or dust in the telescope. By subtracting the flat frames, these imperfections are removed and the uniformity of the image improves.

These calibrations reduce the systematic noise in the images, which significantly improves SNR.

![Master flat taken with a CLS filter showing the vignetting and the dust rings from the optical train](../../../assets/articulos/snr-en-astrofotografia-amateur/masterflat-cls.jpg)

The attached image shows a master flat taken with a CLS filter, in which you can clearly see the vignetting and the "donuts" caused by dirt in the optical train.

### 7.4 Reduce light pollution
Light pollution is one of the main sources of noise in astrophotography, especially when shooting in urban areas. Artificial light from streets and buildings creates a background glow that interferes with the signal from astronomical objects.

To reduce this noise:

- **Narrowband filters:** Narrowband filters (such as H-alpha, OIII or SII filters) let you capture only specific wavelengths of the light emitted by nebulae, blocking the unwanted wavelengths that come from light pollution.
- **Shooting from dark sites:** The further we are from sources of light pollution, the darker the background of the image will be, which improves contrast and signal quality.

We should apply a similar approach to sessions under a Full Moon: try to work as far away from it in the sky as possible and use narrowband.

### 7.5 Sensor cooling
Thermal noise is one of the most damaging types of noise for SNR, and it is related to the heating of the camera sensor.

When the sensor heats up, the electronic circuits generate additional electrons that are recorded as noise, which reduces image quality.

To combat thermal noise:

- **Cooled cameras:** Using cameras with cooled sensors, such as CCD or CMOS cameras specifically designed for astrophotography, can significantly reduce thermal noise. Active cooling lowers the sensor temperature, which reduces the generation of unwanted electrons.

For a fairly popular camera such as the ASI294MM, the graph of dark current as a function of temperature is as follows:

![Graph of the ASI294MM dark current in e⁻/s/pix as a function of sensor temperature, from -20 °C to 30 °C](../../../assets/articulos/snr-en-astrofotografia-amateur/corrent-fosca-asi294mm.jpg)

The units e⁻/s/pix have the following meaning:

- **e⁻ (electrons):** number of electrons generated in the sensor with no light present (dark current).
- **s (second):** indicates the rate per unit of time.
- **pix (pixel):** value for each individual pixel of the sensor.

This means that a value of 0.01 e⁻/s/pix indicates that each pixel accumulates 0.01 electrons per second due to dark current, even in complete darkness. For example, in a 300-second exposure, 3 e⁻ per pixel would be generated by this effect alone.

If the camera can cool down to 35 °C below ambient temperature, a reasonable option may be to set a target of –10 °C. This would allow cooling to be maintained even on a warm night with an ambient temperature of up to +25 °C.

> **Note:** Although cooled cameras are an investment, they can make a significant difference to image quality, especially in long exposures.

## 8. Conclusion: reducing noise to improve our results
Astrophotography is a technical challenge in which every detail counts. Understanding noise and how it affects our images is essential to achieving more accurate and satisfying results.

Throughout this article we have looked at the types of noise, how to measure their impact and, above all, the key strategies for reducing it.

From increasing the exposure time to applying stacking or calibration techniques, every action we take to maximise the signal-to-noise ratio will let us obtain clearer, more detailed images. Astrophotography is not just about looking at the sky, but about making our tools and knowledge work in our favour, even in adverse conditions.

With these concepts in mind, it's time to put them into practice. Because, although cold nights and painstaking adjustments can be demanding, the final results, with less noise and better-defined celestial objects, will make all the effort worthwhile.

Until next time, friends,

Clear skies!!
