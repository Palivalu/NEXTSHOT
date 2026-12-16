# GJUHA FILMIKE — Platform redesign

**Branch:** `platform-redesign`  
**Base:** `main`  
**Status:** First structural redesign pass; not yet accepted or merged.

## Product direction

This branch starts a new interface architecture rather than extending the previous visual skin. The existing Albanian source content, category index, glossary, checklists, legacy reading pages, book editor, book reader and local media are retained. The new shell reorganizes how learners reach them.

## New information architecture

- **Kryefaqja:** editorial orientation, global entry search, core learning destinations and the complete discipline map.
- **Fjalori A–Z:** existing 426-term glossary and alphabetic lookup.
- **Temat:** existing 27-category / 136-placement source hierarchy.
- **Analiza:** existing 35 checklists and analytical tools.
- **Biblioteka:** built-in reference collection and structured authored books.
- **Teori dhe histori, Kritikë, Regji, Dramaturgji dhe skenar:** visible destinations reserved for forthcoming book collections.
- **Mësimi:** reserved destination for courses, modules, lessons, cohorts and student progress.
- **Studio:** reserved destination for screenplays, creative projects, versions and lecturer feedback.
- **Llogaria / Administrimi:** existing local profile and content administration; server-backed roles are not claimed to exist.

Phone navigation uses a fixed bottom bar and a single-column reading layout. Wide screens use a persistent left navigation rail. All destinations remain reachable through visible controls; gestures are not required.

## Status language

- **Në përgatitje:** the destination is part of the new product structure, but its full content or workflow is not implemented.
- **Së shpejti:** the destination is reserved for a later platform phase.
- Existing functional areas are not marked complete merely because they have a destination in the interface.

## Integration of the 36-point master roadmap

The existing `docs/MASTER-ROADMAP.md` remains the authoritative implementation checklist. All 36 points belong to this redesigned platform; none are a separate old-interface project.

| Roadmap area | New destination / system |
|---|---|
| 1–6 Home, navigation and search | New shell, home, global search, responsive rail and bottom navigation |
| 7–15 Existing source, glossary, categories, media, editor, backup and QA | Fjalori, Temat, Analiza, Biblioteka, Lexuesi and Administrimi |
| 16–18 Accounts, teaching and student work | Mësimi and Studio; visibly forthcoming until secure backend workflows exist |
| 19–28 AI filmmaking book and curriculum | New book collection and dedicated course/learning destination |
| 29–36 Shared textbook, media, assessment, progress, credits and publishing | Shared Biblioteka / textbook system and publishing administration |

## Exact placement of all 36 roadmap steps in the new product

The roadmap is one product plan. The interface exposes the destinations now; unfinished functionality remains visibly marked rather than represented as complete.

| Step | New-design placement | Interface status |
|---:|---|---|
| 1 | Header discipline links and desktop/mobile navigation | Direct navigation present; rotating identity animation remains |
| 2 | Editorial home hero | First redesign pass present |
| 3 | Home search overlay and glossary/category/book search service | Glossary and analysis suggestions in progress; full-index search remains |
| 4 | Fjalori, Analiza, Teori/Histori/Kritikë destinations | Existing core destinations retained; new discipline content forthcoming |
| 5 | Biblioteka, Mësimi, Book II / Generative collection | Library retained; future learning and book destinations visibly marked |
| 6 | Responsive rail, bottom navigation, safe-area and scrolling | Shell implemented; real-device and tablet QA pending |
| 7 | Temat / source category browser | Existing 27-category tree retained; acceptance testing pending |
| 8 | Fjalori A–Z | Existing 426 entries retained; full QA pending |
| 9 | Lesson media and source illustration system | Existing media retained; offline audit pending |
| 10 | Biblioteka / Administrimi / book editor | Existing local editor retained; lifecycle tests pending |
| 11 | Shared textbook structure and reader | Existing reader/editor structure retained; navigation QA pending |
| 12 | Editor media upload blocks and media library | Existing local upload support retained; validation and metadata work pending |
| 13 | Book backup and restore tools | Existing local backup tools retained; recovery testing pending |
| 14 | Responsive shell and component QA | Automated source checks added; phone/tablet/desktop QA pending |
| 15 | Editorial review workspace | Human proofreading and publication review still required |
| 16 | Llogaria / Administrimi | Existing local profile/admin only; secure server identity not implemented |
| 17 | Mësimi → Kurset dhe klasat | Visible as forthcoming; no fake enrollment functionality |
| 18 | Studio → Detyrat dhe puna studentore | Visible as forthcoming; no fake grading or cloud sync |
| 19 | Book II research and curriculum references | Dedicated Generative collection; academic research phase |
| 20 | Book II title, scope and learning outcomes | Kinematografia Gjenerative explicitly shown as a working proposal |
| 21 | Book II foundations and prompt design | Under construction |
| 22 | Book II development and pre-production | Under construction |
| 23 | Book II visual development | Under construction |
| 24 | Book II image/video generation | Under construction |
| 25 | Book II performance, sound and post-production | Under construction |
| 26 | Book II hybrid production workflows | Under construction |
| 27 | Book II practical projects and exercises | Under construction |
| 28 | Book II rights, ethics and authorship | Under construction |
| 29 | Shared template in Biblioteka | Existing shelf, nested chapters and reader retained; template expansion pending |
| 30 | Shared visual/media blocks in book editor | Existing media blocks retained; rich-media expansion pending |
| 31 | Exercises and assessment blocks | Reserved in shared book/learning architecture; forthcoming |
| 32 | Reader bookmarks, notes, highlights and progress | Reserved in reader architecture; forthcoming |
| 33 | Book metadata, citations, credits and licenses | Publication metadata expansion pending |
| 34 | Draft/review/publish and version history | Existing draft/published distinction retained; review/version history expansion pending |
| 35 | Twelve-book catalogue and cross-links | All twelve subjects represented in home catalogue; content remains forthcoming where not authored |
| 36 | Publication review and release gate | Required release process; not yet complete |

### The twelve-book catalogue in the new navigation

1. **Book I — Gjuha Filmike:** Fjalori, Temat, Analiza and Biblioteka.
2. **Book II — Kinematografia Gjenerative:** generative.
3. **Book III — Dramaturgjia dhe Skenarizmi:** screenwriting.
4. **Book IV — Kinematografia dhe Gjuha Vizuale:** visual.
5. **Book V — Montazhi dhe Postproduksioni:** editing.
6. **Book VI — Regjia e Filmit:** directing.
7. **Book VII — Aktrimi dhe Personazhi në Film:** acting.
8. **Book VIII — Dizajni i Skenografisë dhe Botës Filmike:** productionDesign.
9. **Book IX — Zëri, Muzika dhe Dizajni Akustik:** sound.
10. **Book X — Produksioni dhe Organizimi i Filmit:** production.
11. **Book XI — Teoria, Historia dhe Kritika e Filmit:** theory.
12. **Book XII — Animacioni dhe Efektet Vizuale:** animation.

## Non-negotiable preservation and content rules

1. Preserve the 426 glossary entries, source category relationships, checklists, illustrations, translations and legacy page references.
2. Preserve current reader/editor handlers and local book/media data while the new interface is integrated.
3. Never show a disabled destination as if it were functional. Use the explicit status labels above.
4. Required instructional media must be bundled for offline use in the APK or an explicitly installed offline media pack. Do not rely on external hotlinks for required examples.
5. Google Images or other search results are discovery tools, not licenses. Use original, user-owned, public-domain, appropriately licensed or permission-cleared media, with creator/source/license/attribution records.
6. Do not invent secure student/teacher accounts, cloud sync, grading, course enrollment or server permissions while they are still local-only or proposed.
7. Keep `main` as the stable branch. Review the new APK and source artifact before any merge.

## First-pass acceptance still required

- CI build and source validation pass.
- Confirm every existing screen and editor action remains reachable and functional.
- Test scrolling, keyboard-open, safe areas, portrait/landscape and media playback on Android.
- Review screenshots at phone, tablet and desktop widths.
- Test required assets offline / airplane mode.
- Review accessibility, contrast, focus and touch target sizes.
