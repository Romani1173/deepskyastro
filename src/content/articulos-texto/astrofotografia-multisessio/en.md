---
ruta: "multi-session-astrophotography"
---

One of the most important aspects of our astrophotography sessions is getting good frames. However, once we reach the quality we are after, we also need to capture images for as long as possible.

Because we depend on a number of external factors, it is easy for more time than we would like to pass between two sessions. In addition, the part of the sky we can photograph keeps changing throughout the year, so one or even several seasons may go by before we can carry on photographing a particular object.

Once some time has passed, and because we have kept using our computers and reorganizing their drives, it can be very difficult —if not impossible— to pick up the processing of an object where we left off.

Faced with a situation like this, there is only one way to avoid disaster: having an established procedure and working methodically and in an orderly way.

As a reference I will use programs such as NINA and PixInsight, although the criteria I will explain can also be applied to other programs.

Having a procedure means always labelling files in the same way and storing them following a consistent structure for each working session.

## Organizing a project folder
For each astrophotography session I use the following folder structure:

```text
\Objeto_XXXX
    \BIAS
    \DARK
    \DARKFLAT
    \FLAT
    \LIGHT
```

### What each folder contains
**LIGHT:** exposures of the astronomical object. These are the images that contain the signal we want to keep and that we will eventually integrate.

**FLAT:** exposures of a uniform light source that correct vignetting, dust motes and other illumination variations in the optical train. They must be taken without changing the camera orientation, the focus or the position of the optical elements.

**DARK:** exposures taken with the sensor receiving no light. They record the thermal signal, the electronic pattern and possible effects such as amp glow. To reuse them, at the very least the exposure, temperature, gain, offset, binning and readout mode must match.

**DARK FLAT:** darks with the same exposure time and the same electronic parameters as the flats. They are used to remove the dark signal and the read component from the flats.

**BIAS:** an exposure taken with the shortest possible duration and no light reaching the sensor, intended to characterize the read signal. Whether to use bias frames or replace them with dark flats depends on the camera's behaviour and the calibration workflow chosen.

In each session we will add new files to, at the very least, the `\DARKFLAT`, `\FLAT` and `\LIGHT` folders, and perhaps also to `\BIAS` if we use this type of file. With my equipment I use dark flats instead of bias frames because they suit my camera's behaviour better. This choice should be adapted to the characteristics of each sensor and to the calibration procedure used.

I do not add new files to `\DARK` after each session because you normally need between 30 and 40 frames with the same exposure, gain, offset, binning, temperature and readout mode as the lights. For this reason I use a library of darks or, preferably, of master darks —the master files that result from integrating the dark frames—, which I renew periodically and whenever any of these conditions change.

Later on we will see why I keep this folder within the standard structure.

Based on what we have discussed, after a session we will have:

```text
\Objeto_XXXX
    \BIAS
    \DARK
    \DARKFLAT
        30 files per filter
    \FLAT
        30 files per filter
    \LIGHT
        All the lights from the session
```

Let's do some calculations to understand the next step.

If we take 40 photographs with a colour camera (OSC), at the end of the session we will have:

```text
\Objeto_XXXX
    \BIAS
    \DARK
    \DARKFLAT
        30 files
    \FLAT
        30 files
    \LIGHT
        40 files
```

That makes a total of 100 files.

Note: In this text, OSC stands for One Shot Color, i.e. a colour camera; MM, a mono camera; and LRGB refers to the luminance, red, green and blue filters. Later on, SHO will refer to ionized sulphur (SII), hydrogen alpha (Ha) and doubly ionized oxygen (OIII).

If we use a mono camera (MM) with a typical L, R, G and B setup, and also take 40 frames in total, we will have:

```text
\Archivos_NINA
    \BIAS
    \DARK
    \DARKFLAT
        120 files
    \FLAT
        120 files
    \LIGHT
        40 files
```

The result will be a total of 280 files. If we added an Ha filter and kept the total at 40 lights, we would add another 30 flats and 30 dark flats, reaching 340 files. And that is without counting the MasterBias and MasterDark files.

With this volume of data, the following day I use Weighted Batch Preprocessing (WBPP), PixInsight's batch preprocessing script, to integrate the flats and dark flats separately and generate their respective master files. With my equipment, this process usually takes less than ten minutes.

This way, we get a single master flat file and a single master dark flat per filter and session.

Once the masters have been generated and checked, and after making a backup, we can move the original calibration files to secondary storage. Keeping them lets us regenerate the masters in the future with different parameters or with a later version of the software.

The capture directory may well be on a mini PC mounted on the mount. In that case, it is advisable to free up space after each session, but only once the original files have been copied to and verified on another medium. If the available space forces us to delete them permanently, we should keep at least the checked masters and the metadata needed to identify how they were generated.

For each object I create a directory with the same structure used during data capture and keep it permanently. As an example, for an object photographed in SHO I would use:

```text
\M20_Trifida
    \BIAS
        MasterBias
    \DARK
        MasterDark
    \DARKFLAT
        MasterDarkFlat_Ha_sesion_1
        MasterDarkFlat_Ha_sesion_2
        MasterDarkFlat_Ha_sesion_3
        MasterDarkFlat_OIII_sesion_1
        MasterDarkFlat_OIII_sesion_2
        MasterDarkFlat_OIII_sesion_3
        MasterDarkFlat_SII_sesion_1
        MasterDarkFlat_SII_sesion_2
        MasterDarkFlat_SII_sesion_3
    \FLAT
        MasterFlat_Ha_sesion_1
        MasterFlat_Ha_sesion_2
        MasterFlat_Ha_sesion_3
        MasterFlat_OIII_sesion_1
        MasterFlat_OIII_sesion_2
        MasterFlat_OIII_sesion_3
        MasterFlat_SII_sesion_1
        MasterFlat_SII_sesion_2
        MasterFlat_SII_sesion_3
    \LIGHT
        12 Ha files, session 1
        12 Ha files, session 2
        12 Ha files, session 3
        12 OIII files, session 1
        12 OIII files, session 2
        12 OIII files, session 3
        12 SII files, session 1
        12 SII files, session 2
        12 SII files, session 3
```

At this point we have not yet applied the calibration files or stacked our lights.

In the example shown we have 20 calibration files (masters):

1 + 1 + 9 + 9 = 20

We also have:

12 × 9 = 108 lights

That makes a total of 128 files.

We are assuming 12 files per filter and session. With three filters and 300-second exposures, each session contains 36 lights: 12 × 3 × 300 s = 10,800 s, that is, three hours of total integration —one hour per filter—.

If we did not use the system described and kept the MasterBias and MasterDark, but also all the original flats and dark flats from the three sessions, we would have:

1 + 1 + (9 × 30) + (9 × 30) = 542 calibration files

To these we would have to add the 108 lights, giving a total of 650 files.

Therefore:

650 ÷ 128 = 5.08

In other words, we would have roughly five times as many files.

Now let's see how much storage space we can save.

With my equipment, always working in bin 1, the approximate sizes are as follows:

- A master dark, master flat or master dark flat takes up about 374 MB.
- A light file takes up about 93.6 MB.

Applying these values to the previous example, the M20_Trifida directory would take up, using masters:

20 × 374 MB + 108 × 93.6 MB ≈ 17.2 GiB

If we kept all the original calibration files from each session:

542 × 93.6 MB + 108 × 93.6 MB ≈ 59.4 GiB

Therefore:

59.4 ÷ 17.2 = 3.45

This means using roughly 3.45 times more storage space. These calculations use the binary conversion, so the correct unit is GiB (1GiB=1024MB).

If we use backup drives to move data from one computer to another, these volumes of information are very significant, especially because of the time needed to carry out the transfers.

Having looked at this, let's reorganize our data for greater clarity:

```text
\M20_Trifida
    \BIAS
        MasterBias
    \DARK
        MasterDark
    \DARKFLAT
        SESSION_1
            MasterDarkFlat_Ha_sesión_1
            MasterDarkFlat_OIII_sesión_1
            MasterDarkFlat_SII_sesión_1
        SESSION_2
            MasterDarkFlat_Ha_sesión_2
            MasterDarkFlat_OIII_sesión_2
            MasterDarkFlat_SII_sesión_2
        SESSION_3
            MasterDarkFlat_Ha_sesión_3
            MasterDarkFlat_OIII_sesión_3
            MasterDarkFlat_SII_sesión_3
    \FLAT
        SESSION_1
            MasterFlat_Ha_sesión_1
            MasterFlat_OIII_sesión_1
            MasterFlat_SII_sesión_1
        SESSION_2
            MasterFlat_Ha_sesión_2
            MasterFlat_OIII_sesión_2
            MasterFlat_SII_sesión_2
        SESSION_3
            MasterFlat_Ha_sesión_3
            MasterFlat_OIII_sesión_3
            MasterFlat_SII_sesión_3
    \LIGHT
        SESSION_1
            12 Ha files, session 1
            12 OIII files, session 1
            12 SII files, session 1
        SESSION_2
            12 Ha files, session 2
            12 OIII files, session 2
            12 SII files, session 2
        SESSION_3
            12 Ha files, session 3
            12 OIII files, session 3
            12 SII files, session 3
```

This makes the data much easier to trace, especially when a long time has passed between sessions —sometimes even several years—.

## Getting organized right from capture
When we see a file name, we should be able to identify the data we care about straight away.

The information we include in the name is somewhat subjective and depends on each person's preferences and experience.

At first we may be tempted to include all kinds of information. However, when programs process the files and move them between different folders and subfolders —temporary or final—, the full path can exceed the limit allowed by the system or the application. When this happens, the program may stop working. It has happened to me.

As a practical recommendation, although these are not absolute maximum limits, it is a good idea to:

- Keep file names under 100 characters.
- Keep the full path under 240 characters.
- Use only letters, numbers, hyphens and underscores.

In NINA we have a large number of parameters that we can include automatically when naming each new frame.

![NINA file name pattern settings, showing the list of available variables and a preview of the resulting file name](../../../assets/articulos/astrofotografia-multisessio/nina-patro-nom-fitxer.jpg)

The text enclosed in double dollar signs consists of variables or tokens: NINA automatically replaces them with the actual value for each exposure. They are not literally part of the final file name.

There are many patterns for naming our light frames from the moment of capture and so make them easier to track later on. In my case I use the following:

### `$$IMAGETYPE$$`
Indicates the image type and the folder in which it will be stored: LIGHT, FLAT, etc. In the preview in the screenshot it is a LIGHT.

### `$$TARGETNAME$$`
Inserts the name we have given to the object being photographed. In the example it is M33.

### `$$FILTER$$`
Indicates the filter used. In the example it shows L, for luminance.

### `$$BINNING$$`
Indicates the binning used. In the example it is bin 1 or 1×1.

### `$$EXPOSURETIME$$`
Indicates the exposure time. In the example it is 10.21 s.

### `$$HFR$$`
Includes the HFR value calculated by NINA for the image.

HFR —Half Flux Radius— is a numerical measure related to the apparent size of the stars and is a very useful reference for assessing focus and the relative quality of frames taken with the same equipment.

It measures the radius, in pixels, from the centre of a star to the point that contains half of its total luminous flux.

### `$$GAIN$$`
Indicates the gain used during the exposure.

### `$$DATEMINUS12$$`
Inserts the capture date minus twelve hours.

This parameter is very important because our session will probably run past midnight. By subtracting twelve hours, all the photographs from the same night are labelled with the same relative date.

For sorting purposes, this is essential to correctly tell apart different sessions carried out on consecutive nights.

### `$$FRAMENR$$`
This is the consecutive sequence number of the exposure taken.

So, when we look at the following name:

```text
Light\Sh2-114_Halfa_1x1_300.00s_HFR3.64_125g_2026-07-04_0118
```

we can immediately tell that it is exposure number 118, taken during the session of 4 July 2026, of the object Sh2-114 —the Flying Dragon Nebula—, captured with an H-alpha filter, in bin 1, with a 300-second exposure, a gain of 125 and an HFR of 3.64.

All this information fits in just 60 characters, counting the `Light\` folder.

The HFR value is particularly useful for comparing exposures taken with the same equipment under similar conditions. It should not be used as the sole selection criterion, since tracking, sky background, clouds and other factors also play a part.

The different sessions, together with all their associated folders, are stored using an ordering that refers to SESSION. This way we stay consistent with the filtering that WBPP later performs in PixInsight.

> Important: creating a folder called SESSION_1 or writing SESSION in the file name does not, on its own, guarantee that WBPP will be able to group it. WBPP must find the SESSION keyword and its value in the metadata it reads. Before running the process, check that the SESSION column is correctly filled in for the lights, flats and masters involved.

The file structure of the sessions I did on M81+M82 looks like the one shown in the attached image.

![M81_M82 project folder with Darkflats, Darks, Flats and Lights subfolders for each session date, plus Masters and Procesado](../../../assets/articulos/astrofotografia-multisessio/carpetes-sessions-m81-m82.jpg)

When we expand the calibration file folders, we get the following view:

![M81_M82 calibration folders expanded, with each date's masters named by filter and session, next to the WBPP Calibration tab](../../../assets/articulos/astrofotografia-multisessio/carpetes-correccio-desplegades.jpg)

Although the master darks come from a library and the same file is valid for different filters when exposure, temperature, gain, offset, binning and readout mode match, in my workflow I usually duplicate them and label one copy for each filter and session.

This duplication is not a physical requirement of calibration, but a personal organizational convention I use to simplify automatic assignment in complex projects.

With this naming scheme, WBPP consistently identifies the groups defined by FILTER and SESSION. That said, a shared, correctly identified dark library can also be used, avoiding duplicate files.

I therefore recommend seeing this procedure as a practical solution within my own archiving system, and not as a general requirement of WBPP.

As we will see next, the two key fields for organizing this workflow are FILTER and SESSION; thanks to them we can logically separate calibration by filter and by session.

In WBPP, dark flats are added as short-exposure darks. The program distinguishes them from the darks for the lights by their exposure time and uses them to calibrate the flats when it finds a suitable match.

## Loading the data into WBPP
Let's now take this same M81+M82 example over three sessions: 04/03/2024, 05/03/2024 and 11/04/2024.

The files have been saved following the standard structure described above.

When we launch WBPP and select the M81_M82 directory, we get the following result:

![WBPP Calibration tab with the M81+M82 master darks, master flats and lights grouped by filter and session, all with OK status](../../../assets/articulos/astrofotografia-multisessio/wbpp-calibration-amb-session.jpg)

All the files have been loaded automatically. In the Calibration section we can check that the lights show OK status and have their corresponding darks and flats assigned. The OK status confirms that WBPP has found a compatible combination; on its own it does not guarantee that the masters are suitable or free of defects, so it is always worth reviewing the assignments.

The Post-Calibration section looks like this:

![WBPP Post-Calibration tab with one group of lights per filter and the integration time for each](../../../assets/articulos/astrofotografia-multisessio/wbpp-post-calibration.jpg)

In Grouping Keywords we have selected grouping by filter and by capture session:

![WBPP Grouping Keywords section with the FILTER and SESSION keywords ticked in the Pre column](../../../assets/articulos/astrofotografia-multisessio/wbpp-grouping-keywords.jpg)

In Pre-Calibration, the order shown means that files are grouped first by the filter used and, within each filter, by working session. This separation lets us apply the corresponding flats to each group.

The Pre checkbox is used to separate the groups during calibration. If we want to end up with a single integration per filter combining all the nights, SESSION must not be kept as a grouping criterion in Post-Calibration. Otherwise, WBPP may produce a separate integration for each session.

If we do not select the SESSION keyword, the result shown in Post-Calibration would look the same. However, the contents of Calibration would change:

![WBPP Calibration tab without the SESSION keyword: darks, flats and lights are grouped by filter only](../../../assets/articulos/astrofotografia-multisessio/wbpp-calibration-sense-session.jpg)

Let's look at both configurations in more detail:

![Close-up of flats and lights in WBPP without SESSION: a single group per filter, with no distinction between dates](../../../assets/articulos/astrofotografia-multisessio/wbpp-flats-lights-sense-session.jpg)

As we can see, if we leave out SESSION, WBPP no longer distinguishes the flats from the different dates and may use a master flat from another session for a group. The darks, on the other hand, can come from a shared library as long as all their capture parameters match.

That is not what we want for the flats. We need the lights from each session to be calibrated with the flats taken for the specific state of the optical train on that date.

![Close-up of flats and lights in WBPP with SESSION: each filter is split by session date with its corresponding master flat](../../../assets/articulos/astrofotografia-multisessio/wbpp-flats-lights-amb-session.jpg)

That is why we add the SESSION keyword in Pre-Calibration, under Grouping Keywords.

Comparing the two images, we can clearly see this difference.

Some masters may share the same exposure time without being interchangeable. The flats from each session record the specific state of the optical train: dust motes, shadows, vignetting, camera rotation and any changes relative to previous sessions. The dark flats must match the exposure and electronic parameters of those flats; they do not depend on dust motes or on the filter.

## Conclusions
A stable naming scheme, a consistent folder structure and reliable metadata make it possible to resume multi-session projects even after months or years.

The SESSION keyword is especially useful for matching the flats to the state of the optical train on each night, while the darks can be managed through a shared library when their capture parameters match.

Once the master flats and master dark flats have been generated and checked, and after keeping at least two verified backups, the original files used to create them can be deleted. This considerably reduces the space used without compromising the project's future calibration.

To ensure traceability, the masters must keep their metadata and be clearly identified by filter, session and capture parameters.

---

That's all on sorting and archiving multi-session astronomical images

Until next time,

Clear skies!!
