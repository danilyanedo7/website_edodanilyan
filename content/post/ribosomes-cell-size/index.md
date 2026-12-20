---
title: "Are faster growing bacteria always bigger?"
subtitle: "Fast growing bacteria are bigger, and I was pretty sure it was to fit all their ribosomes. It turns out I was wrong, but I picked up some fun stuff about cells and protein along the way"
summary: ""
authors: [admin]
tags: [research, microbiology, ribosomes, cell size]
categories: []
date: 2026-12-20T00:00:00+01:00
lastmod: 2026-12-20T00:00:00+01:00
featured: false
draft: false

image:
  caption: "These are E. coli I imaged with STED after staining their membranes with nile red"
  focal_point: ""
  preview_only: false

projects: []
---

I've been thinking about ribosomes a lot recently (my [last post](https://edodanilyan.com/post/fish/) was about making them glow under the microscope), and one textbook fact kept bugging me. Faster growing bacteria carry more ribosomes, which makes sense, since ribosomes are the protein factories of the cell. What I didn't expect was that they're also bigger, and I started wondering whether they grow to make room for all that machinery, the way you might move into a bigger kitchen after hiring more cooks.

What got me digging was Kamal Nahas's lovely piece in Asimov Press, [Breaking the Speed Limit on Cell Division](https://press.asimov.com/articles/cell-speed). It asks why cells can only divide so fast, and it points to making ribosomes as one of the big bottlenecks. I enjoyed it a lot, and it sent me down a rabbit hole

My bigger-kitchen idea turned out to be wrong, so this post is me working through why, as far as I understand it.

<figure>
  <img src="illu-bigger-kitchen.webp" alt="Watercolor drawing: a small slow-growing cell with a few purple ribosomes next to a large fast-growing cell packed with ribosomes, with a thought bubble over the big cell asking more room?" loading="lazy">
  <figcaption>The idea I started with. A drawing, not data.</figcaption>
</figure>

## Ribosomes are the cooks

Picture the cell as a kitchen whose only job is to cook a complete copy of itself, cooks included. The cooks in this kitchen are the ribosomes, which read the recipe from a gene and string amino acids together into protein. Protein makes up most of a bacterium's dry weight, so copying the cell mostly means copying its protein.

Schaechter, Maaløe and Kjeldgaard noticed in 1958 that a bacterium's makeup (its mass, its RNA, its DNA) depends mostly on how fast it grows and much less on what it's eating ([Schaechter et al. 1958](https://doi.org/10.1099/00221287-19-3-592)). They worked with *Salmonella*, a close cousin of *E. coli*. [Scott et al. (2010)](https://doi.org/10.1126/science.1192588) later pinned down the ribosome part in *E. coli*: grow it on different foods, and the share of its protein that goes into ribosomes rises in a straight line with growth rate. This is one of the bacterial growth laws, and it holds for cells doubling anywhere from every 20 minutes to every 2 hours or so.

The reason behind that straight line is fairly simple once you think about the cooks. Each ribosome has a top speed, and in decent food it runs close to that speed nearly all the time (it slows down when food gets scarce, as [Dai et al. 2016](https://doi.org/10.1038/nmicrobiol.2016.231) showed). A cook who is already chopping as fast as they can won't get any quicker, so a kitchen that wants to turn out more food has to hire more cooks.

## What the growth laws compare

Something that tripped me up early on is that the growth laws come from feeding one species differnt foods and watching what changes. Give *E. coli* glucose and it doubles in about 40 minutes; give the same strain mannose, a sugar it grows on more slowly, and it takes about 100 minutes ([Basan et al. 2015](https://doi.org/10.15252/msb.20156178)). The genes, the temperature and the flask stay the same, and only the food (the carbon source) changes. That's the comparison behind "faster growers have more ribosomes and are bigger".

Putting two different species side by side tells you much less, and SAR11 shows why. It's one of the most common bacteria in the ocean, with cells of about 0.01 µm³ (among the smallest free-living cells anyone has grown). It needs more than a day to double in seawater at 15 °C ([Rappé et al. 2002](https://doi.org/10.1038/nature00917)). The *E. coli* cells in my FISH post had something like 60 to 120 times that volume. So SAR11 is smaller and slower, but you can't read a growth law off that, because it has different genes, eats different food and lives in colder water. Comparing them is a bit like comparing a diner with a food truck: they were built differently from the start, so the gap between them says nothing about what happens when one kitchen gets better groceries.

## Ribosomes making ribosomes

The part I find most fun is that the cooks also have to cook the new cooks. A ribosome is made of RNA and about 50 proteins, and those proteins add up to about 7,500 amino acids ([Belliveau et al. 2021](https://doi.org/10.1016/j.cels.2021.06.002), the Caltech paper the Asimov piece draws on). Every one of those amino acids has to be added by another ribosome.

You can work out how long that takes on the back of an envelope. A ribosome working at about 15 amino acids a second needs 7,500 ÷ 15 = 500 seconds to build the proteins for one new ribosome, which is a bit over eight minutes (the number in the Asimov piece). A ribosome at 17 a second, the top speed measured by Dai et al., needs about 440 seconds, closer to seven. Call it seven to eight minutes for a ribosome to make its own replacement.

Those seven or eight minutes work like a speed limit, becsuse even a cell made of nothing but ribosomes, all of them busy making more ribosomes, couldn't double in much less time than that. Most jobs in a cell can be sped up by making more of the enzyme that does them, but extra ribosome-makers would themselves have to be ribosomes, built at that same slow pace. Belliveau and colleagues call this an inability to parallelize ribosome production, and they argue it puts a firm limit on how fast a cell can grow.

Real cells aren't all ribosome, so their real limit is slower. About a third of the protein in a fast-growing bacterium is ribosomal ([Klumpp et al. 2013](https://doi.org/10.1073/pnas.1310377110)), which means each ribosome has to make roughly three ribosomes' worth of protein before the cell has doubled. Three times seven or eight minutes comes out somewhere around 20 to 25 minutes, which is close to how fast *E. coli* doubles in rich broth (Scott et al. put the ceiling at about the same). The sum skips some details (new ribosomes start working straight away, which helps), so treat it as a ballpark

## Cooks versus prep staff

That leaves the other two-thirds of the cell's protein, and some of it goes to keeping the cooks supplied, since cooks need someone to fetch their ingredients and get them ready. A cell's ingredients (amino acids, plus the energy to link them) come from metabolic enzymes that import food and turn it into building blocks, so think of those enzymes as the prep staff.

Every bit of protein spent on prep staff is protein not spent on cooks, and the other way round. Hire too many cooks and they stand around waiting for ingredients, while too many prep staff leave the ingredients piling up with nobody to cook them. Scott and colleagues described growth as a balance between the two, where the food coming in has to match what the cooks can turn into protein. Each food has its own sweet spot, a share of ribosomes where supply and demand meet.

You can think of all this as the cell's protein budget, which people in the field call **proteome allocation**: the proteome is every protein in the cell, and allocation is how that budget gets split between jobs. The shares always add up to 100%, so more cooks means less of somthing else. The free textbook [Economic Principles in Cell Biology](https://principlescellphysiology.org/book-economic-principles/index.html) has a whole chapter on it, [Principles of cell growth](https://principlescellphysiology.org/book-economic-principles/pdf/chapter-SMA-screen.pdf), which explains it much better than I can. The figure below borrows its picture of food passing through prep work before it reaches the cooks.

The sweet spot sits at a higher share of cooks when the food is richer. A bare medium with only sugar and salts forces *E. coli* to build all twenty amino acids from scratch, which takes a big prep team. A rich broth alredy contains amino acids, so much of that team has nothing to do, and the cell can let it shrink and hire more cooks. That's basically the same straight line from earlier, just explained with cooks

<figure>
  <img src="illu-proteome-allocation.webp" alt="Watercolor diagram in two rows. The top row shows navy food discs labelled C, N and P entering a cream cell, where an orange arrow (prep staff, catabolism) turns them into green building blocks and a purple arrow (cooks, ribosomes making protein) turns those into protein, ending in two new cells. The bottom row shows two pie charts of the cell's protein. The poor-food pie has a small purple cooks slice and a large orange prep staff slice, and the rich-food pie has a much bigger cooks slice. The slate everything else slice is the same size in both." loading="lazy">
  <figcaption>Food goes through the prep staff, then the cooks, and richer food shifts the budget toward cooks. Inspired by the figures in the "Principles of cell growth" chapter of <em>Economic Principles in Cell Biology</em> (CC BY-SA). A sketch of the trend, not real numbers.</figcaption>
</figure>

## Does a bigger kitchen help?

My idea was that the kitchen grows to fit the extra cooks. The trouble is that growth rate depends on the fraction of the cell that's ribosomes (and on how fast each one works), not on how many ribosomes there are. Take a cell and imagine a twin that's twice as long, with twice the ribosomes and twice everything else. The twin makes protein twice as fast, but it also has twice as much protein to copy, so it takes just as long to double, and all that extra room doesn't make it any faster.

You can kind of see the twin thing in real cells too, beacuse a cell about to divide is about twice the size of a newborn one. [Godin et al. (2010)](https://doi.org/10.1038/nmeth.1452) weighed single bacteria and found that heavier cells grew faster than lighter ones, which is what you'd expect if growth keeps pace with the amount of machinery. Basan and colleagues found a more dramatic case by making *E. coli* churn out a useless protein, which shrinks its ribosome share and slows it down. Those cells got up to seven or eight times bigger than cells slowed to the same pace by poor food, so size on its own doesn't seem to set the speed.

One thing I did wonder about is the surface, since food comes in and energy gets made at the edge of the cell, and a bigger cell has less surface for each bit of volume. Belliveau and colleagues looked at this and reckon *E. coli* doesn't run into that limit at the speeds it normally grows, so I'm not going to lose sleep over it.

That means the main way to grow faster is to raise the share of ribosomes, and cells do that by making less of what they don't need (the shrinking prep team from earlier). Swapping prep staff for cooks speeds up a kitchen without making it any bigger, so as far as I can tell, my bigger kitchen doesn't add much on its own.

There is a real space problem in the cell, though it's not the one I had in mind. Cooks need ingredients brought to thier station, and the runners in a cell are bulky tRNA complexes that have to diffuse through an already packed interior (this is what people mean by molecular crowding). [Klumpp, Scott, Pedersen and Hwa (2013)](https://doi.org/10.1073/pnas.1310377110) argued that this slow diffusion puts a physical limit on how fast translation can go, and so on how fast the cell can grow. A kitchen so packed with cooks that the runners can't get through is a real problem.

But crowding is about concentration: how packed the kitchen is rather than how big. A kitchen twice the size with the same density of cooks and runners is exactly as jammed. *E. coli* also seems to keep its insides at about the same density as it changes size. Basan and colleagues found that dry mass per volume stayed about constant even in the cells they had inflated to several times their normal size, so a bigger cell doesn't give its ribosomes any extra elbow room.

<figure>
  <img src="illu-twin-cell.webp" alt="Watercolor drawing of a cell and its twin at twice the length, both with the same density of ribosomes, and a clock under each showing the same doubling time." loading="lazy">
  <figcaption>The twin has twice the room and twice the work, so it doubles in the same time. A drawing, not data.</figcaption>
</figure>

## So why are they bigger?

None of this changes the fact that fast growers realy are bigger: Schaechter and colleagues saw back in 1958 that cell mass rises exponentially with growth rate, and [Si et al. (2017)](https://doi.org/10.1016/j.cub.2017.03.022) found the same pattern in *E. coli*. The leading explanation has to do with when the cell starts copying its DNA, which is a whole story of its own, so I'll save it for another post. I'm happy for now just knowing that the ribosomes don't need the extra room, whatever the reason for it turns out to be.

## Still chewing on it

I'm a bit embarrassed by how long I believed "they're bigger because they need the room" without ever checking it, just because it sounded reasonable. The chain for one bug on different foods runs like this: better food means the prep staff can keep up with fewer hands, the cell shifts its budget toward cooks, and more cooks means faster growth, without the size of the kitchen ever entering into it.

There's still plenty I don't know, like how far the kitchen picture stretches to bacteria that live very differently from *E. coli*, such as SAR11. Ribosomes might also sneak back into the size story through a side door. Belliveau and colleagues suggest the link between growth and size could come down to fast growers needing many more ribosomes per cell, and so more copies of the genes for ribosomal RNA (**rRNA**). That would put ribosomes back in the story through the cookbook (the chromosome) rather than the floor space, which is a fun twist on my original idea

My own glowing-ribosome trial doesn't settle anything either: the faster cells in that post acutally came out smaller than the slow ones, which I can't explain yet. I only had one culture per growth rate, so I'm not going to read much into it. The size growth law describes what happens when you change the food, and Si et al. and Basan et al. both show that other ways of changing growth rate can bend it.

I think this also says something about the engineering question in the Asimov piece (which knobs you'd turn to make cells divide faster), because size doesn't look like one of them. The ribosome share, the speed of each ribosome, and how much material goes into each one all do, which is why the piece's idea of trimming ribosomal proteins makes so much sense

I still have a soft spot for my bigger-kitchen idea, even if it was wrong, since working out why was the best part of all this. Thank you for reading this far, and see you on the next one!

<details>
<summary><strong>Further reading and references</strong></summary>

- Nahas, K. (2024). Breaking the Speed Limit on Cell Division. *Asimov Press*. [press.asimov.com/articles/cell-speed](https://press.asimov.com/articles/cell-speed)
- Basan, M. et al. (2015). Inflating bacterial cells by increased protein synthesis. *Molecular Systems Biology* 11(10), 836. [doi:10.15252/msb.20156178](https://doi.org/10.15252/msb.20156178)
- Belliveau, N. M., Chure, G. et al. (2021). Fundamental limits on the rate of bacterial growth and their influence on proteomic composition. *Cell Systems* 12(9), 924-944. [doi:10.1016/j.cels.2021.06.002](https://doi.org/10.1016/j.cels.2021.06.002)
- Dai, X. et al. (2016). Reduction of translating ribosomes enables *Escherichia coli* to maintain elongation rates during slow growth. *Nature Microbiology* 2, 16231. [doi:10.1038/nmicrobiol.2016.231](https://doi.org/10.1038/nmicrobiol.2016.231)
- The Economic Cell Collective (2026). *Economic Principles in Cell Biology*, chapter "Principles of cell growth" (O. Golan, H. J. Hindley, H. de Jong, M. Köbis, E. Pascual Garcia & A. Weiße). Open access, CC BY-SA. [principlescellphysiology.org](https://principlescellphysiology.org/book-economic-principles/index.html), [doi:10.5281/zenodo.8156386](https://doi.org/10.5281/zenodo.8156386)
- Godin, M. et al. (2010). Using buoyant mass to measure the growth of single cells. *Nature Methods* 7(5), 387-390. [doi:10.1038/nmeth.1452](https://doi.org/10.1038/nmeth.1452)
- Klumpp, S., Scott, M., Pedersen, S. & Hwa, T. (2013). Molecular crowding limits translation and cell growth. *PNAS* 110(42), 16754-16759. [doi:10.1073/pnas.1310377110](https://doi.org/10.1073/pnas.1310377110)
- Rappé, M. S., Connon, S. A., Vergin, K. L. & Giovannoni, S. J. (2002). Cultivation of the ubiquitous SAR11 marine bacterioplankton clade. *Nature* 418, 630-633. [doi:10.1038/nature00917](https://doi.org/10.1038/nature00917)
- Schaechter, M., Maaløe, O. & Kjeldgaard, N. O. (1958). Dependency on medium and temperature of cell size and chemical composition during balanced growth of *Salmonella typhimurium*. *Journal of General Microbiology* 19(3), 592-606. [doi:10.1099/00221287-19-3-592](https://doi.org/10.1099/00221287-19-3-592)
- Scott, M., Gunderson, C. W., Mateescu, E. M., Zhang, Z. & Hwa, T. (2010). Interdependence of cell growth and gene expression: origins and consequences. *Science* 330(6007), 1099-1102. [doi:10.1126/science.1192588](https://doi.org/10.1126/science.1192588)
- Si, F., Li, D. et al. (2017). Invariance of initiation mass and predictability of cell size in *Escherichia coli*. *Current Biology* 27(9), 1278-1287. [doi:10.1016/j.cub.2017.03.022](https://doi.org/10.1016/j.cub.2017.03.022)

</details>
