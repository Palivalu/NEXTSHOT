# NEXTSHOT — Master Handover and Continuity Record

**Updated:** 2026-12-16  
**Identity:** NEXTSHOT  
**Tagline:** FILM KNOWLEDGE. FOR LIFE.  
**Working branch:** `development`  
**Stable branch:** `main` — do not modify or merge into without explicit approval.

## 1. Continuity and source preservation

NEXTSHOT continues the work in `Palivalu/GjuhaFilmike`; it is not a restart. Preserve the original repository, its `main`, the `platform-redesign` source branch and draft PR #3. The imported baseline is source commit `d3a2836cbd4c5645a8716bfd8ccf16b1c2a8403d`. The original application archive is retained at `source-archives/Gjuha-Filmike-Final.zip`; expected Git blob SHA-1: `46beb8bd81577fcb3715426a0a4e2f7865db98a6`.

The original transition plan was recovered from `Palivalu/GjuhaFilmike`, branch `nextshot-platform`, file `docs/NEXTSHOT-TRANSITION-PLAN.md`. This document carries its decisions forward into the new repository.

## 2. Product definition

NEXTSHOT is a broader film-education and professional reference platform. **Gjuha Filmike is its first established educational collection**, not the entire platform identity.

Three connected purposes:
- **Education:** courses, lessons, exercises, assignments and teacher workflows.
- **Pocket reference:** a permanent, offline-capable filmmaking reference students can keep after graduation.
- **Studio practice:** practical filmmaking resources, repeatable workflows, examples and tools.

Approved homepage sentence: “Njohuri, mjete dhe metoda për të kuptuar, analizuar dhe realizuar filma.”

Use human-action terms such as `realizim`, `zhvillim`, `përgatitje`, `përpunim` and `ndërtim` in Albanian product copy. Avoid the rejected wording family recorded in the original checkpoint.

## 3. Non-negotiable product and architecture decisions

1. Preserve the book/content layer as canonical. The learning layer connects to books; it does not flatten or replace them.
2. Keep complete book hierarchy: collection, book, parts, chapters, subchapters, sections and rich content blocks.
3. Build knowledge nodes and relationships for concepts, competencies, prerequisites, examples and practical activities.
4. Provide one explainable recommended next step while keeping the complete learning map accessible.
5. Explain recommendation reasons; allow teacher override.
6. Student exploration and choosing another route are not errors. A single wrong answer must not automatically imply lack of mastery.
7. Offline-first: essential approved learning content and media must be bundled in the APK/offline package. External links may supplement research but must not be required to understand a lesson.
8. Acquire and package external examples only when rights permit. Track creator, source, license/permission, attribution, acquisition date and restrictions. A Google Images result or accessible URL is not a license.
9. Keep Capacitor and the existing implementation unless a documented, tested reason justifies replacement. Do not choose a backend before requirements and migration proof.
10. Local PINs and client-side role flags are not secure authentication.

## 4. Preservation baseline — historical evidence, not release claims

The 2026-12-16 content/media audit recorded:
- 426 glossary entries.
- 35 checklists (18 Check and 17 MCheck).
- 11 supplemental classifications, already represented among the 426 terms.
- 27 category nodes, 136 placements and 113 unique linked pages.
- 998 local media files (927 PNG, 29 SVG, 36 JPG, 5 GIF, 1 MP4).
- 1,270 local HTML media references checked with no missing local paths in that audit.
- 1,494 offline precache entries in the later build audit.

Re-run validations against the exact artifact for every release. Historical counts do not prove later artifacts or all app behavior.

Preserve the glossary, categories, cross-references, checklists, media, book shelf, editor, reader, local IndexedDB asset store, backup data, Capacitor packaging, scripts, schemas, tests and documentation.

## 5. Implementation status at handover

### Implemented / verified in source or CI
- Original Albanian application archive imported and retained; archive hash and ZIP integrity verified.
- Category, content and media inventory scripts and validators.
- Normalized content-model v1 schema and schema validation.
- Existing local book editor/reader foundation and migration prototype.
- Audio block support, captions, image alt-text fields and structured media-credit/rights fields in the development editor.
- Backup migration fixture tests for identifiers, nested hierarchy, order, media bytes/checksums and structured credits.
- Android debug build workflow has produced successful artifacts.

### Partial / not yet release-proven
- A local curriculum authoring prototype is now in the learning screen for local-admin mode: create/edit/delete concepts and activities, link concepts and activities to glossary terms, checklists, book chapters/subchapters and individual content blocks, define prerequisite relationships, validate missing IDs/duplicate IDs/cycles, save drafts on-device, and import/export graph JSON. Source links open the actual reader at the selected chapter or block. The authoring draft does not write to canonical repository content or publish to learners automatically. The expanded canonical book-link authoring slice has passed CI on the development branch; Android device and offline interaction verification remain.
- First local learning vertical slice is now in the app navigation: two book-linked concepts (shot size and framing), a practical analysis activity, locally persisted learner evidence, prerequisite-based next activity, local teacher review and reasoned override controls. The same graph fixture is packaged in the app and added to the offline precache. The learning slice has passed CI; it remains a local prototype until Android device/offline behavior is tested.
- Local book editor and reader; real device interaction QA remains.
- Audio and metadata controls; full UI/device behavior and real user backup round-trip remain.
- Backup conversion tests; real exported user data has not completed end-to-end reader/export/import validation.
- Offline precache and local media checks; full rights audit and real-device airplane-mode QA remain.
- Existing whole-app restore remains destructive and needs a safe snapshot/transactional recovery design before reliance on user data.
- Local curriculum editorial release workflow: validated draft submission, explicit local-admin approval, immutable numbered/timestamped published graph snapshots, student selection of the latest published snapshot, and rollback by creating a new draft from a historical version. Published versions and review state are included in offline backup export/import. CI regression checks cover review, publishing, history, rollback and backup preservation. This is local-device workflow only; it is not secure multi-user or server-backed publishing.

### Not implemented
- Production-grade mastery model and explainable recommendation engine across the curriculum.
- Secure student learning map and server-backed learning/activity record.
- Secure teacher override, class intervention and auditable server workflow; current teacher controls are local-only prototype controls.
- Secure server-side teacher/student/admin identity and permissions.
- Courses, cohorts/classes, enrollment, assignments, submissions, annotations, rubrics, grades and secure cross-device sync.
- Server-backed canonical book publishing/version history, secure multi-user review/approval and rollback for book content.
- Book II curriculum and authored learning content.
- Full editorial, rights, accessibility and actual Android device release QA.

Never claim a feature is complete because it is in a roadmap, mock-up, schema, test string or document.

## 6. Decision rule for existing components

Assess every existing code, content item, asset, workflow, test and document individually:
- **KEEP** — verified and suitable without structural change.
- **ADAPT** — valuable but requires changes.
- **REDESIGN** — existing approach constrains usability, pedagogy or maintainability.
- **REBUILD** — only with evidence that the existing component cannot meet requirements safely.
- **DEFER** — depends on research, rights, architecture or pilot evidence.

Do not remove the old implementation until a replacement passes equal or stronger acceptance tests and migration is verified. Preserve a recovery path for every data migration.

## 7. Five implementation gates

### Gate A — forensic baseline
Re-read docs and scripts; inspect exact APK/source artifacts; inventory code, content, media, tests and provenance; reconcile counts; identify missing source archives and rights questions.

### Gate B — functional proof
Test navigation, scrolling, search, categories, glossary, checklists, reader, editor, nested structures, playback, backup/restore, offline behavior and packaged media. Record actual devices/browsers tested. Make restore safe before relying on user-created data.

### Gate C — product and information architecture
Map existing destinations into Education, Pocket Reference and Studio Practice. Preserve the complete book hierarchy. Design student and teacher loops that reduce administration. Keep recommendations explainable and overridable.

### Gate D — migration proof
Copy real user data. Migrate a representative nested book and media. Verify IDs, hierarchy, ordering, block types, bytes and SHA-256. Open in the reader and complete export/import round-trip. Do not switch the live source of truth before passing.

### Gate E — release proof
Run full CI; install and test on actual Android devices; verify offline use, accessibility, navigation, media, storage and recovery; publish only after academic, language, rights and technical gates pass.

## 8. Complete roadmap continuity

The 36-step scope in `docs/MASTER-ROADMAP.md` remains in scope:
- 1–6: home, navigation and search.
- 7–15: content, media, books, device and editorial verification.
- 16–18: identity, courses, student work and assessment.
- 19–28: Book II — Generative Cinematography / AI Filmmaking.
- 29–36: shared textbook system, activities, reading tools, rights, publishing, catalogue and release gate.

The planned twelve-book catalogue is a curriculum map, not authored content. Unfinished areas must be labelled honestly.

## 9. Immediate execution order

1. Keep this handover, the original transition plan and roadmap synchronized in NEXTSHOT.
2. Make CI trigger on real application, script, data and documentation changes.
3. Complete a forensic audit of the current app shell, navigation and actual screens; reconcile NEXTSHOT identity without losing Gjuha Filmike as Collection I.
4. Specify the canonical knowledge/competency/activity graph and its links to book nodes and source blocks.
5. Implement and test a small vertical learning slice: one concept, its prerequisites, source lesson, practical activity, progress evidence, explainable next step and teacher override.
6. Make backup/restore non-destructive and prove a real export/import round-trip.
7. Continue teacher/backend, Book II and the wider collection only on the verified foundation.

## 10. Working agreement

- Work on `development`; keep NEXTSHOT `main` and original repository `main` untouched.
- Do not merge the original PR #3 or replace stable source without explicit approval.
- Make small, reviewable commits and repeatable CI builds.
- Do not ask the user to repeat decisions already documented.
- Do not require the user to say “continue” after each small step.
- Report what was actually changed and tested; never imply background work continues after the conversation ends.


## 11. Current session continuity — 2026-12-17

**This section supersedes the dated execution snapshot in Sections 5 and 9 where they conflict.** Historical decisions and evidence above remain preserved.

- Canonical current-status document: `docs/NEXTSHOT-BIGBANG-MASTER-ROADMAP.md`.
- Original 36-step roadmap: `docs/MASTER-ROADMAP.md`; all 36 steps remain in scope and must not be dropped. The 20 master work packages in the BigBang roadmap expand and connect that scope; they do not replace it.
- Detailed historical checkpoint: `docs/WORK-CONTINUATION-CHECKPOINT.md`. Treat its older repository/branch snapshot as historical where superseded by this document and the live GitHub branch.
- Working repository: `Palivalu/NEXTSHOT`; work only on `development`. Never modify or merge `main` without explicit approval. Preserve `Palivalu/GjuhaFilmike` and its PR #3.
- Current implementation stack remains HTML/CSS/JavaScript + Capacitor. Preserve offline-first architecture and existing content.

### Research supplied by another AI
The separate research handoff supplied on 2026-12-17 is **reference material only**. It is not an approved specification, official faculty source, or instruction to change product scope. Extract potentially useful references into the appropriate research/source register only after checking provenance, date, licence and official status. Do not implement claims about curricula, ECTS, accreditation, laws or institutional decisions until verified against primary/official documents. The user’s existing product decisions and this repository’s verified implementation remain controlling.

### Latest verified execution state
- Before the most recent test correction, development HEAD was `08d74b492cb11a2d9ab4b87801e793d5891b4693`.
- Its CI run `50134328416` failed in the browser UI test step; the source archive reconstruction, migration scripts, content/media validation and Chromium setup succeeded. Android build and artifact steps were skipped because the UI test failed.
- Inspection found a duplicate professor/student role-toggle sequence in `scripts/test-nextshot-ui.js`: the test switched to STUDENT and then toggled the same role action a second time while still waiting for STUDENT. Removed the redundant second toggle in commit `b17e02e7bb162fe70125b7a188f8506df440ad92`.
- **The correction is committed but its CI result is not yet verified.** First action in the next session: inspect the latest development HEAD and its Actions run. Do not claim the fix passes until the run completes successfully.
- Last verified successful full run before this new test was `50134241115`, on commit `78605599d2d079c1934c44736e6972312905924c`; this is not the current HEAD.

### Next execution queue
1. Verify CI on the current development HEAD; inspect and fix any remaining UI test failure, then rerun.
2. Once green, continue dedicated assistant-search coverage for published learning concepts/activities and verify each result opens its correct source; keep published Q&A and book-body tests.
3. Continue the implementation queue in `docs/NEXTSHOT-BIGBANG-MASTER-ROADMAP.md` without restarting completed work: dynamic sq/en/mk translation and live refresh; Studio edit/delete/persistence/export/offline; book-to-learning graph links and editorial review/version/publication; programme subsection and role visibility; Film/Theatre Analysis teaching and assessment; dashboards and learning paths; accreditation evidence register; accessibility/provenance/rights; secure institutional identity and sync; source-grounded AI; physical Android acceptance and release signing.
4. After each coherent implementation, update the roadmap's current status and next action, commit to `development`, and verify proportionately.

### Required behavior for every future ChatGPT session
When the user says **“Check GitHub / NEXTSHOT”**, do not ask for a handover prompt or rely on chat history. Read this file and `docs/NEXTSHOT-BIGBANG-MASTER-ROADMAP.md`, inspect the live `development` HEAD, recent commits, open PRs and latest Actions runs, then continue from the first unfinished/failed item. Reconcile stale status notes against live code and CI. Update these records as work progresses. Report only verified outcomes.



## 12. Repository cleanup completed — 17 December 2026

The following confirmed obsolete workflows were deleted from development:
- .github/workflows/build-apk.yml — stale Gjuha Filmike archive-based build, targeted old branches and an archive path not present in the current repository; superseded by the NEXTSHOT import/build workflow.
- .github/workflows/compare-archive-versions.yml — one-off comparison workflow tied to removed transfer-staging/ chunks.
- .github/workflows/inspect-source-archives.yml — one-off archive inspection workflow tied to removed transfer-staging/ chunks.
- app/Gjuha-Filmike-Final/.github/workflows/build-apk.yml — nested workflow definition; GitHub Actions does not discover workflows nested inside the application folder.

The sole remaining active workflow is .github/workflows/import-source-archive.yml, which contains the current NEXTSHOT migration, validation, browser tests and Android build pipeline. The original source archive under source-archives/, original app content/media under app/Gjuha-Filmike-Final/www/legacy/, migration scripts, schemas, fixtures, audits, roadmaps and source/rights records were deliberately preserved. They are not disposable leftovers: the legacy content is still part of the educational corpus and offline app, and the other files support reproducible builds, migration, verification and handover.

No node_modules, generated APK output, Gradle cache, transfer-staging chunks or duplicate full source archives were found in the tracked tree at this cleanup pass. Remaining application inventory is 1,575 tracked files after four deletions. Further deletion should be based on code/content/media reference checks rather than filenames such as legacy or old.

Cleanup commits (all on development):
- 1e0681cacaf1aedc4a256f52eddb0d13c539594c
- 3ba798a06ddf1370544b9bec20f999a88571aa65
- b68435b9121065101c4ef2208c6db27dfa4e1be6
- 3ddd52097835252970631e8e421364448546db6a

Next: verify the workflow triggered by this cleanup on the live branch. Do not remove educational legacy assets or historical source records unless a complete reference audit proves they are unused and a recovery path exists.


## 13. User-confirmed simplification and cleanup target — 17 December 2026

The user has explicitly narrowed the deliverables to exactly two:

1. **The NEXTSHOT product:** every feature, content collection, programme, analysis workspace, studio workflow, learning tool, offline capability, Android packaging and necessary technical infrastructure that genuinely belongs to NEXTSHOT.
2. **One master handover:** a single authoritative document explaining the project, decisions, preserved work, verified implementation, known limitations, remaining work and the precise next action. A new session should only need to say “Check GitHub / NEXTSHOT”; it must read this file and inspect live GitHub before continuing.

Do not create parallel roadmaps, repeated status reports or multiple competing continuity documents. Consolidate the original 36-step roadmap, BigBang scope, checkpoint and technical findings into this handover. Keep only supporting files that are actual product data, schemas, source archives, migration inputs, reproducible tests or evidence required to maintain NEXTSHOT. Remove redundant narrative documents after their unique information has been incorporated here. Do not delete product data, source evidence, media or reproducibility tools merely to reduce file count.

### Repository cleanup already completed

On `development`, these four obsolete workflows were removed because they were superseded or depended on absent staging files / were nested where GitHub Actions would not discover them:
- `.github/workflows/build-apk.yml` (old Gjuha Filmike archive workflow)
- `.github/workflows/compare-archive-versions.yml` (one-off comparison requiring absent transfer-staging chunks)
- `.github/workflows/inspect-source-archives.yml` (one-off inspection requiring absent transfer-staging chunks)
- `app/Gjuha-Filmike-Final/.github/workflows/build-apk.yml` (nested, inert workflow)

The only remaining workflow is `.github/workflows/import-source-archive.yml`, the active NEXTSHOT validation and Android build pipeline. Tree audit after cleanup: 1,575 tracked files; no tracked `transfer-staging/`, `node_modules`, Gradle cache or generated APK output.

### Static duplicate review

Git tree blob-SHA grouping found exact duplicate files, but none of the repeated legacy images can yet be safely deleted: many are stored under separate Check/MCheck/Lex folders and legacy HTML uses relative paths. The duplicate category-index and learning-graph files are separate source/runtime copies; the workflow deliberately copies platform data into the packaged app. Do not remove these copies until references, generation rules and offline precache are updated and validated together. No additional media deletion is approved by the current audit.

### Browser-test diagnosis and correction

- Run `50137169176` on HEAD `f8a49179811d2f485493ba944cb2828e15f2517c` failed at `scripts/test-nextshot-ui.js:281` with actual result count 3 instead of 0.
- Investigation showed the test counted matching buttons across the entire persistent assistant transcript. The transcript intentionally retains prior turns; the three matches were earlier results from the published-book search, not proof that the unpublished draft was exposed.
- The production search already uses `visibleBooks()`, which filters non-admin results to `status === 'published'`.
- Corrected the test to inspect only the latest assistant response and assert that the draft-only query returns no direct source. Commit: `a2967d61ac8dd58b0490927bd0c26e7fee34fd80`.
- New CI run: `50137838802`. Its result must be checked before claiming the correction passes. If it fails, inspect the full job log and fix the actual failure; do not weaken the acceptance test.

### Immediate next actions

1. Verify run `50137838802` through its full job result and logs. Confirm whether browser tests, Android APK build, APK identity verification and both artifacts complete.
2. Consolidate the original 36-step roadmap and BigBang master scope into this file without losing any step or requirement. Include the seven academic programmes, separate Film/Theatre Analysis, all twelve planned books, student/professor roles, accreditation, Studio, content/rights/offline requirements and the six implementation phases.
3. Consolidate unique findings from the content/media inventory, German-to-Albanian category map, source audits, book-system audit, content model, learning model, platform architecture/redesign and accreditation source audit. Preserve exact quantitative facts and distinguish historical audit evidence from current release verification.
4. Update README to point to this one master handover as the continuity source.
5. Remove redundant narrative roadmap/checkpoint/audit files only after all unique information is safely consolidated and after removing workflow steps that would recreate deleted narrative files. Retain machine-readable product data, schemas, source archive, scripts, tests and academic source material required by the app.
6. Continue the actual product implementation from the first failed or unfinished acceptance item. Keep working on `development`; do not alter `main` or merge the original PR #3 without explicit approval.

### Cleanup acceptance criteria

- One authoritative handover is the only project continuity/roadmap document.
- README links to that handover and the live app/build.
- Every original 36-step item and every approved NEXTSHOT scope area remains represented in the handover.
- No product content, rights metadata, source archive, migration input, schema, test, offline asset or required build input is removed.
- No obsolete workflow, duplicate roadmap or stale checkpoint remains active or misleading.
- The active workflow can reconstruct, validate, test and build NEXTSHOT without recreating deleted narrative files.
- Latest CI and Android artifact status are recorded accurately.
