# Image drop folder

Drop every photograph into **this folder** (`assets/img/`) using the exact filename below.

**Rules for the filenames — do not change them:**

- all lowercase
- hyphens instead of spaces
- no accents, no parentheses, no apostrophes
- `.jpg` unless the file is already `.png` or `.webp` — if you use a different extension, update the matching `file:` value in `assets/js/data.js`

**Why lowercase and hyphens matter:** GitHub Pages runs on Linux, which is case-sensitive. `BorealisDeli Biscoff Tiramisu.jpg` and `borealis-deli-tiramisu-biscoff.jpg` are two different files there, and the site will show a placeholder if they don't match exactly. Windows will happily open either one, which is why a site can look fine on your laptop and broken on GitHub.

**Any file you skip is fine.** The site shows a clean labelled placeholder naming the missing file — it never breaks and never substitutes a stock photo.

**Before uploading, resize:** long edge 1600 px, WebP or JPG, under ~300 KB. Compress free at [squoosh.app](https://squoosh.app).

---

## BorealisDeli

| Filename | What it should show |
| --- | --- |
| `borealis-deli-logo.jpg` | Brand logo — the aurora mark |
| `borealis-deli-tiramisu-biscoff.jpg` | Tiramisu tub with a Lotus Biscoff biscuit |
| `borealis-deli-tiramisu-classic.jpg` | Classic tiramisu, cocoa-dusted, on a wooden board |
| `borealis-deli-tiramisu-strawberry.jpg` | Strawberry tiramisu with fresh strawberries and cream |
| `borealis-deli-chingu-tiramisu-latte.jpg` | Chingu Café vanilla latte with a tiramisu cup |
| `borealis-deli-menu.jpg` | The Tiramenu board |
| `borealis-deli-stall-table.jpg` | Selling stall with the branded table cover |
| `borealis-deli-stall-tent.jpg` | Red tent stall with three members and the banner |

## Snap and Snack

| Filename | What it should show |
| --- | --- |
| `snap-and-snack-photobooth-concept.jpg` | Photobooth-with-edible-props concept image |

## KamoTasty

| Filename | What it should show |
| --- | --- |
| `kamotasty-sweet-potato-buchi.jpg` | Sweet Potato Buchi, sesame-coated, broken open |
| `kamotasty-sweet-potato-pillows.jpg` | Sweet Potato Pillows in a paper basket |
| `kamotasty-sweet-potato-mochi.jpg` | Sweet Potato Mochi, halved to show the filling |

## ChocoLadies

| Filename | What it should show |
| --- | --- |
| `chocoladies-chocolate-mashed-potato.jpg` | Chocolate Mashed Potato with Chocolate Ganache |

## Favrique

No product photograph supplied. Add one as `favrique-<content>.jpg` and register it in `data.js`.

## CORP XYZ

| Filename | What it should show |
| --- | --- |
| `corp-xyz-gelandinho-prototype.jpg` | The Gelandinho inedible prototype |

## GreenSum

| Filename | What it should show |
| --- | --- |
| `greensum-siomai.jpg` | Siomai |
| `greensum-siopao.jpg` | Siopao |
| `greensum-xiaolongbao.jpg` | Xiao long bao |

> GreenSum is at research stage — no products have been produced or sold. Only use the group's own photographs here, not stock or watermarked images.

## TunTuronTonTon…Ton

| Filename | What it should show |
| --- | --- |
| `tunturontonton-ube-cheese-turon.jpg` | Ube Cheese Turon |

## KiyuPals

| Filename | What it should show |
| --- | --- |
| `kiyupals-palapa-coated-kiyuning.jpg` | Palapa-Coated Kiyuning (Turmeric Rice) |

## Site-wide

| Filename | What it should show |
| --- | --- |
| `batch-avenir-class-photo.jpg` | Class or group photograph for the home page hero |

## Faculty portraits — optional

| Filename | Who |
| --- | --- |
| `faculty-sir-marlos.jpg` | Sir Marlos (BMC activity) |
| `faculty-maam-beatriz.jpg` | Ma'am Beatriz (Risk Management Plan) |
| `faculty-sir-jj.jpg` | Sir JJ (Research Paper) |

If these are absent, the faculty cards show the person's initials instead. No portrait is invented.

---

## Adding a new image

1. Name it `<group-slug>-<what-it-shows>.jpg` and drop it in this folder.
2. Open `assets/js/data.js`, find that group's `images: [...]` array, and add:

```js
{ file: "group-slug-what-it-shows.jpg", alt: "Describe what is actually in the photo", caption: "Short label" }
```

3. Save and reload. No other change is needed.
