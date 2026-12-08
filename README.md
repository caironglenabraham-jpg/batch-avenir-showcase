# Batch AVENIR — MSU-IIT BS Entrepreneurship 2025–2029

A static showcase site. No build step, no framework, no npm install. Open `index.html` in a browser and it works.

---

## Why this version works on GitHub Pages

The earlier build broke on GitHub for three reasons. All three are fixed here:

| Problem | Fix in this build |
| --- | --- |
| GitHub Pages is **case-sensitive** (Linux); Windows is not. `BorealisDeli Biscoff Tiramisu.jpg` ≠ `borealis-deli-tiramisu-biscoff.jpg`. | Every filename is lowercase, hyphenated, no spaces. |
| GitHub Pages runs **Jekyll** by default, which silently drops files and folders starting with `_`. | A `.nojekyll` file sits at the root. Keep it. |
| Profile pages used **query strings** (`group.html?id=…`), which some hosts mangle. | Profiles use **hash routing** (`group.html#borealis-deli`) — works on any static host, including opening the file directly from disk. |

All internal links are **relative** (`assets/css/styles.css`, `groups.html`), so the site works at a domain root *and* in a subfolder like `https://user.github.io/repo/`.

---

## Publishing to GitHub Pages

1. **Create a repository** on GitHub. It must be **public** — free accounts cannot publish Pages from a private repo.
2. **Upload the contents of this folder** — `index.html`, `groups.html`, `group.html`, `research.html`, `products.html`, `faculty.html`, `about.html`, `assets/`, `.nojekyll`. Not the folder itself. `index.html` must sit at the repo root.
3. **Settings → Pages → Source: Deploy from a branch → Branch `main`, folder `/ (root)` → Save.**
4. Wait 1–2 minutes. Your site is at `https://<your-username>.github.io/<repo-name>/`.

**If you see a 404:** `index.html` is one level too deep. Move it to the repo root.

**If the page loads but has no styling:** the `assets/` folder didn't upload, or it uploaded as `Assets/`. Case matters.

**If images show "Image pending":** the file is missing, or its name doesn't match exactly. The placeholder tells you the exact filename it wants.

### Updating later

Edit a file, commit, push. GitHub Pages rebuilds automatically in about a minute. No re-upload of the whole folder.

---

## File map

```
.
├── index.html            Home — hero, stats, nine group cards
├── groups.html           Group directory
├── group.html            Single profile (reads the #hash)
├── research.html         All nine papers, keywords, full abstracts
├── products.html         Photographs organised by group and stage
├── faculty.html          BMC / RMP / Research activities + advisor
├── about.html            Status-label legend and editorial rules
├── .nojekyll             Stops GitHub from running Jekyll — do not delete
├── assets/
│   ├── css/styles.css    All styling
│   ├── js/data.js        ← THE ONLY FILE YOU EDIT FOR CONTENT
│   ├── js/app.js         Rendering logic — you don't need to touch this
│   └── img/              ← DROP YOUR PHOTOS HERE (see img/README.md)
└── README.md
```

---

## Editing content

Everything lives in `assets/js/data.js`.

- `SITE` — batch name, intro line, advisor, shared class folder link, hero image
- `STAGES` — the five status labels and their colours
- `FACULTY` — the three academic activities
- `GROUPS` — the nine profiles

Each group:

```js
{
  slug: "borealis-deli",          // used in the URL — lowercase-with-hyphens
  name: "BorealisDeli",           // the business name — the public identity
  groupLabel: "Katching Group",   // supporting context, may be ""
  members: ["...", "..."],
  product: "Tiramisu Deserts, Korean Iced Coffee.",
  stage: "selling",               // selling | pitch | prototype | concept | research
  statusNote: "Plain-English status paragraph.",
  research: {
    title: "...",
    link: "https://doi.org/...",
    linkType: "DOI",              // "DOI" or "Google Drive"
    keywords: "...",
    abstract: "..."
  },
  images: [ { file: "borealis-deli-logo.jpg", alt: "...", caption: "..." } ],
  docs:   [ { label: "Business Model Canvas (BMC)", url: "https://..." } ]
}
```

**Rules to keep it working:**

- Keep the same keys. Change only the values.
- `stage` must be one of `selling`, `pitch`, `prototype`, `concept`, `research`.
- `slug` must be lowercase with hyphens, and unique.
- `abstract` — use `\n\n` between paragraphs.
- `images[].file` must match a real filename in `assets/img/` exactly, including case.

---

## Adding a photograph

1. Resize to 1600 px on the long edge, WebP or JPG, under ~300 KB.
2. Name it `<group-slug>-<what-it-shows>.jpg` — e.g. `kiyupals-palapa-coated-kiyuning.jpg`.
3. Drop it in `assets/img/`.
4. If it's a **new** slot, add an entry to that group's `images` array in `data.js`. If it's replacing an existing slot, just overwrite the file — no code change.

Full filename list: `assets/img/README.md`.

---

## Theming

Colours are at the top of `assets/css/styles.css`:

```css
:root {
  --navy:   #0d2240;   /* Batch AVENIR identity */
  --maroon: #7a1f2b;   /* MSU-IIT primary      */
  --gold:   #c9a227;   /* MSU-IIT accent       */
}
```

Change those three and the whole site re-themes.

---

## Content provenance

Every research title, keyword, member name, and abstract is reproduced verbatim from the class source material. Status labels and status paragraphs are drawn from the supplied group status notes. No price, date, sales figure, award, or publication detail has been invented. Where the source is silent, the site says so.   .
