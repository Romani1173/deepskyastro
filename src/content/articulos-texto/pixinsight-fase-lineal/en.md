---
ruta: "pixinsight-linear-phase"
---

## Getting started
Back in 2007 the Pleiades Astrophoto team released a program that has, over time, become one of the favourites of astrophotographers all over the world for processing their images; they named it PixInsight.

It was born in, and is still maintained from, the town of “Pobla de Vallbona”, Valencia, where Pleiades Astrophoto has its headquarters. The application is entirely in English and will stay that way, because its creators prefer to put their efforts into improving the software rather than into translation work. The forums generally follow the same approach.

Here we will use the English terminology used in PixI to avoid any confusion.

As a curiosity, the word “PixInsight” doesn't mean anything in particular, although people have tried to link it to various English words; its creators have explicitly clarified this point. For simplicity we will refer to it as “PixI”.

The version used at the time of writing this article is 1.8.9.

There are plenty of tutorials online that explain how to get started with PixI in a very thorough and didactic way, but the idea of this document is to lay out a specific workflow for the linear phase of our processing, up to the point where we stretch the image and turn our data non-linear; we'll see later what this “stretching” is all about.

Many of the comments you'll find here come from the curiosity some topics have sparked in me and from the doubts and questions that came up while learning from scratch; so they may help us find our way around this program which, by the way, has the bad reputation of having a slow learning curve that is hard to tackle. We'll see that this isn't the case.

## Refreshing some concepts
We assume a basic knowledge of the program, its interface and the general icons of the standard toolbars.

As a refresher, here is a screenshot to go over the general features of the start screen.

![PixInsight start screen with the menu bar, the process icon bars, an image of the Heart Nebula open and the Process Console at the bottom right](../../../assets/articulos/pixinsight-fase-lineal/pantalla-inicial.jpg)

The first row holds the drop-down menus containing all the commands we need; in short, the most commonly used options (but not the only ones):

- *FILE:* loading and saving files and projects
- *EDIT:* Ctrl+C; Ctrl+V and global preferences
- *VIEW:* toolbar configuration and some zoom modes
- *IMAGE:* image mode controls
- *PREVIEW:* control of the preview modes; very useful
- *MASK:* selection and control of masks; very useful
- *PROCESS:* lists all the processes grouped by family, plus the most needed option: `<All Processes>`; essential
- *SCRIPT:* from this menu we choose PixI's standard scripts and any we may add in the future; used a lot
- *WORKSPACE:* everything related to workspaces; their names, content, how to manage them, etc.; very useful
- *WINDOW:* for managing some of the program's windows
- *RESOURCES:* everything related to updates, tutorials, etc. Essential for controlling the loading and updating of scripts.

The next two rows are process icons, which are fully configurable and depend on our preferences for keeping the functions we use most at hand and in sight.

At the bottom of the screen we can see the file we're working on, a summary of the workspaces in use and those that already hold information. There is also information about the image coordinates under the cursor (0,0 is at the top left corner), the luminance-chrominance composition at the cursor position and the image size in pixels.

The dark window at the bottom right is the “Process Console”, which gives exhaustive information about everything the application processes.

### Types of “instructions”
PixI uses two types of “structures” that let us act on our Files (image files): Scripts and Processes.

The difference between them is that Scripts are programmed in JavaScript, whereas Processes are written in C++ and then compiled; for this reason, while a Script is running we can't use anything else, whereas with Processes we can do other tasks at the same time without closing them, and even have more than one open.

*Scripts* can be developed by third parties and added to the PixI package via the option: `/RESOURCES/Updates/Manage Repositories/…` Some of them are very useful and make our lives easier. One example is EZ Processing Suite; it will come up several more times in this article.

*Processes* are grouped into working families when we call them from the status bar, but if we go to: `PROCESS/All Processes/…` the full list of them will appear; at first this helps us find our way around the more than 100 different Processes(!) that PixI includes; no need to panic here, because we'll only be using a small fraction of them.

Before moving on to the workflow, a few things to keep in mind. Processes in PixI normally have a number of settings to customise them; some are obvious but most are not; even so, the default values usually give acceptable results.

To make adjusting them easier we use the “*Preview*” function, which consists of very easily defining small areas of the image; once selected, we can apply the process in question to them very quickly, step back and forth, and try the settings as many times as we like until we find the right ones.

### Applying processes
Finally, remember that processes can be applied in three different ways depending on their nature; the three ways correspond to the icons at the bottom left of the process window.

The triangle, *New Instance*, is dragged onto the image to apply the process. The square, *Apply (F5)*, applies the open process to the last active image in our workspace; just click the button. The circle, *Apply Global (F6)*, applies the process to the images it refers to, and we don't need to have the image open. Luckily, if we click the wrong option, given what was explained above, PixI will give us an error.

![ChannelCombination process window with the New Instance, Apply and Apply Global icons in the bottom left corner](../../../assets/articulos/pixinsight-fase-lineal/channelcombination-finestra.jpg)

Other processes use what is called a Dynamic Interface; for example, *DynamicCrop* requires the image it acts on to be open at all times.

These processes have two new buttons:

- ☑ *Execute* applies the process to the image we are interacting with
- ☒ *Cancel* cancels the process session and closes it

![DynamicCrop process window, a dynamic interface process, with the Execute and Cancel buttons at the bottom](../../../assets/articulos/pixinsight-fase-lineal/dynamiccrop-finestra.jpg)

A handy trick for saving processes with the settings we consider ideal, so we can use them again another time, is to “iconise” the process. This is done by dragging *New Instance* onto the workspace, which creates an icon that we can rename so it's easy to tell what it does. This way we can have several icons of the same process carrying out very different functions.

On top of that, we can save the set of icons separately and load them whenever we need them.

![PixInsight workspace with around thirty iconised processes on the right and the SpectrophotometricColorCalibration process expanded](../../../assets/articulos/pixinsight-fase-lineal/processos-iconitzats.jpg)

In the screenshot above we can see around thirty iconised processes; some are there simply for convenience and others with specific settings for each situation.

The process expanded as an example is SpectrophotometricColorCalibration, SPCC, which I save with the filter values, curves and references associated with my equipment; I have one for RGB and another for narrowband, so it's very easy to apply them when needed.

With this set of iconised processes we can carry out all the operations needed in the linear part. Note that not all of them have to be used; many are redundant and are not applied to the same image.

To fix ideas, remember that all processes can be accessed through the menu bar, as shown in the following screenshot:

![PixInsight PROCESS menu expanded with the list of all processes under the All Processes option](../../../assets/articulos/pixinsight-fase-lineal/menu-all-processes.jpg)

## Post-processing
To start post-processing we begin with the data obtained in pre-processing. That earlier phase is where we calibrated our images by applying the calibration frames and then stacked them to increase our signal-to-noise ratio (SNR).

Most of you have probably used DSS (Deep Sky Stacker); fewer of you WBPP (WeightedBatchPreprocessing) in PixI; either way, we start from a master file containing all our frames correctly stacked.

Here we will consider OSC (One Shot Color) cameras, both dedicated astro cameras and DSLRs, so we will have a single colour master file.

The workflow will follow this diagram:

![Linear phase workflow diagram: from pre-processing with DSS/WBPP through Cropping, Background Modelization, Background Neutralization, Color Calibration, Green Color Removal, Deconvolution, Linear Noise Reduction and Delinearization to the non-linear phase](../../../assets/articulos/pixinsight-fase-lineal/diagrama-fase-lineal-es.png)

With these steps we'll find ourselves at the gates of the non-linear phase with a perfectly prepared file.

The concept of linear and non-linear applied to processing our data means that in the linear phase all the transformations we make to our data are applied “linearly” to every pixel in our image.

In the non-linear phase this is no longer the case (step 8 onwards), and the processes we apply are, in principle, different.

The boundary is marked by the “stretch” of the image; it's called that because, as a result of this transformation, the histogram widens.

Let's get on with the linear phase processes.

## 1.- Cropping
We'll do this with the “DynamicCrop” process.

It lets us crop, scale and rotate at the same time, but the basic thing is to crop.

You'll find this process under: `/Process/Geometry/DynamicCrop` or directly from: `/Process/<All Processes>/`

The main purpose of this crop is first of all to remove the edge artefacts generated during stacking; especially if our lights were taken on both sides of the meridian.

It's also used to crop our image to the desired size so the final framing is the way we want it (this can also be done at the end of our processing).

We need an image window open for it to work, because it is a dynamic interface process.

We click “Reset” and see a change of colour in our image because a rectangle covering the whole image has been selected. We can then place the cursor on the edges and click and drag them to the desired position.

Once we have the crop we want, we click “Execute” ☑ and the crop will be applied to our image.

Sometimes we want to apply the same crop to several images (for example when working with LRGB); in that case, once the crop box has been moved on the reference image, we do a “*New Instance*” on each of the images to be cropped; finally “*Execute*” ☑ on the first one and close the process. All the images have been cropped exactly the same.

![DynamicCrop applied to a stacked image: the lighter box marks the area that will be kept and leaves out the black strip at the bottom](../../../assets/articulos/pixinsight-fase-lineal/dynamiccrop-retall.jpg)

In this screenshot you can see how with *DynamicCrop* we are removing the black strip at the bottom left over from stacking; the lighter box shows the area that remains after the crop. If this were our choice, besides removing the obvious defects, we are already thinking about the final crop.

Many fellow imagers prefer to crop at the end of the non-linear phase, but in my opinion, if you're clear about the crop with the final framing in mind, it isn't worth processing (time and memory) parts of the photo we're going to throw away later.

Another recommendation: every time we apply a process to our image, it's worth changing the image identifier so we can keep track of what we're doing to it.

Personally, I also save a copy each time following the same criterion. It uses up storage, but it lets us go back and reprocess from any point at any time.

If we started with a file called: `ImagenPrincipal`, after this process we would call it: `ImagenPrincipal_crop`

## 2.- Background Modelization
The second *Process* we're going to apply is modelling the background of our image, using ABE or DBE.

You can find them under: `/Process/BackgroundModelization/` or directly from: `/Process/<All Processes>/`

With this process we try to smooth out (or remove) the gradients present in our photo; those light-dark intensity differences across areas of the image.

We can choose to apply this process automatically with ABE (**A**utomatic**B**ackground**E**xtractor) or manually with DBE (**D**ynamic**B**ackground**E**xtraction).

The first option usually works very well with the default parameters and is applied instantly.

The DBE option, although it can give better results in some cases, for example when the Moon is present, will force us to do several iterations to achieve an acceptable result.

To see the results we're getting, the option that shows us the corrected background once we apply DBE is very useful. By comparing it with the previous one we can see which way our adjustment is heading.

![DynamicBackgroundExtraction process with the original image and, in front, the corrected background model it generates](../../../assets/articulos/pixinsight-fase-lineal/dbe-fons-corregit.jpg)

In the screenshot above we can see that in the “*Target Image Correction*” tab we have selected the “*subtraction*” option, which is correct in most cases. The “division” option would be suitable for correcting vignetting defects.

Remember that vignetting is the appearance of dark areas in one or all four corners of the photo, caused by misalignment of the optical axis in the first case or by a narrowing of the optical tube in the second. In general it isn't unusual for the corners to look somewhat darker, but only “somewhat” darker.

After applying this process we call our image: `ImagenPrincipal_crop_DBE`

## 3.- Background Neutralization
This process neutralises the background colour of the image.

It must be applied in the linear phase and after the gradients have been removed from the image.

The default parameters work correctly.

![BackgroundNeutralization process window with Reference image, the lower and upper limits, the working mode and the Region of Interest](../../../assets/articulos/pixinsight-fase-lineal/backgroundneutralization.jpg)

*Reference image* is the target image unless stated otherwise.

*Region of Interest* refers to the background area taken as the reference; the best option here is to create a *Preview* (Alt+N) containing a representative area of our image's background; a square area of 200 or 400 px would be enough.

After applying this process we call our image: `ImagenPrincipal_crop_DBE_BN`

## 4.- Color Calibration
This process calibrates the colour of the image using the white of multiple stars as a reference.

It is applied in the linear phase to images with uniform illumination, that is, with no gradients and a neutral background value.

![ColorCalibration process window with the White Reference, Structure Detection and Background Reference sections over the working image](../../../assets/articulos/pixinsight-fase-lineal/colorcalibration.jpg)

In *Reference image* you can leave the image the process will be applied to.

*Structure layers* can start at a value of 6.

*Noise layers* can be left at 2.

As so often in PixI, these values invite you to experiment until you reach the best compromise, but the ones given here work.

*Background Reference* needs more attention; *Reference Image* refers to the image the process will use as the reference for calculating the mean background value for each channel. The target image is usually used.

*Region of Interest* refers to the area taken as the reference; the best option here is to create a *Preview* (Alt+N) containing a representative area of our image's background; an area of 200x200 or 400x400 px would be enough.

There are processes that can provide a bit more precision or realism in colour calibration, such as PCC (*PhotometricColorCalibration*) or SPCC (*SpectrophotometricColorCalibration*), which use star catalogues as a reference along with information on the filters used, but we mention them here only as a curiosity.

After applying this process we call our image: `ImagenPrincipal_crop_DBE_BN_CC`

## 5.- Green Color Removal
As a result of the previous processes, a green colour may appear that doesn't exist in any object or star in the sky, except in some comets or planetary nebulae; that's why we want to remove it.

The SCNR process (*Subtractive Chromatic Noise Reduction*) is simple: we just select *Green* in *Color to remove* and do a *New Instance* on the image to be processed, or else *Apply (F5)*.

After applying this process we call our image: `ImagenPrincipal_crop_DBE_BN_CC_SCNR`

## 6.- Deconvolution
This stage of the process, which we call Deconvolution, is the first one that requires applying more than one process and a certain amount of experience. It's a stage we could skip in our first attempts at processing without the world coming to an end. In fact, it's sometimes advisable to do so if our images have a poor S/N (signal-to-noise) ratio. We can also say that deconvolution is less important if our optics have focal lengths below 700mm.

The main aim of deconvolution is to reverse the distortion that our optics and the atmosphere itself introduce into our lights. The result is improved definition, although it isn't a tool for that purpose.

The way to measure the distortion in our image is with the PSF (*Point Spread Function*), which defines the shape of the distortion applied, for example, to our stars. To find the value of this function there is the *DynamicPSF* process, but it isn't easy to use. We have another solution, which is to use a script from EZ Processing Suite.

At this point we need to open a parenthesis to see how we can add third-party applications to our PixI that integrate perfectly into the program.

## Third-party scripts
EZ Processing Suite is a set of six very useful free scripts (especially EZ Decon and EZ Soft Stretch) that we can download from:

[https://darkarchon.internet-box.ch:8443/](https://darkarchon.internet-box.ch:8443/)

Once we open the page we see the figure below where, as well as asking us to buy him a beer or two 😊 (he deserves it), he explains how to load the suite into PixI.

![EZ Processing Suite download web page with the repository URL, the instructions for adding it to PixInsight and a humorous poster for the suite](../../../assets/articulos/pixinsight-fase-lineal/ez-processing-suite-web-es.jpg)

> *“Add this URL in PixInsight under "Resources -> Updates -> Manage Repositories". Always keep the EZ Processing Suite scripts up to date.”*

In this simple way the six EZ Processing Suite applications are added to our program, and every time we open PixI it checks the page for new updates.

This system for adding external repositories is extremely useful for any recurring update.

### Back to deconvolution…
We'll now describe the procedure for applying deconvolution; for the example we start from an image we call: **ImagenInicial**

1. We create a model of the shape of the stars in our image

We open: `/script/EZ Processing Suite/EZ Decon`

And the following window opens:

![EZ Decon script window with the Deconvolution tab and the option to generate the PSF](../../../assets/articulos/pixinsight-fase-lineal/ez-decon-psf-es.jpg)

Note that although this script can carry out a complete deconvolution, here we'll only use it to calculate the PSF so we can add it to our *Deconvolution* process.

We select the *Deconvolution* tab and choose: `/Deconvolution/Generate PSF`

We'll get the file: **\_ez_PSF_Nombrefichero**, which contains our PSF.

2. Creating a star mask to apply to the process's “*Local deringing*”

We use the *StarNet2* process to generate a star mask, ticking:

- *Create starmask:* ON
- *Linear Data:* ON

We apply *New Instance* ----> **ImagenInicial_clone**

We apply Convolution with StdDev = 4.5 ----> **Local Supportimage**

3. Now we apply *Deconvolution* with the images generated above

![Deconvolution process window with the external PSF, the Regularized Richardson-Lucy algorithm, Deringing and Wavelet Regularization configured](../../../assets/articulos/pixinsight-fase-lineal/deconvolution-proces.jpg)

Before running deconvolution on the whole image, it's a good idea to create a preview that can be processed quickly so we can check the results before deciding to apply it to the whole image.

As shown in the figure above, we load the generated files into the *Deconvolution* process:

- `/External PSF/View Identifier/_ez_PSF_Nombrefichero`
- `/Algorithm/Algorithm/Regularized Richardson-Lucy`
- `/Algorithm/Iterations/10`
- `/Algorithm/Target/RGB components`

As a starting point, the *Deringing* values are those shown in the image above.

The *Wavelet Regularization* values are also as shown.

We apply the changes to the preview and, when we're happy with the result, we do a *New Instance* on **ImagenInicial**.

At the end of the Deconvolution process the stars should have no halos and the image should be clean; if that's not the case, we Undo and keep adjusting.

It's worth stressing that if at some point we decide to skip deconvolution because we're not getting satisfactory results, nothing serious would happen to our image.

After applying this process we call our image: `ImagenPrincipal_crop_DBE_BN_CC_SCNR_decon`

## 7.- Linear Noise Reduction
For noise reduction we'll use the MLT process (*MultiscaleLinearTransform*). Here we again insist on how useful it is to use previews to monitor the adjustments we're making; firstly because of the time saved in seeing the results, and secondly because of the Undo/Redo Preview tool, which makes it tremendously easier to tell whether we're getting the right results. To give a rough idea of what MLT is, we can think of it as a process that decomposes an image into different scales of its structure and lets us apply mathematical operations to each of them.

The small scales hold the fine details of the image, and that's where we find most of the noise.

The large scales hold the information on the large features of the image, in other words, the shapes rather than the details

The beauty of it is that MLT lets us apply different processes to each scale separately. We can therefore attack the noise in the smallest-scale structures and leave the large-scale details untouched.

Mastering these processes is no easy task, at least for yours truly, but it's easy to keep MLT iconised with some base parameters and use it when needed.

![MultiscaleLinearTransform process window with six layers and noise reduction enabled on the small scales](../../../assets/articulos/pixinsight-fase-lineal/mlt-reduccio-soroll.jpg)

The screenshot above can be a good starting point for noise reduction.

Bear in mind that in this process we could already start thinking about the need to use masks to choose whether we attack the background noise, the noise on the object itself, or both.

As with other processes, there are more advanced alternatives for noise reduction, some of them paid, but here we're at the beginning of post-processing and there's no need for more.

After applying this process we call our image: `ImagenPrincipal_crop_DBE_BN_CC_SCNR_decon_MLT`

## 8.- Stretch
With our image now balanced and with a first round of noise reduction, we can do the Stretch to make it non-linear.

Here we have three ways to stretch (without using more complicated processes):

- a. The classic STF + HT
- b. MaskedStretch
- c. EZ Soft Stretch (now available to us since adding EZ Processing Suite)

### a.- STF + HT
This is the standard procedure we all learned first.

We open STF (*ScreenTransferFunction*) with our target image open,

1. We click *Reset*
2. We click *Track View*
3. We click *Unlink RGB Channels*
4. We click *Auto Stretch*

![Image with the STF Auto Stretch applied and, on the right, the HistogramTransformation window with the image histogram](../../../assets/articulos/pixinsight-fase-lineal/stf-ht.jpg)

With this our image has a light Auto Stretch; we then open HT (*HistogramTransformation*)

1. We click *Reset*
2. We select the working image in HT
3. We drag *New Instance* onto the grey bar at the bottom of the HT window
4. We do a *New Instance* of HT on the working image

The screen goes white and we need to click Reset in STF. The main image reappears and it is now stretched; from now on this image no longer darkens when we click *Reset Screen Transfer Functions*. We can then fine-tune it to our liking with HT:

### b.- MaskedStretch
This process starts to work the CPU somewhat harder than the previous ones, which is why it's important to work with previews.

![MaskedStretch process window over the working image, with a preview for the background value](../../../assets/articulos/pixinsight-fase-lineal/maskedstretch.jpg)

We test with several previews of different areas to see the result across the whole image.

We mustn't forget to select a preview for the background value.

### c.- EZ Soft Stretch
This script makes stretching images much easier. It has a *Stretch Preview* area that gives an exact idea of how the adjustment you're making is affecting the image. It's a great help.

![EZ Soft Stretch script with its histogram and the Stretch Preview of the image](../../../assets/articulos/pixinsight-fase-lineal/ez-soft-stretch.jpg)

When everything is the way we want, we click *Run EZ Soft Stretch* and our image is stretched. That covers the three methods proposed.

Sometimes, if you use more than one of these processes, you may not know which one to choose as the final one; perhaps one is too bright, another shows the brightest parts better, or shows more detail.

In these cases it can help to blend them with *PixelMath*. You can add two images at 50% each, or do a blend: `(ImagenHT*0.75+0.25*ImagenMStretch)` or any other combination; there's almost no limit with *PixelMath*

After applying this process, let's say EZ Soft Stretch, we call our image: `ImagenPrincipal_crop_DBE_BN_CC_SCNR_decon_MLT_EZstretch`

## Non-linear phase processing
The aim of this piece was to explain the linear phase of post-processing, but I'd just like to present a block diagram for the non-linear phase.

Not without first pointing out that, whereas in the linear phase you can define a workflow that won't vary much from one person to another, in the non-linear phase there are many, very varied alternatives, with results that can be very similar but also very different.

A workflow that will lead us to good results could be:

![Non-linear phase workflow diagram, steps 9 to 18: contrast, noise reduction, high dynamic range, MLT sharpening, morphological transformation, StarNet2, curves, saturation and PixelMath](../../../assets/articulos/pixinsight-fase-lineal/diagrama-fase-no-lineal-es.png)

Until next time, friends,

Clear skies!!
