---
ruta: "masks-in-pixinsight"
---

The aim of this article is to give an overview of the concept of a mask in PixInsight, explaining how to create masks and in which situations to use them.

Often, when we apply transformations to our images, we want to do so selectively, without affecting the whole image. For example, we might want to work on the background without altering the main object, or vice versa. It is also common to want to process the stars independently of the rest of the image, or to bring out certain specific areas.

PixInsight lets us achieve this precise selection by using masks.

To understand the concept, we can compare it with a slide in conventional photography: the lighter areas let light through, while the darker areas block it, with black stopping the light completely. Let's keep this idea in mind.

In the digital world, an image is a matrix of organised, perfectly identified pixels. When we apply a process to the image, we carry out mathematical operations on each of those pixels. This is where the mask comes in: it acts as a filter and lets these operations be applied proportionally according to its opacity, with white meaning 100 % application and black 0 %.

So the concept is similar to the slide, but instead of controlling the amount of light that passes through it, we adjust how strongly the mathematical operation is applied to each pixel of the image.

To understand it, let's look at an example.

Suppose we have a mask like this one, which we have called "mask_bin".

![Binary mask mask_bin in PixInsight: a white ellipse on a black background](../../../assets/articulos/mascares-a-pixinsight/mascara-binaria-mask-bin.png)

and we apply it to a grey RGB image of the same size.

![Grey image with the mask applied: the protected background appears red and the ellipse stays grey](../../../assets/articulos/mascares-a-pixinsight/mascara-binaria-aplicada-imatge-gris.png)

We can see that the protected parts appear in red, more intense the greater the protection, while the unprotected parts are shown with no change of colour, in the grey of the original image.

Now, to check the effect of the mask, we use *CurvesTransformation* to apply green to the image, and the result is:

![Grey image with a green ellipse after applying CurvesTransformation with the binary mask](../../../assets/articulos/mascares-a-pixinsight/corbes-verd-amb-mascara-binaria.png)

The green has only been applied to the unprotected part!!

And if we apply this other mask with blurred edges, we can see how the intensity of the green ellipse varies with the gradient:

![Mask with a soft-edged ellipse and the result: a green patch that fades towards the edges](../../../assets/articulos/mascares-a-pixinsight/mascara-difuminada-resultat-verd.jpg)

## Considerations
For PixInsight to accept an image as a mask, it must meet the following conditions:

- To use one image as a mask for another, both must have exactly the same pixel dimensions (x, y).
- Masks must be non-linear images.
- Grayscale images only accept grayscale masks.
- Colour images accept either colour or grayscale masks.

## Applying and working with masks
To apply a mask "mask" to an image "main_image", we activate "main_image" by clicking on it.

We use the main menu option */Mask/SelectMask* and select the image "mask" in the dialog box.

![Select Mask dialog box open over a colour image, with the luminance image beside it](../../../assets/articulos/mascares-a-pixinsight/select-mask-dialeg.jpg)

Once the mask has been applied, the background colour of the image tab turns brown or orange; this is how we know that a mask is applied.

If we don't know which mask is applied, we use */Mask/SelectMask*, where we can see the current mask under "Current Mask" and the available masks under "New Mask".

![Select Mask dialog box showing the current mask and the drop-down list of available masks](../../../assets/articulos/mascares-a-pixinsight/select-mask-mascara-actual.jpg)

The toolbar gives us the options we need to work with masks:

![PixInsight Mask menu with the mask options and the Rendering Mode submenu with the overlay colours](../../../assets/articulos/mascares-a-pixinsight/menu-mask-rendering-mode.jpg)

- *Select Mask:* Shows and lets us select a mask from those available for the selected image; if the image already has a mask applied, it shows its name.
- *Remove Mask:* Removes the mask from the selected image.
- *Invert Mask*: Inverts the mask.
- *Enable Mask:* Enables or disables the mask on the selected image.
- *Show Mask:* Shows or hides the mask on the selected image.
- *Rendering Mode:* Lets us choose the colour used to display the mask.

Once we have applied a mask to an image, we can modify the mask's characteristics, usually darkening or lightening it to change the level of protection, or inverting it to switch between object and background.

We cannot change the size of the mask!!

## Applications of masks
Masks are versatile tools that can be used for a wide variety of purposes. Among the most common are:

- Isolating the main object from the background to adjust each of them independently.
- Separating the stars in an image to work specifically on them.
- Removing the stars from an image to work on a starless version.
- Modifying colours or characteristics selectively.
- Working on specific areas of the image.

There are many methods for creating and manipulating masks. Below we will explore the fundamentals and some techniques for creating custom masks tailored to our specific needs.

## Luminance masks
The most basic mask, and probably the most widely used, consists of extracting the luminance component of our image: *Image/Extract/Lightness(CIE L\*)*

![Colour image of the Tulip Nebula and its extracted luminance component in grayscale](../../../assets/articulos/mascares-a-pixinsight/extraccio-luminancia.jpg)

The immediate use is to tell the object apart from the background so that we can modify whichever one interests us. By inverting the mask we select one or the other, as in the following examples:

![Colour image of a nebula and its grayscale luminance mask](../../../assets/articulos/mascares-a-pixinsight/imatge-i-mascara-luminancia.jpg)

![Inverted luminance mask, with a light background and a dark nebula](../../../assets/articulos/mascares-a-pixinsight/mascara-luminancia-invertida.jpg)

This inverted mask would let us modify characteristics of the background.

Another example of a direct mask:

![Colour image of a red nebula, its luminance mask and the same mask inverted](../../../assets/articulos/mascares-a-pixinsight/mascara-directa-exemple.jpg)

As we said, black protects 100 % and white means total transparency.

We can darken these masks to taste by modifying the histogram with *HistogramTransformation* or by applying *CurvesTransformation*.

## Masks with ACDNR
Another way of obtaining a luminance mask is with the *Adaptive Contrast-Driven Noise Reduction* process, better known as *ACDNR*. It is a good tool for reducing noise in an image or for smoothing an image or a mask. It has the advantage that we can enable *Real-time Preview* and see how the image looks as we change it.

![ACDNR process with the Real-Time Preview window showing a luminance mask of a nebula](../../../assets/articulos/mascares-a-pixinsight/acdnr-real-time-preview.jpg)

But what we will use from this process here is the *Lightness Mask* section. We collapse the *ACDNR Filters* section and expand the *Lightness Mask* one.

We can easily create a mask using the real-time preview and adjust the midtones (*Midtones*), shadows (*Shadows*) and highlights (*Highlights*).

With the parameters shown in the figure we get a very high-contrast luminance mask; by moving the sliders for the three parameters we can change the result instantly.

![ACDNR Lightness Mask section with the Midtones, Shadows and Highlights values and the mask preview of M 51](../../../assets/articulos/mascares-a-pixinsight/acdnr-lightness-mask.jpg)

![The galaxy M 51 in colour and the high-contrast luminance mask obtained with ACDNR](../../../assets/articulos/mascares-a-pixinsight/m51-mascara-acdnr.jpg)

## Masks with RangeSelection
The *RangeSelection* process creates a grayscale image based on the active image, with adjustable upper and lower pixel value limits. First we define a range of valid pixel values, and then *RangeSelection* creates a new image in which the pixels of the target image that fall within that range are white and the pixels outside it are treated as black.

*RangeSelection* is used almost exclusively to create masks based on luminance or lightness.

The interface is simple, and it is essential to use *Real-Time Preview* to see the results as we move the sliders.

![RangeSelection process with its controls and the real-time preview of a galaxy mask](../../../assets/articulos/mascares-a-pixinsight/rangeselection-real-time-preview.jpg)

This process does not modify the active image; it creates a new image called *range_mask*.

![range_mask image generated by RangeSelection, with the galaxy dark on a light background](../../../assets/articulos/mascares-a-pixinsight/range-mask.jpg)

## Star masks with StarMask
The next most widely used masks are star masks. One way of generating them is with the process *Process/MaskGeneration/StarMask*

The usual application is to filter the stars and improve their colour; we can also "hide" them to work on the main object.

Starting from the luminance mask below:

![Luminance mask of a nebula surrounded by a star field](../../../assets/articulos/mascares-a-pixinsight/mascara-luminancia-partida-starmask.jpg)

We apply the StarMask process and get the image *star_mask*; then we apply the Binarize process to turn every pixel in the image into pure black (0) or pure white (1). This way we define the structure of each star perfectly; this is the image *star_mask_Binarize*.

![Star mask star_mask and its binarised version star_mask_Binarize, with the stars in pure white](../../../assets/articulos/mascares-a-pixinsight/star-mask-i-binarize.jpg)

We could now apply the Convolution process to smooth the edges; that way, when the mask is applied, the effect is much gentler.

Applied directly, it lets us work on the stars; if we apply *Invert* to *star_mask_Binarize*, we can work on the whole image except the stars.

![Inverted star_mask_Binarize mask, with the stars in black on a white background](../../../assets/articulos/mascares-a-pixinsight/star-mask-binarize-invertida.jpg)

## Masks with Starnet2/StarXTerminator
We start from our colour image and generate a first possible mask from its luminance component.

![Rosette Nebula in colour and its luminance component in grayscale](../../../assets/articulos/mascares-a-pixinsight/rosetta-color-i-luminancia.jpg)

We apply a star removal process such as *Starnet2* or *StarXTerminator* to the luminance image and get the *starless* image and the *stars* image.

![Starless luminance of the Rosette Nebula and the stars-only image](../../../assets/articulos/mascares-a-pixinsight/rosetta-starless-i-stars.jpg)

As in the previous example, we could apply *Binarize* and *Convolution* to create whatever star mask we want.

If we subtract the stars image from the *starless* image, we can create a mask with the empty star holes in black.

![Rosette Nebula mask obtained by subtracting stars from starless, with the star holes in black](../../../assets/articulos/mascares-a-pixinsight/rosetta-starless-menys-stars.jpg)

We have obtained three possible mask variants from our initial image by separating the stars.

## Masks with GAME
*GAME* is a PixInsight script that lets us generate circular, elliptical or point-based masks, or a combination of them, easily and very interactively. We open *Script/Utilities/GAME* and the following screen appears:

![GAME script window with two ellipses defined over an image and the mask type options on the left](../../../assets/articulos/mascares-a-pixinsight/game-pantalla-principal.jpg)

On the left-hand side we can add ellipsoids or custom curves using the multipoint option.

We can also choose the type of mask: luminance, gradient, binary, stars, etc.

As an example, we create two ellipses and select a gradient mask and a binary mask from the ellipses we have defined. We get:

![Binary mask with two white ellipses and gradient mask with the same ellipses blurred](../../../assets/articulos/mascares-a-pixinsight/game-mascares-binaria-i-gradient.jpg)

With the multipoint option we can generate masks that fit our needs.

![GAME script with a multipoint shape drawn around a galaxy](../../../assets/articulos/mascares-a-pixinsight/game-multipunt.jpg)

![Free-form mask generated with the GAME multipoint option](../../../assets/articulos/mascares-a-pixinsight/game-mascara-multipunt.jpg)

Using this method, and starting from the image of M 31 below, we will generate two masks with *GAME*. With the first we select the whole galaxy and with the second we select the core.

![Andromeda Galaxy M 31 in colour, the starting image for the GAME masks](../../../assets/articulos/mascares-a-pixinsight/m31-imatge-partida.jpg)

We get these two images:

![Elliptical mask of the whole galaxy M 31 and a smaller mask of its core](../../../assets/articulos/mascares-a-pixinsight/m31-mascares-galaxia-i-nucli.jpg)

If we only want to modify the ring of the galaxy, we can subtract the second image from the first with *PixelMath* and we get:

![Mask of the ring of M 31 with the core in black, the result of subtracting the two masks](../../../assets/articulos/mascares-a-pixinsight/m31-mascara-anell.jpg)

With these three images we can modify the whole galaxy or the core, or work on the ring while leaving the core untouched.

The edges of the masks can be blurred as much as we like by applying the *Convolution* process.

## Star masks using GAME + Starnet2/SXT
Let's now look at an example that combines the *GAME* script with the *Starnet2 or StarXTerminator (SXT)* process. The goal is to create a mask that lets us remove the stars inside our main object.

The first thing we do is apply *SXT* to the image of the Lagoon Nebula, M 8, to get a *starless* image and a *stars* image.

![M 8 split with StarXTerminator into a starless version and a stars-only version](../../../assets/articulos/mascares-a-pixinsight/m8-sxt-starless-i-stars.jpg)

Using the starless image as a reference, we apply *GAME* to build the approximate outline of M 8 with three ellipses:

![Starless image of M 8 with three GAME ellipses tracing its outline](../../../assets/articulos/mascares-a-pixinsight/m8-game-el-lipses.jpg)

we select a binary mask and then apply the Convolution process to smooth the edges as much as we like, and we get a first mask.

![Binary mask of the outline of M 8 and the same mask with its edges smoothed by Convolution](../../../assets/articulos/mascares-a-pixinsight/m8-mascara-binaria-i-convolucio.jpg)

It is worth mentioning that we would have got the same result by selecting a *Gradient Edge Mask* in the *GAME* script.

The next step is to use *PixelMath* to subtract the mask we have obtained from the *stars* image. The result is:

![Stars image with the M 8 area empty after subtracting the mask](../../../assets/articulos/mascares-a-pixinsight/m8-stars-menys-mascara.jpg)

If we now add these stars to the *starless* image, also with *PixelMath*, we get the image we wanted, with no stars over the main object.

![M 8 with the star field preserved and no stars over the nebula](../../../assets/articulos/mascares-a-pixinsight/m8-resultat-sense-estrelles.jpg)

For better results we should refine the outline of the binary mask and increase the shape parameter (*Shape*) in the convolution.

## Masks with ColorMask
Another very attractive option is to use masks based on a particular colour. This technique gives very good results in photographs where the colours are very clearly separated.

There are many scripts, but a simple one that works very well is *Script/Utilities/ColorMask_mod*

![ColorMask script window with the colour wheel, the preset colour buttons and the target image](../../../assets/articulos/mascares-a-pixinsight/colormask-script.jpg)

We can choose from six preset colours, but with *Start Hue* and *End Hue* we can select any range of the colour wheel.

As an example, we apply this script to the image of NGC 6995, popularly known as the Bat Nebula.

![Starless image of NGC 6995, the Bat Nebula, with red and cyan filaments](../../../assets/articulos/mascares-a-pixinsight/ngc6995-imatge-starless.jpg)

I took a starless image as the starting point for the script, because that way we get rid of the artefacts caused by leftover star colour.

The first image is obtained by selecting the filter for cyan.

![Cyan colour mask of NGC 6995 generated with ColorMask](../../../assets/articulos/mascares-a-pixinsight/ngc6995-mascara-cian.jpg)

The second corresponds to the filter for red.

![Red colour mask of NGC 6995 generated with ColorMask](../../../assets/articulos/mascares-a-pixinsight/ngc6995-mascara-vermell.jpg)

With these two masks we can intensify the colour we are interested in without contaminating the others.

The result of applying *CurvesSaturation* with the two filters separately to increase saturation and lightness *(CIE L\* component, lightness)* is as follows:

![NGC 6995 with the red and cyan filaments more saturated after applying the colour masks](../../../assets/articulos/mascares-a-pixinsight/ngc6995-resultat-curvessaturation.jpg)

## Masks with PixelMath
Since *PixelMath* acts on every pixel of an image, we can apply equations that modify pixel values according to a mathematical formula.

A useful formula for working with bands in an image is the following:

`iif(x() > D, 1 - (1 * (1 / x()) * D), $T)`, where *D* is a *Symbol* that acts as a variable we can adjust as we like. In our example we start with *D = 3300*.

If we write this formula in *PixelMath*:

![PixelMath window with the band formula and the symbol D defined](../../../assets/articulos/mascares-a-pixinsight/pixelmath-formula-franja.jpg)

We apply it to a black image and get the following:

![Mask with the left half black and a gradient towards white on the right, with D = 3300](../../../assets/articulos/mascares-a-pixinsight/pixelmath-franja-d3300.png)

If we increase the value of *Symbol D* to 5300, the lightest area shifts to the right.

![Mask with the light gradient shifted towards the right-hand edge, with D = 5300](../../../assets/articulos/mascares-a-pixinsight/pixelmath-franja-d5300.jpg)

This mask can be useful, for example, when we have images with a lighter vertical band caused by moonlight; we can work on it while protecting the rest of the photograph.

Another way of generating horizontal gradients is:

`x( )` — `w( )-x( )`

![Horizontal gradients generated with x() and with w()-x(), from black to white and from white to black](../../../assets/articulos/mascares-a-pixinsight/gradients-horitzontals.png)

and for vertical gradients:

`y( )` — `h( )-y( )`

![Vertical gradients generated with y() and with h()-y(), from black to white and from white to black](../../../assets/articulos/mascares-a-pixinsight/gradients-verticals.jpg)

Another useful formula if we want to apply a process to one corner of our images is the following:

`(1-2*(w()-X()))*(1-2*(h()-Y()))`, which, when applied to a black image, produces:

![PixelMath window with the corner formula](../../../assets/articulos/mascares-a-pixinsight/pixelmath-formula-cantonada.jpg)

![Gradient with a light top-left corner that darkens towards the bottom right](../../../assets/articulos/mascares-a-pixinsight/gradient-cantonada.jpg)

With the following equation:

`(1-2*(X()))*(1-2*(Y()))`

we get the image below.

![Gradient with a dark bottom-left corner and a light top-right corner](../../../assets/articulos/mascares-a-pixinsight/gradient-cantonada-oposada.jpg)

Other examples obtained by varying the coefficients of the previous formula:

`1-2*(X()))*(1-8*(Y()))` — `(1-6*(X()))*(1-1.5*(Y()))`

![Two diagonal gradients obtained by varying the coefficients of the corner formula](../../../assets/articulos/mascares-a-pixinsight/gradients-cantonada-variants.jpg)

These kinds of masks and their inverses give us another way of tackling contamination problems in our photographs.

## Masks used in scripts
Among the many scripts available there is an interesting package called *Toolbox*. It can be obtained from the repository [https://www.ideviceapps.de/PixInsight/Utilities/](https://www.ideviceapps.de/PixInsight/Utilities/); one of these scripts is used for colour processing.

This script is called *SelectiveColorCorrection*, and the reason for discussing it is that it uses masks to modify colour, and does so in a very intuitive way.

The main screen is:

![Main screen of the SelectiveColorCorrection script with the mask and colour controls on the left and a preview of a galaxy](../../../assets/articulos/mascares-a-pixinsight/selectivecolorcorrection-pantalla.jpg)

The script lets us modify the RGB colours, the complementary colours and the luminance, as well as the saturation and contrast of the active image.

The most interesting part is that it lets us apply a mask we have created ourselves or choose from the 13 preset masks it offers.

Of these, six are colour masks, two are saturation masks and four are signal level masks; the last one lets us import a mask we have created ourselves.

![SelectiveColorCorrection drop-down list with the preset masks and the Imported Mask option](../../../assets/articulos/mascares-a-pixinsight/selectivecolorcorrection-llista-mascares.jpg)

We can also adjust four parameters to configure the mask however we want.

![SelectiveColorCorrection Mask section with the Shadows, Highlights, Balance and Smoothness parameters and the Import Mask and Export Mask buttons](../../../assets/articulos/mascares-a-pixinsight/selectivecolorcorrection-parametres-mascara.jpg)

In addition, the mask can be exported and used outside this script.

---

With this option for generating our masks, we have reached the end of the journey.

I hope I have helped you understand masks in PixInsight better, so that you can now get the most out of such a powerful tool.

Until next time, friends. Clear skies!!
