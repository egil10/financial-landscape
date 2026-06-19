# The Norwegian Financial System — an interactive map

A living, interactive map of Norwegian finance: **who holds the capital, who invests
it, who intermediates, who needs it — and who oversees, funds, advises & supplies the
whole machine.** Built as a fast, dependency-free static site you can host on GitHub
Pages.

👉 **Open `index.html`** in a browser, or visit the published site once Pages is enabled
(see *Deploy* below).

![Domains](https://img.shields.io/badge/domains-20-2F6B4F) ![Institutions](https://img.shields.io/badge/institutions-150%2B-0E7C86) ![No build step](https://img.shields.io/badge/build-none-1F5FA6)

---

## What it does

The system is drawn as a **value chain** that flows left → right:

> **Capital owners** → *allocate capital* → **Buy side** → *trade & execute* →
> **Sell side** → *raise capital* → **Issuers** … and ownership, dividends & returns
> flow back.

Around that spine sit the domains that **oversee** it (the central bank, the FSA, the
Ministry of Finance, the EEA), **fund** it (banks, public capital), **advise** it
(consulting, audit & law) and **supply** it (markets, data, energy & fintech).

Interactions:

- **Hover** any domain to trace its relationships — connected domains light up, the rest
  dim, and the relevant lines are highlighted.
- **Click** a domain to open a drawer with a short explainer, its connections, and the
  real institutions in it (with logos).
- **Search** to highlight any domain or institution.
- **Filter** relationship types by tapping items in the legend.
- Fully **responsive** — the relationship lines are drawn live from element positions and
  redraw on resize; on narrow screens the map becomes a clean vertical read.

Names are illustrative of each domain, not exhaustive — and nothing here is investment
advice.

---

## Structure

```
index.html                  # page shell (header, toolbar, map mount, drawer)
assets/
  css/styles.css            # design system + layout + states
  js/data.js                # the model: domains, relationships, curated institutions + logos
  js/map.js                 # renderer: cards, the SVG relationship layer, interactions, drawer
logos/                      # logo images (only the ones the map uses are committed)
norway_finance_relationship_map_expanded.html   # the original static diagram (kept for reference)
```

Everything is vanilla HTML/CSS/JS — **no build step, no dependencies** (Inter is pulled
from Google Fonts with a system-font fallback).

### Editing the map

All content lives in **`assets/js/data.js`**:

- **`nodes`** — each domain: `id`, `kind` (colour family), `title`, `role`, `blurb`,
  `groups` (sub-categories of institutions), and `featured` (the few logos shown on the
  card). Logo filenames are resolved through the `L` lookup at the top of the file.
- **`edges`** — each relationship: `from`, `to`, `type` (`flow` / `market` / `oversight`
  / `advice` / `talent`), a `label`, and which sides of the cards to connect.
- **`palette`** / **`edgeStyles`** — the colours.

The grid layout (which domain sits where) is the `grid-template-areas` block in
`assets/css/styles.css` under `#map`.

To **add a logo**: drop the image in `logos/`, add it to the `L` map in `data.js`, then
reference it from a node's `featured` array or a group item. White / light logos are
listed in `darkLogos` so they render on a dark chip.

> **Note on logos:** the local `logos/` folder holds a much larger library; only the
> images the map references are committed (see `.gitignore`). To use more, drop the
> reference in `data.js` and `git add -f logos/<file>`.

---

## Deploy

### GitHub Pages
1. Push to `main` (already the default branch).
2. On GitHub: **Settings → Pages → Source: _Deploy from a branch_ → `main` / `(root)`**.
3. The site goes live at **https://egil10.github.io/financial-landscape/**.

A `.nojekyll` file is included so Pages serves the `assets/` folder untouched.

### Vercel (alternative)
Import the repo and deploy as a static site — no framework, output directory is the repo
root.

---

*Logos are the property of their respective owners and are used here for identification
in an educational context.*
