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

- Production / approved branch: [`main`](https://github.com/Palivalu/NEXTSHOT/tree/main). Only reviewed and verified work belongs here.
- Active development and testing: [`development`](https://github.com/Palivalu/NEXTSHOT/tree/development).
- Original source: [`Palivalu/GjuhaFilmike`](https://github.com/Palivalu/GjuhaFilmike), preserved separately.
- Imported application: `app/Gjuha-Filmike-Final/`.
- Retained source archive: `source-archives/Gjuha-Filmike-Final.zip`.

**Copyright clearance register:** [`docs/CONTENT-RIGHTS-REGISTER.md`](docs/CONTENT-RIGHTS-REGISTER.md). It records Book I's authors/publisher/credits, the media inventory and the unresolved redistribution permissions. Do not treat attribution or a green build as copyright clearance.

**Single source of project continuity:** read [`docs/NEXTSHOT-HANDOVER.md`](docs/NEXTSHOT-HANDOVER.md). It is the clean current starting point: product structure, settled decisions, verified implementation, honest gaps, cleanup rules and the next execution order. The old 36-step roadmap is historical scope, not a list of 36 remaining tasks. Do not maintain parallel roadmaps or checkpoints.

## Current implementation status

The application already contains the Albanian source corpus, category hierarchy, retained media, NEXTSHOT conversation/feed shell, academic programme spaces, separate Film and Theatre Analysis workspaces, local book editor/reader foundations, local learning-graph and teacher-review prototypes, student/professor quick actions, and Studio project foundations. The main branch has produced Android debug APKs. These are real existing foundations, not a blank rebuild; see the master handover for the evidence-based status of each area.

Important boundaries: local roles are not secure authentication; local publishing is not server-backed canonical publishing; local learning evidence is not a secure institutional student record; current source-indexed retrieval is not generative AI; and CI success is not physical-device or airplane-mode acceptance. The main branch includes the offline precache manifest and CI completeness validation; physical-device airplane-mode acceptance remains open. The UI suite, real-data backup/restore, Android device QA, academic content completion, secure institutional services and signed release remain open.

## Product identity and trust\n\nThe app uses neutral `workspace-shell` assets, NEXTSHOT package metadata, NEXTSHOT backup download names, and backward-compatible import of legacy backup formats. The About screen explains source attribution, local data, the limits of local professor mode and the non-accredited status of programme placeholders. The original application directory and storage identifiers are retained for compatibility.\n\n## Android development build

Open [GitHub Actions](https://github.com/Palivalu/NEXTSHOT/actions), select the latest successful build and download the APK artifact. This is a debug test build, not a production-signed release. Install and test on an Android device; CI success alone is not device QA.

## Working rules

- Preserve existing content, IDs, hierarchy, media, credits and working functions.
- Keep essential approved learning media inside the app/offline package; external links are supplementary.
- Track rights and attribution; discoverability is not permission to republish.
- Work directly on `main`; commit small, reviewed changes and wait for CI to pass.
- Do not force-push, rewrite history or create parallel development branches without a specific risk-based reason. Keep unresolved rights, privacy, device and release blockers explicit.
- Mark features as implemented, partial, planned or unverified based on evidence, not documentation alone.
