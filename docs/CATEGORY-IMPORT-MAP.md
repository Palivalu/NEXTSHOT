# German-to-Albanian category import map

**Source of truth:** `assets/Data/Marker/index.xml` inside `de.ammma.filmsprache_1.5.0.zip`.  
**Target:** `www/legacy/Marker/index.xml` and dictionary pages inside `Gjuha-Filmike-Final.zip`.

## Exact structural counts

| Measure | German source | Current Albanian index |
|---|---:|---:|
| Category nodes | 27 | 22 |
| Entry placements | 136 | 110 |
| Unique dictionary pages | 113 | 91 |

The source tree has four root branches:

1. **Kuadri dhe kinematografia** — 8 direct subcategories; the camera-movement category contains 3 nested subcategories.
2. **Montazhi dhe postproduksioni** — Montazhi; Parimi i vazhdimësisë; Kalimet / tranzicionet; Ritmi dhe koha.
3. **Tingulli (zhurmat dhe muzika)** — Atmosfera zanore; Efekti zanor; Muzika; Të folurit / zëri.
4. **Dramaturgjia** — Struktura me tre akte; Struktura me pesë akte; Udhëtimi i heroit; Konstelacioni i personazheve.

The complete German source labels, entry order, lex filenames and image references are preserved in the source XML. The Albanian labels above are proposed translations and need editorial approval before publication.

## Current Albanian omissions

The 26 omitted placements resolve to 22 unique Albanian dictionary pages. All 22 HTML pages already exist in `www/legacy/Lex/`; the omission is in the category index, not in the dictionary corpus.

### Montazhi dhe postproduksioni → Kalimet / tranzicionet
- `lex_wipe.html` — Wischblende (wipe transition)

### Dramaturgjia → Struktura me tre akte
- `lex_dreiaktstruktur.html`
- `lex_drama_exposition.html`
- `lex_klimax_hoehepunkt.html`
- `lex_katastrophe_verklaerung.html`
- `lex_mid_point.html`
- `lex_plot_point.html` — two distinct placements: Plot Point 1 and Plot Point 2

### Dramaturgjia → Struktura me pesë akte
- `lex_fuenfaktstruktur.html`
- `lex_drama_exposition.html` — second placement of this page
- `lex_fuenf_steigerung.html`
- `lex_klimax_hoehepunkt.html` — second placement of this page
- `lex_fuenf_fall_umkehr.html`
- `lex_katastrophe_verklaerung.html` — second placement of this page
- `lex_fuenf_absteigend.html`
- `lex_fuenf_aufsteigend.html`

### Dramaturgjia → Udhëtimi i heroit
- `lex_heldenreise.html`
- `lex_held.html`
- `lex_herold.html`
- `lex_mentor.html`
- `lex_trickster.html`
- `lex_gestaltwandler.html`
- `lex_schwellenhueter.html`
- `lex_schatten.html`

### Dramaturgjia → Konstelacioni i personazheve
- `lex_hauptfigur.html`
- `lex_nebenfigur.html`

## Illustration audit

All 136 source image references were checked against the Albanian archive. The four plot/structure illustrations below do not have raster PNG variants in the Albanian density folders, but **their matching SVG files are present** in `www/legacy/Lex/Images/`. They are not missing illustrations; the reader/category renderer should use SVG as the fallback or generate the raster variants.

- `visual_plot_point_2_de.svg`
- `visual_fuenf_exposition_de.svg`
- `visual_fuenf_hoehepunkt_de.svg`
- `visual_fuenf_katastrophe_de.svg`

The remaining matching image references have an Albanian raster variant (some use a localized filename or a density-specific directory). Do not replace a matching image merely because its German source filename differs.

## Import rules

1. Use the German `Marker/index.xml` as the canonical ordering and relationship source.
2. Preserve every category node and all 136 placements, including repeated lex pages.
3. Resolve each `lex` filename against the existing Albanian dictionary pages.
4. Keep the source German category and entry labels in metadata for traceability.
5. Display the Albanian dictionary page title as the default entry label; where the source has distinct variants for the same page, preserve the individual placement and its source image.
6. Use the matching Albanian raster asset where present; otherwise use the existing SVG.
7. Keep alphabetical dictionary search as a separate route. Categories are an additional browsing structure, not a replacement for A–Z.
8. Keep any future lecturer-created categories/tags separate from this imported source hierarchy.

## QA checks required after implementation

- Exactly 27 category nodes.
- Exactly 136 placements.
- Exactly 113 unique linked dictionary pages.
- No unresolved Albanian `lex` references.
- No duplicate placements silently collapsed.
- Every category image resolves to a local raster or SVG asset.
- All four root branches and all nested categories are visible and navigable.
