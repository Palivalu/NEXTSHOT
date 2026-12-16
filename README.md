# NEXTSHOT

**FILM KNOWLEDGE. FOR LIFE.**

An offline-first film-education and professional reference platform. Gjuha Filmike is the first established educational collection within NEXTSHOT.

**Approved homepage sentence:** “Njohuri, mjete dhe metoda për të kuptuar, analizuar dhe realizuar filma.”

## Product purpose

- **Education** — structured learning, courses, exercises and teacher workflows.
- **Pocket reference** — a permanent filmmaking reference students can keep after graduation.
- **Studio practice** — practical resources, examples, workflows and tools.

The canonical content layer remains the book system and its complete hierarchy. A connected learning layer will add knowledge relationships, competencies, prerequisites, activities and explainable recommendations; it must not replace or flatten the books.

## Repository and safety

- Active development: [`development`](https://github.com/Palivalu/NEXTSHOT/tree/development).
- Stable branch: `main` — intentionally untouched.
- Original source: [`Palivalu/GjuhaFilmike`](https://github.com/Palivalu/GjuhaFilmike), preserved separately.
- Imported application: `app/Gjuha-Filmike-Final/`.
- Retained source archive: `source-archives/Gjuha-Filmike-Final.zip`.

Read [`docs/NEXTSHOT-HANDOVER.md`](docs/NEXTSHOT-HANDOVER.md) before changing architecture. It preserves the original BigBang decisions, implementation gates, status and next execution sequence. The 36-step scope remains in [`docs/MASTER-ROADMAP.md`](docs/MASTER-ROADMAP.md).

## Current implementation status

The original application, Albanian content corpus, category hierarchy, offline media and local book editor/reader have been transferred and extended. The development workflow has produced Android debug APKs. Audio blocks and structured media metadata have been added to the local editor.

A first local learning prototype now links filmmaking concepts to the existing glossary, records student evidence on-device, recommends the next activity from prerequisite evidence, and demonstrates teacher review/override. A local-admin curriculum editor can create/edit/delete concepts and activities, link glossary terms, checklists, book chapters/subchapters and individual content blocks, open those sources in the reader, validate prerequisite cycles, and import/export JSON drafts. It does not publish canonical content. The earlier glossary-only authoring slice passed CI; the expanded canonical book-link slice is awaiting its own CI and Android device/offline verification. The production mastery/recommendation engine, secure teacher/student accounts, server-backed workflows, immutable publishing/version history and release QA are **not yet implemented or release-verified**. The local PIN is not secure authentication. Backup restore still requires a non-destructive recovery design and a real-data round-trip test.

## Android development build

Open [GitHub Actions](https://github.com/Palivalu/NEXTSHOT/actions), select the latest successful build and download the APK artifact. This is a debug test build, not a production-signed release. Install and test on an Android device; CI success alone is not device QA.

## Working rules

- Preserve existing content, IDs, hierarchy, media, credits and working functions.
- Keep essential approved learning media inside the app/offline package; external links are supplementary.
- Track rights and attribution; discoverability is not permission to republish.
- Work on `development`; do not modify `main` or merge source PRs without explicit approval.
- Mark features as implemented, partial, planned or unverified based on evidence, not documentation alone.
