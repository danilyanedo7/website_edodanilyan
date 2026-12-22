---
title: "FISH magic: learning sorcery from the best"
subtitle: "I decided to learn FISH for my PhD project, and it turned out to be so much fun"
summary: "What I learned doing rRNA-FISH with Stefan, from the bench to turning thousands of glowing cells into numbers."
authors: [admin]
tags: [research, microbiology, microscopy, image analysis]
categories: []
date: 2026-12-03T00:00:00+01:00
lastmod: 2026-12-03T00:00:00+01:00
featured: false
draft: false

image:
  caption: "Two probes find the two ribosome subunits, and each one lights up in its own channel under the microscope."
  focal_point: ""
  preview_only: true

projects: []
---

I was looking for a way to measure rRNA at the single-cell level, and I came across a protocol for rRNA-FISH, where fluorescent probes find the ribosomes inside single cells and make them light up under the microscope. I talked to Stefan Thiele (best FISH magic sorcerer at DOME) and asked him how feasible it would be, so we gave it a try together, and it seems to be working

This post is about what I learned, from the steps at the bench to how I turned the images into numbers, including the parts that went wrong along the way.

## Why count ribosomes?

Ribosomes are the protein factories of a cell. Each bacterial ribosome has a small subunit built around 16S ribosomal RNA (rRNA) and a large subunit built around 23S rRNA, and since most of the RNA in a growing bacterium is rRNA, measuring it tells us roughly how many ribosomes a cell carries. Faster-growing bacteria usualy have more of them.

<figure>
  <img src="illu-growth-ribosomes.webp" alt="Schematic: a slow-growing cell with few ribosomes glows dimly after rRNA-FISH, a fast-growing cell with many ribosomes glows brightly" loading="lazy">
  <figcaption>The textbook idea. A drawing, not data.</figcaption>
</figure>

FISH stands for fluorescence in situ hybridization. A FISH probe is a short piece of DNA with a fluorescent dye attached, and its sequence matches a stretch of rRNA, so it sticks to the rRNA inside fixed cells and makes it glow. We used two probes, **EUB-FLUOS** (green), which binds the 16S rRNA of most Bacteria, and **GAM42a-Cy3** (orange), which binds the 23S rRNA of Gammaproteobacteria, the group that includes *E. coli*. **DAPI** then stains the DNA of every cell.

<figure>
  <img src="illu-probes.webp" alt="Cartoon ribosome with a red GAM42a-Cy3 probe on 23S rRNA and a green EUB-FLUOS probe on 16S rRNA" loading="lazy">
</figure>

## Five steps to a glowing slide

The protocol has five setps (fix, dehydrate, hybridize, wash, and image), and every chemical has to be RNase-free, since RNases break down RNA and they are everywhere in the lab

<figure>
  <img src="illu-five-steps.webp" alt="Five illustrated steps: fix in 1% formaldehyde, dehydrate in 96% ethanol, hybridize at 46 °C, wash at 48 °C, image with DAPI and CitiFluor" loading="lazy">
</figure>

Fixation is like taking a snapshot of the cells. It kills them and locks everything in place the moment the sample is taken, so the rRNA we measure later reflects how the cells were growing then and not how they reacted to sitting on the bench. We usually fix in 1% formaldehyde for 1 hour at room temperature or up to 24 hours at 4 °C. Higher concentrations (up to 4%) need less time, but never less than 30 minutes, and fixing for too long is also not good

<figure>
  <img src="illu-fix.webp" alt="Fixation options: 1% formaldehyde at room temperature for 1 hour or at 4 °C for up to 24 hours, with a schematic showing shorter time at higher formaldehyde and a 30 minute minimum" loading="lazy">
</figure>

The fixed cells are washed twice and stored at 4 °C in PBS or 70% ethanol. Ethanol alone also works as a fixative, and ethanol-fixed cells can stay in ethanol at 4 °C untill we need them.

<figure>
  <img src="illu-storage.webp" alt="Two storage routes: formaldehyde-fixed cells washed twice and stored in PBS or 70% ethanol, ethanol-fixed cells stored in ethanol, both at 4 °C" loading="lazy">
</figure>

Formaldehyde-fixed cells then get dehydrated, while ethanol-fixed cells skip this step. The cells are spun down, resuspended in 100 µl of 96% ethanol for 3 minutes, spun again, and left with the lid open for a minute or two to dry

<figure>
  <img src="illu-dehydrate.webp" alt="Dehydration: spin, add 100 µl 96% ethanol and vortex, spin again, air-dry with the lid open" loading="lazy">
</figure>

The dried pellet then goes into 90 µl of hybridization buffer plus 10 µl of the probe mix and sits at 46 °C for at least 2 hours, while the washing buffer warms up at 48 °C. The buffer sets how picky the probes are. More formamide loosens the pairing, so only well-matched probes stay bound, and the recipe keeps the salt, Tris, and SDS the same while swapping water for formamide.

<figure>
  <img src="illu-hybridize.webp" alt="Hybridization: dried pellet, add 90 µl hybridization buffer, add 10 µl probes, incubate at 46 °C for at least 2 hours while the washing buffer prewarms at 48 °C" loading="lazy">
</figure>

<figure>
  <img src="illu-hyb-buffer.webp" alt="Stacked bar chart of hybridization buffer volumes per 1 ml: constant salt, Tris and SDS, with formamide replacing water as the formamide percentage rises" loading="lazy">
</figure>

A big part of FISH is actually waiting. There is alot of time in between the fixing, the spinning, and the two hours at 46 °C, and that time is for a break and a coffee. FISH is POWRRED BY CAFFEINE, RAHHHHH

The washing step removes the probes that didnt bind properly, and it is all about keeping things warm. The centrifuge, the rotor, and the washing buffer are warmed up beforehand, and the samples go through a hot spin, 15 minutes in warm washing buffer at 48 °C, and a second hot spin. They only cool down after that, in ice-cold PBS, because a drop in temperature in between lets loosely stuck probes stay on. The washing buffer uses less salt instead of formamide to get the same stringency, and anything with formamide is handled under the fume hood because it is toxic.

<figure>
  <img src="illu-warm-up.webp" alt="Centrifuge at about 40 °C, rotor in a 46 °C oven for about 30 minutes, washing buffer at 48 °C since step 3" loading="lazy">
</figure>

<figure>
  <img src="illu-hot-wash.webp" alt="Temperature line through the washing steps: hot spin at about 40 °C, warm washing buffer, 48 °C water bath, hot spin, then cool down in ice-cold PBS and store at 4 °C" loading="lazy">
</figure>

Finally, 10 µl of each sample is dried onto a multi-well slide at 46 °C, stained with DAPI for 5-10 minutes, rinsed quickly in water and ethanol, dried again, and covered with CitiFluor mounting medium before going under the microscope.

<figure>
  <img src="illu-slide-prep.webp" alt="Slide preparation: drop 10 µl, dry at 46 °C, stain with DAPI, rinse in water and ethanol, embed in CitiFluor, check on the microscope" loading="lazy">
</figure>

I put the full buffer recipes below in case you are curious. Pick the column for the formamide percentage your probes need, and use the same column for both buffers.

<details>
<summary><strong>Hybridization buffer</strong> (µl per 1 ml)</summary>

| Formamide % | 0 | 5 | 10 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 70 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 5 M NaCl | 180 | 180 | 180 | 180 | 180 | 180 | 180 | 180 | 180 | 180 | 180 | 180 |
| 1 M Tris | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 20 | 20 |
| MQ water | 800 | 750 | 700 | 600 | 550 | 500 | 450 | 400 | 350 | 300 | 250 | 100 |
| Formamide | 0 | 50 | 100 | 200 | 250 | 300 | 350 | 400 | 450 | 500 | 550 | 700 |
| 20% SDS | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

</details>

<details>
<summary><strong>Washing buffer</strong> (µl per 50 ml)</summary>

| Formamide % | 0 | 5 | 10 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 70 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 5 M NaCl | 9000 | 6300 | 4500 | 2150 | 1490 | 1020 | 700 | 460 | 300 | 180 | 100 | 0 |
| 1 M Tris | 1000 | 1000 | 1000 | 1000 | 1000 | 1000 | 1000 | 1000 | 1000 | 1000 | 1000 | 1000 |
| 0.5 M EDTA | 0 | 0 | 0 | 500 | 500 | 500 | 500 | 500 | 500 | 500 | 500 | 500 |
| MQ water | to 50 ml | to 50 ml | to 50 ml | to 50 ml | to 50 ml | to 50 ml | to 50 ml | to 50 ml | to 50 ml | to 50 ml | to 50 ml | to 50 ml |

</details>

## What the glow looks like

The theory is that DAPI marks every cell, EUB-FLUOS lights up most bacteria, and GAM42a-Cy3 lights up only Gammaproteobacteria, so *E. coli* should glow in all three channels.

<figure>
  <img src="illu-channels.webp" alt="Illustration of four panels: DAPI in blue, EUB-FLUOS in green, GAM42a-Cy3 in orange, and the merge" loading="lazy">
  <figcaption>A drawing, not data.</figcaption>
</figure>

These are the real images, from *E. coli* growing at two different rates, one slow at 0.1 per hour (doubling in about 7 hours) and one fast at 0.6 per hour (doubling in about 70 minutes). They come from a confocal microscope, which only collects light from a thin slice of the sample, so the cells look much sharper. This time the third channel is WGA (wheat germ agglutinin) instead of DAPI, a protein that sticks to the cell wall and draws an outline around each cell. The microscope recrods each channel as a grey image, and the colours and the merge are added on the computer.

<figure>
  <img src="fish-confocal-channels.webp" alt="Confocal microscopy of E. coli in four columns (16S probe, 23S probe, WGA cell wall stain, merge) for slow growth at 0.1 per hour, a dense cluster of large rods, and fast growth at 0.6 per hour, scattered smaller rods" loading="lazy">
  <figcaption>Both rows are at the same scale, so you can compare cell sizes, but each panel has its own contrast, so brightness can't be compared. The images were sharpened with the microscope's deconvolution.</figcaption>
</figure>

You can swicth the channels on and off below, or flip between slow and fast growth.


<style>
.fish-viewer { margin: 1.5rem auto 2.5rem; max-width: 620px; }
.fish-viewer > input { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }
.fv-controls { display: flex; flex-wrap: wrap; gap: 0.75rem 1.5rem; margin-bottom: 0.9rem; }
.fv-group { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; }
.fv-name { font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.06em; opacity: 0.65; margin-right: 0.2rem; }
.fv-btn { margin: 0; padding: 0.28rem 0.75rem; border: 1.5px solid currentColor; border-radius: 999px; font-size: 0.86rem; line-height: 1.3; cursor: pointer; opacity: 0.55; user-select: none; transition: opacity 0.2s, background-color 0.2s, color 0.2s; }
.fv-btn:hover { opacity: 0.85; }
.fv-btn-16s { color: #1fb85a; } .fv-btn-23s { color: #ef5a1f; } .fv-btn-wga { color: #c03ae0; } .fv-btn-rate { color: #0f6876; }
#fv-slow:checked ~ .fv-controls .fv-btn-slow, #fv-fast:checked ~ .fv-controls .fv-btn-fast,
#fv-wga:checked ~ .fv-controls .fv-btn-wga, #fv-16s:checked ~ .fv-controls .fv-btn-16s,
#fv-23s:checked ~ .fv-controls .fv-btn-23s { opacity: 1; background-color: currentColor; }
#fv-slow:checked ~ .fv-controls .fv-btn-slow span, #fv-fast:checked ~ .fv-controls .fv-btn-fast span,
#fv-wga:checked ~ .fv-controls .fv-btn-wga span, #fv-16s:checked ~ .fv-controls .fv-btn-16s span,
#fv-23s:checked ~ .fv-controls .fv-btn-23s span { color: #fff; }
#fv-slow:focus-visible ~ .fv-controls .fv-btn-slow, #fv-fast:focus-visible ~ .fv-controls .fv-btn-fast,
#fv-wga:focus-visible ~ .fv-controls .fv-btn-wga, #fv-16s:focus-visible ~ .fv-controls .fv-btn-16s,
#fv-23s:focus-visible ~ .fv-controls .fv-btn-23s { outline: 2px solid #e58500; outline-offset: 2px; }
.fv-stage { position: relative; width: 100%; aspect-ratio: 1 / 1; background: #000; border-radius: 8px; overflow: hidden; }
.fv-stack { position: absolute; inset: 0; display: none; }
.fv-stack img { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0 !important; max-width: none; mix-blend-mode: screen; transition: opacity 0.25s; }
#fv-slow:checked ~ .fv-stage .fv-slow, #fv-fast:checked ~ .fv-stage .fv-fast { display: block; }
#fv-wga:not(:checked) ~ .fv-stage .fv-wga, #fv-16s:not(:checked) ~ .fv-stage .fv-16s, #fv-23s:not(:checked) ~ .fv-stage .fv-23s { opacity: 0; }
.fv-scale { position: absolute; right: 4%; bottom: 4%; width: 16.21%; height: 5px; background: #fff; }
.fv-scale span { position: absolute; bottom: 9px; left: 50%; transform: translateX(-50%); color: #fff; font-size: 0.85rem; white-space: nowrap; }
.fish-viewer figcaption { margin-top: 0.6rem; }
@media (prefers-reduced-motion: reduce) { .fv-btn, .fv-stack img { transition: none; } }
</style>

<figure class="fish-viewer" aria-label="Interactive channel viewer">
<input type="radio" name="fv-rate" id="fv-slow" checked><input type="radio" name="fv-rate" id="fv-fast"><input type="checkbox" id="fv-16s" checked><input type="checkbox" id="fv-23s" checked><input type="checkbox" id="fv-wga" checked>
<div class="fv-controls">
<div class="fv-group"><span class="fv-name">Growth</span><label for="fv-slow" class="fv-btn fv-btn-rate fv-btn-slow"><span>0.1 per hour</span></label><label for="fv-fast" class="fv-btn fv-btn-rate fv-btn-fast"><span>0.6 per hour</span></label></div>
<div class="fv-group"><span class="fv-name">Channels</span><label for="fv-16s" class="fv-btn fv-btn-16s"><span>16S</span></label><label for="fv-23s" class="fv-btn fv-btn-23s"><span>23S</span></label><label for="fv-wga" class="fv-btn fv-btn-wga"><span>WGA</span></label></div>
</div>
<div class="fv-stage">
<div class="fv-stack fv-slow"><img class="fv-wga" src="viewer-slow-wga.webp" alt="WGA channel, slow growth"><img class="fv-16s" src="viewer-slow-16s.webp" alt="16S channel, slow growth"><img class="fv-23s" src="viewer-slow-23s.webp" alt="23S channel, slow growth"></div>
<div class="fv-stack fv-fast"><img class="fv-wga" src="viewer-fast-wga.webp" alt="WGA channel, fast growth"><img class="fv-16s" src="viewer-fast-16s.webp" alt="16S channel, fast growth"><img class="fv-23s" src="viewer-fast-23s.webp" alt="23S channel, fast growth"></div>
<div class="fv-scale"><span>5 µm</span></div>
</div>
</figure>

## Masks and numbers

I got numbers out of the images by drawing an outline, called a mask, around each cell and measuring its area, its total signal, and its mean brightness (total signal divided by area). The background for each cell comes from a thin ring of pixels just outside it.

<figure>
  <img src="illu-mask-numbers.webp" alt="DAPI finds the cell, a mask outlines it, the signal inside the mask gives area, total signal and mean brightness" loading="lazy">
  <figcaption>The drawing finds cells with DAPI, but I ended up doing it differently.</figcaption>
</figure>

The masks come from my own Python toolbox, *ecoli_analyzer*, which uses [Omnipose](https://doi.org/10.1038/s41592-022-01639-4), a deep-learning model trained to outline bacteria. I will publish the whole pipeline I used for segmenting, counting, and plotting on my [GitHub](https://github.com/danilyanedo7) soon, so you guys can play around with it too. Getting the outlines right took me three tires.

My first try drew masks on the rRNA signal, and neighbouring cells merged into one blob through their glow. One mask even landed on the empty space beetween cells. Counting several cells as one inflates the bright end of the data, so I dropped this version

My second try used the DAPI image, where cells are sharp and well separated. The problem is that DAPI marks the DNA, which does not fill the whole cell, so some masks covered only part of the glowing cell.

The version I use now runs Omnipose on the 16S image, uses DAPI to check that there is DNA inside, and keeps only masks that look like one single rod, with the right width, no pinch in the middle, and no contact with the image edge. Anything doubtful gets excluded rather than fixed, so a Y-shaped blob of touching cells is thrown out together with the cells inside it.

Out of 23,872 candidate masks across 12 image fields, 10,134 passed (3,175 slow and 6,959 fast). Most of the excluded ones had the wrong width, a branched outline, or a shape that was too short or round.

All of that was on my first round of images, taken before the confocal ones, and the numbers in the rest of this post still come from them. The confocal images are a lot friendlier to segment, because the cells are sharp and the gaps between them stay dark. WGA helps too, since it marks the cell wall and has nothing to do with the rRNA, and on the fast-growing cells Omnipose outlines almost every rod on its own.

<figure>
  <img src="fish-confocal-masks.webp" alt="Confocal WGA image of fast-growing E. coli with 64 Omnipose masks outlined in cyan, one around each rod" loading="lazy">
  <figcaption>Omnipose outlines in cyan, drawn on the WGA channel of one field.</figcaption>
</figure>

The masks are still not perfect, though. In the dense clump of slow-growing cells, a dark gap between cells can get its own mask, and a pinched rod that is probably two cells ends up as one mask. WGA is patchy in the slow sample, with bright spots and broken rings, so it cuts some cells into pieces, and on the edge of the scan Omnipose drew masks where there are no cells at all. So be careful with segmentation, and always look at the masks before trusting the numbers that come out of them.

<figure>
  <img src="fish-confocal-bad-masks.webp" alt="Four close-ups of wrong masks in yellow: a mask on a dark gap between cells, one mask over a pinched rod, a cell cut into three WGA masks, and masks on the dark edge of the scan" loading="lazy">
  <figcaption>Wrong masks in yellow, the others in cyan. In the third panel, the white line is the 16S mask of the same cell.</figcaption>
</figure>

For finding the cells in the first place, WGA can work better than DAPI in some cases. DAPI stains the DNA, which sits inside the cell and does not fill it, and that is why some of my DAPI masks on the first images covered only part of a cell. WGA stains the envelope around the cell, which is a much better proxy for its perimeter, so in the fast sample, where the stain is even, the WGA outline is the edge of the whole cell. It even shows a bright line where a cell is pinching in two, and the pinched rod in the second panel above gets two WGA masks, split right at the pinch. In the slow sample the WGA is patchy, though, and that is exactly what cut cells into pieces.

Nile Red, a dye that sticks to the fats in the cell membrane, is another option, and one of the confocal slides was stained with it instead of WGA. Be careful with channel overlap, though. Nile Red glows over a wide range of colours, including the 557–633 nm band where the microscope collects the Cy3 light, so on that slide the 23S channel came out 3.5 times as bright as 16S, against about 0.4 times on the WGA slides. Most of that extra light is probably Nile Red leaking into the 23S channel rather than more 23S rRNA, so whichever stain you use to find the cells, check that its colour stays out of your probe channels.

## A second look at cell size

I also wanted a measure of cell size that does not depend on rRNA, so I used brightfield images from the same two conditions, which show the cell body without any staining. Omnipose outlined the cells, and I kept masks between 0.3 and 15 µm² that were not hollow rings.

I checked these masks by eye and noticed that some isolated cells got a ring around their halo instead of a proper outline and were rejected, and some blurry cells were never outlined at all. No filter catches the second case, so I always check the pictures and not only the numbers

Each kept outline was fitted with a capsule shape (a cylinder with round caps), and its length *L* and width *W* give the volume as

<p style="text-align:center; font-size:1.15rem;"><em>V</em> = π <em>W</em>² (<em>L</em> − <em>W</em>/3) / 4</p>

<figure>
  <img src="result-brightfield-volume.webp" alt="Density curves of rod length, spherocylinder volume and rod width for slow growth in pink and fast growth in green" loading="lazy">
  <figcaption>Solid lines are medians, dashed lines are means.</figcaption>
</figure>

The median volume was 1.19 µm³ at slow growth and 0.58 µm³ at fast growth, about half, and most of the difference comes from width (1.05 versus 0.77 µm) rather than length (2.22 versus 2.08 µm). The FISH masks show the same trend, with the median area dropping from 2.62 to 1.12 µm².

## Smaller cells, brighter 16S

The plots use my sample names, where B3V1 is the slow culture (0.1 per hour) and B3V6 is the fast one (0.6 per hour).

<figure>
  <img src="result-field-medians.webp" alt="Five panels of field medians comparing 0.10 and 0.60 per hour: mask area, 16S total, 23S total, 16S mean brightness and 23S mean brightness" loading="lazy">
  <figcaption>Each point is one image field.</figcaption>
</figure>

The fast-growing cells are smaller (0.42 times the slow ones) and have less total signal in both channels (0.69 times for 16S and 0.42 times for 23S). Their 16S mean brightness, though, is about 1.5 times higher, while 23S stays about the same (0.94 times). This makes sense once you remember that total signal is brightness times area. A small cup of strong coffee can still hold less coffee than a big cup of weak coffee.

<figure>
  <img src="result-area-normalized.webp" alt="Cumulative distributions and field medians of 16S and 23S signal per square micrometre for B3V1 and B3V6" loading="lazy">
  <figcaption>Signal per µm² of cell for both probes.</figcaption>
</figure>

I dont know yet why 16S changes and 23S does not. The two probes use different dyes and targets, so I cannot raed their brightness as a 16S to 23S ratio.

My reading for now is that the faster-growing cells are smaller and hold less rRNA signal in total, but pack their 16S signal more densely, which could fit with putting more into ribosomes. This is not a measure of how active the ribosomes are, though, so I do not want to stretch these two data points too far.

There are also clear limits. I only have one culture per growth rate, so the image fields are not biological replicates. More than half of the candidate masks were excluded, and segmenting on 16S might favour brighter cells. The fluorescence is not an absolute ribosome count, and I am assuming the microscope settings were the same for both samples. Next, I would like to try it with Stefan using a phase-contrast image for every fluorescence field, so the outlines do not depend on the rRNA signal, and a less crowded slide.

## Learning the spell

Learning FISH with Stefan felt like learning a spell, with exact potions, exact temperatures, and a lot of waiting while the tube sits at 46 °C. The glowing cells were the fun part, and checking every outline before trusting the numbers was the part I learnt the most from.

This was also just my first trial, so there is a lot to improve, both at the bench and in the analysis. Harry Potter did not learn his spells in a day and bceome as strong as Voldemort either

Thank you, Stefan, for teaching me the magic! And hey, thank you for reading this! See you on the next one!

<details>
<summary><strong>Further reading and references</strong></summary>

- Ciolli Mattioli, C. & Avraham, R. (2024). Protocol for comparing ribosomal levels in single bacterial cells at different growth stages using rRNA-FISH. *STAR Protocols* 5(3), 103137. [doi:10.1016/j.xpro.2024.103137](https://doi.org/10.1016/j.xpro.2024.103137)
- Cutler, K. J. et al. (2022). Omnipose: a high-precision morphology-independent solution for bacterial cell segmentation. *Nature Methods* 19, 1438-1448. [doi:10.1038/s41592-022-01639-4](https://doi.org/10.1038/s41592-022-01639-4)

</details>

