# Fading West home configurator: test version

A working test of the home configurator for the Cypress, Aspen and Redwood collections. Plain HTML, CSS and JavaScript on the same page setup as the [FadingWest](https://github.com/tbfw2026/FadingWest) site, with no build step and nothing to install.

Every page asks search engines not to list it. Nothing typed into the quote form is sent or saved.

## Pages

| File | Page |
|---|---|
| `index.html` | Start: pick a collection, then a floor plan |
| `floor-plans.html` | All 21 floor plans with filters and a compare tray |
| `compare.html` | Up to three homes side by side, two on a phone |
| `design.html` | The configurator, one page for all three collections |
| `quote.html` | The finished design, the request form and a print version |
| `cypress-collection.html`, `aspen-collection.html`, `redwood-collection.html` | Copies of the live collection pages with three new links: Compare floor plans, Design this home, Add a bolt-on |

All other menu links go to the main site.

## Changing prices and options

Everything is in `js/catalog.js`, and every page reads it.

- **Option prices** are the `prices` list at the top. `null` shows "Price to come" and stays out of the estimate. A number (`12000`) or a low and high pair (`[9000, 15000]`) adds to the estimate right away.
- **Homes** are in `models`: sizes, layouts, exterior looks, photos and drawings.
- **Finishes** and **bolt-ons** have their own lists above the homes.

## How the estimate works

Square feet times a low and a high rate per square foot. The rates were worked out from the published price range of each home, and every home's range matches the one on its collection page.

## Design links

The address of `design.html` always holds the current design, so a copied link reopens it exactly:

- `design.html?collection=aspen` opens a collection
- `design.html?home=eagle` opens a home
- `design.html?home=eagle&step=add` opens a home at a step: `plan`, `size`, `ext`, `int`, `add` or `est`

## The look

Light on purpose, after samara.com: bold page titles and the main site's all-caps red eyebrows, with regular weights and sentence case everywhere else, soft corners, pale fills instead of outlines, and nothing dark over photos. Navy, gold, Saira and Montserrat stay. The rules are at the top of section 2 in `css/configurator.css`. The three collection page copies keep the main site's look.

## Folders

- `js/configure.js`: the configurator. `js/site-page.js`: the header menus.
- `css/configurator.css`: styles for the new pages.
- `js/dc-lite.js`, `js/fw-menu.js`, `css/fw-site.css`: unchanged copies from the main site.
- `assets/`: photos and drawings from the main site, plus eight finish samples (`finish-*.jpg`) and a navy logo.

## When you change a style or script file

Browsers keep their own copy of `css/` and `js/` files for about 10 minutes. Each page asks for them with a version at the end, like `css/configurator.css?v=1a2b3c4d`. Change that version in every page that uses the file, and visitors get the new one right away. Without it, a new page can show up in an old style.

## Run it locally

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages

In the repository, go to **Settings › Pages**, set the source to **Deploy from a branch**, choose `main` and `/ (root)`, and save.

## Before this goes on the main site

- **Prices.** Every entry in the `prices` list is still empty.
- **Rates.** Confirm the rates per square foot.
- **Finishes.** The test includes the Ascent Series with Cypress and Redwood homes and the Summit Series with Aspen homes. Confirm.
- **Sizes.** 16′ sizes for Elk Ranch, Eagle, Cloud Ranch and Bighorn Ranch; a 16′ price for Harvard.
- **Bolt-ons.** Where each one attaches, and whether they suit Redwood homes built 14′ wide.
- **Kitchen island.** Which floor plans take one.
- **Brick.** Only Shavano, Blanca and Ellingwood have a picture with brick.
- **Interior view.** The kitchen is a line drawing that takes on the chosen colors.
- **Quote form.** Connect a form service.
- **Finish samples.** Small crops from the finishes guide. Replace them with full-size photos.
