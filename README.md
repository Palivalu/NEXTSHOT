# NEXTSHOT

**FILM KNOWLEDGE. FOR LIFE.**

NEXTSHOT is an offline-first film-education and lifelong professional reference platform. It connects learning, a canonical library, film/theatre analysis and practical studio work.

**Product identity:** NEXTSHOT is the platform and Android app. **Gjuha Filmike is Book I** in the NEXTSHOT Library — the first book entered into the platform. It is not the platform name or the name of the whole library.

**Approved homepage sentence:** “Njohuri, mjete dhe metoda për të kuptuar, analizuar dhe realizuar filma.”

## Product areas

- **Education** — programmes, courses, learning paths, lessons, exercises and teacher workflows.
- **Pocket / Library** — books, chapters, glossary, categories, checklists, saved references and personal notes.
- **Analysis** — separate Film Analysis and Theatre Analysis workspaces.
- **Studio** — ideas, projects and practical film/theatre workspaces.

The canonical content layer is the book system and its complete hierarchy. A connected learning layer may add knowledge relationships, competencies, prerequisites, activities and explainable recommendations; it must not replace or flatten the books.

## Repository and working rules

- **Single active working base:** [`main`](https://github.com/Palivalu/NEXTSHOT/tree/main). All implementation, cleanup, tests, documentation and release preparation continue directly on `main`.
- **Original source repository:** [`Palivalu/GjuhaFilmike`](https://github.com/Palivalu/GjuhaFilmike), retained for provenance and source comparison.
- **Application source directory:** `app/Gjuha-Filmike-Final/` (internal legacy path retained for build compatibility; the product identity shown to users is NEXTSHOT).
- **Retained source archive:** `source-archives/Gjuha-Filmike-Final.zip` (provenance and reproducibility; not a licence or permission to redistribute).
- **Master handover:** [`docs/NEXTSHOT-HANDOVER.md`](docs/NEXTSHOT-HANDOVER.md). Read it before continuing work.
- **Rights register:** [`docs/CONTENT-RIGHTS-REGISTER.md`](docs/CONTENT-RIGHTS-REGISTER.md).

The original 36-point roadmap and earlier session history are preserved in [the historical handover archive](docs/archive/NEXTSHOT-HANDOVER-HISTORY-2026-12-19.md). The master handover records current completion status and next actions. Do not create parallel roadmaps or checkpoints.

## Existing implementation

The application contains the Albanian Book I corpus, category hierarchy, retained media, NEXTSHOT conversation/workspace shell, academic programme-space foundations, separate Film and Theatre Analysis workspaces, local book editor/reader foundations, local learning-graph and teacher-review prototypes, student/professor quick actions, and Studio project foundations.

These are existing foundations, not proof that every workflow or academic programme is complete. The current offline build has local/source-grounded search and retrieval, **not** a connected generative AI model or cloud AI tutor. Local role selection/PIN is not secure institutional authentication.

## Current release status

The latest verified build recorded in the handover is an Android **debug** build. It is not a production-signed release and is not NEXTSHOT 1.0.0. Physical-device acceptance, backup/restore testing, full SBOM/security/privacy review, academic/content completion and rights clearance remain release gates.

**Book I and media rights are not fully cleared for public redistribution.** Attribution and educational purpose do not replace permission. Do not publish an APK containing uncleared protected material. See the rights register and master handover.

## Android development build

Open [GitHub Actions](https://github.com/Palivalu/NEXTSHOT/actions), select the latest successful main-branch build and download its APK artifact for testing. Actions artifacts may expire. CI success alone does not prove physical-device acceptance or production readiness.

## Working principles

- Work directly on `main`; commit small, descriptive changes and wait for CI.
- Preserve existing content, IDs, hierarchy, media, credits, rights records, migrations and tests.
- Keep essential authorised learning media inside the offline package; external links are supplementary.
- Keep NEXTSHOT as the user-facing product name; use Gjuha Filmike only for Book I and genuine source/provenance references.
- Preserve the Android application ID and local storage identifiers unless a tested migration is prepared.
- Do not force-push, rewrite main history or revive stale development/release branches without a documented reason.
- Remove only verified dead code/prototypes after dependency checks. Do not delete source archives, Book I credits, legacy licence notices or the 36-point historical roadmap.
- Describe features as implemented, partial, planned or unverified based on evidence.
