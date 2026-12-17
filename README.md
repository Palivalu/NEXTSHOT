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

**Single source of project continuity:** read [`docs/NEXTSHOT-HANDOVER.md`](docs/NEXTSHOT-HANDOVER.md). It contains the complete project history, original 36-step roadmap, BigBang scope, technical decisions, audits, verified status and next actions. Do not maintain parallel roadmaps or checkpoints.

## Current implementation status

The original application, Albanian content corpus, category hierarchy, offline media and local book editor/reader have been transferred and extended. The development workflow has produced Android debug APKs. Audio blocks and structured media metadata have been added to the local editor.

A local learning prototype links filmmaking concepts to glossary terms, checklists, book chapters/subchapters and individual content blocks; students can open those sources in the reader, submit local evidence and receive prerequisite-based recommendations. Local-admin authoring supports concept/activity editing, validation and JSON import/export. The editorial workflow supports draft review, local-admin approval, immutable numbered published graph snapshots, student use of the latest published graph and rollback by creating a new draft. Learning evidence, draft and version history are included in offline backup export/import. CI checks for these features have passed on the development branch; Android device/offline interaction and real-data backup round-trip remain unverified. This is a local prototype, not secure multi-user or server-backed publishing. The production mastery/recommendation engine, secure teacher/student accounts, server workflows, canonical book versioning and release QA remain outstanding. The local PIN is not secure authentication. Whole-app backup restore still needs a non-destructive recovery design.

## Android development build

Open [GitHub Actions](https://github.com/Palivalu/NEXTSHOT/actions), select the latest successful build and download the APK artifact. This is a debug test build, not a production-signed release. Install and test on an Android device; CI success alone is not device QA.

## Working rules

- Preserve existing content, IDs, hierarchy, media, credits and working functions.
- Keep essential approved learning media inside the app/offline package; external links are supplementary.
- Track rights and attribution; discoverability is not permission to republish.
- Work on `development`; do not modify `main` or merge source PRs without explicit approval.
- Mark features as implemented, partial, planned or unverified based on evidence, not documentation alone.
