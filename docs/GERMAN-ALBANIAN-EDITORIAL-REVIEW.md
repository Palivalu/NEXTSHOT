# German–Albanian Editorial Review — NEXTSHOT

**Review date:** 18 December 2026  
**Working branch:** `content/de-sq-editorial-review`  
**Base:** `development` at the time the review branch was created  
**Purpose:** Complete the editorial follow-up identified by AI4 without replacing the Albanian corpus or importing unlicensed German media.

## Source integrity

The original German source archive and the Albanian source archive were retrieved from the user's Library and tested with `unzip -tq`.

| Source | File | SHA-256 |
|---|---|---|
| German | `de.ammma.filmsprache_1.5.0.zip` | `fb0ab9c8d1e7967f9ff6011b95057d69c5f9c4e1daf8a48b979b0be1bb350452` |
| Albanian | `Gjuha-Filmike-Final.zip` | `6b23d5150611be63401bdf1e6d0a1fc92cddd2572f46fc79795a4e011a571ef3` |

The AI4 release asset is also recorded in its report (SHA-256 `8da881811668d59d16aad81eda80cc94c42371a2d83707b9c58d0c826d33f44b`). No source archive was changed.

## 1. The 44 editorial candidates

AI4's CSV contains all 426 glossary entries; 44 entries have a visible-text length ratio below 0.75. That ratio is a review signal, not proof of missing content. German and Albanian wording lengths are not directly comparable, and many short entries are deliberate cross-references.

All 44 flagged entries were compared directly against their German counterparts.

- **9 entries corrected** in this branch to restore a missing distinction, source nuance, or accurate film terminology.
- **35 entries reviewed and retained** as acceptable concise translations or cross-references.
- **0 glossary pages missing** from the Albanian source archive among the 426 German glossary pages.

### Corrections made

| Entry | Editorial correction |
|---|---|
| `lex_hue.html` | Separates hue (nuance/colour identity) from saturation; the previous wording treated them as synonyms. |
| `lex_catchlight.html` | Corrects the distinction: catchlight must not be confused with the edge/rim light in three-point lighting, rather than the key light. |
| `lex_storyboards.html` | Replaces the inaccurate “camera distance” wording with shot size and restores the storyboard's technical planning/previsualization purpose. |
| `lex_attached_shadow.html` | Aligns the illustrative light direction and resulting self-shadow with the German source. |
| `lex_slow_cutting.html` | Restores the source's points about withdrawn/introspective characters and the viewer's time to examine action and environment. |
| `lex_structure.html` | Restores the significance of individual narrative parts within the whole story. |
| `lex_sequence.html` | Restores the qualification that common location or time is typical, but not mandatory. |
| `lex_re_establishing_shot.html` | Restores the use of the shot to reconnect the viewer with an overview of the action location. |
| `lex_30_degree_system.html` | Clarifies that the camera position relative to the subject changes by at least 30 degrees between shots; the camera does not have to move during a shot. |

The existing Albanian `lex_location.html` already contains the correct meaning when checked in the live development branch. The existing `lex_diffuser.html` also already has a supplementary sentence clarifying the contrast-softening effect. Neither needed rewriting.

## 2. Media review

AI4 listed 42 German media basenames as unmatched after suffix normalization.

Direct comparison against the Albanian package found:

- **39 image basenames have corresponding Albanian-package assets** after normalizing the German `_de` suffix. The visual pairs were checked; several intentionally contain localized labels or small presentation differences.
- `distance_de.mp4` has a corresponding `distance.mp4` in the Albanian package. Both are H.264, 1918×962, 21 seconds. The existing Albanian-package version uses English technical labels; the German-labelled variant is not needed to fill a missing asset.
- `distance_de.mp4` is not referenced by the German HTML content.
- `logo.svg` and `slogan.svg` are used by the German Info/branding page, not as missing glossary teaching media; no Albanian content dependency requires importing them.

**Decision: import 0 German-only media files.** This avoids duplication and avoids making unsupported rights claims. The German archive's `NOTICE` and `Info/licenses.html` cover Xamarin and named open-source libraries; they do **not** establish a redistribution licence for the publisher's educational illustrations, video, logo, or slogan. The original German assets remain untouched and excluded from the student package.

## 3. Category labels and structure

The AI4 structural comparison records the same counts on both sides:

- 27 category nodes
- 136 category placements
- 113 unique linked glossary pages

The 27 Albanian labels were reviewed against the German category names and the existing Albanian category structure. The labels remain descriptive and retain international terms where a forced translation would be less clear. Two labels were normalized for clarity:

- `Fixierte Kamera` → `Kamera e palëvizshme`
- `Mobile Kamera` → `Kamera e lëvizshme`

The status in `docs/category-labels.sq.json` now records that the editorial comparison is complete.

## 4. Validation performed

- German and Albanian source ZIP integrity: **PASS**
- Presence of all 44 flagged glossary pages in both source archives: **PASS**
- German-to-Albanian comparison of all 44 candidates: **COMPLETE**
- Link targets used by the corrected entries: **12 checked, 0 missing**
- Category structure counts: **27 / 136 / 113 match** (from the AI4 structural audit and its category map)
- German media import: **0 files imported**
- Full Android build / APK verification: **not part of this editorial change and not claimed here**

## Final editorial outcome

The AI4 follow-up is complete at the content-review level: all 44 length-ratio candidates have been examined, 9 genuine wording issues have been corrected, 35 concise entries have been retained, category labels have been reviewed, and no German media has been imported without a rights basis.

This branch is a review-ready change set. It has **not** been merged into `development` or `main`.
