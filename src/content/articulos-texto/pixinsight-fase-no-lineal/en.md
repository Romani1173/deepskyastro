---
ruta: "pixinsight-nonlinear-phase"
---

The aim of this article is to explain the non-linear phase of post-processing.

But first I should point out that, while in the linear phase you can define a workflow that won't vary much from one person to another, in the non-linear phase the alternatives are many and very varied, with results that can be very similar, but also very different.

A workflow that will lead us to sound results could be:

![Diagram of the non-linear phase workflow, from the linear image to labelling, with the PixInsight processes proposed for each step](../../../assets/articulos/pixinsight-fase-no-lineal/flux-fase-no-lineal.png)

## Let's review the stretch of our image

We are going to repeat the last step of the linear phase, Stretching (delinearisation, stretching, …), because that is how we will get the file to start the non-linear phase.

We start from an image that has been colour calibrated with SPCC, deconvolved with BlurXTerminator (BXT) and denoised with NoiseXTerminator (NXT); we could have used other processes to reach the same result:

![The Rosette Nebula in PixInsight in the linear phase, with SPCC colour calibration, BXT and NXT applied](../../../assets/articulos/pixinsight-fase-no-lineal/imatge-lineal-spcc-bxt-nxt.jpg)

As we said, the next phase is Delinearization (stretching):

We will use two different processes: as a reference we will use EZSoftStretch, and we will also use GHS (GeneralizedHyperbolicStretch). Using one process as a reference to compare its result with a second process is a tactic I use often.

Sometimes, with two different stretches in hand, we may not be happy with either of them, or we may like how certain features turned out in the first and others in the second; we can then use PixelMath to blend them, in whatever percentages we like, to see whether that improves the result. I normally use a "standard" stretch with STF+HT and then try another one, which lately tends to be GHS or EZSoftStretch.

Here we have stretched with EZSoftStretch using the default values. We can see that we have gained contrast and intensity.

![The Rosette Nebula stretched with EZSoftStretch using the default values](../../../assets/articulos/pixinsight-fase-no-lineal/estirat-ezsoftstretch.jpg)

Very often the first stretch is enough, but if we want to play a bit more with PixI, let's try GHS.

We will use the Process version of GeneralizedHyperbolicStretch (it is also available as a script).

This is what GHS looks like when we launch the process:

![The GeneralizedHyperbolicStretch process window in PixInsight just after opening it, with the image still unstretched](../../../assets/articulos/pixinsight-fase-no-lineal/ghs-pantalla-inicial.jpg)

First we reset the STF so that our image is shown unstretched.

We move the stretch factor to the right to place the histogram at 20-25% of full scale.

We apply it to our image and reset to run another iteration with a new adjustment.

Holding the mouse button down, we look over our image for transition zones where the yellow SP line changes direction; we select that position by stopping the mouse there and apply it with "Send to SP".

![GHS Real Time Preview with the pixel values of the selected area ready to be sent to SP](../../../assets/articulos/pixinsight-fase-no-lineal/ghs-send-to-sp.jpg)

We move "StretchFactor D" to the right and move "Local Intensity (b)" towards a value that widens the spectrum, toning down the shadows and boosting the highlights (that value may lie between 6 and 8, but not necessarily):

![Adjusting StretchFactor and Local Intensity in GHS with the real-time preview of the nebula](../../../assets/articulos/pixinsight-fase-no-lineal/ghs-stretch-factor-local-intensity.jpg)

Once we have the value we want, we apply it to our original file.

We run as many iterations as we think necessary, looking for different transition zones to lift the lights we want.

After each application, since we are in Real Time Preview, we have to reset so as not to apply the last adjustment to our image again.

![A new GHS iteration with the curve and histogram of the already stretched image](../../../assets/articulos/pixinsight-fase-no-lineal/ghs-iteracio-histograma.jpg)

Now let's look at the last screenshot.

We want to shift the histogram curve to the left, bring it closer to zero and increase the contrast.

We have to select "Linear" under "Transformation Type" and raise the "Blackpoint(BP)" very slightly (perhaps only a few hundred-thousandths {10E-5}) until the curve sits where we want it.

Bear in mind that it is better to fall a little short than to overdo it.

Here we will repeat that, just as we do in the Linear Phase, it is a good idea to save a copy every time we apply a process; that way we can always go back and reprocess from a given point.

This will be our choice:

![The Rosette Nebula stretched with GHS, the chosen stretch](../../../assets/articulos/pixinsight-fase-no-lineal/estirat-ghs-resultat.jpg)

The resulting image seems to have more intensity than the one from EZSoftStretch.

It is worth mentioning that we didn't play with the values in EZSoftStretch, but the thing is that, whereas GHS is very kind in showing us the changes as we apply them, EZSoftStretch is not.

We could improve the contrast and saturation of our image with HT and CT, but it isn't worth it given the result we have obtained.

## Improving the dynamic range

The next step could be to apply the HDRMultiscaleTransform (High Dynamic Range) process, which is usually used to rescue detail from areas that are too bright (it is widely used to process galaxy cores); the values to apply would be:

![The HDRMultiscaleTransform process with the Median Transform option and a Preview on the nebula](../../../assets/articulos/pixinsight-fase-no-lineal/hdrmultiscaletransform.jpg)

Here we have selected the Median Transform option, but if we don't select it we have up to 15 different "Scaling Functions" to choose from.

With these multiscale processing tools, and with other wavelet transform tools, it is highly advisable to set up "Previews", as many as needed, to judge whether the chosen settings are right and to make sure before running the process on the full image.

Remember that we have the Undo Preview and Redo Preview icons to do a very effective before/after comparison of the process we have applied.

Applying HDR gave our image a little more brightness, but left it flatter. We won't apply HDR. If we did apply it, we could adjust the contrast with CT or HT.

## Sharpening and detail enhancement

Next we can think about improving the Sharpening of our image with MLT or MMT. One or the other will be more suitable depending on the nature of our object.

I recommend using several Previews to test the process before applying it to the original image.

![Starting parameters for the MultiscaleLinearTransform and MultiscaleMedianTransform processes](../../../assets/articulos/pixinsight-fase-no-lineal/mlt-mmt-parametres.jpg)

The values shown are the ones I use as a starting point and, although they don't differ substantially from the defaults, they can be applied as they are with good results; with the Previews technique it is easy to find better settings.

After testing, we choose MMT because it better preserves the brightness in this image. The result is as follows:

![The Rosette Nebula after applying MultiscaleMedianTransform](../../../assets/articulos/pixinsight-fase-no-lineal/mmt-resultat.jpg)

Now we are going to do some noise reduction.

## Noise reduction

Here we can choose the TGVDenoise process or the ACDNR process, after applying an inverted luminance mask (CIE L* + Invert), or else a latest-generation process such as NoiseXTerminator (there are others I haven't tried).

We choose TGVDenoise

![Parameters of the TGVDenoise process in RGB/K mode](../../../assets/articulos/pixinsight-fase-no-lineal/tgvdenoise-parametres.jpg)

Out of curiosity, a comparison test: NoiseXTerminator took 4.8s, while TGVD took 3m50s with 1000 iterations and 1m37s when we set it to 400 iterations; in both cases with the default values.

The comparison of the upper-left edge of the Rosette with TGVD and with NXT is as follows:

![Comparison of the upper-left edge of the Rosette with TGVD and NXT noise reduction](../../../assets/articulos/pixinsight-fase-no-lineal/comparativa-tgvd-nxt.jpg)

The difference is probably hard to see here. Both methods removed the noise properly, but NXT has been more respectful of the image, since it looks a little "murkier" with TGVD. Bear in mind that we haven't spent much time trying different values.

The result with TGVD is excellent.

## Star reduction

Once the noise has been removed we can do some star reduction; if we don't use dedicated scripts, we can use PixI's native processes "StarMask" to create a star mask and "MorphologicalTransformation" to shrink the stars.

By applying the mask to our image, we leave only the stars themselves as the parts that can be modified when we apply MorphologicalTransformation.

![Star mask generated with the StarMask process](../../../assets/articulos/pixinsight-fase-no-lineal/starmask.jpg)

After star reduction our image looks like this:

![The nebula with reduced stars and the MorphologicalTransformation process open](../../../assets/articulos/pixinsight-fase-no-lineal/morphologicaltransformation.jpg)

We could have used Bill Blanshan's StarReduction script; it looks like this:

![Bill Blanshan's StarReduction script with its preview window](../../../assets/articulos/pixinsight-fase-no-lineal/starreduction-bill-blanshan.jpg)

All we have to do is tell it to generate the starless image (if we already have one, we just select it) and then choose the reduction parameters we want.

The script's own Preview window keeps showing us the result of the settings we are choosing. It is very effective !!!

## Improving the stars and the DSO

After star reduction we can spend some time improving the main object on the one hand and the stars on the other.

The classic approach would be to use star masks so that the treatments we apply to the main object don't affect the stars, and vice versa.

However, it is much more convenient to separate the stars from the main object with StarNet2 or StarXTerminator; both are equivalent and give very similar results.

With StarNet2 we will generate the "stars" and "starless" images.

![Stars image generated with StarNet2, containing only the stars](../../../assets/articulos/pixinsight-fase-no-lineal/starnet2-stars.jpg)

![Starless image generated with StarNet2, the nebula without stars](../../../assets/articulos/pixinsight-fase-no-lineal/starnet2-starless.jpg)

To improve the contrast of the main object we can apply the "DarkStructureEnhance" script

![The DarkStructureEnhance script applied to the starless image](../../../assets/articulos/pixinsight-fase-no-lineal/darkstructureenhance.jpg)

Now we slightly touch up the contrast, saturation and lightness with "CurvesTransformation".

![Adjustment with CurvesTransformation on the starless image](../../../assets/articulos/pixinsight-fase-no-lineal/curvestransformation-starless.jpg)

We like how it looks now and won't touch anything else.

## Colour correction

At this point it is worth mentioning that we can change the colour of our image with the "SelectiveColorCorrection" script; the possibilities are endless.

In the attached screenshot I apply a small change as an example, with a luminance mask selected:

![The SelectiveColorCorrection script with a luminance mask and the preview of the nebula](../../../assets/articulos/pixinsight-fase-no-lineal/selectivecolorcorrection.jpg)

There are so many selection options that we have to be careful not to ruin our image through "over-tweaking".

Once we have finished modifying the DSO image, we can focus on the stars.

On the stars image we slightly reduce the blue with "ColorSaturation" and change nothing else.

![The ColorSaturation process applied to the stars image, with the curve that reduces the blue](../../../assets/articulos/pixinsight-fase-no-lineal/colorsaturation-stars.jpg)

Other star fields might inspire us to apply CurvesTransformation, but that's not the case here.

## Recovering the final image

Now that we have finished with our stars, we move on to recovering the full image with PixelMath using the formula:

```
~((~Starless) * (~Stars))
```

![The stars image after reducing the blue saturation](../../../assets/articulos/pixinsight-fase-no-lineal/stars-colorsaturation.jpg)

![The starless image with the contrast and colour corrections](../../../assets/articulos/pixinsight-fase-no-lineal/starless-corregida.jpg)

![The PixelMath process with the expression that combines the starless and stars images](../../../assets/articulos/pixinsight-fase-no-lineal/pixelmath-recombinacio.jpg)

This formula we have used in PixelMath lets us bring the stars back in without the artefacts produced by simply adding the two images together.

We apply PixelMath to the starless image and get our final image.

![Final image of the Rosette Nebula after recombining stars and nebula](../../../assets/articulos/pixinsight-fase-no-lineal/imatge-final.jpg)

## Recovering contrast and detail in the image

Now we can try to recover some contrast.

We tried the "ExponentialTransformation" process on a couple of previews, but it doesn't improve the image.

We try the "LocalHistogramEqualization" process and find a setting that works well with these values:

![The LocalHistogramEqualization process with a Preview of an area of the nebula](../../../assets/articulos/pixinsight-fase-no-lineal/localhistogramequalization.jpg)

We apply the process to ImagenFinal and we now have the definitive result:

![Definitive result of the Rosette Nebula after applying LocalHistogramEqualization](../../../assets/articulos/pixinsight-fase-no-lineal/imatge-final-lhe.jpg)

The difference between Imagen_Final and Imagen_Final_LHE may not be easy to see, but remember that changes should be subtle to get a good result.

## Labelling the final image

With LHE applied we have completed the basic workflow for the Non-Linear Phase, and all that remains is to consider whether we need to add any labels to our photograph: the author's name, the object's name, … etc.

PixInsight doesn't offer many tools for all this, but we can add labels fairly easily with the "AnnotateImage" process:

![The AnnotateImage process adding the author's name to the final image](../../../assets/articulos/pixinsight-fase-no-lineal/annotateimage.jpg)

With the process shown we can choose from a wide range of Fonts, as well as the size and colour of our text, and place it wherever we like.

If what we want is to add comments with arrow-style pointers to highlight specific details in our photographs, we have the DrawAnnotation script:

![The DrawAnnotation script with a text and a yellow arrow over the nebula](../../../assets/articulos/pixinsight-fase-no-lineal/drawannotation.jpg)

Finally, we can produce the finding chart for the object we have processed; we do this with the "FindingChart" process.

To apply this process to our Imagen_Final_LHE, we need it to have a valid astrometric solution.

To plate solve our image we use the "ImageSolver" script, which can be found at: `Script/Image Analysis/Image Solver`

The first difficulty we may run into is not knowing the Dec and RA of the centre of our photo.

We can get this data by clicking Search in the corresponding field of the script; this takes us to the attached window, where we can select the object we want, so that when we press OK the data is loaded into the script.

![The Online Coordinate Search window with the object NGC 2244 selected](../../../assets/articulos/pixinsight-fase-no-lineal/imagesolver-cerca-coordenades.jpg)

The date and time data are loaded directly from the FITS Header of our photo.

If it was lost during processing, we can get it from the Header of a \*.fit, \*.nef or \*.raw photo from our set of lights; we do a New Instance on our photo and the data is in.

We are now ready to run ImagePlateSolver using the Gaia DR3 dataset, which we will have previously downloaded through the PixInsight Updater System.

![The ImageSolver script with the coordinates, date, pixel size and the Gaia DR3 catalogue](../../../assets/articulos/pixinsight-fase-no-lineal/imagesolver-parametres.jpg)

We press OK and the script runs, plate solving our image (which must be the active image when we launch the script).

The next step is to run the FindingChart process, which looks like the attached screenshot.

![The FindingChart process with the content options and chart colours](../../../assets/articulos/pixinsight-fase-no-lineal/findingchart-proces.jpg)

We can select which information we want to appear on the chart and the colour we want for each item.

We set the size of our chart with Chart Size; this time it will be 2048 px.

We do a New Instance on our photograph and get a beautiful finding chart with our object at its centre, marked with a red rectangle.

![Finding chart generated with FindingChart, with constellations and the photo's field of view marked in red](../../../assets/articulos/pixinsight-fase-no-lineal/carta-celeste-findingchart.jpg)

With this last process we have reached the end of our post-processing.

Until next time, friends. Clear skies!
