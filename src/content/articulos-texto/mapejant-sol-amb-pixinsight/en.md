---
ruta: "mapping-the-sun-with-pixinsight"
---

In this article I explain the process I use to obtain an accurate representation of the Sun's active regions from the photographs I capture with a modest refractor and a dedicated camera.

The goal is to align our images with the true orientation of the Sun. To achieve this, I use a reference system that allows us to locate active regions (AR) precisely and unambiguously. Only then can we compare our solar photographs with the reference heliographic data published daily by the official bodies.

Below I detail the steps I have followed to reach our goal:

1. **Official references**

   I introduce the official bodies I use as a reference to obtain accurate solar data. These institutions provide information updated daily over the internet.

2. **Heliographic coordinate system**

   I review the three fundamental parameters on which the heliographic coordinate system is based. These parameters allow us to measure and determine precisely the true values of the active regions (AR) on the surface of the Sun.

3. **Drawing the coordinate grid**

   I set out the initial requirements for designing the coordinate grid, which will serve as the basis for making a template that can be applied in PixInsight.

4. **Applying the templates**

   I describe the process for combining the templates with our solar photographs. Although I detail how to use them in PixInsight, these templates are also compatible with other image-processing programs, such as Photoshop, GIMP or similar options.

## 1. Official references for ARs
The first reference I use is a chart that shows the ARs in H-alpha, and we can find it at:

[www.sidc.be/spaceweatherservices/applications/solarmap](https://www.sidc.be/spaceweatherservices/applications/solarmap/)

The sidc.be domain belongs to the Solar Influences Data Analysis Center (SIDC), which is part of the Royal Observatory of Belgium.

![SIDC solar map with the active regions marked on the solar disc in H-alpha](../../../assets/articulos/mapejant-sol-amb-pixinsight/sidc-solarmap-regions-actives.jpg)

This centre specialises in the analysis of solar data, including the observation of sunspots and phenomena related to space weather. It is also a Regional Warning Center (RWC) for space weather monitoring and forecasting within the international network of the International Space Environment Service (ISES).

In addition to the active regions, we can select the sunspot groups from the reference teams or institutions, such as SIDC/USET in Belgium and INAF/OACT in Italy, the plages (bright regions that appear in the photosphere), the expected ARs, etc.

To see the sunspots in white light, I usually check SOHO:

[soho.nascom.nasa.gov/sunspots](https://soho.nascom.nasa.gov/sunspots/)

![Sunspot group reference](../../../assets/articulos/mapejant-sol-amb-pixinsight/soho-taques-llum-blanca.jpg)

Occasionally, a reference may not match between the two systems. In those cases, when I need to check the calibration of my solar photographs, I consult:

[www.swpc.noaa.gov/products/solar-region-summary](https://www.swpc.noaa.gov/products/solar-region-summary)

which belongs to NOAA, the National Oceanic and Atmospheric Administration. Here we get a daily summary updated at 00:30 UTC. It is important to bear in mind that these data refer to the previous day, which can cause a significant lag relative to our captures.

![NOAA Space Weather Prediction Center Solar Region Summary page with the daily list of active regions](../../../assets/articulos/mapejant-sol-amb-pixinsight/noaa-solar-region-summary.png)

In fact, besides the information taken from reference books, the real inspiration for representing heliographic coordinates came from the magnificent representation by the Royal Observatory of Belgium that we saw earlier.

## 2. Heliographic coordinate system
> (1) Javier Ruiz Fernández (2018). El Sol. Editorial Marcombo. Ch. 10.

As we have already mentioned, we need a reference system in order to know which positions we are referring to.

Initially, we can consider a coordinate system similar to the Earth's, with two opposite poles, where the North pole (N) is at the top and equidistant from the centre of the solar sphere. When we say 'N up', we mean that the solar North pole lies north of the celestial equator.

We take East (E) as we do on Earth, but as if we were standing on the Sun; from our point of view it lies to the left.

![Solar sphere with the equator, a meridian and a point located by its longitude and latitude](../../../assets/articulos/mapejant-sol-amb-pixinsight/coordenades-heliografiques.png)

We define heliographic latitude as the angular distance of any point from the equator, measured N or S, from 0 to +90°/-90°. Any circle perpendicular to the equator is a meridian. Since the Sun is a gaseous body, we have no landmarks like those we have on Earth, so what we do is measure longitude from the prime meridian (2) (analogous to our Greenwich meridian), always in the direction of the Sun's rotation towards the West (W), from 0° to 360°.

We obtain the value for the prime meridian (2), just like the other two we will need (P and B₀), by consulting the ephemerides.

The Earth's axis is tilted +23.5° relative to the ecliptic and points towards Polaris; on the Sun, the axis is tilted 7.25° and points in a completely different direction.

For this reason, over the course of the year, as the Earth moves along its orbit, our perspective changes and we see the Sun's poles and equator shift position throughout the year.

The P angle is defined as the tilt of the solar axis relative to the direction of terrestrial North. It can reach a maximum value of 26.3°, positive towards E and negative towards W.

The B₀ angle is defined as the tilt of the plane of the solar equator, ranging from 0° to +/-7.25°. When B₀ is positive, the North pole is tilted towards us; when it is negative, the South pole is tilted towards us and the North pole lies in the hidden hemisphere.

![Diagrams of the B₀ angle, with the equator shifted ±7.25°, and of the P angle, with the axis rotated ±26.3° from north](../../../assets/articulos/mapejant-sol-amb-pixinsight/angles-p-b0.png)

Just as P and B₀ tell us how the coordinate grid is positioned on the solar disc, the angle we call L₀ tells us the position of the prime meridian (2).

Seen from the Sun's reference frame, and because of the way the prime meridian (2) was defined, L₀ varies from 0° to 360° in the solar clockwise direction from W to E; that is, L₀ increases as the Sun rotates.

When L₀=90° the prime meridian coincides with the East limb, and it coincides with the West limb when L₀=270°. When L₀=180°, the prime meridian coincides with the centre of the disc but on the hidden hemisphere.

When we look up L₀ in astronomy software such as Cartes du Ciel, we see that the numerical value decreases as the days go by, because it is calculated taking into account the relative Earth-Sun position.

P and B₀ depend on the position of the Earth in space and therefore repeat approximately the same values on the same dates.

To determine the position of an AR, we measure its longitude relative to the central meridian and then add or subtract that value to or from the value of L₀ for the prime meridian at that moment; this gives us the heliographic longitude.

The values of P, B₀ and L₀ are obtained by consulting the ephemerides with astronomy software. In my case I use Cartes du Ciel.

### Definitions
(2) In 1863, Richard Carrington defined the prime meridian as follows: the solar equator is inclined to the plane of the ecliptic, and the points where the two intersect are known as nodes. The node at which the equator rises above the ecliptic, following the direction of solar rotation, is called the ascending node, while its opposite is the descending node. The meridian that passed through the ascending node on 1 January 1854 at 12h UT is taken as the prime meridian. Although this definition may seem somewhat complex, it is not very important, since the ephemerides provide this information consistently.

![Solar sphere with the plane of the ecliptic, the equator and the prime meridian passing through the ascending node](../../../assets/articulos/mapejant-sol-amb-pixinsight/meridia-origen-carrington.png)

## 3. Drawing the coordinate grid
### 3.1 Designing the heliographic coordinate grid
We have seen that the B₀ parameter varies during the year from +7.25° to -7.25°. The variation is continuous, and to represent it with good accuracy we choose grids in 1° steps (Javier Ruiz 2018, 199); that is, we will need the following grids with B₀ values:

+7°, +6°, +5°, +4°, +3°, +2°, +1°, +0°, -1°, -2°, -3°, -4°, -5°, -6°, -7°

Each grid covers the following B₀ values:

| grid | values |
| --- | --- |
| B₀= +6 | +6.5 > B₀ ≥ +5.5 |
| B₀= +5 | +5.5 > B₀ ≥ +4.5 |
| B₀= +4 | +4.5 > B₀ ≥ +3.5 |
| B₀= +3 | +3.5 > B₀ ≥ +2.5 |
| B₀= +2 | +2.5 > B₀ ≥ +1.5 |
| B₀= +1 | +1.5 > B₀ ≥ +0.5 |
| B₀= +0 | +0.5 > B₀ ≥ -0.5 |

and likewise for negative values:

| grid | values |
| --- | --- |
| B₀= -1 | -0.5 > B₀ ≥ -1.5 |
| B₀= -2 | -1.5 > B₀ ≥ -2.5 |
| B₀= -3 | -2.5 > B₀ ≥ -3.5 |
| B₀= -4 | -3.5 > B₀ ≥ -4.5 |
| B₀= -5 | -4.5 > B₀ ≥ -5.5 |
| B₀= -6 | -5.5 > B₀ ≥ -6.5 |
| B₀= -7 | -6.5 > B₀ ≥ -7.5 |

We can see that each grid covers a range of 1°.

To avoid cluttering the grid with too many lines, we choose a spacing of 10° for the meridians and 15° for the parallels.

### 3.2 Drawing the basic grid
First of all, we consider doing the design with a 2D drawing program such as Inkscape, an open-source, freely distributed piece of software.

The grid for B₀= +0 will be the first one we design, because the plane of the solar equator has no offset; this happens around 6 June and 7 December. Starting from this template, we will shift the lines of the parallels 1° towards S each time to form the first 7, and do the same towards N for the last seven.

To account for variations in the P angle (variations of the polar axis), instead of moving our grid we will rotate the photo of our Sun by the number of degrees given by the P value, so that the N-S polar axis is always vertical.

Besides the fact that this seems logical, it also fits with the grids on our reference websites always being drawn with N up!!

With all of the above in mind, we draw our first grid for B₀=0, which looks like the attached diagram:

![Heliographic grid for B₀ = +0 with north up, east on the left and labelled parallels](../../../assets/articulos/mapejant-sol-amb-pixinsight/reixeta-b0-0.png)

As mentioned above, this grid will serve for values:

+0.5 > B₀ ≥ -0.5

We choose to use a grid with steps of 10° in longitude and 15° in latitude, so the parallels are spaced every 15° and the meridians every 10°.

The Z position of each parallel is given by: r⋅sin(15), r⋅sin(30), r⋅sin(45), r⋅sin(65), r⋅sin(75), and their respective radii are: r⋅cos(15), r⋅cos(30), r⋅cos(45), r⋅cos(65), r⋅cos(75)

With these data we can draw our base grid directly.

### 3.3 Drawing the different heliographic grids in 2D
As mentioned earlier, we are going to create one grid for each 1° change in the tilt of the equatorial plane.

Since we observe the solar disc orthogonally, we will see the central part of our parallels shifted according to the formula: d=r⋅sin(α), where r is the radius of our circle and α is the angle of each parallel, whose value will be increased or decreased depending on the template we have drawn.

Since the templates will be applied to a photographic image measured in pixels (px), from now on we switch to that unit.

To make this clearer, here is an example of the Z deviations for a template with a 1000 px radius and polar deviations from +1° to +7°:

If we place the equator, the 0º parallel, at z=1000, the attached table shows the positions of the different parallels for the template corresponding to B₀=0.

![Table of the absolute Z distance of each parallel, from 75° to -75°, for a template with a 1000 px radius](../../../assets/articulos/mapejant-sol-amb-pixinsight/taula-distancia-absoluta-z.png)

The relative deviations (+d) in pixels for each parallel as a function of the different B₀ values:

![Table of relative deviations in pixels for each parallel for B₀ values from +7 to +1](../../../assets/articulos/mapejant-sol-amb-pixinsight/taula-desviacions-relatives.png)

and the absolute positions of the templates as a function of the B₀ values:

![Table of absolute Z positions of each parallel for B₀ values from +7 to +1](../../../assets/articulos/mapejant-sol-amb-pixinsight/taula-posicions-absolutes.png)

All that remains is to add to these values the offset needed to centre the drawing in Z as required.

The values obtained correspond to the centre of each parallel; the curvature from the E and W ends (which stay fixed) has to be drawn by hand, using your own judgement.

For values from B₀ =-1 to B₀ =-7 the calculations are the same, but the increments go in the opposite direction.

The attached diagram is the finished template made with this method for B₀ =+7.

![Heliographic template drawn in 2D for B₀ = +7, with the parallels curving towards the south](../../../assets/articulos/mapejant-sol-amb-pixinsight/reixeta-2d-b0-mes7.png)

The result is acceptable, but we may introduce errors, especially in the polar regions. This is not critical, however, since we don't usually find ARs in those areas. That is where the largest error occurs, because we haven't actually 'rotated' the drawing.

For that reason, and because modifying all the parallels of the 15 templates, although fairly systematic, is tedious, I decided to create the templates with a 3D CAD program.

### 3.4 Drawing the different heliographic grids in 3D
I want to design a grid with the same characteristics as in the 2D section, but to make the job easier, I decided to create a master grid that I can rotate in 1° increments. This way I can obtain the 15 positions I need without having to retouch each parallel individually.

For the drawing I chose FreeCAD, a powerful, free, open-source program.

The steps to produce this set of templates can be summarised as follows:

**1. Draw the master template for B₀ =+0**

![Spherical master grid drawn in FreeCAD, front view](../../../assets/articulos/mapejant-sol-amb-pixinsight/freecad-reixeta-frontal.jpg)

![FreeCAD master grid seen from the pole, with the meridians converging at the centre](../../../assets/articulos/mapejant-sol-amb-pixinsight/freecad-reixeta-polar.jpg)

The final finish of the template has to be done in 2D, so the easiest way to go from 3D is to project onto the XZ or YZ plane, because the parallels were drawn in the XY plane.

However, the problem is that when we project after rotating the image, we see both the structure of the front face, which is the one we want, and that of the back face. This invalidates the result.

![Rotated 3D grid in FreeCAD with the lines of the front and back faces overlapping](../../../assets/articulos/mapejant-sol-amb-pixinsight/freecad-reixeta-girada.png)

**2. Clean up the drawing by removing the unwanted part**

Since we can perform Boolean subtraction operations, we remove everything in the negative X region (or negative Y region, depending on the projection plane chosen). The attached drawing shows the image for B₀=+0.

![Solid cube in FreeCAD covering the back half of the spherical grid so it can be subtracted](../../../assets/articulos/mapejant-sol-amb-pixinsight/freecad-resta-cub.jpg)

By subtracting the cube from the coordinate image, we obtain the part we want, which we can project without interference.

![Half spherical grid for B₀ = +0 left after the Boolean subtraction](../../../assets/articulos/mapejant-sol-amb-pixinsight/freecad-retall-b0-0.jpg)

The result of the subtraction for B₀ =-7 is as follows: what we have done is rotate the grid -7º about the X axis before applying the cut.

![Half spherical grid rotated -7° about the X axis after the Boolean subtraction](../../../assets/articulos/mapejant-sol-amb-pixinsight/freecad-retall-b0-menys7.jpg)

**3. Project the drawing in 2D and load it into Inkscape to bring it to the dimensions needed to add it to our photos.**

At this point we have to take into account the format of the photo we are going to apply the mask to.

We need the mask template to have the same dimensions as the photo, and the grid to be the same size as the Sun in our captures.

The equipment I use to photograph the Sun consists of a 70mm f13 achromatic refractor and the same camera I use for deep sky, the ASI 294MM, with a solar continuum filter.

This setup gives me a solar disc 1842px in diameter.

Over the year the Sun varies between 32.53 arcminutes at perihelion and 32.44 arcminutes at aphelion, so this small variation won't cause us any problems with the template size needed; in any case, we take the reference measurement at the end of March or the end of September to get an average value.

I always crop the photographs to 2700px x 2700px to leave room for the comments I add, so the template drawing must be 2700px x 2700px and the Sun grid must have a diameter of 1842 px.

These are the values we need to achieve with the 2D program.

## 4. Applying the templates with PixInsight
As usual, I use PixInsight to process the photographs, although I'm convinced that, by working with layers, you can achieve the same result with Photoshop, Gimp, etc,...

Let's go over the process I follow from capturing the initial data.

First of all, we adjust our telescope-camera setup so that the Sun drifts across our FOV from right to left, if we are not tracking an AR; this is essential so that when we later apply the rotation and the P adjustment we end up with North up.

I use the well-known Firecapture to record the Sun and then process it with AstroSurface. With the latter, I carry out the deconvolution (V-Cittert), the wavelet adjustment (Wavelets) and the sharpening (Sharpen).

That is usually enough and I then move on to PixI, where, if I need any touch-ups, I use the SolarToolbox process, perhaps to adjust contrast and for when I want to apply colour.

Inkscape exports files in *.svg format, which is compatible with PixI and can be imported directly.

To the *.fit file coming from AstroSurface I first apply:

```
/Image/Geometry/Rotate 180º
```

This "undoes" the vertical and horizontal flips produced optically by our setup, which, remember, is a refractor with the camera at prime focus.

The next thing we have to do is correct the P angle to place our photo with north (N) pointing up, by convention, as already explained.

I get these values of P, B₀ and L₀ from Cartes du Ciel (version 4.3).

![Cartes du Ciel Date/Time window with system time disabled and the recording time entered](../../../assets/articulos/mapejant-sol-amb-pixinsight/cartes-du-ciel-data-hora.jpg)

First we disable "Use system time (UT)" and enter the time at which we made the recording with Firecapture; we can use the one included by default in the file name, because it corresponds to the mid-point of our recording.

We apply the changes, confirm, and select the Sun object, which shows the following information:

![Sun information window in Cartes du Ciel with the ephemerides, including the position angle P, B₀ and L₀](../../../assets/articulos/mapejant-sol-amb-pixinsight/cartes-du-ciel-efemerides-sol.jpg)

We take the value of the position angle (P), which is 14.5, and apply it to our image with the DynamicCrop process.

We place the rotation centre at the centre of the Sun's image and click Execute; with this our Sun now has North vertical. The next step is to crop, also with DynamicCrop, to 2700x2700 to match the size we use in the template.

![Image of the Sun in PixInsight rotated with the DynamicCrop process according to the P angle](../../../assets/articulos/mapejant-sol-amb-pixinsight/dynamiccrop-rotacio-sol.jpg)

At the same time as we create our coordinate template in Inkscape, we create a template that I call the "text" template, which contains the B₀ value corresponding to each template (-7,...,0,....+7), the letter indicating east (E), the letter for north (N) and the labels for the parallels from 0° to 75°.

These are the three images we have so far: the Sun, the coordinate template and the text template:

![Image of the Sun with north up, cropped to 2700 × 2700 px in PixInsight](../../../assets/articulos/mapejant-sol-amb-pixinsight/sol-retallat-2700.jpg)

![Heliographic coordinate template for B₀ = +0 imported into PixInsight](../../../assets/articulos/mapejant-sol-amb-pixinsight/plantilla-coordenades.png)

![Text template on a black background with the B₀ value, the letters N and E and the parallel labels](../../../assets/articulos/mapejant-sol-amb-pixinsight/plantilla-text.png)

All of them the same size.

As on other occasions, we use the PixelMath process to apply them to our image. It is ideal for pixel-by-pixel operations.

The expression we use:

![PixelMath window with the expression that combines the image of the Sun and the templates](../../../assets/articulos/mapejant-sol-amb-pixinsight/pixelmath-expressio.png)

"sunspots" refers to our image of the Sun. "Plantilla_0_Inkscape" refers to the template we created in Inkscape with B₀=+0. "Plantilla_0_Texto_Inks" is the text template created in Inkscape for B₀=+0.

In the expression:

```
sunspots*Plantilla_0_Inkscape+Plantilla_0_Texto_Inks
```

the "*" sign between the first two operands may catch your eye, when we would probably expect a "+" because we want to "add" information from one image to another. That is because the "wires" of the template are black, i.e. value "0"; this means that if we added them to the surface of the Sun, which has a high value, say "0.8", the result would be "0.8" and we wouldn't see our grid.

That is why we have to multiply, so that the result is "0" for the pixels that coincide with our grid; in other words, we are painting the grid onto our Sun.

The third operand is applied with an addition, because the values of the letters are close to "1", so when we add them to the "0" values of the area outside the Sun, we "paint" our characters.

The fourth operand corresponds to my signature with my coordinates, and the fifth operand is the solar values we want to include, which are added because they are white letters on a black background. I haven't included these two templates.

The result of applying PixelMath with the first three templates is just what we wanted:

![Photograph of the Sun with the heliographic grid for B₀ = +0 and the labels overlaid](../../../assets/articulos/mapejant-sol-amb-pixinsight/resultat-reixeta-b0-0.jpg)

As a comparison, I have generated the images for B₀=+7 and B₀=-7 respectively. The comparison shows the maximum and minimum deviations that can occur at the extreme values of the pole's tilt.

![Photograph of the Sun with the heliographic grid for B₀ = +7](../../../assets/articulos/mapejant-sol-amb-pixinsight/resultat-b0-mes7.jpg)

![Photograph of the Sun with the heliographic grid for B₀ = -7](../../../assets/articulos/mapejant-sol-amb-pixinsight/resultat-b0-menys7.jpg)

In short, with this method we manage to align our solar photographs with the official heliographic references, which not only improves the accuracy of our work but also deepens our understanding of the behaviour of the Sun and its active regions.

Until next time, friends,

Clear skies!!
