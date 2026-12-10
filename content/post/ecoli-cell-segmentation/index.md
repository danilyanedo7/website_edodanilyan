---
title: "I was too lazy to count my bacteria, so I automated it"
subtitle: "E. coli cell segmentation for a whole folder of images, with one command"
summary: "My small Python tool segments a whole folder of E. coli images at once and saves the length, width, and area of every cell as a CSV."
authors: [admin]
tags: [research, microbiology, microscopy, image analysis]
categories: []
date: 2026-12-10T00:00:00+01:00
lastmod: 2026-12-10T00:00:00+01:00
featured: false
draft: false
highlight: true

seo:
  title: "E. coli cell segmentation: batch measure rod-shaped bacteria"

image:
  caption: "The same E. coli cells before and after segmentation."
  focal_point: ""
  preview_only: true

projects: []
---

I like automation, and I was too lazy to count and measure the bacteria in my microscopy images one by one. So I wrote a small Python tool for *E. coli* cell segmentation. It draws an outline around every cell, measures the length, width, and area, and goes through a whole folder of images by itself. You can get it on my GitHub: **[github.com/danilyanedo7/cell_segmentation](https://github.com/danilyanedo7/cell_segmentation)**

<figure>
  <img src="ecoli-brightfield-segmentation.webp" width="1800" height="1485" alt="Bright-field E. coli cell segmentation: the original image, 267 outlined cells, and histograms of cell length, width, and area">
  <figcaption>This is what comes out for one image.</figcaption>
</figure>

## Why I built it

My old routine was to segment one image, process it, save the CSV, make the plots, then open the next image and do the whole thing again. This is fine for one image, but my [rRNA-FISH experiment](/post/fish/) already had 12 image fields from only two cultures, and I am realy too lazy for that

I said in that post that I would share my code, so here is the first part of it. The tool is a simple wrapper around [Omnipose](https://github.com/kevinjohncutler/omnipose), a deep-learning model made for bacteria, and Omnipose is the one actually finding the cells. I only wrote the part that goes through all the images, measures the cells, and makes the CSV and the plots.

## When is it useful?

I made it for *E. coli*, but it should work for other rod-shaped bacteria too, as long as one cell is between 0.3 and 15 µm². It is most usefull when you have alot of images and want to compare cell size, for example between strains, media, or growth rates. Every cell gets its own row in the CSV, so you can look at the whole distrubution and not only the average. The masks are saved too, so you can open them in Fiji and measure something else, like fluorescence

You dont need to know how to code, you only copy a few commands, and the CSV opens in Excel. It does not track cells over time or measure how bright they are, though, and z-stacks or multichannel files have to be saved as single images first.

## How to run it on a whole folder of images

### Install it

You need [conda](https://docs.conda.io/projects/conda/en/latest/user-guide/install/index.html) first, then copy these lines into your terminal.

```bash
git clone https://github.com/danilyanedo7/cell_segmentation.git
cd cell_segmentation
conda create -n cells python=3.11
conda activate cells
pip install -r requirements.txt
```

You can also click the green Code button on GitHub and download the ZIP if you dont use git. The first run downloads a 25 MB model, so you need internet for that one

### Put the images in one folder

All the images go into the `input/` folder (TIFF, PNG, JPEG, or BMP), something like this:

```text
cell_segmentation/
├── input/
│   ├── slow_growth_01.tif
│   ├── slow_growth_02.tif
│   ├── fast_growth_01.tif
│   └── fast_growth_02.tif
├── output/
└── segment.py
```

Name your files properly, becuase the file name is the only thing in the CSV that tells you which sample a cell comes from. Bright-field and fluorescence images have to go in seperate folders, since one run treats all images the same way.

### Run it

There is one line for bright-field and one for fluorescence.

```bash
python segment.py                  # bright-field or phase contrast
python segment.py --fluorescence   # fluorescence
```

This is what I got in the terminal for my bright-field example.

```text
Loading Omnipose (the first run downloads a 25 MB model)
[1/1] brightfield.tif
    dropped 1 objects too small, too large, or too ragged to be a cell
    267 cells, 0.1300 µm per pixel

Results are in output/
```

This is the part where I go get a coffee. FISH is powered by caffeine, and SO IS AUTOMATION, RAHHHHH

A broken image doesnt stop the run, it just gets skipped and listed at the end. You can also add new images later and run the same comand again, and it will only segment the new ones.

The pixel size is read from the TIFF. Some images dont have it saved, so you have to type it yourself, in µm per pixel.

```bash
python segment.py --pixel-size 0.065
```

<style>
.article-style table { display: block; overflow-x: auto; }
.article-style table th, .article-style table td { padding: 0.35rem 1.25rem 0.35rem 0; border-bottom: 1px solid rgba(128, 128, 128, 0.25); }
.article-style table th { white-space: nowrap; }
</style>

## What comes out

There are three files for every image.

| File | What is inside |
|---|---|
| `name.png` | The original image, the outlined cells, and the size distributions |
| `name.csv` | The length, width, area, and position of every cell |
| `masks/name.tif` | The cell masks, which you can open in Fiji |

### The CSV

This is the head of the CSV from my [bright-field example](https://github.com/danilyanedo7/cell_segmentation/blob/main/examples/brightfield/output/brightfield.csv).

| image | cell | exclude | length_um | width_um | area_um2 | x_px | y_px |
|---|---|---|---|---|---|---|---|
| brightfield.tif | 1 | 0 | 2.1168 | 0.8734 | 1.3858 | 421.7 | 2.4 |
| brightfield.tif | 2 | 0 | 2.9754 | 1.0705 | 2.4505 | 363.0 | 11.0 |
| brightfield.tif | 3 | 0 | 2.0866 | 1.1036 | 1.7914 | 452.3 | 10.3 |
| brightfield.tif | 4 | 0 | 2.2786 | 1.0757 | 1.8759 | 465.6 | 17.4 |
| brightfield.tif | 5 | 0 | 3.4937 | 1.1378 | 3.0589 | 360.2 | 22.8 |

One row is one cell, and the number under `cell` is the same number you see on that cell in the picture. Length and width are in µm, area is in µm², and `x_px` and `y_px` are where the cell sits in the image. I will get to `exclude` in a bit

### All images together

There is one CSV per image, so a few lines of R can put them all togehter and give you the median cell size of each image.

```r
files <- list.files("output", pattern = "csv$", full.names = TRUE)
cells <- do.call(rbind, lapply(files, read.csv))
cells <- subset(cells, exclude == 0)

aggregate(cbind(length_um, width_um, area_um2) ~ image, cells, median)
```

| image | length_um | width_um | area_um2 |
|---|---|---|---|
| brightfield.tif | 2.6872 | 1.1421 | 2.3998 |
| fluorescence_16S.tif | 2.3194 | 0.9643 | 1.7829 |

These are my two example images. They were taken in different ways, so the difference between them doesnt mean anything biologically.

### A fluorescence image

The other example is a 16S rRNA-FISH image with 514 outlined cells.

<figure>
  <img src="ecoli-fluorescence-segmentation.webp" width="1800" height="1485" alt="Fluorescence E. coli cell segmentation of a 16S rRNA-FISH image: the original, 514 outlined cells, and cell size histograms" loading="lazy">
</figure>

This one is messier. The sharp cells look good, but the blurry ones and the clumps on the right came out too wide. There are 68 outlines wider than 1.5 µm in this image and only 2 in the bright-field one, and you can find them quikcly by sorting the CSV by `width_um`

## Kick out the bad cells

Omnipose is really good but not perfect, so I always check the picture before I trust the numbers. The bad ones can be kicked out like this.

1. Zoom in on the picture and write down the numbers of the bad cells
2. Open the CSV, change `exclude` from `0` to `1` for those cells, and save it
3. Run the same command again

It only takes a few seconds because nothing gets segmented again. The bad cells turn orange and they dont count in the plots anymore.

<figure>
  <img src="exclude-badly-segmented-cells.webp" width="1616" height="600" alt="Zoom on E. coli cells before and after segmentation, with correct cells outlined in cyan and excluded cells 120, 129, and 143 in orange" loading="lazy">
  <figcaption>Cells 120, 129, and 143 are not real cells, so I excluded them.</figcaption>
</figure>

I kicked out three of them here, so the count went from 267 to 264 and the median length from 2.69 to 2.70 µm. This is almost nothing in a clean image, but I would be more carefull with a messy one like the FISH image

## Some things to keep in mind

The length and width come from an ellipse fitted to each cell, and the ellipse is around 10% bigger than the real rod. This is fine for comparing your own samples, but dont compare them with numbers from another method.

Cells that are cut by the edge of the image are still measured, so exclude them if you care about the length. Very long cells get thrown out if they are larger than 15 µm², and you can change this limit at the top of `segment.py` if your bacteria make filaments

My code is free to use (MIT license), but Omnipose and its models are only for noncommercial use. Please cite [Cutler et al. 2022](https://doi.org/10.1038/s41592-022-01639-4) if you publish something with it.

## Play around with it

Both example images are in the [GitHub repo](https://github.com/danilyanedo7/cell_segmentation), so you guys can play around with them first before using your own. You can [open an issue](https://github.com/danilyanedo7/cell_segmentation/issues) if somethign breaks or if you have an idea to make it better

I also wrote about [how I got the fluorescence images with rRNA-FISH](/post/fish/) and [how I analyze bacterial growth from OD600 data in R](/post/rforbiologist-01-bacterialgrowth/), in case you are working on similar things.

I hope this saves you some time too. Thank you for reading this! See you on the next one!

<details>
<summary><strong>Reference</strong></summary>

- Cutler, K. J. et al. (2022). Omnipose: a high-precision morphology-independent solution for bacterial cell segmentation. *Nature Methods* 19, 1438-1448. [doi:10.1038/s41592-022-01639-4](https://doi.org/10.1038/s41592-022-01639-4)

</details>
