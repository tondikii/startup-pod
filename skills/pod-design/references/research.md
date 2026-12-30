# Find references worth copying ideas from

The founder should see real, excellent work and know within a minute which way to go.

**At this stage never** present an HTML page, a mockup you made, an ASCII wireframe, a contrast table or a list of links without images. If real images cannot be obtained, say so.

## Gather

1. Write one line: category, audience, platform, core task, desired character.
2. Collect at least 12 candidates over three searches run together:
   - recognized work in the same category
   - live products people use for the same core task
   - other categories that solve the same visual or interaction problem
3. Find pages by web search, for example `site:awwwards.com/sites barbershop` or `site:screensdesign.com/showcase booking`. Search in English as well as the founder's language.
4. Get the image, in this order:
   - the host's own image search
   - the bundled [fetcher](../scripts/refs.mjs): `node <this skill>/scripts/refs.mjs --out <temporary folder> <page> <page> ...`. It fetches the pages in parallel, saves each preview image and prints its title, award, size and file
   - a screenshot of the live site in the host's browser, best for real product screens

Where to look. Access was checked in December 2026 and may change.

| Source | Good for | Access |
|---|---|---|
| Awwwards `/sites/<name>` | Brand and marketing sites, award in the title | Open. Its own search pages are closed to tools, so use web search |
| ScreensDesign `/showcase/<app>` | Mobile app screens | Open |
| Land-book, Siteinspire, Lapa Ninja, Godly, Curated, Minimal Gallery, One Page Love, Dark Design | Current web design | Listing pages open with images |
| Mobbin, Refero, Page Flows | Product screens and flows | Partly open. Use only what you can see |
| Dribbble, Behance, SaaSFrame | Concepts, dashboards | Refuse automated fetching. Use the host's image search, never a workaround |

## Judge

**Open every image and look at it.** Titles and awards are not enough. Discard blank or broken images, logos, site banners, plain photographs with no interface, theme-shop templates, listicle filler and near duplicates.

Score 1 to 5 for composition, typography, distinctiveness, fit with this product, and how it would hold up with real content. Keep what averages 4 or more with nothing under 3. Work older than about four years needs a reason. If too few pass, search again with better terms. Do not lower the bar to fill the page.

## Show

Offer **three directions** that differ in layout, density, type and mood. A recolored layout is not a new direction. Put your recommendation first. For each one:

- a short name and one line on the feeling
- three real images, at least one showing screens for the product's core task
- colors in words with two to four hex values, type style, who it suits, the main trade-off

Then show **four to six references to explore**, each with an image, one sentence on what to learn from it, and the direct page link. Give the award or live-product status only as the source states it. Say which ones you saw only as a preview image.

Display them in the conversation as the [host notes](shared/hosts.md) describe. Keep the text short enough that the images lead. Then ask one question: the three directions as options, with free text for mixing them, such as the layout of one with the colors of another.

These images belong to their owners. Keep them in a temporary folder, never commit them or use them as product assets, and turn the ideas into original work.
