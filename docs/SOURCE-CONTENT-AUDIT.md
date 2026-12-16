# GJUHA FILMIKE — source audit

**Status:** Initial structural audit of the exact uploaded archives  
**German reference:** `de.ammma.filmsprache_1.5.0.zip`  
**Current Albanian project:** `Gjuha-Filmike-Final.zip`  
**Audit date:** 2026-12-15

## 1. Archive integrity and project baseline

Both ZIP archives were opened and their CRC checks passed. The German package is an Android APK archive containing its editable-looking HTML/data payload under `assets/Data/`. The Albanian ZIP contains the web application under `Gjuha-Filmike-Final/`.

The existing Android build pipeline is working: GitHub Actions run [49638018635](https://github.com/Palivalu/GjuhaFilmike/actions/runs/49638018635) completed successfully, including extraction of the exact ZIP, project validation, Android build and APK artifact upload. Keep `main` as the stable APK baseline while the new platform is developed on this branch.

## 2. German source structure: the actual hierarchy

The German APK contains `assets/Data/Marker/index.xml`. This is a nested category index, not merely an alphabetical dictionary. It contains **27 category/subcategory nodes**, **136 category-entry placements**, and **113 unique linked dictionary pages**. Some concepts deliberately appear in more than one place, so category membership must be modeled as many-to-many rather than forcing every term into one category.

The source hierarchy is:

### Einstellung/Kinematografie
- Mise-en-Scène
- Beleuchtung
- Objektiv
- Fokus
- Einstellungsgröße
- Kameraperspektive
- Kamerabewegung
  - Fixierte Kamera
  - Mobile Kamera
  - Scheinbare Kamerabewegung
- Erzählperspektive

### Schnitt/Postproduktion
- Schnitt
- Kontinuitätsprinzip
- Überblendung
- Tempo und Zeit

### Ton (Geräusche und Musik)
- Atmo
- Toneffekt
- Musik
- Sprache

### Dramaturgie
- 3-Akt-Struktur
- 5-Akt-Struktur
- Heldenreise
- Figurenkonstellation

The exact source names and all 136 placements should be retained in a machine-readable import map. Albanian display labels are editorial translations to be reviewed; the German names remain preserved as source metadata.

## 3. Comparison with the Albanian archive

| Measure | German APK | Albanian ZIP |
|---|---:|---:|
| Dictionary HTML pages | 426 | 426 |
| Category/subcategory nodes | 27 | 22 |
| Category-entry placements | 136 | 110 |
| Unique dictionary pages linked from category index | 113 | 91 |
| Check pages | 18 | 18 |
| MCheck pages | 17 | 17 |

The Albanian `www/legacy/Marker/index.xml` has 22 nodes and 110 placements, but its category names are still English. Its root branches are `shot`, `cut/editing`, and `sound and music`. The complete `Dramaturgie` branch is absent.

There are **22 unique dictionary pages from the German category index not represented in the Albanian category index** (26 placements, because some pages are reused). They are:

- `lex_wipe.html`
- `lex_dreiaktstruktur.html`
- `lex_drama_exposition.html`
- `lex_klimax_hoehepunkt.html`
- `lex_katastrophe_verklaerung.html`
- `lex_mid_point.html`
- `lex_plot_point.html`
- `lex_fuenfaktstruktur.html`
- `lex_fuenf_steigerung.html`
- `lex_fuenf_fall_umkehr.html`
- `lex_fuenf_absteigend.html`
- `lex_fuenf_aufsteigend.html`
- `lex_heldenreise.html`
- `lex_held.html`
- `lex_herold.html`
- `lex_mentor.html`
- `lex_trickster.html`
- `lex_gestaltwandler.html`
- `lex_schwellenhueter.html`
- `lex_schatten.html`
- `lex_hauptfigur.html`
- `lex_nebenfigur.html`

All 22 corresponding Albanian HTML pages exist in `legacy/Lex/`. This is therefore primarily an **index/navigation omission**, not proof that the pages themselves are missing. The source has 26 placements because the same exposition, climax, resolution and plot-point pages are used in more than one dramatic structure.

The Albanian package also marks 11 HTML pages in the `supplements` array of `content-index.json`. On inspection, all 11 are also present in the 426-entry `terms` array and therefore participate in the normal glossary index/search. The `supplements` array is a separate classification list, not 11 additional pages outside the 426. Their content still needs editorial review and their supplemental status should be made discoverable in the interface.

## 4. Why the categories are not visible in the current app

The current `www/app.js` loads `content-index.json` and renders the 426 terms alphabetically. It does not load or render `legacy/Marker/index.xml`. Every indexed term currently has the same section value, `Fjalori`. The marker hierarchy therefore exists as a legacy data file but is not connected to the modern interface.

The fix is not to invent a new classification from scratch. Import the German hierarchy, link it to the existing Albanian term IDs, translate the category labels, and preserve all repeated placements and source ordering. Then allow additional lecturer-defined tags/categories without changing the source hierarchy.

## 5. Current administration and classroom gaps

Verified from `www/app.js` and `www/index.html`:

- The administrator PIN is stored locally and unlocks an interface on that device. It is not server authentication.
- New terms can be created as local rich-text HTML with limited formatting.
- A new book/collection stores only a name and description.
- A book cannot currently contain a nested table of contents, chapter tree, content blocks, media library, publication status or student assignments.
- The book list is local and does not synchronize between devices.
- The application has no real student accounts, class groups, enrollments, assignments, screenplay-submission workflow, version history, teacher feedback, grading, or online test engine.
- The current backup exports local edits, terms, book metadata, bookmarks and notes; it is not a shared platform backup.

These are genuine product gaps, not merely unfinished visual details.

## 6. Mobile layout finding

The app uses `viewport-fit=cover`, and the bottom navigation accounts for `env(safe-area-inset-bottom)`. The top bar is sticky at `top: 0` with a fixed height (72px desktop; 64px on small screens). The current CSS does not apply a top safe-area inset to the top bar. This is why the status-bar / battery area is not yet integrated as a deliberate edge-to-edge design.

Implementation must use native Android window insets and CSS safe-area values; never hard-code a universal status-bar height. Backgrounds may extend behind the system bar, while interactive controls remain in the safe area.

### Category hierarchy parity

The German source XML contains **27 category nodes, 136 term placements and 113 unique glossary pages**. The old Albanian category XML contained only 22 nodes, 110 placements and 91 unique pages. The new Albanian category map restores the full 27/136/113 structure, and its 136 page placements match the German XML exactly, including repeated placements.

## 7. Direct comparison with the original German archive (16 December 2026)

The exact German archive and the Albanian final ZIP were reopened and compared directly.

- Dictionary pages: **426 German / 426 Albanian**, with identical 426 filenames; no German-only or Albanian-only glossary HTML pages.
- Checklists: **18 Check / 18 Check** and **17 MCheck / 17 MCheck**, with matching filenames.
- Illustrations: the German dictionary pages contain **623 image-reference occurrences across 196 unique image filenames**. Every unique source illustration has an Albanian counterpart in the package: 170 use the localized filename with the `_de` suffix removed, and 26 SVG diagrams retain their exact source filenames. The four structure/plot SVGs noted in the earlier audit are present. One remaining page-level omission was found in `lex_wipe.html`: the Albanian image asset existed but was not linked; the development build now restores that illustration reference. After this repair, all **623/623 image-reference occurrences match page by page** after raster `_de` filename normalization and exact SVG filename retention.
- Existing translation supplements: 14 Albanian dictionary pages already contain explicit `Plotësim:` passages.
- A comparative length screen identified 40 pages where the Albanian body text is materially shorter than the German source. Manual review of those 40 found four omitted details and one inaccurate location description; these are now corrected in the development build: catchlight/key-light distinction, diffuser contrast-softening mechanism, elliptical editing's time-passage effect, pure hue/no black-white tinting, and the definition of a filming location.
- The 11 entries in `content-index.json`'s `supplements` array are already included in the 426-term index; this is a classification list, not 11 extra terms.

This is a targeted source comparison, not yet a full academic proofreading of all 426 translations. The remaining entries still require human terminology and sentence-level review.

## 8. Illustration path integrity finding

A second pass checked the actual relative paths inside every Albanian legacy HTML page against the packaged directory tree. It found 293 local image references using `../bilder/...`, while the matching files are stored under `legacy/Lex/Images/`. All 293 referenced filenames were present in that folder; the defect was the relative path, not missing image files.

The development build now rewrites these legacy paths to `Images/...` without modifying the image assets and runs `scripts/validate-media-paths.js` to verify every local `src` and `poster` reference under `legacy/`. A local check against the current packaged source resolved all 1,270 local media/resource references across the legacy HTML pages with zero missing paths.

## 9. Translation and rights caveat

The project’s existing `SOURCE-AUDIT.md` records 14 entries enriched from the German version and explicitly says that the check was structural, not a sentence-by-sentence academic translation certification. The matching count of 426 HTML pages does **not** prove that all German content has been translated completely or accurately.

The German package’s author, publisher, image credits and license information are in its Info material. The Albanian app must continue to preserve author attribution, publisher details, image credits, licenses and source notes. The source should not be paraphrased or republished beyond the rights available to the project.

## 10. Required next content tasks

1. Generate a complete import map from the German `Marker/index.xml`, retaining all 136 placements and 27 nodes.
2. Translate and review category/subcategory labels in Albanian.
3. Reconnect all 113 unique category-linked dictionary pages, including the omitted Dramaturgy branch and wipe transition.
4. Inspect the image references for the restored branch. All source illustrations were checked against the Albanian archive. Four plot/structure illustrations have no raster PNG variants in the Albanian density folders, but their matching SVG files are present in `www/legacy/Lex/Images/`; use those SVGs as fallback or generate raster variants.
5. Review the 11 entries marked in `supplements`; they are already included in the 426-term index, but their supplemental status is not yet surfaced as a distinct browse filter.
6. Compare the 426 German/Albanian page bodies for translation completeness in a separate editorial QA pass; do not infer completeness from file counts.
7. Preserve the 18 Check and 17 MCheck tools and their original ordering.

## 11. Reference files

- German hierarchy: `assets/Data/Marker/index.xml`
- German dictionary pages and media: `assets/Data/Lex/`
- German checklists: `assets/Data/Check/` and `assets/Data/MCheck/`
- German credits and rights: `assets/Data/Info/`
- Albanian hierarchy: `www/legacy/Marker/index.xml`
- Albanian dictionary: `www/legacy/Lex/`
- Albanian content index: `www/content-index.json`
- Current UI and behavior: `www/index.html`, `www/app.js`, `www/app.css`
- Current technical validation: `scripts/validate.js`
