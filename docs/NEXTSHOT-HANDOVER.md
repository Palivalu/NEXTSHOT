# NEXTSHOT — Master Handover and Continuity Record

**Updated:** 2026-12-18  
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


# Appendix A — Consolidated project records

The following records were previously spread across multiple roadmap, audit and checkpoint files. They are preserved here so the project has one handover and no information is lost.


---

# Consolidated source document: docs/2025-COURSE-CATALOGUE-INTEGRATION.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

# 2025 course catalogue integration

The build pipeline converts `platform-data/accreditation/2025-course-catalogue-v1.csv` into the offline JSON catalogue `www/2025-course-catalogue-v1.json`.

## Scope and integrity

- Film Directing: 56 rows across semesters I–VIII; 40 required/capstone rows and 16 elective placeholders; listed total 240 ECTS.
- Acting: 56 rows across semesters I–VIII; 40 required/capstone rows and 16 elective placeholders; listed total 240 ECTS.
- The importer validates all counts and ECTS sums before packaging.
- Course titles are preserved as extracted from the source. Empty course codes and empty weekly-hour cells remain empty/null rather than being inferred.
- Elective placeholders are not elective options. The separate list of elective alternatives is not added to mandatory course totals.

## Publication safeguard

This is an internal verified extraction from the 2025 programme elaborats, not proof that an accreditation decision is currently in force. The app labels the catalogue accordingly. Staff personal information from the source elaborats is not included. Programme publication must remain subject to confirmation of the official decision and validity period.


---

# Consolidated source document: docs/ACCREDITATION-SOURCE-AUDIT.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

# NEXTSHOT — Accreditation source audit (internal working register)

**Review date:** 17 December 2026  
**Institutional scope:** University of Tetova · Faculty of Arts · Dramatic and Audiovisual Arts  
**Status:** Internal source-control record. Not an accreditation decision, legal opinion, or public university statement.

## Findings

- Two 2025 first-cycle reaccreditation elaborates are present: Film Directing and Acting. Each declares four years and 240 ECTS. Their four semester/year tables contain 56 course rows and total 240 ECTS.
- An elaborat is evidence of a programme submission/document, not by itself proof that accreditation was granted or remains in force. A separate decision and validity period must be checked.
- Five additional programme files (Theatre Directing, Screenwriting and Dramaturgy, Film Editing, Cinematography, Production) are undated working course-table documents. Their DOCX metadata dates to February 2020 and their text contains references to 2018. They are not treated as current approved curricula.
- The Production file has a bilingual heading mismatch: Albanian says Production while Macedonian says Acting. It is quarantined from publication until reconciled.
- The 2025 elaborates contain staff personal data, including birth dates and contact details. Those fields are excluded from student content.
- Official Gazette No. 154 is dated 30 November 2010 and includes item 3163 concerning the National Framework of Higher Education Qualifications. It is retained as a historical reference only; current consolidated legislation and amendments must be checked before compliance decisions.
- The UNESCO ISCED-F 2013 detailed descriptions were published in 2015 under CC BY-SA 3.0 IGO. Any reuse must carry the required attribution and comply with the share-alike license. It is a classification aid, not an accreditation instrument.

## Programme source status

| Programme | Best source currently found | Release treatment |
|---|---|---|
| Film Directing | 2025 reaccreditation elaborat, 240 ECTS | Hold detailed student publication until approval/current validity confirmed |
| Acting | 2025 reaccreditation elaborat, 240 ECTS | Hold detailed student publication until approval/current validity confirmed |
| Theatre Directing | Undated working course table; metadata 2020; 2018 references | Historical/internal review only |
| Screenwriting and Dramaturgy | Undated working course table; metadata 2020; 2018 references | Historical/internal review only |
| Film Editing | Undated working course table; metadata 2020; 2018 references | Historical/internal review only |
| Cinematography | Undated working course table; metadata 2020; 2018 references | Historical/internal review only |
| Production | Undated working course table; metadata 2020; 2018 references; bilingual heading mismatch | Quarantined pending reconciliation |

## Mandatory publication gates

1. Confirm current accreditation decisions and validity periods from authoritative records.
2. Confirm the latest approved versions and any amendments.
3. Obtain current approved programme sources for the five programmes without 2025 elaborates.
4. Reconcile the Production bilingual heading.
5. Verify applicable current laws, bylaws and university rules with authorised legal personnel.
6. Exclude personal data, staff birth dates and nonessential contact details from student-facing content.
7. Confirm rights and academic approval before publication.
8. Keep source documents and student-ready derivatives in separate layers with provenance.

## Quantitative course-table checks

The 2025 Film Directing and Acting elaborates each contain four semester/year tables. Each table set has 56 course rows and totals 240 ECTS across eight semesters.

The five older working course-table files each contain 144 rows including headers and 143 parsed course rows. Summing every listed ECTS value produces 399 or 400, but these tables include elective alternatives. Those raw sums are **not** valid programme ECTS totals and must not be shown as student requirements. A current approved programme structure is required before those lists can be used.



---

# Consolidated source document: docs/BOOK-SYSTEM-AUDIT.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

# GJUHA FILMIKE — Audit i redaktorit dhe modelit aktual të të dhënave

**Data:** 16.12.2026  
**Dega:** platform-redesign  
**Burimet e inspektuara:** scripts/apply-book-editor.js, scripts/apply-book-reader.js, scripts/validate-book-editor.js dhe kodi bazë www/app.js/www/index.html në paketën e audituar.

## 1. Përfundimi kryesor

Ekziston një prototip funksional për libra lokalë: shtim libri, hierarki kapitujsh/nënkapitujsh, blloqe teksti/fotografie/video/PDF, kopertinë, status draft/publikuar, lexues dhe backup/restore. Ky është themel i vlefshëm për të mos e nisur nga zero.

Por nuk është ende sistem i plotë editorial ose platformë mësimore me shumë përdorues. Të dhënat dhe skedarët ruhen në pajisjen e administratorit; publikimi nuk shpërndan material te pajisje të tjera. Nuk ka autentikim real server-side, histori versionesh, workflow review, kredite/metadata të plota të mediave apo sinkronizim.

## 2. Çfarë ekziston në kod

| Funksioni | Gjendja e verifikuar |
|---|---|
| Shtim libri | Po |
| Metadata bazë | Titull, nëntitull, autor, përshkrim |
| Kopertinë | Ngarkim fotografie dhe preview |
| Hierarki | Kapituj dhe nënkapituj; ruajtje rekursive me children |
| Renditje | Butona lart/poshtë për elementet në të njëjtin nivel |
| Fshirje | Konfirmim për kapitull bashkë me nënkapitujt dhe përmbajtjen |
| Blloqe teksti | Po, textarea tekstuale |
| Blloqe fotografie | Po |
| Blloqe video | Po |
| Blloqe PDF | Po |
| Blloqe audio | Jo, nuk ka lloj blloku audio në redaktorin aktual |
| Lexues libri | Po, me TOC dhe përmbajtje kapitulli |
| Shfaqja e publikimit | Studentët shohin vetëm libra me status published në atë pajisje |
| Draft | Po, i fshehur nga modaliteti student në atë pajisje |
| Histori versionesh/rollback | Jo |
| Review/approval para publikimit | Jo |
| Drag-and-drop i kapitujve | Jo; aktualisht butona renditjeje |
| Tekst alternativ, caption, kredi dhe licencë për çdo media | Jo si fusha të strukturuara në redaktorin aktual |
| Audio, transkript dhe titra | Jo |
| Sinkronizim ndërmjet pajisjeve | Jo |
| Llogari të ndara admin/mësimdhënës/student | Jo |

### Kufijtë e ngarkimit në prototip

- Video: deri në 250 MB për skedar.
- Fotografi/PDF dhe llojet e tjera të bllokut: deri në 50 MB për skedar.
- Backup: maksimumi 600 MB të dhëna të bashkuara; skedari i importit kontrollohet deri në 800 MB.
- Llojet e blloqeve të implementuara: text, image, video, pdf.

Këto janë kufij të kodit aktual, jo kufij përfundimtarë të platformës.

## 3. Ku dhe si ruhen të dhënat

### Gjendja e përgjithshme e aplikacionit

- localStorage përdor çelësin gjuha-filmike-v1.
- Gjendja kopjohet gjithashtu në IndexedDB, databaza GjuhaFilmikeDB, store state, key app.
- Të dhënat përfshijnë libra, kapituj, role lokale, PIN hash, shënime, bookmarks dhe të dhëna të tjera të përdoruesit.

### Skedarët e librave

- Skedarët binarë ruhen në IndexedDB të veçantë: gjuha-filmike-assets-v1, store assets.
- Libri ruan ID-të e kopertinës dhe blloqeve; blob-i ruhet veçmas nga struktura e librit.
- Kjo ndarje është e dobishme dhe duhet ruajtur në modelin e ri, por storage duhet të bëhet i menaxhuar dhe i transferueshëm.

### Administrimi dhe siguria

- Roli admin/student është gjendje në JavaScript-in e klientit.
- PIN-i admin ruhet si salt dhe hash në të dhënat lokale të aplikacionit.
- Kjo mund të pengojë ndryshime aksidentale në një pajisje, por nuk është kontroll sigurie për një klasë ose platformë me shumë përdorues.
- Statusi published është një fushë lokale e librit; nuk është publikim server-side dhe nuk garanton që studenti nuk mund të lexojë draftin jashtë këtij UI-je.

## 4. Backup dhe rreziqet e rikthimit

Backup-i JSON përfshin librat, strukturën rekursive dhe asetet e lidhura, të koduara si data URLs. Importi kontrollon formatin/versionin dhe nëse çdo asset i kërkuar është i pranishëm.

**Rreziku i rëndësishëm:** rikthimi zëvendëson të gjithë librat lokalë aktualë dhe pastron arkivin lokal të aseteve para se të vendosë të dhënat nga backup-i. Ka konfirmim në UI, por nuk ka snapshot automatik të gjendjes që po zëvendësohet. Përpara përdorimit në shkallë më të gjerë duhen:
- rikthim në hapësirë të përkohshme;
- verifikim i të gjithë skedarëve dhe lidhjeve;
- kopje rezervë automatike e gjendjes ekzistuese;
- commit atomik vetëm pasi verifikimi kalon;
- raport i qartë për konfliktet dhe skedarët e dëmtuar.

## 5. Çfarë duhet ruajtur nga sistemi ekzistues

1. 426 termat, ID-të dhe emrat e faqeve burimore.
2. Harta e kategorive 27/136/113 dhe emrat burimorë gjermanë.
3. 35 listat e kontrollit dhe 11 klasifikimet plotësuese.
4. Skedarët mediatikë origjinalë, kreditet, kopertinat dhe licencat.
5. Struktura rekursive e kapitujve dhe ndarja metadata/asset.
6. Mundësia për lexim offline dhe për punë lokale kur rrjeti mungon.
7. Backup-i i të dhënave ekzistuese; asnjë migrim nuk duhet të fshijë burimin para verifikimit.

## 6. Modeli i synuar i të dhënave

Modeli i ri duhet të ndajë qartë katër nivele:

### A. Korpusi burimor i GJUHA FILMIKE
- term: ID burimore, titull shqip, tekst, kërkim, burim/faqe HTML;
- category: pemë me emër shqip dhe emër burimor gjerman;
- term_category_link: lidhje shumë-me-shumë, renditje dhe referencë burimore;
- checklist dhe checklist_item;
- supplement classification;
- source_asset dhe media credit/license.

### B. Tekstet mësimore
- book dhe book_version;
- book_node me tip part/chapter/section, parent_id dhe order_index;
- content_block me tip të përcaktuar dhe renditje;
- media_asset i veçantë nga blloku;
- media_credit me autor, burim, licencë, datë marrjeje dhe kufizime;
- metadata për caption, alt text, transcript, subtitles dhe offline package.

### C. Mësimi dhe puna e studentit
- user/profile dhe role assignment;
- course, class/cohort, enrollment, lecturer assignment;
- module, lesson, schedule;
- assignment, submission, submission_version;
- annotation, feedback, rubric, grade;
- audit event dhe permission record.

### D. Offline dhe sinkronizimi
- asset manifest me checksum, format, madhësi dhe rrugë;
- status lokal/remote/synced/conflict;
- paketë offline e versionuar;
- konfliktet e sinkronizimit nuk duhet të mbishkruajnë pa paralajmërim një version tjetër.

Kjo është skemë konceptuale, jo pretendim se databaza apo backend është implementuar. Zgjedhja e ofruesit dhe modeli i hostimit mbeten vendime të hapura.

## 7. Migrimi pa humbje

1. Lexo gjendjen lokale ekzistuese pa e ndryshuar.
2. Eksporto librat dhe asetet në një paketë migrimi të versionuar.
3. Verifiko numrin e librave, nyjeve, blloqeve, ID-ve dhe checksum-et e aseteve.
4. Mapo kapitujt/nënkapitujt në book_node; ruaj renditjen dhe parent-child.
5. Mapo blloqet ekzistuese text/image/video/pdf pa ndryshuar përmbajtjen.
6. Ruaj ID-të e termave dhe lidhjet 27/136/113 veçmas nga librat e rinj.
7. Provo reader-in e ri mbi kopje të migrimit.
8. Vetëm pas verifikimit bëhet aktivizimi; burimi dhe backup-i i vjetër ruhen deri në pranimin e përdoruesit.

## 8. Hapat e radhës

- [ ] Testim funksional i prototipit të redaktorit në Android: shtim libri, nested chapters, upload, publish, reader, export/import.
- [ ] Shtim i fushave për credits, license, caption, alt text dhe media metadata.
- [ ] Shtim i bllokut audio dhe testim i riprodhimit offline.
- [ ] Përmirësim i backup/restore me staging, checksum dhe rollback.
- [ ] Vendim i dokumentuar për modelin e identitetit/backend-it para se të ndërtohen klasat dhe llogaritë.
- [ ] Përkufizim i versionimit të librave dhe workflow draft → review → published.
- [ ] Hartë e plotë e migrimit nga modeli lokal te modeli i ri.

**Status:** auditimi i kodit dhe modelit lokal është kryer. Asnjë nga veçoritë e listuara si të munguara nuk duhet të shënohet si e implementuar vetëm sepse është përfshirë në arkitekturë.


## 9. Current implementation addendum — 17 December 2026

The 16 December audit above described the earlier editor snapshot. The current `development` implementation has advanced:

- [x] Content blocks now include text, image, video, PDF and audio.
- [x] Media metadata fields include caption, alternative text, creator/author, source, licence/permission and rights status.
- [x] Local book version snapshots and version history are implemented, with publication/rollback support.
- [x] Book/media export and restore have migration/transaction regression coverage.
- [x] The professor quick action now creates a separate Q&A entry, not a glossary term. Q&A has draft/published state, recorded source/reference, edit/delete and student-side offline retrieval. Published entries require a source and are included in the full app backup.
- [x] Browser end-to-end coverage now exercises professor book creation, chapter/text authoring, publishing and student reader access.
- [ ] These are still device-local workflows. They do not provide central faculty publishing, multi-user permissions, cross-device sync or a secure institutional review workflow.
- [ ] Student personal documents use a separate local store and are not yet part of the complete app backup.
- [ ] Physical Android-device verification and stable release signing remain outstanding.

Do not treat the older "next steps" list in section 8 as a statement that the checked capabilities above are still absent. The backend, identity, course/class, submission and institutional synchronization requirements in sections 6–8 remain open.


---

# Consolidated source document: docs/CATEGORY-IMPORT-MAP.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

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


---

# Consolidated source document: docs/CONTENT-MEDIA-INVENTORY.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

# GJUHA FILMIKE — Inventari i përmbajtjes dhe mediave

**Data e auditimit:** 16.12.2026  
**Dega:** platform-redesign  
**Paketa e audituar:** Gjuha-Filmike-Modern-Development-ZIP, GitHub Actions run 49816367770  
**Qëllimi:** inventari i materialit ekzistues dhe kontrolli i hartës së kategorive para punës së mëtejshme në arkitekturën e platformës.

## 1. Përmbledhja e verifikuar

| Elementi | Gjendja e paketës së audituar |
|---|---:|
| Skedarë në www/ | 1,497 |
| Faqe HTML gjithsej | 465 |
| Faqe HTML në legacy/ | 464 |
| Terma të fjalorit shqip | 426 |
| Lista kontrolli | 35 (18 Check + 17 MCheck) |
| Klasifikime plotësuese | 11; të gjitha janë brenda 426 termave, jo 11 faqe shtesë |
| Kategori/nënkategori në hartën e re | 27 |
| Vendosje termash në kategori | 136 |
| Faqe unike të lidhura nga kategoritë | 113 |
| Skedarë grafikë dhe video | 998 |
| Referenca lokale src/poster në faqet HTML legacy | 1,270; asnjë e munguar |
| Referenca të jashtme src/poster në HTML legacy | 0 |
| Skedarë në manifestin offline | 1,493; të gjithë ekzistojnë |
| Skedarë media të përfshirë në cache offline | 998/998 |

Auditimi u ekzekutua mbi ZIP-in real të prodhuar nga workflow, jo vetëm mbi përshkrimet në dokumentacion. Skripti i auditimit kaloi me sukses. Në vazhdim skripti gjeneron edhe inventarin JSON të plotë dhe e shton në cache offline; kjo shton një skedar dhe e çon manifestin nga 1,493 në 1,494 hyrje në build-in e ri.

## 2. Fjalori dhe listat e kontrollit

- content-index.json përmban 426 hyrje fjalori. ID-të dhe emrat e skedarëve janë unikë; të gjitha kanë titull, tekst dhe fushë kërkimi.
- Të 426 faqet përkatëse ekzistojnë te legacy/Lex/.
- content-index.json përmban 35 lista kontrolli: 18 në legacy/Check/ dhe 17 në legacy/MCheck/. Të gjitha faqet përkatëse ekzistojnë.
- 11 skedarët në listën supplements janë gjithashtu në listën e 426 termave. Pra, nuk duhen numëruar si 11 faqe të reja jashtë fjalorit. Duhet të ruhen si klasifikim shtesë në modelin e të dhënave.
- Të gjitha hyrjet e kontrolluara kanë fushat title, text dhe search; kjo është verifikim strukturor, jo redaktim akademik apo gjuhësor.

## 3. Harta gjermanisht–shqip e kategorive

Harta e re category-index.sq.json është e ndërtuar nga hierarkia burimore gjermane dhe ruan emrin gjerman në sourceName krahas emrit shqip në name.

| Matja | Indeksi i vjetër brenda paketës shqipe | Harta e re e importuar |
|---|---:|---:|
| Nyje kategorish | 22 | 27 |
| Vendosje termash | 110 | 136 |
| Faqe unike të lidhura | 91 | 113 |

Diferenca e verifikuar: harta e re rikthen **5 nyje kategorish, 26 vendosje dhe 22 faqe unike** që nuk ishin të lidhura në indeksin e vjetër shqip. Faqet e 22 termave ekzistonin tashmë në fjalorin shqip; mungesa ishte në indeksin e kategorive, jo në korpusin e faqeve.

Katër degët kryesore:

1. **Kuadri dhe kinematografia** — Mise-en-scène, ndriçimi, objektivi, fokusi, madhësia e kuadrit, perspektiva e kamerës, lëvizja e kamerës (me tri nënkategori) dhe perspektiva rrëfimore.
2. **Montazhi dhe postproduksioni** — montazhi, parimi i vazhdimësisë, kalimet/tranzicionet, ritmi dhe koha.
3. **Tingulli (zhurmat dhe muzika)** — atmosfera zanore, efekti zanor, muzika, të folurit/zëri.
4. **Dramaturgjia** — struktura me tre akte, struktura me pesë akte, udhëtimi i heroit, konstelacioni i personazheve.

Të 136 vendosjet dhe 113 faqet unike të hartës së re u kontrolluan; asnjë lidhje nuk mungon. Vendosjet e përsëritura ruhen që i njëjti term të mund të shfaqet në më shumë se një kategori.

## 4. Inventari i mediave dhe funksionimi offline

Paketimi përmban 998 skedarë media:

| Formati | Numri |
|---|---:|
| PNG | 927 |
| SVG | 29 |
| JPG | 36 |
| GIF | 5 |
| MP4 | 1 |
| **Gjithsej** | **998** |

Biblioteka legacy/Lex/ përmban ilustrimet e fjalorit, pesë variante dendësie ekrani (ldpi, mdpi, hdpi, xhdpi, xxhdpi) dhe videon lokale distance.mp4. Materialet e listave të kontrollit ndodhen te legacy/Check/Images/ dhe legacy/MCheck/Images/. Kopertinat dhe informacioni i burimit ruhen te legacy/Info/.

Kontrolli i 1,270 referencave src/poster në faqet HTML legacy dha zero skedarë të munguar dhe zero referenca të jashtme. Të 998 skedarët media janë në manifestin offline; të gjitha 1,493 hyrjet e manifestit ekzistojnë në paketë. Kjo verifikon praninë dhe përfshirjen në cache, jo ende çdo rast riprodhimi në çdo pajisje apo në modalitetin airplane mode.

### Çështje e vogël e hapur në CSS legacy

legacy/jquery/jquery.cluetip.css përmban nëntë URL të vjetra për imazhe pritjeje/shigjetash që nuk gjenden në legacy/jquery/images/. Faqja legacy/Check/check_composition.html ngarkon plugin-in clueTip, por konfigurimi aktual në legacy/jquery/refs.js e ka waitImage=false dhe arrows=false; prandaj këto nëntë imazhe nuk kërkohen nga konfigurimi aktiv. Referencat CSS mbeten të vjetra dhe duhen pastruar ose zëvendësuar me shigjeta/spinner CSS nëse këto opsione aktivizohen në të ardhmen. Nuk janë llogaritur si media mësimore të munguara.

## 5. Autorësia, botuesi dhe licencat

legacy/Info/index.html ruan të dhënat e burimit gjerman, botuesin, autorët e librit, mbikëqyrjen gjuhësore, dizajnin e ikonave dhe kreditë e figurave. legacy/Info/licenses.html ruan njoftimet e licencave të bibliotekave open-source.

Këto faqe dhe kredite duhen ruajtur gjatë çdo riorganizimi. Inventari nuk jep miratim të ri për ripërdorim publik ose komercial të figurave; statusi i licencës së secilit material duhet të mbahet i dallueshëm nga fakti që skedari gjendet lokalisht.

## 6. Kufiri i krahasimit me burimin gjerman

Dokumentet ekzistuese SOURCE-CONTENT-AUDIT.md dhe CATEGORY-IMPORT-MAP.md regjistrojnë krahasimin e mëparshëm me de.ammma.filmsprache_1.5.0.zip: 426/426 faqe fjalori, 35/35 faqe listash kontrolli dhe hierarkinë gjermane me 27 nyje, 136 vendosje e 113 faqe unike.

Megjithatë, ZIP-i i zhvillimit që u auditua tani përmban projektin shqip dhe nuk përmban binarin origjinal gjerman. Kështu që këto shifra gjermane janë **rezultat i auditimit të mëparshëm të dokumentuar**, jo një krahasim binar i përsëritur në këtë ekzekutim. Për ta mbyllur këtë pikë me siguri të plotë duhet të kemi përsëri në dispozicion arkivin gjerman origjinal dhe ta krahasojmë me inventarin e ri. Nuk po pretendohet se ky hap është kryer sot.

## 7. Çfarë na tregon ky inventar për arkitekturën e ardhshme

- Fjalori A–Z dhe shfletimi sipas kategorive janë dy pamje të të njëjtit korpus 426-termësh; asnjëra nuk duhet ta zëvendësojë tjetrën.
- Lidhja term–kategori duhet të jetë shumë-me-shumë dhe të ruajë renditjen burimore dhe vendosjet e përsëritura.
- 11 klasifikimet plotësuese duhen modeluar si etiketa/klasifikime të veçanta, jo si faqe të reja.
- Media duhet të ketë identifikues, rrugë lokale, format, madhësi, përshkrim/tekst alternativ, kredi, licencë dhe gjendje offline.
- Faqet burimore HTML janë korpus i ruajtur; përmbajtja e tyre nuk duhet rishkruar ose zëvendësuar gjatë rindërtimit të ndërfaqes.
- Kjo paketë nuk provon ekzistencën e një sistemi të plotë me llogari të sigurta, sinkronizim server-side apo platformë të përfunduar për klasa. Këto mbeten punë të veçanta sipas pikave 16–18 të Master Roadmap.

## 8. Daljet e auditimit

- www/content-inventory.sq.json — inventar i plotë, i gjeneruar gjatë build-it, me 426 terma, 35 lista kontrolli, pemën e kategorive dhe rrugët/madhësitë e të 998 mediave. Përfshihet në manifestin offline.
- scripts/audit-content-media.js — kontroll automatik i numrave, lidhjeve, skedarëve lokalë dhe manifestit offline.
- docs/MASTER-ROADMAP.md — regjistri autoritativ i 36 pikave; ky audit nuk i shënon ato si të përfunduara.

**Përfundim:** Inventari aktual shqip dhe harta e re e kategorive kalojnë kontrollet strukturore. Hapat e hapur janë ri-verifikimi me binarin gjerman, kontrolli i nëntë referencave CSS legacy, auditimi vizual/akademik i faqeve dhe më pas vazhdimi i arkitekturës së bibliotekës e platformës mësimore.


---

# Consolidated source document: docs/CONTENT-MODEL-V1.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

# GJUHA FILMIKE — Modeli kanonik i përmbajtjes v1

**Status:** kontratë e propozuar për implementim; nuk është ende skema e një backend-i aktiv.  
**Skema:** platform-data/schemas/library-bundle-v1.schema.json  
**Parimi:** ruajmë korpusin ekzistues dhe identifikuesit e tij; ndajmë tekstet, strukturën, versionet, mediat dhe lidhjet e kategorive.

## 1. Pse duhet ky model

Inventari provoi se platforma ka 426 faqe fjalori, 35 lista kontrolli, 27 nyje kategorish, 136 vendosje dhe 998 skedarë media. Redaktori ekzistues i librave është prototip lokal dhe ruan kapitujt si strukturë të futur brenda njëri-tjetrit. Për zgjerimin në bibliotekë akademike, kurse, detyra dhe punë studentore, na duhet identitet i qëndrueshëm i objekteve, lidhje të qarta dhe histori versionesh.

Modeli i ri nuk duhet të rishkruajë tekstet ekzistuese. Ai duhet t'i referojë ato me ID dhe faqe burimore, ndërsa materialet e reja ruhen si blloqe të strukturuara.

## 2. Ndarja e objekteve

- **Book:** metadata, gjuhë, autorë/kontribues, kopertinë, status publikimi dhe versioni aktual.
- **BookNode:** një nyje e hierarkisë së librit: part, chapter ose section. Përdor parentId dhe orderIndex në vend të vargjeve të pakufizuara të children.
- **ContentBlock:** tekst, figurë, fotografi, video, audio, PDF, citim ose tabelë. Blloku i medias i referohet assetId; nuk e fut skedarin binar brenda tekstit.
- **BookVersion:** snapshot i pandryshueshëm, numër versioni, prind/version paraprak, status review/published dhe hash i snapshot-it.
- **MediaAsset:** skedar, MIME type, madhësi, SHA-256, vendruajtje, nevojë offline, dimensione/kohëzgjatje dhe status përpunimi.
- **Category:** emër shqip, emër burimor, gjuhë burimore, prind dhe renditje.
- **Term:** ID-ja ekzistuese, titulli, gjuha dhe faqja burimore.
- **TermCategoryLink:** lidhje shumë-me-shumë, renditje dhe referencë burimore. Kjo ruan vendosjet e përsëritura.
- **Checklist:** referencë e qëndrueshme për secilën listë kontrolli, me burimin Check/MCheck dhe faqen origjinale.
- **MediaCredit:** autor, burim, licencë, atribim, datë marrjeje dhe gjendje e të drejtave.

## 3. Rregullat e integritetit

JSON Schema kontrollon formën e objekteve. Përveç saj, aplikacioni duhet të kontrollojë referencat mes objekteve:

1. Çdo bookNode.bookId duhet t'i referohet një libri ekzistues.
2. Çdo parentId duhet t'i referohet një nyjeje të të njëjtit libër; ciklet nuk lejohen.
3. Çdo contentBlock.bookNodeId duhet të ekzistojë.
4. Çdo assetId, coverAssetId, transcriptAssetId dhe subtitleAssetId duhet të ekzistojë në mediaAssets.
5. Çdo version duhet t'i referohet një libri; versionNumber duhet të jetë unik brenda librit.
6. Një termCategoryLink duhet të ketë term dhe kategori ekzistuese; lidhjet e përsëritura lejohen vetëm kur përfaqësojnë vendosje të ndryshme burimore/renditje.
7. SHA-256 llogaritet mbi bajtet reale të skedarit; nuk pranohet vetëm metadata e deklaruar.
8. Një libër nuk bëhet published derisa të kalojë portën e kontrollit akademik, gjuhësor, mediatik, të licencave dhe offline.

## 4. Statuset dhe publikimi

Statuset e librit: draft → review → published → unpublished/archived. Kalimet duhet të regjistrohen me kush, kur dhe pse. Versionet e publikuara nuk ndryshohen në vend; ndryshimet pasuese ruhen si version i ri. Studentët marrin vetëm versionin e publikuar që u lejohet nga kursi/roli.

Statusi në prototipin aktual është vetëm një fushë lokale. Ai nuk përbën publikim të sigurt ose shpërndarje ndërmjet pajisjeve.

## 5. Media dhe offline

Çdo asset duhet të ketë:
- emër skedari dhe MIME type të verifikuar;
- madhësi dhe SHA-256;
- burim, autor, licencë, tekst atribimi, datë marrjeje dhe kufizime;
- caption dhe alt text kur janë të përshtatshme;
- transcript dhe titra për materialet audio/video kur duhen;
- storageMode: bundled, local-user, server-private ose server-public;
- offlineRequired dhe paketën offline ku përfshihet.

Shembujt e domosdoshëm për mësim duhet të jenë lokalë/offline. Lidhjet e jashtme mund të jenë materiale plotësuese, jo zëvendësim i shembullit mësimor. Google Images është mjet zbulimi, jo licencë përdorimi.

## 6. Migrimi i prototipit aktual

| Modeli aktual lokal | Modeli kanonik |
|---|---|
| saved.books[] | books |
| chapters[] dhe children[] | bookNodes me parentId/orderIndex |
| chapter.blocks[] | contentBlocks me bookNodeId/orderIndex |
| b.type=text/image/video/pdf | contentBlocks.type |
| b.assetId dhe coverAssetId | mediaAssets.id |
| IndexedDB gjuha-filmike-assets-v1 | mediaAssets me storageMode local-user në fazën lokale |
| b.status draft/published | book.status + bookVersions.status |
| content-index.json terms | terms me ID burimore të ruajtura |
| category-index.sq.json tree | categories + termCategoryLinks |
| supplements[] | supplementalClassifications te termi ose tabelë lidhëse |

Migrimi duhet të jetë kopjim dhe verifikim, jo konvertim shkatërrues. Struktura aktuale e futur brenda njëri-tjetrit mund të lexohet dhe të shndërrohet në nyje të sheshta me parentId duke ruajtur rendin e çdo niveli.

## 7. Çfarë nuk vendos kjo skemë

- Nuk zgjedh ende ofruesin e backend-it.
- Nuk pretendon se autentikimi, rolet, kurset ose sinkronizimi janë implementuar.
- Nuk përcakton ende formatin përfundimtar të dorëzimit të skenarëve dhe projekteve studentore.
- Nuk zëvendëson auditimin e licencave dhe të drejtave për çdo asset.
- Nuk e ndryshon korpusin ekzistues të fjalorit.

## 8. Porta para implementimit

Para se skema të përdoret në aplikacion, duhet të përgatitet një paketë prove nga një kopje e një libri lokal, të migrohet, të verifikohet çdo ID/parent/asset/hash, të hapet në lexuesin e ri dhe të provohet eksporti/rikthimi. Vetëm pasi testi të kalojë, modeli mund të bëhet baza e librave të rinj. Korpusi i fjalorit mbetet i paprekur gjatë kësaj prove.


---

# Consolidated source document: docs/KNOWLEDGE-LEARNING-MODEL-V1.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

# NEXTSHOT — Knowledge and Learning Graph v1

**Status:** v1 domain contract for implementation; no learning engine is claimed to exist yet.  
**Depends on:** `CONTENT-MODEL-V1.md` and `library-bundle-v1.schema.json`.  
**Core rule:** the graph connects concepts and competencies to canonical book content; it never replaces the book hierarchy.

## 1. Why a separate learning graph

The library model answers: *what is the authoritative content, and where does it live?*  
The learning graph answers: *what does a learner need to understand or practise, what supports it, and what is a useful next action?*

Keep these concerns separate but linked by stable IDs. A concept may be explained in several books or sections; a book section may support several concepts. Do not duplicate the lesson text inside graph records.

## 2. Core entities

### KnowledgeConcept
A stable filmmaking concept or principle.
- `id`, `title`, `summary`, `language`, `status`
- optional `discipline`, `level`, `tags[]`
- one or more `sourceLinks[]` to book nodes, terms, checklists or approved media
- `learningOutcomeIds[]` and `activityIds[]`

A concept is not a page and is not automatically a quiz question.

### Competency
An observable capability a learner can demonstrate (for example, analyse shot continuity or plan a scene's visual coverage).
- `id`, `title`, `description`, `level`, `assessmentCriteria[]`
- linked concepts and activities
- criteria must describe evidence, not vague personality traits.

### LearningActivity
A practical task, analysis, exercise, reflection or assessment.
- `id`, `type`, `title`, `instructions`, `expectedEvidence`
- `conceptIds[]`, `competencyIds[]`, `sourceLinks[]`
- optional `estimatedMinutes`, `difficulty`, `assessmentMode`
- media/resources reference packaged library assets or approved offline content.

### LearningRelation
A typed, directed relationship between two graph entities.
- `id`, `fromId`, `toId`, `relationType`, `rationale`, `strength`
- initial relation types: `prerequisite`, `supports`, `extends`, `contrasts`, `assessedBy`
- `prerequisite` edges form a directed acyclic graph (DAG); cycles are validation failures.
- other relation types may be many-to-many and may contain cycles where pedagogically meaningful.

### LearnerEvidence
An append-only record of an observed interaction or submitted work.
- `id`, `learnerId`, `activityId`, `conceptIds[]`, `competencyIds[]`
- `evidenceType`, `result`, `createdAt`, `source`
- optional `teacherReview`, `feedbackRef`, `rubricResultRef`
- distinguish attempted, completed, reviewed and demonstrated; do not collapse them into one boolean.

### RecommendationDecision
A traceable explanation for one suggested next action.
- `id`, `learnerId`, `recommendedActivityId` or `recommendedConceptId`
- `reasonCodes[]`, `evidenceRefs[]`, `createdAt`, `modelVersion`
- `alternatives[]`, `teacherOverride`, `learnerChoice`
- retain the reason and evidence used at decision time so a teacher can inspect it later.

## 3. Canonical links to the book system

Every learning concept/activity must link to at least one canonical source or be explicitly labelled as an original practical activity awaiting editorial approval.

Supported source-link kinds:
- `bookNode` — exact part/chapter/section ID.
- `contentBlock` — exact block ID when a specific figure, clip or passage matters.
- `term` — preserved glossary term ID.
- `checklist` — preserved checklist ID.
- `mediaAsset` — locally packaged, rights-cleared media asset ID.

Never use a page number or filename as the sole permanent identity. Keep legacy page paths only as provenance/navigation aliases.

## 4. Recommendation policy — explainable, modest and overridable

The first implementation must be deterministic and inspectable, not an opaque AI tutor.

Candidate selection:
1. Exclude inactive, unpublished or unavailable activities.
2. Exclude activities whose mandatory prerequisites are not yet supported by sufficient evidence or teacher override.
3. Prefer an activity connected to the learner's current course/teacher plan.
4. Prefer an uncompleted activity that addresses a demonstrated learning need or unlocks a relevant next competency.
5. Return exactly one primary recommendation plus optional alternatives and a plain-language reason.
6. If evidence is insufficient, say so and offer an appropriate introductory activity; do not invent a mastery diagnosis.

Initial reason codes:
- `COURSE_SEQUENCE`
- `PREREQUISITE_READY`
- `PRACTICE_NEEDED`
- `NEW_COMPETENCY`
- `TEACHER_ASSIGNED`
- `REVIEW_RECOMMENDED`
- `INSUFFICIENT_EVIDENCE`

A teacher can override, defer or pin a recommendation with a reason. Record the override; do not silently overwrite the engine's original decision.

## 5. Evidence and mastery safeguards

- A wrong answer is one piece of evidence, not a diagnosis.
- An attempt is not completion; completion is not mastery.
- A learner's self-assessment is distinct from teacher assessment.
- Practical competency requires evidence appropriate to the skill (for example, a shot plan, scene analysis or submitted film), not only multiple-choice correctness.
- Support repeated attempts and improvement over time.
- A teacher can correct or contextualize evidence without deleting the original event.
- Do not rank students publicly or infer traits unrelated to the learning objective.
- Keep learner data private and apply server-side authorization when accounts/backend are introduced.

## 6. Student and teacher loops

### Student loop
Open a recommended activity → understand why it is suggested → open linked book/source material → practise or analyse → submit/record evidence → receive feedback → see the next recommendation and the full map.

The student may choose another visible route. That choice is recorded as exploration, not failure.

### Teacher loop
Inspect class progress and evidence → review recommendation reasons → assign/pin/override an activity → annotate or assess submitted evidence → return feedback → inspect whether the intervention helped.

Teacher tools should reduce administration. Do not require teachers to manually approve every ordinary navigation choice.

## 7. Offline and synchronization behavior

The concept graph, approved activities, source links and essential media must be available in the offline package. Learner evidence can be queued locally while offline, with explicit sync status when a backend exists. Conflict resolution must preserve both original events; do not silently overwrite teacher review or student submissions.

No backend vendor is selected by this specification.

## 8. Validation rules

1. All entity IDs are unique within their type and stable across export/import.
2. Every referenced entity/source exists or is explicitly marked unresolved during authoring.
3. Every published concept has at least one approved source link.
4. Every published activity has instructions, expected evidence and at least one concept or competency link.
5. Prerequisite edges are acyclic.
6. No recommendation points to unpublished or unavailable content.
7. Recommendation explanations reference actual evidence/reason codes.
8. Teacher overrides are auditable and never erase the original recommendation.
9. Learner evidence is append-only; corrections are additional events.
10. Offline-required resources resolve to packaged assets and pass checksum validation.

## 9. First vertical-slice acceptance test

Before populating the whole curriculum, implement one narrow, real filmmaking learning sequence:
- one concept with a clear source in the existing book;
- one prerequisite concept;
- one competency with observable criteria;
- one practical activity with expected evidence;
- one local/offline example asset with rights metadata;
- one learner attempt and one teacher review event;
- one deterministic recommendation with a human-readable reason;
- one teacher override;
- a visible map showing the source hierarchy and graph relationship.

The test passes only if the learner can open the source and activity offline, submit evidence, see why the next activity is suggested, choose an alternative without penalty, and the teacher can inspect/override the recommendation.

## 10. Explicitly out of scope for v1

- Generative AI deciding mastery or grading autonomously.
- Opaque recommendation scores with no explanation.
- Replacing books with a node-only curriculum.
- Selecting or deploying a backend.
- Automatically generating the complete filmmaking curriculum without editorial review.


---

# Consolidated source document: docs/MASTER-ROADMAP.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

# GJUHA FILMIKE — Master Roadmap (36 steps)

**Status:** Planning register only. The items below are recorded so none are lost; a listed item is not a claim that it is implemented or working.
**Baseline:** `main` is the stable branch. The visual redesign and other experimental work must be reviewed and tested before any merge.
**Rule:** Preserve the existing German source structure, Albanian translations, illustrations, credits and existing working functions. Do not replace source content or invent academic material without review.

## A. Home screen and navigation — steps 1–6

- [ ] **1. Dynamic identity line:** Restore and improve the line below GJUHA FILMIKE. Rotate terms such as Fjalor, Analizë, Mësim, Teori, Kritikë, Regji and Skenar. Each term must also provide a direct route to its real section; animation must respect reduced-motion preferences.
- [ ] **2. Compact editorial welcome:** Retain the distinctive “Mëso ta lexosh gjuhën e filmit” identity while reducing wasted vertical space and keeping the first screen useful.
- [ ] **3. Integrated search:** One accessible search field with a clear action, keyboard support and search across the glossary, categories and eventually all books and lessons.
- [ ] **4. Direct learning destinations:** Make Fjalor, Analizë, Teori and Kritikë direct, meaningful destinations, with real category structures and content rather than decorative labels.
- [ ] **5. Library and learning entry points:** Make Biblioteka, Mësim and the planned second book discoverable without implying unfinished content is already available.
- [ ] **6. Mobile-first navigation and responsive layout:** Thumb-reachable controls, reliable scroll, safe-area handling, fixed-navigation clearance, tablet/desktop adaptation, keyboard-open and landscape checks.

## B. Existing app content and feature verification — steps 7–15

- [ ] **7. Category hierarchy:** Test all 27 categories, nested categories, 136 placements and repeated term placements.
- [ ] **8. Glossary:** Test all 426 entries, cross-references, search, source correspondence and the 11 supplemental classifications.
- [ ] **9. Illustrations and media:** Verify every illustration and media reference, including SVG fallbacks, captions, scaling, offline availability and correct page association.
- [ ] **10. Book lifecycle:** Test create, edit, draft, preview, publish, unpublish and delete/restore behavior.
- [ ] **11. Book structure:** Test parts, chapters, subchapters, ordering, moving, nesting, navigation and reader continuity.
- [ ] **12. Media uploads and playback:** Test image, video, audio and PDF upload, validation, preview, playback, captions, alt text, credits and file-size handling.
- [ ] **13. Backup and restore:** Test complete export/import, nested structures, media, large files, corruption handling and recovery.
- [ ] **14. Device and layout QA:** Test actual Android phones, tablets and desktop browsers, portrait/landscape, safe areas, accessibility, touch targets and scrolling.
- [ ] **15. Albanian editorial QA:** Human terminology and sentence-level proofreading of all 426 entries, plus source credits, rights and consistency.

## C. Teaching platform — steps 16–18

- [ ] **16. Secure identity and roles:** Real teacher, student and administrator accounts, server authentication, authorization, privacy and audit trail. Local PINs or client-side role flags are not security.
- [ ] **17. Courses and teaching:** Courses, classes/cohorts, enrollment, lecturer assignment, modules, lessons, schedules and distribution of published material.
- [ ] **18. Student work and assessment:** Assignments, screenplay and project submissions, immutable versions, annotations, lecturer feedback, rubrics, grading, tests, progress and secure cross-device synchronization.

## D. Book II — Generative Cinematography / AI Filmmaking — steps 19–28

- [ ] **19. Academic research:** Compare current university curricula, research, professional workflows, standards, tools and legal/ethical guidance; keep dated references.
- [ ] **20. Discipline name and learning outcomes:** Confirm the Albanian discipline title, scope, target level, competencies and curriculum. “Kinematografia Gjenerative” is a working proposal, not a final decision.
- [ ] **21. AI foundations and prompting:** Generative models, model types, prompt design, prompt iteration, reference inputs, limitations, reproducibility and critical evaluation.
- [ ] **22. AI-assisted development and pre-production:** Research, concept, logline, treatment, screenplay, dialogue, breakdowns, characters, locations, budgets and planning.
- [ ] **23. Visual development:** Storyboards, animatics, shot lists, framing, lenses, camera movement, composition, lighting, colour, visual references and continuity planning.
- [ ] **24. Image and video generation:** Text-to-image, image-to-image, text-to-video, image-to-video, video-to-video, shot generation, sequence construction and quality control.
- [ ] **25. Performance, sound and post-production:** Character consistency, acting/performance, voice, dialogue, dubbing, music, sound design, editing, VFX, compositing, colour and finishing.
- [ ] **26. Hybrid filmmaking workflows:** Combine live-action footage, generated assets, animation, virtual production and traditional post-production; document hand-offs and human decisions.
- [ ] **27. Practical learning:** Exercises, case studies, prompt library, repeatable workflows, project briefs and a final short-film project with documented process.
- [ ] **28. Rights, authorship and responsibility:** Copyright, licensing, consent, likeness/voice rights, disclosure, provenance, bias, safety, privacy, attribution and human authorship.

## E. Shared book system and future collection — steps 29–36

- [ ] **29. Unified textbook template:** Every book uses the existing book shelf, cover, nested contents and reader system, extended into a consistent pedagogical publishing template.
- [ ] **30. Rich visual teaching blocks:** Images, diagrams, annotated figures, galleries, comparisons, storyboard sequences, embedded video, captions, transcripts, alt text, credits and offline media.
- [ ] **31. Learning activities:** Exercises, quizzes, question types, self-assessment, answer feedback, practical tasks and lecturer-assessed work.
- [ ] **32. Student reading tools:** Bookmarks, notes, highlights, reading position, chapter completion and personal learning progress.
- [ ] **33. Sources and rights metadata:** Bibliography, citations, image/video credits, licenses, source links, author/contributor credits and publication metadata.
- [ ] **34. Publishing and version history:** Draft/review/published states, version numbers, revision history, rollback, change log and update notices.
- [ ] **35. Future book catalogue and cross-links:** A planned catalogue with subjects, levels, prerequisites and links between books. Proposed subjects are listed below; titles are not claims of completed books.
- [ ] **36. Publication quality gate:** Academic, pedagogical, language, visual, accessibility, rights, media, offline and technical review before release.

## Future textbook catalogue (planned, not yet authored)

1. **Book I — Gjuha Filmike:** existing core glossary, concepts, categories and analysis material; preserve and continue reviewing the current source.
2. **Book II — Kinematografia Gjenerative:** AI-assisted, AI-generated and hybrid filmmaking, from concept to finished film.
3. **Book III — Dramaturgjia dhe Skenarizmi:** story, dramatic structure, scene, dialogue, character, conflict, screenplay formats and screenplay analysis.
4. **Book IV — Kinematografia dhe Gjuha Vizuale:** camera, optics, framing, movement, composition, exposure, lighting, colour and visual continuity.
5. **Book V — Montazhi dhe Postproduksioni:** editing grammar, continuity, rhythm, transitions, sound edit, colour, VFX and finishing.
6. **Book VI — Regjia e Filmit:** interpretation, mise-en-scène, blocking, actor direction, shot design, collaboration and scene execution.
7. **Book VII — Aktrimi dhe Personazhi në Film:** performance, action, behaviour, subtext, character construction and acting for camera.
8. **Book VIII — Dizajni i Skenografisë dhe Botës Filmike:** locations, production design, sets, props, costume, makeup, visual palette and world-building.
9. **Book IX — Zëri, Muzika dhe Dizajni Akustik:** dialogue recording, ambience, Foley, sound effects, music, mixing and audiovisual relations.
10. **Book X — Produksioni dhe Organizimi i Filmit:** budgeting, scheduling, crew, production paperwork, set management, safety, distribution and financing.
11. **Book XI — Teoria, Historia dhe Kritika e Filmit:** film theories, history, aesthetics, interpretation, criticism, genres, documentary and academic analysis.
12. **Book XII — Animacioni dhe Efektet Vizuale:** 2D/3D animation, motion capture, VFX, compositing, virtual production and animated storytelling.

The catalogue is a working curriculum map. Before authoring, audit overlap, prerequisites, level, learning outcomes and whether a topic belongs in a dedicated book or a chapter of another book.

## Media acquisition, embedding and offline packaging — applies across the roadmap

**User's clarified requirement:** when a book uses an external image, diagram, video or other teaching example, the authoring workflow should acquire the actual asset, download it, verify it and package it inside the app/book. Students must not depend on outside links, remote image URLs or downloading examples themselves just to understand a lesson. The installed APK must contain the approved teaching assets and render them offline.

### Required workflow for an external example
1. Identify the exact teaching concept and what a student needs to see.
2. Search for suitable visual examples using targeted image/web research (for example, an exact Google Images search, authoritative film/education sources, museums, archives, production documentation or other relevant collections). AI tools may also be used to explain the concept and help identify useful visual comparisons.
3. Select only examples that genuinely improve understanding; do not add images decoratively or use this as a reason to overload every page.
4. Download the selected original asset into the project's managed media folder. Do not leave a hotlinked URL as the displayed asset.
5. Record source URL, creator/owner when known, license/permission, attribution wording, date acquired and any restrictions in asset metadata.
6. Check image/video quality, relevance, accuracy, student suitability, accessibility, file integrity and rights before approval.
7. Optimize a copy for app delivery while preserving an appropriate source/original where needed. Generate thumbnails and captions/transcripts when appropriate.
8. Update the book content to reference the local packaged asset, then include it in the APK build and book backup/export.
9. Verify the packaged file is actually inside the APK and works in airplane mode. Broken or missing assets must fail validation rather than silently fall back to an external URL.

### Copyright and source rules
- Google Images and an accessible download URL do **not** mean an image is free to republish. Search results are discovery tools, not licenses.
- Use user-owned or user-provided assets, original AI-generated visuals, public-domain material, Creative Commons material compatible with the intended use, or material for which permission/licensing has been obtained.
- Respect attribution, share-alike, non-commercial, no-derivatives and other license conditions. Do not assume a non-commercial educational app can freely reuse any online image.
- If an excellent example is visible online but cannot legally be embedded, create an original diagram/illustration or use a permitted alternative. Keep the source as research evidence, not as an externally loaded student-facing image.
- For film frames, production stills, actor likenesses, brand interfaces and clips, assess copyright, publicity/privacy and platform terms individually. Prefer short, properly licensed clips, public-domain footage or original demonstrative material.
- Keep citations and credits in the lesson and asset metadata even though the actual media is stored locally.

### Packaging and upload behavior
- Existing source illustrations and approved teaching media must be copied into the app's packaged asset directory and included in the APK build.
- Admins must be able to upload image/video/audio/PDF files directly. The editor must show upload progress, preview, validation, metadata/credit fields and clear errors.
- A local admin upload must not be mistaken for an APK-bundled asset. Provide an explicit action/workflow such as **Include in next app build** or **Prepare offline book package**. The build pipeline then copies the approved file into packaged assets and updates local references.
- After a new APK is built, verify its asset manifest and ensure every required media reference resolves to a bundled file. No required student-facing media may rely on a remote URL.
- Book backup/export packages must include referenced media and preserve captions, alt text, transcripts, credits, source and license metadata.
- The app must not silently leave external URLs as live image/video sources. External web links may be offered as optional further reading only, not as the only way to see a required example.
- Test fresh install, airplane mode, offline book reading, image/video/audio playback, APK size, storage limits, backup/restore and asset integrity.
- Use sensible media limits and compression, but do not use APK size as a blanket excuse to omit essential teaching examples. For large video collections, package an offline media bundle installed alongside the app or a separately downloadable offline book pack; the learning content must clearly identify and support the chosen offline package.
- Distinguish required offline assets from optional supplementary resources. Add media where it teaches something, not mechanically to every paragraph.

## Completion and release rule

Every step remains open until its acceptance criteria are implemented and tested. A passing APK build proves packaging/build success only; it does not prove visual quality, feature behavior, academic correctness or device compatibility. Keep experimental redesign work separate from stable `main` until reviewed and explicitly approved.


---

# Consolidated source document: docs/NEXTSHOT-BIGBANG-MASTER-ROADMAP.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

# NEXTSHOT — BIGBANG MASTER ROADMAP & SESSION HANDOVER

**Canonical project continuity document**  
Repository: `Palivalu/NEXTSHOT`  
Working branch: `development`  
Original repository: `Palivalu/GjuhaFilmike` (preserve; do not overwrite)  
Product identity: **NEXTSHOT — Film Knowledge. For Life.**

> This file is the durable source of truth for future development sessions. Read it before making changes, update it whenever work is completed, and hand it to any new session. Do not rely on chat history alone.

## 1. Product mission

NEXTSHOT is one integrated, offline-first film-education platform, lifelong pocket reference and practical studio companion. *Gjuha Filmike* is its first book/collection, not the limit of the product.

The platform connects:
- Seven academic programmes.
- Books and a searchable knowledge library.
- A learning graph connecting concepts, books, prerequisites and practice.
- Separate Film Analysis and Theatre Analysis areas.
- Professor/administrator and student workspaces.
- Practical filmmaking studio tools.
- Offline media, documents, backup and restore.
- Accreditation evidence and, when implemented, secure institutional accounts.

Books remain canonical sources. The learning graph organizes and connects knowledge; it does not replace the books.

## 2. Non-negotiable project rules

1. One integrated platform, not seven separate applications.
2. Preserve the original `GjuhaFilmike` repository and its history.
3. Work in `Palivalu/NEXTSHOT` on `development`; do not modify either repository's `main` branch unless the owner explicitly authorizes it.
4. Do not invent official curricula, course titles, ECTS, accreditation status, academic outcomes or institutional decisions.
5. When source material is missing, create the page/section and mark it clearly as awaiting verified material.
6. Preserve original Albanian source material. Support Albanian, Macedonian and English without replacing the source.
7. Offline-first is a core requirement.
8. Professors control official academic content and publication.
9. Distinguish student-facing content from internal faculty, administrative and accreditation material.
10. A screen or button existing does not mean the feature is complete. Verify its action, persistence and Android behaviour.
11. Do not claim secure institutional authentication while roles are only local/demo.
12. Avoid unnecessary repeated tests and narration. Execute, verify proportionately, commit, build and report concrete results.
13. Keep this roadmap updated with completed items, current commit, build status, blockers and next action.

## 3. Master work packages and checklist

### WP01 — Repository, history and baseline
- [x] Establish NEXTSHOT as the wider product identity.
- [x] Preserve the original GjuhaFilmike repository.
- [x] Establish development branch workflow; keep main untouched.
- [ ] Audit all branches, commits, open changes and workflow definitions.
- [ ] Record a verified baseline commit and current build status.
- [ ] Ensure the handover documents and project state are committed to development.

### WP02 — Core application and navigation
- [x] ChatGPT-style responsive interface foundation.
- [x] Home, sidebar and primary navigation foundation.
- [x] Programme catalogue, library, studio, documents and profile areas.
- [x] Separate Film Analysis and Theatre Analysis navigation.
- [x] Role-specific professor/admin and student quick-action menus.
- [x] Albanian, English and Macedonian language framework.
- [x] Student document empty-state fix.
- [x] Image upload picker aligned with supported image formats.
- [ ] Complete translation of every screen, title, label, description, status and programme detail.
- [ ] Ensure language changes refresh the currently open screen.
- [ ] Verify all navigation and quick actions on Android.

### WP03 — Seven academic programmes
All seven programme spaces must exist in the same application:
1. Film Directing
2. Theatre Directing
3. Film Editing
4. Screenwriting and Dramaturgy
5. Acting
6. Cinematography
7. Production

- [x] Create programme entries and dedicated page foundations.
- [x] Establish common sections: purpose, professional role, outcomes, curriculum, courses, methods, assessment, practice, analysis and resources.
- [ ] Complete consistent subsection architecture for all seven.
- [ ] Make each programme ready to receive its own verified academic materials.
- [ ] Translate all programme structure into sq/mk/en.
- [ ] Connect each programme to relevant books, concepts, exercises and analysis.
- [ ] Clearly distinguish public/student material from internal faculty material.

### WP04 — Curriculum and accreditation
- [x] Extract 2025 Film Directing elaborat.
- [x] Extract 2025 Acting elaborat.
- [x] Preserve course titles and semester placement.
- [x] Validate eight semester tables per programme.
- [x] Validate 56 course rows per programme.
- [x] Validate 40 required/capstone rows and 16 elective placeholders per programme.
- [x] Validate 240 ECTS per programme.
- [x] Keep 32 Table 25 elective options separate from mandatory course counts.
- [x] Create `platform-data/accreditation/2025-course-catalogue-v1.csv`.
- [x] Create `scripts/build-2025-course-catalogue.js` and `scripts/test-2025-course-catalogue.js`.
- [x] Generate `app/Gjuha-Filmike-Final/www/2025-course-catalogue-v1.json`.
- [x] Integrate expandable semester lists for Film Directing and Acting.
- [x] Mark extraction internal / not approved for publication.
- [ ] Verify source documents against final official versions.
- [ ] Add descriptions, outcomes, methods and assessment only from verified sources.
- [ ] Add current verified materials for the other five programmes.
- [ ] Review older 2018/2020 documents before any use.
- [ ] Resolve Production/Acting bilingual title discrepancy from source evidence.
- [ ] Build accreditation evidence register with source, date, version and approval status.
- [ ] Build faculty accreditation overview.

### WP05 — Books and knowledge library
- [x] Preserve *Gjuha Filmike* as the first collection.
- [x] Retain existing glossary/reference material.
- [x] Establish book editor and reader foundation.
- [x] Add audio, captions, alt text, credits and rights metadata foundations.
- [x] Improve book backup/migration safety.
- [ ] Connect book chapters and passages to learning graph concepts.
- [ ] Connect books to exercises, examples and practical tasks.
- [ ] Add search across books, concepts, terminology and resources.
- [ ] Add editorial review and approval.
- [ ] Ensure immutable published versions and draft/published separation.
- [ ] Prepare additional books and collections, including future Book II.

### WP06 — Learning graph and learning paths
- [x] Establish knowledge graph data structure and validation.
- [x] Create offline learning prototype (shot size → framing).
- [x] Add local evidence/recommendation and teacher override foundations.
- [x] Add curriculum authoring foundations: concepts, activities, glossary links and prerequisites.
- [x] Add draft and JSON import/export foundations.
- [ ] Connect all seven programmes to the graph.
- [ ] Connect concepts to book chapters/source passages.
- [ ] Connect concepts to exercises and practical work.
- [ ] Implement prerequisite tracking and complete learning map.
- [ ] Implement explainable next-step recommendations.
- [ ] Provide alternative learning routes and activities.
- [ ] Record learning history and progress.
- [ ] Preserve teacher review/override and curriculum publication approval.

### WP07 — Film Analysis and Theatre Analysis
- [x] Separate Film Analysis area.
- [x] Separate Theatre Analysis area.
- [x] Establish analytical frameworks, marked as guidance rather than official syllabi.
- [ ] Expand structured learning material, categories, terminology and methods.
- [ ] Connect analysis to relevant programmes, books and verified sources.
- [ ] Add examples, student exercises and professor assignments.
- [ ] Add assessment resources while preserving the disciplines' distinct identities.

### WP08 — Professor/administrator workspace
- [x] Professor/admin role-specific quick actions.
- [x] New idea/project action.
- [x] New book action.
- [x] New term/Q&A action.
- [x] Manage exercises action.
- [ ] Complete professor dashboard.
- [ ] Create/edit programme material, concepts and learning activities.
- [ ] Create/manage books and collections.
- [ ] Create/manage Q&A and exercises.
- [ ] Review student work.
- [ ] Approve/reject proposed material and manage publication versions.
- [ ] Manage classes and student groups.
- [ ] Provide curriculum/accreditation overview.
- [ ] Enforce student/internal-faculty visibility boundaries.

### WP09 — Student workspace
- [x] Student quick actions: personal note, saved materials, continue learning, search reference.
- [x] Local document storage foundation.
- [x] Document download/delete.
- [x] PDF, DOC, DOCX, PPT, PPTX, TXT, JPG, JPEG and PNG support.
- [x] Per-file and total storage safeguards.
- [ ] Complete student dashboard.
- [ ] Add progress/history, bookmarks and highlights.
- [ ] Connect notes to books, concepts and lessons.
- [ ] Add personal learning path.
- [ ] Add assignment/exercise access, submissions and feedback.
- [ ] Distinguish personal notes from shared academic material.
- [ ] Verify data persistence after app restart and offline.

### WP10 — Studio and practical filmmaking
- [x] Studio/project area foundation.
- [x] Local studio project foundations.
- [x] Existing practical checklists and reference material.
- [ ] Complete project creation and management.
- [ ] Connect projects to learning activities.
- [ ] Connect shot planning and terminology.
- [ ] Add production workflow resources and programme-specific exercises.
- [ ] Add project documentation/export.
- [ ] Verify offline studio operation.

### WP11 — Media, offline, backup and restore
- [x] Offline media/precache foundation.
- [x] Existing content audit reported 426 glossary entries, 35 checklists, 27 category nodes, 136 placements, 998 local media assets and 1,494 precache entries (re-verify if relying on these counts).
- [x] Audio, captions, alt text, credits and rights metadata foundations.
- [x] Migration and backup test foundations.
- [ ] Verify essential content opens without internet.
- [ ] Verify media playback offline and missing-media recovery.
- [ ] Verify real Android storage use.
- [ ] Complete backup/restore round-trip tests.
- [ ] Ensure failed restore cannot damage existing user data.
- [ ] Verify upgrades from previous app versions.
- [ ] Review media rights and permissions.

### WP12 — Accounts, permissions and institutional access
- [x] Local/demo role foundations only.
- [ ] Implement real authentication.
- [ ] Implement secure professor/admin/student permissions.
- [ ] Add faculty/class structures.
- [ ] Add assignment distribution and submission.
- [ ] Add publication approval permissions.
- [ ] Add multi-device synchronization.
- [ ] Add audit history for academic changes.
- [ ] Protect student documents and personal data.
- [ ] Test separate accounts and device access.
**Release caution:** local/demo roles are not secure institutional authentication.

### WP13 — AI and future curriculum assistance
- [ ] Define student/professor AI assistance boundaries.
- [ ] Make recommendations explainable and source-linked.
- [ ] Require professor approval for official academic material.
- [ ] Prevent generated content silently becoming official.
- [ ] Connect assistance to books, verified sources and learning graph.
- [ ] Evaluate future collections and AI-supported curriculum development.

### WP14 — QA, Android build and release
- [x] Development build workflow foundation.
- [x] Workflow trigger/source archive preparation repairs.
- [x] Curriculum import tests.
- [x] Migration test foundations.
- [x] Earlier APK built and verified.
- [ ] Verify latest development commit builds successfully.
- [ ] Download latest APK artifact and verify file/checksum.
- [ ] Install and test on real Android device.
- [ ] Test navigation, role actions and all three languages.
- [ ] Test offline operation, persistence and media.
- [ ] Test book editing, backup/restore and student documents.
- [ ] Test all programme and analysis sections.
- [ ] Fix remaining defects and rerun only relevant tests.
- [ ] Produce release APK and source archive.
- [ ] Deliver verified artifacts and changelog.

### WP15 — Final product and institutional handover
- [ ] Finalize NEXTSHOT identity and presentation.
- [ ] Complete seven programme spaces.
- [ ] Complete professor and student workspaces.
- [ ] Complete books/learning graph/studio integration.
- [ ] Complete accreditation evidence structure.
- [ ] Complete offline-first and Android verification.
- [ ] Complete secure institutional access before institutional deployment.
- [ ] Prepare professor/student documentation.
- [ ] Prepare source, build instructions, release artifacts and final handover.

## 4. Required execution order

Work in this order; do not jump between unrelated areas without a reason:

1. Repository and build audit; establish verified baseline.
2. Complete interface, navigation and language behaviour.
3. Complete the architecture of all seven programme spaces.
4. Integrate verified curricula and accreditation evidence.
5. Complete books and searchable knowledge library.
6. Connect and complete the learning graph.
7. Expand Film Analysis and Theatre Analysis.
8. Complete professor workspace.
9. Complete student workspace.
10. Complete practical studio.
11. Verify offline/media/storage/backup/restore.
12. Implement secure accounts and institutional permissions.
13. Add controlled AI assistance.
14. Full QA and Android verification.
15. Release and institutional handover.

## 5. Release blockers vs later expansion

### Core release blockers
- Latest build verified.
- Navigation and language switching work consistently.
- Seven programme spaces are usable and clearly identify missing source content.
- Professor and student actions actually work.
- Books, learning graph and studio are connected.
- Offline storage and backup are reliable.
- Android device verification is complete.

### Required before institutional deployment
- Verified curriculum/accreditation evidence.
- Secure authentication and role permissions.
- Classes, assignments, synchronization and audit history.
- Privacy/security review.

### Expansion after core platform
- Advanced AI curriculum assistance.
- Additional book collections.
- Advanced recommendations.
- Expanded studio/production workflows.

## 6. Handover protocol for every new session

At the start of a new session:

1. Read this file first: `docs/NEXTSHOT-BIGBANG-MASTER-ROADMAP.md`.
2. Inspect the actual GitHub repository and `development` branch. Do not assume this file's checkboxes reflect the latest code.
3. Check latest commit, uncommitted changes if accessible, workflow runs, artifacts and current build.
4. Compare actual code with this roadmap. Verify any claimed completion before relying on it.
5. Identify the highest-priority unfinished item in the execution order.
6. Execute the work; do not merely describe a plan or ask the owner to repeat the history.
7. Run focused tests/builds, fix failures, commit to `development`, and verify the resulting commit/build.
8. Update this file in the same branch with:
   - completed checklist items;
   - work still open;
   - exact current commit SHA;
   - latest workflow run URL/ID and result;
   - APK artifact name and checksum if available;
   - known defects/blockers;
   - one precise next action.
9. If handing over again, tell the next session to read this file and independently verify repository state before continuing.

## 7. Current project state snapshot (historical; re-check before acting)

Last recorded development commits:
- `76ae02aae8e5bba6248a2b01022238bc4b80e78c` — fix student document empty state and image upload picker.
- `8a1698d11b439b30307bdcc262a84c364ceae0f9` — localize professor/admin role menu labels.
- `6e7bdcad3e8bba38866f9e1090556a8be5312815` — localize role-specific quick actions and primary navigation.

Last recorded workflow runs:
- `50046586378` — latest recorded run for commit `76ae02aa`, queued at the time of the prior handover; **status must be checked**.
- `50046466318` — earlier run for `6e7bdcad`, in progress at the time of the prior handover.
- `50046486266` — superseded/cancelled run.
- Earlier successful run `50040009223` built an older APK; it does not contain the newest menu/document fixes.

Earlier verified APK (not the latest build):
- `NEXTSHOT-Gjuha-Filmike-1.1.0.apk`
- SHA256: `7f6178696095a5140a4988afb824a147c52edc98e437da1fe6bf2e625658e988`
- This is historical evidence only, not proof of the current release.

Known content status:
- 2025 Film Directing and Acting course catalogues have been extracted and integrated as internal, unapproved-for-publication material.
- Other five programme pages are not yet backed by verified current curriculum sources.
- Film/ Theatre Analysis frameworks are guidance, not official syllabi.
- Roles are local/demo, not secure backend authentication.
- Current programme details and some interface copy still require complete sq/mk/en localization.

**Next immediate action:** inspect `development`, verify the workflow for commit `76ae02aae8e5bba6248a2b01022238bc4b80e78c`, retrieve and verify the latest APK if successful, then continue WP02 and WP03 in the required execution order.

## 8. Quick-fix execution log — 17 December 2026

### Group A implementation
- [x] Translate personal-note dialog into Albanian, English and Macedonian.
- [x] Translate saved-items and personal-notes empty states.
- [x] Translate Film Analysis and Theatre Analysis headings, explanations, analytical steps and guidance note.
- [x] Translate student document workspace title, introduction, upload label, disclaimer, storage labels, empty state, download/delete actions and file validation messages.
- [x] Translate checklist and category search placeholders.
- [x] Refresh open Analysis and Student Documents screens when the interface language changes.
- [x] JavaScript syntax check passed for `app.js` and `chatgpt-shell.js`.
- [ ] Android build for the final quick-fix commit is not yet verified. The successful run 50052462691 built an earlier checkpoint (commit caaf1def) and does not prove the final shell translations are included.
- [ ] Runtime verification on an Android device is still required.

Implementation commits:
- `caafecaa2604747bc6f1d8c52aab826eb082f62c9` — refresh open student document view on language change.
- `2205957b1636a9872a49eb42567ef936475d30d7` — translate analysis frameworks.
- `31f9ecb38dd7e9592d4df2976aaa905cac8961b3` — app language refresh listener scope correction.
- `b80af932d9d5bf2720f02fd5c69c9a29755693e2` — analysis/document translation foundation.
- `caaf1def05ebd8855d0945d0e7e8263d75eee275` — personal notes and library localization.

Latest code commit at this checkpoint: `cafecaa2604747bc6f1d8c52aab826eb082f62c9`.

Latest earlier build: run 50052462691 completed successfully, but it predates the final shell translations. A fresh build must be triggered for the current development head.\n\nNext: verify a fresh build includes the latest code; then continue Group A runtime checks and Group B small navigation improvements.

## 9. Verified Group A build — 17 December 2026

- [x] Android workflow run `50052677035` completed successfully.
- [x] The successful run built code at commit `0c1ca5468676de8a75776b1bfdddcb2b0b94de6e`, including the Group A localization changes.
- [x] APK artifact retrieved: `NEXTSHOT-Gjuha-Filmike-1.1.0-APK.zip` (artifact ID `17116463649`).
- [x] APK extracted and verified as a 22 MB file: `NEXTSHOT-GroupA-2026-12-17.apk`.
- SHA-256: `f7b19f8cb0232695a16206e9eb7c3bb12cda6246fec24109486aab76b2076eed`.
- Build URL: https://github.com/Palivalu/NEXTSHOT/actions/runs/50052677035
- [ ] Install and runtime-test this APK on a real Android device. Build success is not device verification.

Current `development` branch HEAD at handover: `41a9fc72709f3e6002f1c8ec7caaf5738b75abe2` (roadmap-only commit after the build's code checkpoint).

**Next execution batch — Group B (WP02):** inspect and fix the role-specific quick-action destinations, student saved-material navigation, consistency between drawer search and composer search, and active-page title updates across sq/mk/en. Verify the actual actions in code, commit the focused fixes to `development`, then build once.


## 10. Group B navigation corrections — 17 December 2026

### Implemented and committed on `development`
- [x] Student plus-menu action “Search the reference” now opens the actual glossary view and focuses the glossary search field; it no longer merely focuses the AI prompt.
- [x] Drawer search shortcut uses the same glossary-search destination for consistent behavior.
- [x] Active page title now has Albanian, English and Macedonian labels and refreshes when the interface language changes.
- [x] Professor plus-menu action label now accurately describes its destination (analysis/checklists); it no longer claims to manage exercises when it opens the analysis/checklist view.
- [x] Saved-material action verified in code: opens Library and selects the Saved tab; the app's delegated `data-libtab` handler updates the tab and rerenders the library.
- [x] JavaScript syntax check passed for each modified `chatgpt-shell.js` update.

Commits:
- `dd3473dcca499036643f13e7cfc6f7a9b9b5445e` — route reference-search shortcuts to glossary search.
- `2d36d19c31130692bc9d5b9e4505797ab68941a7` — localize active navigation title.
- `83514d04ba39348c6aa814329caa316b92e3be83` — align professor quick-action label with destination.

Latest development HEAD at this checkpoint: `83514d04ba39348c6aa814329caa316b92e3be83`.
Latest build triggered for this HEAD: run `50053708237` (queued at checkpoint); URL: https://github.com/Palivalu/NEXTSHOT/actions/runs/50053708237.

### Still open
- [ ] Android build for Group B HEAD must complete successfully.
- [ ] Runtime verification on an Android device remains outstanding.
- [ ] Confirm the full drawer and composer search interaction on-device.
- [ ] Continue the remaining Group B role-action audit and proceed to the next smallest work package.

**Next immediate action:** monitor run `50053708237`; after build success, retrieve the APK and move to WP03 without repeating completed Group B code changes.


## 11. WP03 shared programme interface foundation — 17 December 2026

- [x] Localized the shared academic-programme catalogue introduction in sq/en/mk.
- [x] Localized the common programme-detail section labels and placeholder explanations in sq/en/mk.
- [x] Localized programme navigation labels (open/back) and the common-fields heading.
- [x] Preserved the explicit rule that official descriptions, outcomes, curriculum and course content must come from approved source documents.
- [x] JavaScript syntax check passed after the change.

Commit: `4c345bd4c84c658f1c6889d9dd76cf678a61259c` — localize shared academic programme page structure.

Still open in WP03: translate each programme's individual descriptions, status notes and field/area labels; complete common subsection architecture and source links; connect books, concepts, exercises and programme-specific analysis; verify all seven programme pages on Android.

Latest Group B/WP03 code head at checkpoint: `4c345bd4c84c658f1c6889d9dd76cf678a61259c`. A fresh Android build for this code checkpoint must be checked after the current queued/running workflow jobs complete.


## 12. Language switcher and Android in-place upgrade — 17 December 2026

### Language control
- [x] Replaced three separate language buttons with one flag button.
- [x] Each tap cycles in the requested order: Albanian (🇦🇱) → English (🇬🇧) → Macedonian (🇲🇰) → Albanian.
- [x] Albanian remains the first/default language when no saved preference exists.
- [x] The flag, accessible label and tooltip update to show the current language and next language.
- [x] JavaScript syntax checked; CSS updated for a single touch target.

### Android upgrade compatibility
- [x] Preserved the existing Android application ID `mk.gjuha.filmike`; this is the identity Android uses to recognize an update to an installed app.
- [x] Set the product/app display name to NEXTSHOT.
- [x] Set app package version to `1.2.0`.
- [x] Updated the Android build workflow to enforce `applicationId mk.gjuha.filmike`, `versionCode 2`, and `versionName 1.2.0` for the next APK. The workflow fails rather than silently producing an incompatible package if the application ID changes or Gradle version fields cannot be found.
- [x] Validated the inline Node script syntax.

Commits:
- `d39925c0b15d37fc8026f90f4457fa940b447a95` — single tap-to-cycle language button.
- `0095e615a858dcbd3f3bf9ed17bb246dec1142a1` — single-button flag styling.
- `f772dc316732687b3809a536df77cac526e25d31` — package version 1.2.0.
- `5b8d40ea20b2b861415b747645d885020973fe30` — stable app identity and NEXTSHOT display name.
- `6b99249b1174c0b7b7833082f77901f1f8186081`, `e72ea52a3573aa2b0c5adb0ec529650118b4beec`, `f00549a89c61fa5bc4efa1bcff14ad2c59e8daf5` — Android Gradle version enforcement and script corrections.

**Important upgrade rule:** future APKs must keep `mk.gjuha.filmike` and use a strictly increasing Android `versionCode`. For the next release the code is 2; future releases must use 3, 4, 5, etc. This preserves in-place update compatibility. The next APK still needs to be built and installed to verify upgrade behavior on a device.


## 13. WP02 navigation and language interaction audit — 17 December 2026

- [x] Audited the generated drawer, More menu, plus menu, navigation destinations and language-cycle control.
- [x] Fixed generic drawer destinations (home, learning, reference, library, studio and profile) so they actually navigate instead of only closing the drawer.
- [x] Made the drawer's New chat action return to Home and clear the local conversation history, matching the More-menu action.
- [x] Corrected active drawer state and page-title mapping for dynamically rendered programme, analysis and student-document screens.
- [x] Added translated page titles for programme catalogue and student documents.
- [x] Refreshes an open programme catalogue, programme detail, Film Analysis or Theatre Analysis screen when the language changes.
- [x] Verified JavaScript syntax for `app.js` and `chatgpt-shell.js`; verified drawer destinations against actual view IDs and confirmed all eight quick-action types have handlers.
- [ ] Real-device tap-through and visual verification remain required; static checks do not replace Android runtime testing.

Commits:
- `6416b99f567e93df62defd4573c95648519b3113` — fix drawer navigation and active page state.
- `a218c00bf06d683236352536a94dc6da7cab34c6` — complete drawer new-chat and page-title behavior.
- `3a2d8c19c62fde8ac37a8bc90ab2351d276fb192` — refresh open programme and analysis pages on language change.

Latest code checkpoint: `3a2d8c19c62fde8ac37a8bc90ab2351d276fb192`.
Latest Android workflow run: `50056545174` (status to be verified after this roadmap update).


## 14. Full APK audit and end-to-end recovery — 17 December 2026

Latest verified source checkpoint before release-version bump: `17d3df78c58a52e31dda72cc3b655ed36dfec320`.

### Defects found and corrected through browser execution
- [x] Shell startup no longer reassigns a constant welcome-panel reference.
- [x] Removed the stale mandatory `#startGlossary` binding that aborted the remainder of the original app's `bind()` function. This restored later search, reader, notes, book-editor and backup event bindings.
- [x] Drawer navigation now stops legacy `data-view` delegation from overriding custom Analysis and Programme routes.
- [x] Selecting a programme now activates its detail page and updates the active page title.
- [x] The student document extension validator now correctly accepts real file extensions.
- [x] The conversation transcript is attached even when the welcome panel is created dynamically; sending a question from another screen returns to the conversation view.
- [x] Professor plus-menu Q&A now opens a dedicated Q&A editor instead of the glossary-term editor.
- [x] Published Q&A requires a recorded source, is searchable by students, and is included in full application backup export/import.
- [x] Professor analysis quick action opens the dedicated Film/Theatre Analysis view.

### Browser interaction coverage — passed
GitHub Actions run `50064413462` completed successfully on the checkpoint above. It ran the Playwright browser suite against the app's real `www` files and verified:
- [x] App boot, Albanian → English → Macedonian → Albanian language cycle.
- [x] Drawer navigation, glossary search, categories, Film Analysis, Theatre Analysis and programme catalogue/detail.
- [x] Student note, saved-material, learning and reference quick actions.
- [x] Professor idea, analysis, Q&A and book quick actions.
- [x] Q&A source gate, publication, student retrieval and answer view.
- [x] Book creation, chapter/text authoring, publication and student reader access.
- [x] Studio project creation and student document upload/delete.
- [x] No uncaught JavaScript exceptions during the tested flows.
- [x] Existing content, backup-safety and non-destructive book-migration checks passed in the same workflow.
- [ ] This is browser/WebView-source coverage, not physical Android-device testing. Android installation, touch/layout, keyboard, file picker and offline behavior still need device verification.

### Release packaging
- [x] App identity remains `mk.gjuha.filmike`.
- [x] Release package version is advanced to `1.2.1`, Android `versionCode 3`, so it is numerically newer than the previous `versionCode 2`.
- [x] APK workflow now verifies the manifest identity/version and byte-compares the packaged JS/CSS with the tested source before artifact upload.
- [x] Artifact name corrected to `NEXTSHOT-1.2.1-APK`.
- [ ] Stable release signing is not configured. The current CI fallback uses an ephemeral debug key; Android may refuse an in-place update if the signing certificate differs. Export the app backup before replacing an installed build. A persistent private release keystore must be stored as GitHub Actions secrets before stable update delivery.

### Remaining product-level gaps — not hidden behind a successful build
1. **AI:** the current assistant is offline keyword retrieval over local content and published Q&A. It is not a generative AI tutor and has no secure AI backend/API integration.
2. **Programmes:** all seven programme shells exist, but official curriculum/outcomes/course data is incomplete. Current course catalogue data is available only for Film Directing and Acting; other programmes need approved faculty sources. Common page sections are structure/placeholders, not verified curricula.
3. **Analysis:** separate Film and Theatre nine-step frameworks exist; student submissions, rubrics, teacher feedback and assessment workflows are not complete.
4. **Student system:** no real user identity, institution-wide account, class enrolment, assignments, grading, cross-device progress or synchronization.
5. **Professor system:** local PIN and local content tools only; not secure multi-user access or central publishing.
6. **Learning and studio:** current graph and project workflows are local prototypes; full programme-linked learning paths and professional production workflows remain incomplete.
7. **Language:** interface switching is functional in tested flows, but not every dynamic modal, editor label or source text is fully translated. The source corpus is still predominantly Albanian.
8. **Release/device QA:** no physical Android-device acceptance test and no stable release keystore yet.

The successful build is not equivalent to completion of these institutional/product requirements. Continue from the gaps above; do not recreate the already implemented features.


## 15. First-launch language preference and branch/session reconciliation — 17 December 2026

### Language behaviour change
- [x] First launch detects the device language when supported (sq, mk, en); unsupported device languages fall back to English.
- [x] A saved nextshot-interface-language preference takes priority over device language on later launches.
- [x] The existing language switcher remains available; every explicit switch updates the saved preference.
- [x] Implementation commit: 2a180a4afd140220fcbca6b138b9568841884ebe.
- [x] Playwright test updated to emulate sq-MK and assert English and Macedonian choices survive full page reload: 11ed17aa471a1f23fc3fa9509a6e36c268bc3be2.
- [ ] Corrected test has not yet been run in CI. Workflow 50104726161 failed because its older assertion hard-coded Albanian while the runner's device locale was English ('en' !== 'sq'). The workflow skipped APK build and artifact upload. This was a test expectation mismatch, not evidence that persistence failed.
- [ ] Re-run browser suite against latest HEAD 11ed17aa, then build and verify APK.
- [ ] Verify first launch on actual sq/mk/en Android device locales and saved preference after force-close/reopen.

### Repository/branch reconciliation
- [x] Current NEXTSHOT branches inspected: development at 11ed17aa471a1f23fc3fa9509a6e36c268bc3be2; main remains separate at cfc7912532833673206c74264e1f539cc88da118.
- [x] Original Palivalu/GjuhaFilmike branches inspected: main, platform-redesign, nextshot-platform, platform-foundation, visual-redesign, new-gjuha-filmike, and backup/main-before-platform-foundation-2026-12-16 remain present.
- [x] Original repository PR #3 remains open and unmerged; no merge performed.
- [x] The 16 December WORK-CONTINUATION-CHECKPOINT.md is a historical handover from the original repository and contains older branch/task descriptions. This NEXTSHOT BigBang roadmap and current GitHub branch state supersede its old immediate-next-task instructions. Preserve it as historical context; do not mistake it for the current active checklist.

### Current next execution order
1. Re-run corrected language persistence/browser regression on latest development HEAD; get a successful Android build and artifact.
2. Complete remaining sq/mk/en translations and Android navigation/language verification.
3. Finish common programme page architecture and programme-to-book/concept/exercise/analysis links.
4. Obtain/verify official curriculum and accreditation sources for the five programmes without current course data; resolve Production/Acting title discrepancy from approved sources.
5. Connect books and source passages to the learning graph, exercises and searchable library; improve editorial review/publication.
6. Complete Film and Theatre Analysis teaching resources, assignments, rubrics, submissions and feedback.
7. Complete professor and student dashboards, progress and assignment workflows.
8. Expand Studio into programme-linked practical production workflows.
9. Finish offline media, document backup, transactional restore and Android upgrade tests.
10. Plan and implement secure authentication, roles, classes, synchronization, audit trail and privacy controls before institutional deployment.
11. Define source-linked, professor-governed AI assistance; do not describe current offline keyword search as generative AI.
12. Complete physical Android acceptance, stable signing, release and faculty/student handover.

**Current HEAD:** 11ed17aa471a1f23fc3fa9509a6e36c268bc3be2.
**Latest workflow result:** run 50104726161 on preceding commit 2a180a4 failed at the old initial-language assertion; APK build was skipped. No successful build yet includes device-language detection and preference persistence.
**Next precise action:** run corrected Playwright suite on 11ed17aa; only after it passes, proceed to APK build and artifact verification.


## 16. Language fairness, programme-catalogue localization and Android verification — 17 December 2026

### Learner language preference — verified in CI
- [x] On a fresh installation, the app detects supported device languages: Albanian (sq), Macedonian (mk) and English (en).
- [x] Unsupported device languages fall back to English.
- [x] A manually selected language is saved and takes priority over the device locale on subsequent launches.
- [x] Automated browser coverage now checks first launch on sq-MK, mk-MK and en-US browser locales.
- [x] Automated coverage checks that English and Macedonian manual choices survive reloads, and that a Macedonian-device learner can choose Albanian and retain that choice.
- [x] Language switcher accessible labels and tooltips are localized in Albanian, English and Macedonian.
- [x] The language switcher remains available for later changes.

### Academic programme catalogue localization
- [x] Localized course-catalogue loading, empty and offline-error messages in all three languages.
- [x] Localized semester headings, course counts and course-code labels.
- [x] Added automated Macedonian programme-catalogue assertions.
- [x] Preserved original bilingual course titles and the 2025 elaborat/accreditation caveats; no missing course data or accreditation facts were invented.

Commits on development:
- 118543e937143fab7ae90708c12fbd6ec621abe9 — localize course catalogue interface.
- 10034b05c5c0576823cb1e6fa1bf989c71186940 — complete localized catalogue fallback messages.
- 043987333601d8e223fd2e1ed0aa121ed6d67148 — localize language-switcher accessibility labels.
- 3fe11f0509d5418f92aa51341fc7093e1aa71090 — test localized labels and catalogue language.
- d3df85a12aa60b6308bd69d66c020f89add945dd — correct programme catalogue rendering syntax.
- b87eed358c48680d65a42e9b9a8df30bbd21a4b6 — test first-launch Macedonian and English device locales.

### Latest CI and APK
- [x] Browser interaction suite passed on latest code, including locale detection, saved preferences, localized programme catalogue, student/professor workflows and Q&A/book flows.
- [x] Non-destructive book-backup migration checks passed.
- [x] Android APK build passed.
- [x] APK package identity, version and embedded web assets verified by CI.
- [x] Artifact: NEXTSHOT-1.2.1-APK, artifact ID 17141513180.
- [x] Downloaded APK integrity checked locally; SHA-256: abe3a4cdd582a64224a7a864042523655dd489fc33f1155c172369c674b4138c.
- [ ] Physical Android-device installation, locale testing and close/reopen testing remain outstanding.
- [ ] Stable release signing is still not configured; the CI build uses an ephemeral debug signing key. Back up local data before replacing an existing install if Android reports a signature mismatch.

Latest tested source HEAD: b87eed358c48680d65a42e9b9a8df30bbd21a4b6.
Latest successful workflow: 50107239133.

### Next execution order
1. Complete remaining dynamic UI translations and test language refresh in every major workspace.
2. Finish programme-to-reference/book/analysis connections without inventing curriculum mappings.
3. Attach approved faculty source documents and complete verified programme curricula; resolve the Production/Acting source discrepancy.
4. Complete analysis assignments, rubrics, submissions and lecturer feedback.
5. Continue student/professor workflow completion, offline backup/restore reliability and Studio programme integration.
6. Implement secure institutional accounts, roles, classes, synchronization and privacy controls.
7. Complete physical Android acceptance, stable signing and institutional release/handover.

## 9. Current finishing batch — 17 December 2026

Working branch: `development`. The following implementation work has been committed; the final CI run for this batch is pending and must pass before calling the batch verified.

### Implemented in this batch
- [x] Remove the duplicate drawer-brand variable declaration that blocked JavaScript parsing and the Android workflow.
- [x] Preserve the native app label `NEXTSHOT`; keep the in-app drawer name language-aware: `PLANI TJETËR`, `NEXT SHOT`, `СЛЕДЕН КАДАР`.
- [x] Add programme resource navigation on all seven programme pages to the existing glossary/reference, books, learning space and relevant Film/Theatre Analysis area. These are links to existing resources, not claims that each programme's curriculum has been authored.
- [x] Keep the ten common programme sections ready for verified material; preserve explicit source/accreditation caveats.
- [x] Add learning-space cross-navigation to reference, books, analysis and Studio, with language-aware labels and rerender on language change.
- [x] Add Studio project search across title, logline, notes, type and stage, plus a phase filter and localized controls.
- [x] Add a separate offline student-document backup export/restore workflow. It validates format, file types, sizes and total storage before writing; restore uses a single IndexedDB transaction and merges by document ID rather than clearing the existing store.
- [x] Localize the student document backup controls in sq/en/mk.
- [x] Give the student/professor plus button role-specific accessible labels and titles in sq/en/mk.
- [x] Extend automated browser coverage for programme cross-links, all seven programme shells, learning navigation, Studio search/filter and student-document backup round-trip.

### Verification still required
- [ ] Latest GitHub Actions workflow must complete successfully, including browser regression tests and Android APK build.
- [ ] Download and inspect the resulting APK artifact; verify its checksum and packaged app identity.
- [ ] Install on a physical Android device and test language switching, menus, programme routes, offline documents and backup/restore.
- [ ] Review any newly exposed untranslated dynamic learning content; course/source material itself must not be silently machine-translated or invented.
- [ ] Recheck the seven programme pages against approved faculty source documents as those become available.

### Boundaries that remain
- The seven programme spaces are structured and cross-linked, but only Film Directing and Acting have the currently imported 2025 course tables. Other five programmes still need approved curriculum sources.
- Programme resource links are navigation to current NEXTSHOT material; they are not a completed discipline-specific curriculum or verified concept map.
- Student document backup is a separate JSON backup from the main application backup because the documents live in a separate IndexedDB store.
- Local professor/student mode remains a device-local demonstration, not secure institutional authentication.
- The assistant remains offline keyword retrieval, not a generative AI tutor.

## 17. BigBang full-state audit — 17 December 2026

### Repository and branch reality
- Current NEXTSHOT working branch: `development`, HEAD `f35355023dda23b19df034656283f86824f2aa33`.
- NEXTSHOT `main` remains at `cfc7912532833673206c74264e1f539cc88da118`; it has not been modified by this finishing batch.
- `main` and `development` have diverged: development is 334 commits ahead and 4 commits behind main. Do not merge or reset either branch as a quick fix. The four main-only commits need a deliberate review/reconciliation later.
- No open pull requests were returned for `Palivalu/NEXTSHOT`.
- Original `Palivalu/GjuhaFilmike` PR #3 remains open, draft and unmerged, from `platform-redesign` to `main`. Do not merge it without explicit approval.
- Original repository branches remain present: `main`, `platform-redesign`, `nextshot-platform`, `platform-foundation`, `visual-redesign`, `new-gjuha-filmike`, and `backup/main-before-platform-foundation-2026-12-16`.

### Latest build/test status
- The run on `38efbf3` failed only at the drawer-brand test assertion: the expected text omitted the Albanian diacritic (`PLANI TJETER` vs actual `PLANI TJETËR`). The browser suite stopped before Android build; this run does not provide a new APK.
- Corrected the test expectation and committed `f35355023dda23b19df034656283f86824f2aa33`.
- New CI run `50114594955`: in progress at the time of this audit. Source archive reconstruction, migration scripts, educational-content/offline-media checks and app-source commit steps passed; Android preparation was still running. Browser tests, APK build, artifact verification and upload have not yet completed.
- Previous verified APK `NEXTSHOT-1.2.1.apk` was built from older commit `b87eed358c48680d65a42e9b9a8df30bbd21a4b6`; it does not include this finishing batch.
- Do not label a new APK ready until run `50114594955` or a later run passes and the resulting APK artifact is downloaded and inspected.

### Finishing-batch implementation now present on development
- Programme cross-navigation to reference, books, learning and analysis across all seven programme shells.
- Learning-space shortcuts to reference, books, analysis and Studio, with language-aware labels.
- Studio project search and production-stage filter.
- Separate student-document JSON export/restore, with format/file/size validation and transactional IndexedDB writes.
- Localized document backup controls and role-aware plus-button accessibility labels.
- Browser tests extended for programme links, all seven programme pages, learning routes, Studio filters and document backup/restore.
- These changes are implemented in source; full CI and physical-device verification are still pending.

### Accurate remaining work, prioritized

**A. Immediate APK gate**
1. Let CI run `50114594955` finish.
2. Fix only any actual failing browser/build step; avoid unrelated refactors.
3. Download the APK artifact, verify package ID `mk.gjuha.filmike`, version/versionCode and packaged web assets; calculate SHA-256.
4. Provide the verified APK and note the debug-signing limitation.
5. Install/test on a physical Android device: first launch, language switch, drawer/plus actions, all seven programme routes, Film/Theatre Analysis, file picker, offline access and backup/restore.

**B. Small/medium improvements suitable for the next implementation batch**
1. Finish remaining dynamic sq/en/mk interface strings and check live-screen language refresh in every major workspace.
2. Complete programme page subsection consistency and role-visibility labels without inventing faculty content.
3. Improve Studio project persistence, editing/deletion, search/filter and simple export; test offline/restart.
4. Connect existing book chapters/source passages to the learning graph and relevant activities, using explicit verified links only.
5. Finish document backup/restore tests and integrate the separate student-document backup into a clear user-facing backup explanation.
6. Audit global search across glossary, books, chapters, Q&A and learning resources; fix missing destinations.

**C. Medium/large academic work requiring source material or design**
1. Obtain final approved curricula/source documents for the five programmes without imported course catalogues; resolve Production/Acting title discrepancy from official source.
2. Verify current accreditation decisions and create the evidence register/faculty overview from official documents.
3. Expand Film and Theatre Analysis with examples, exercises, assignments, rubrics, student submissions and lecturer feedback.
4. Complete student and professor dashboards, personal learning paths, progress/history, review and publication workflow.
5. Develop Studio into programme-linked practical work rather than a simple project list.
6. Complete the book editorial workflow, immutable published versions and source-linked learning paths.

**D. Institutional deployment / later phase**
1. Real authentication and secure server-side role permissions.
2. Classes/cohorts, assignment distribution, submissions, grading, feedback and audit history.
3. Multi-device sync, privacy/security review and institutional data governance.
4. Source-grounded AI assistance with professor approval; current offline assistant remains keyword retrieval, not generative AI.
5. Stable release keystore/signing and formal release/handover.

### Do not misclassify as completed
- The 7 programme spaces are shells with common sections and cross-links, not seven complete verified curricula.
- Imported course tables are currently available only for Film Directing and Acting.
- Film and Theatre Analysis each have a nine-step framework, not a complete assessment/submission system.
- Professor/student role switching is local/demo, not secure authentication.
- The assistant is offline keyword retrieval, not a generative AI tutor.
- Student-document backup is separate from the main app backup.
- Browser automation is not physical Android acceptance.
- A successful debug APK is not a stable signed institutional release.

### Current next action
Wait for CI run `50114594955` on `f35355023dda23b19df034656283f86824f2aa33`; then download and verify the APK if the workflow succeeds. Do not touch `main` or merge original PR #3.

### APK regression fix — drawer interaction
- The browser suite exposed a test-only interaction error: the test tried to click the top menu button while the drawer overlay was still open. The overlay correctly intercepted the click.
- Updated the test to close the drawer by clicking its scrim, matching the actual interface interaction. This does not alter app behavior.
- Fix commit: `1f492cb2f6454a6ce59df38d55afe1a7c3ed7686`.
- A new full import/browser-test/Android-build run is required on the latest branch head before delivering an APK.


## 18. NEXTSHOT 1.2.2 APK gate — 17 December 2026

### Verified on latest development HEAD
- [x] Latest development HEAD: db5097683b3ec031f723cf2bdd327498c39296d2.
- [x] GitHub Actions run 50117051191 completed successfully on that exact HEAD.
- [x] Browser UI regression passed, including language cycle, drawer routes, glossary/categories, Film/Theatre Analysis, programme details, student/professor quick actions, Q&A source gate/publication, book authoring/publishing/reader, Studio, student notes and document upload/delete.
- [x] Backup-safety tests passed, including schema validation, preflight, storage-before-state replacement, failure preservation, and Studio/Q&A round-trip fields.
- [x] Android build succeeded.
- [x] APK package and version verified: mk.gjuha.filmike, versionCode 4, versionName 1.2.2.
- [x] CI verified that the APK contains the exact tested web assets.
- [x] APK SHA-256: c506e7cc081a789be9735b0022799e65489b8823d74570b084d5b3aa38f5cb47.

### Still outstanding before institutional release
- [ ] Physical Android acceptance: install, first launch, close/reopen, language selection persistence, all seven programme routes, drawer/plus actions, Film/Theatre Analysis, file picker, offline access, document backup/restore, and upgrade behavior.
- [ ] Stable private release keystore and signed release APK/AAB; current CI artifact is debug-signed.
- [ ] Verify Android update/migration behavior against an existing installation; back up local data before uninstalling/replacing a differently signed test build.
- [ ] Complete remaining dynamic sq/en/mk translations and live-screen language refresh audit.
- [ ] Complete global search coverage across glossary, books, chapters, Q&A and learning resources.
- [ ] Improve Studio persistence/edit/delete/export and verify offline/restart.
- [ ] Complete book-to-learning-graph links and editorial review/publication/version workflow.
- [ ] Complete consistent programme subsection/role-visibility architecture; do not invent curriculum content.
- [ ] Obtain approved curricula for five programmes without current course tables; resolve Production/Acting discrepancy from official sources and verify accreditation decisions/evidence.
- [ ] Expand Film/Theatre Analysis into teaching and assessment workflows: examples, exercises, assignments, rubrics, submissions and lecturer feedback.
- [ ] Complete professor/student dashboards, progress/history, learning paths and review/publication workflow.
- [ ] Develop Studio into programme-linked practical production workflows.
- [ ] Plan secure institutional accounts/roles, classes/cohorts, assignment workflows, synchronization, audit trail, privacy and data governance.
- [ ] Define source-grounded, professor-governed AI assistance; current assistant remains offline keyword retrieval, not generative AI.

### Release boundary
The 1.2.2 APK is ready for user testing, not yet an institutionally released product. Browser tests and CI build are verified; physical Android acceptance and stable release signing are not. Seven programme spaces remain structured shells, not seven fully sourced curricula. Local professor/student mode is not secure authentication. Student documents use a separate backup from the main app backup.


## 19. Master roadmap reconciliation and assistant-search verification — 17 December 2026

### Current verified repository state
- [x] Working branch is `development`.
- [x] Current HEAD: `87bec1ebf68c4610731458374c38218bb290e18b`.
- [x] GitHub Actions run `50120215253` completed with conclusion `success` on this exact HEAD.
- [x] The run was triggered by push to `development`; no changes were made to `main`.
- [x] Assistant search now covers glossary/custom terms, checklists, published Q&A, published books and nested chapters/content blocks, and published learning concepts/activities.
- [x] Search results route to their corresponding source destinations.
- [x] Unpublished books are excluded from student assistant search.
- [ ] Add dedicated automated end-to-end assertions for assistant search across published book body content, learning concepts/activities and published Q&A; verify each result destination and unpublished-content exclusion. Existing UI tests cover Q&A/book authoring and publication, but do not yet prove all assistant-search paths.
- [ ] Reconcile the older status snapshots in Sections 17–18 with current HEAD and subsequent commits when updating each area; historical entries should remain as dated history, not be mistaken for current state.

### Newly consolidated master scope — additions to the existing roadmap
The following work packages are now explicitly part of the NEXTSHOT master scope. They supplement, rather than replace, the original 36-point roadmap and Sections 1–18.

1. **Academic outcomes and assessment:** course/lesson learning outcomes, competencies, transparent criteria, rubrics, exercises, assignments, student submissions, lecturer feedback, assessment history, reassessment and appeals.
2. **Accreditation and quality assurance:** criterion-to-evidence register, evidence ownership and dates, programme/course review, action plans, student feedback, progression/completion indicators, staff development, research/artistic activity and exportable reports. Evidence must be traceable to approved official sources.
3. **Institutional identity and data protection:** individual accounts, server-side role permissions, classes/cohorts/enrolment, protected grades/submissions, audit logs, retention/deletion rules, privacy notices, secure backups and documented data-processing responsibilities. Local PIN roles remain demonstration-only.
4. **Accessibility:** WCAG 2.2-informed review, scalable text, contrast, screen-reader semantics, keyboard/accessibility navigation, captions, transcripts and meaningful image descriptions.
5. **Content provenance and academic integrity:** author/source, licence/rights, publication/revision dates, editorial reviewer, approval status, version history, withdrawal and source-linked citations for books, media, screenplays and learning resources.
6. **Institutional reporting:** student progress, participation, assignment completion, assessment outcomes, course/programme review, student feedback and evidence exports.
7. **Production release:** verify target SDK against the applicable distribution requirements, stable private signing key, signed release APK/AAB as appropriate, migration/backup tests, security/privacy review, physical Android acceptance and user/technical handover.
8. **Lifelong professional reference:** preserve graduate/professional access to the Pocket/reference knowledge independently from institutional student records and enrolment.

### Academic and product boundaries
- NEXTSHOT remains three connected but distinct products: lifelong film knowledge/reference; teaching and learning workflows; and accreditation/quality-assurance evidence support.
- Keep all seven programme spaces: Film Directing, Theatre Directing, Film Editing, Screenwriting/Dramaturgy, Acting, Cinematography and Production.
- Keep Film Analysis and Theatre Analysis separate.
- Shared programme structures may be implemented now, but official curricula, course mappings, accreditation status and faculty decisions must only be populated from approved source material.
- Student-facing and professor-only knowledge must remain distinct.
- Current assistant is offline retrieval/search, not a generative AI tutor. Any future AI must be source-grounded, privacy-reviewed and professor-governed.
- Current student/professor role separation is local and is not institutional authentication.
- Essential offline content must be locally packaged only where rights permit.
- Keep the existing HTML/CSS/JavaScript + Capacitor architecture unless a measured technical reason justifies a change.

### Next execution queue — do not restart completed work
1. Add dedicated assistant-search end-to-end tests for published Q&A, book/chapter/body blocks, learning concepts/activities, correct navigation and unpublished-content exclusion; run CI.
2. Complete remaining dynamic sq/en/mk interface translations and live-screen language refresh across every major workspace.
3. Complete Studio editing, deletion, persistence, export and offline/restart tests.
4. Complete verified book/chapter/source-passage links to learning concepts, activities and programme pages; strengthen editorial review, versioning and publication/rollback.
5. Complete common programme subsections and professor/student visibility, then expand Film and Theatre Analysis into assignments, rubrics, submissions and lecturer feedback.
6. Implement professor/student dashboards, learning paths, progress and class/assignment workflows.
7. Add the accreditation evidence register and institutional reporting structures; populate only from approved faculty/university sources.
8. Complete accessibility, rights/provenance and source-citation workflows.
9. Design and implement secure institutional accounts, roles, cohorts, synchronization, audit trail and data governance before real student records are handled.
10. Design secure source-grounded AI assistance; preserve offline search when no connection is available.
11. Complete physical Android acceptance, stable release signing, release build and handover.

### Immediate test gap
The current CI success verifies the build and existing automated suite, but the suite does not yet contain dedicated chat-assistant search assertions for all the new indexed source types. Do not overstate this as fully covered until the dedicated tests above pass.

### Protected repository rules
- Work only on `development`.
- Do not modify/reset/merge `main` as part of routine feature work.
- Do not merge original `Palivalu/GjuhaFilmike` PR #3 without explicit user approval.
- Preserve the original repository and its branches.


## 20. Session continuity and CI correction — 17 December 2026

### Authority and research boundary
- This BigBang roadmap is the canonical master status and execution queue.
- `docs/NEXTSHOT-HANDOVER.md` is the concise entry point for a new ChatGPT session and records the latest handoff protocol.
- `docs/MASTER-ROADMAP.md` preserves the original 36-step roadmap. All 36 points remain in scope. The 20 work packages in this BigBang roadmap consolidate and expand them; they do not replace or reduce them.
- The additional research supplied by another AI on 2026-12-17 is reference material only, not an approved product specification or official academic evidence. Verify any useful claim against primary sources before adding it as an institutional fact or implementing it. User-approved project decisions and verified repository state take precedence.

### Current repository state at this update
- Repository: `Palivalu/NEXTSHOT`.
- Working branch: `development` only; preserve `main` and the original `Palivalu/GjuhaFilmike` repository and PR #3.
- Latest known commit before this documentation update: `03fe14555e724d2a5a1255d21a0bfba54adee169` (handover documentation update). The roadmap update itself will create the next commit; inspect live branch HEAD before using this as the current SHA in a later session.
- Assistant-search implementation commits remain in history: `6b4c7d7`, `2223ade`, `87bec1e`. Search covers glossary/custom terms, checklists, published Q&A, published books/nested chapters/content blocks and published learning concepts/activities; results have source-specific route attributes; unpublished books are filtered from student search.
- New dedicated book-body and unpublished-book E2E assertions were added in `08d74b492cb11a2d9ab4b87801e793d5891b4693`. Its CI run `50134328416` failed at browser UI test; source reconstruction, migration and content/media validation passed, but Android build/artifact steps were skipped.
- The failure inspection identified a duplicated role toggle in the test: after switching to STUDENT, the test attempted the same toggle again while waiting for STUDENT. The redundant second toggle was removed in `b17e02e7bb162fe70125b7a188f8506df440ad92`.
- Handover documentation was refreshed in `03fe14555e724d2a5a1255d21a0bfba54adee169`.
- **CI for the corrected test and subsequent documentation commits remains pending verification.** Do not mark the new test as passing or claim a new APK exists until a successful run on the latest HEAD confirms it.
- Last known successful full run before the failing test change: `50134241115` on `78605599d2d079c1934c44736e6972312905924c`. This is historical, not validation of current HEAD.

### Immediate execution order
1. Inspect the live `development` HEAD and Actions runs. Verify the CI run triggered by the test fix and handover updates. If it fails, inspect the exact failing assertion/log and correct it; do not hide or weaken the test.
2. Verify the published book-body search result opens the intended chapter/block and the unpublished book remains absent from student search.
3. Add/verify assistant-search E2E coverage for published learning concepts and activities, including correct navigation targets. Keep existing Q&A and book-body coverage.
4. Continue the established queue without restarting completed work: sq/en/mk dynamic translations/live refresh; Studio edit/delete/persistence/export/offline; book/source-to-learning graph links and editorial review/versioning; programme structures and visibility; Film/Theatre Analysis learning and assessment; dashboards and learning paths; accreditation evidence register; accessibility, rights and provenance; secure institutional identity/sync; governed source-grounded AI; physical Android acceptance and release signing.
5. Update this roadmap and `docs/NEXTSHOT-HANDOVER.md` whenever a coherent task changes status, the current HEAD, CI/build outcome, blocker or next action.

### Session handover acceptance rule
A future session receiving only the instruction **“Check GitHub / NEXTSHOT”** must read `docs/NEXTSHOT-HANDOVER.md`, this roadmap and the original 36-step `docs/MASTER-ROADMAP.md`; inspect live branch/commit/PR/Actions state; reconcile historical notes with the actual code; and continue from the first failed or unfinished task. It must not ask the user to recreate project history or treat the separate AI research as an instruction set.



## 21. Repository hygiene cleanup — 17 December 2026

A repository inventory confirmed four obsolete workflow files and removed them from development:
- Root Gjuha Filmike archive-based APK workflow (old branch triggers and missing archive input).
- Two one-off source archive inspection/comparison workflows that depended on transfer-staging chunks no longer tracked.
- A nested app workflow that GitHub Actions would not discover.

Only the current root NEXTSHOT workflow remains: .github/workflows/import-source-archive.yml. The 1,575 remaining tracked files include the app, original educational assets/media, reproducible migration scripts, tests, schemas, fixtures, audit records, roadmaps and source archive. These were preserved because they remain part of the product, reproducibility or project history. No tracked transfer-staging chunks, node_modules, Gradle caches, generated APKs or duplicate source archives were present.

Cleanup is committed on development; see Section 12 of docs/NEXTSHOT-HANDOVER.md for the exact commit IDs and rationale. The workflow triggered by the cleanup is queued and must be checked before calling the cleanup build verified.

Next hygiene task: perform a deeper static reference audit of app assets and scripts to identify truly unreferenced duplicates/dead code. Do not delete the legacy educational content tree by directory name; verify every candidate against runtime references, content indexes, HTML links, offline precache and rights/source records first.


---

# Consolidated source document: docs/NEXTSHOT-FEATURE-REALITY-AUDIT.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

# NEXTSHOT — Feature Reality Audit
**Date:** 17 December 2026  
**Repository:** `Palivalu/NEXTSHOT`  
**Working branch:** `development`  
**Purpose:** distinguish code that exists and has been exercised from ideas, placeholders and institution-level capabilities that are still missing.

## 1. What is now present and browser-tested

The latest passing browser suite was run by GitHub Actions workflow `50064413462` on source checkpoint `17d3df78c58a52e31dda72cc3b655ed36dfec320`.

- App shell boots; the single language control cycles Albanian, English, Macedonian and back to Albanian.
- Drawer destinations, active navigation and page titles work for tested routes.
- Glossary search and category navigation render.
- Film Analysis and Theatre Analysis open separately; theatre tab switches correctly.
- Seven-programme catalogue and programme detail pages open; active detail remains open after language changes.
- Student quick actions: personal note, saved material, learning and reference search.
- Professor quick actions: idea/project, analysis, Q&A and book.
- Professor can create a sourced Q&A, keep it as draft or publish it, edit/delete it and retrieve published answers through the offline assistant.
- Published Q&A requires a recorded source/reference and is included in full app backup export/import.
- Professor can create a book, add a chapter and text block, publish it, and the student reader can open the published book.
- Studio project creation works.
- Student document upload and deletion work for supported file types.
- The browser run reported no uncaught JavaScript errors in these flows.
- Content-integrity, backup-safety and non-destructive book-backup migration checks also run in CI.

## 2. Existing content foundation

The build pipeline verifies:
- 426 glossary entries.
- 35 checklists.
- 11 supplementary modules.
- 27 categories, 136 category placements and 113 unique linked pages.
- Every local path in the offline precache manifest resolves.

The app contains the legacy film-language reference corpus and a local-first book/library foundation. This is a substantial content base, but it is not the same as a complete seven-programme faculty curriculum.

## 3. Existing but local/prototype workflows

| Area | What exists | Actual limitation |
|---|---|---|
| Book editor | Books, chapters/subchapters, text/image/video/PDF/audio blocks, cover, caption/alt text, source/creator/licence/rights metadata, local versions and publication/rollback | Device-local; no central faculty publishing or multi-user review |
| Q&A | Source field, draft/published state, edit/delete, student retrieval, full backup | Local to one installation; source is recorded by the professor, not independently verified |
| Student notes | Local personal notes and saved materials | No cross-device sync |
| Student documents | Local IndexedDB upload/list/delete | Separate store; not yet included in full app backup or synced |
| Learning | Small local learning-graph prototype and activities | Not a complete course map or verified progress system for all programmes |
| Studio | Local project records | Not a complete production management suite |
| Analysis | Separate nine-step Film and Theatre frameworks | No complete assignment, rubric, submission, grading or feedback system |
| Programmes | Seven programme shells, common sections and localized summaries | Most programme content remains structure/placeholders pending approved faculty documents |

## 4. What is still missing

### AI and knowledge
- A true generative AI tutor is not implemented. The current assistant performs offline keyword retrieval over local glossary/checklist/book content and published Q&A. It must not be presented as ChatGPT or as a generative model.
- No secure server-side AI API integration, user authentication, quotas, privacy controls or institutional AI governance.
- Voice, video and image analysis workflows are not implemented as an integrated learning system.

### Faculty programmes and accreditation
- Official, current curriculum, course descriptions, learning outcomes, credits, assessment criteria and approved reading lists for all seven programmes.
- Current course data is available only for Film Directing and Acting. The remaining programmes require approved source documents.
- Programme detail sections are a shared architecture, not proof that each programme's curriculum is complete.
- Accreditation evidence must be tied to current official decisions and source documents; a draft elaborat alone does not prove current accreditation status.

### Student and professor systems
- Real accounts and secure role/permission enforcement.
- Classes/cohorts, enrolment, lecturer assignment, timetables, assignments, submissions, grading, rubrics and teacher feedback.
- Complete student reading/course progress, cross-device learning history and synchronization.
- Central professor content management, review/approval workflow and publishing to multiple student devices.
- Student documents in the full backup and sync model.

### Release and device readiness
- Physical Android-device acceptance testing for navigation, keyboard, touch targets, file picker, permissions, offline launch, backup/restore and long-session stability.
- Stable release keystore/signing. Current CI debug builds use ephemeral signing and may not update an installed APK in place if certificates differ.
- Release privacy/security review and institutional deployment plan.

## 5. Critical defects fixed during the audit

1. Shell startup constant reassignment.
2. Stale missing `#startGlossary` selector aborting the original app's remaining event bindings.
3. Legacy click delegation overriding custom drawer routes.
4. Programme detail not becoming the active view.
5. Incorrect student-document extension regex.
6. Detached conversation transcript after dynamic welcome-panel creation.
7. Professor Q&A quick action opening the wrong editor.
8. Published Q&A not being part of the full app backup.
9. Composer responses being hidden when submitted from another screen.
10. Professor analysis quick action routing to the wrong legacy view.

These failures explain why visible screens did not reliably imply working features.

## 6. Release principle

A successful APK build means the Android package compiled. It does **not** mean the faculty platform is complete. Keep the distinction between:
- browser-tested local functionality,
- verified academic content,
- secure institution-wide services,
- physical Android-device acceptance.

Never fill missing academic curriculum with invented material. Keep such sections explicitly marked as awaiting approved faculty sources.


---

# Consolidated source document: docs/ORIGINAL-SOURCE-AUDIT.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

# Raport i kontrollit të burimeve — GJUHA FILMIKE

## Përmbajtja
- 426 faqe fjalori në shqip.
- 35 lista kontrolli: 18 `Check` dhe 17 `MCheck`.
- Termat profesionalë ndërkombëtarë ruhen në formën origjinale kur kjo është e nevojshme.
- Materialet e fjalorit, listave dhe bibliotekat e tyre interaktive ruhen lokalisht në `www/legacy/`.

## Krahasimi me burimin gjerman
- Arkivi i ngarkuar: `de.ammma.filmsprache_1.5.0.zip`.
- Burimi gjerman përmban 426 faqe fjalori dhe 35 faqe listash kontrolli.
- Raporti i mëparshëm i përpunimit dokumenton 14 zëra ku u shtuan hollësi të përkthyera nga versioni gjerman.
- Nuk u identifikuan zëra fjalori apo lista kontrolli shtesë vetëm në burimin gjerman.
- Kopertinat `cover.png` dhe `cover_schoeningh.jpg` nga burimi gjerman ruhen në `www/legacy/Info/`.
- Shigjetat origjinale `arrow_left.svg` dhe `arrow_right.svg` ruhen në `www/legacy/Check/Images/`.
- Variacionet `_de` të ilustrimeve kanë përkatësitë e tyre të lokalizuara në shqip ose variante vektoriale/rezolucion të përshtatshëm; kopjet e dendësive të ekranit që nuk përdoren nga web-app-i nuk duplikohen. Identiteti grafik i zhvilluesit të aplikacionit të vjetër (logo/slogan) nuk bartet në aplikacionin e ri.
- Autorët, botuesi, kreditë e figurave dhe licencat ruhen në faqen `www/legacy/Info/index.html` dhe `licenses.html`.

## Kontrolli teknik i paketës APK të ndërtuar nga GitHub
- Burimet `app.js`, `app.css`, `index.html` dhe `content-index.json` të APK-së përputhen byte-për-byte me blob-et e degës `new-gjuha-filmike` në commit `964f6cc303885fde8e5dbfe7001a7cfb2e75fd7e`.
- Në paketën APK të inspektuar, të gjitha referencat lokale aktive `src`/`poster` në faqet HTML të `legacy` u zgjidhën te skedarë ekzistues.
- `app.js` kaloi kontrollin e sintaksës Node.js.
- Paketa finale e rindërtuar përmban 1,496 skedarë nën `www/`, përfshirë 995 skedarë grafikë/video në bibliotekën `legacy/`.
- 420 referenca aktive lokale për imazhe/video u kontrolluan; asnjë nuk mungon. Në total, kontrolli i të gjitha lidhjeve lokale `src`, `poster` dhe `href` në 464 faqe HTML nuk gjeti burime të prishura.
- Dy kopertinat origjinale nga arkivi gjerman u rikthyen dhe u shtuan në manifestin offline.
- `npm run build` tani ekzekuton validim të numrit të materialeve, ekzistencës së faqeve, lidhjeve lokale dhe sintaksës së JavaScript-it.

## Kufizime të verifikimit
Ky është kontroll strukturor/teknik i materialeve dhe referencave, jo certifikim akademik i çdo fjalie të përkthimit. Redaktimi gjuhësor/terminologjik përfundimtar kërkon shqyrtim njerëzor. Administrimi mbetet lokal; nuk ka autentikim apo sinkronizim server-side.


---

# Consolidated source document: docs/PLATFORM-ARCHITECTURE.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

# GJUHA FILMIKE — platform architecture proposal

**Status:** Proposed foundation; no production backend or student accounts are claimed to exist yet.  
**Stable baseline:** `main` branch and the verified APK workflow.  
**Development branch:** `platform-foundation`.

## Product definition

GJUHA FILMIKE is a film-education and creative-work platform with four connected workspaces:

1. **Library** — books, structured reference material, film terminology, checklists and media.
2. **Learning** — courses, modules, lessons, classes, student progress and assignments.
3. **Studio** — screenplay and creative-project submission, drafts, revisions, annotations and lecturer feedback.
4. **Assessment** — quizzes, examinations, film-analysis tasks, rubrics, grades and review.

It should not be implemented as a longer list of screens inside the current single-file-style app. It needs a content model, backend permissions, media storage, and a responsive client.

## Core product principles

- Preserve the German source hierarchy, its 136 placements, its 113 unique linked pages and all original source metadata.
- Keep alphabetical dictionary search alongside topic-based navigation.
- A term can belong to several categories; category-term links are many-to-many.
- Books are structured objects with parts, chapters, sections and rich content blocks.
- Content blocks can contain text, images, illustrations, video, audio, PDF attachments, captions, credits and links.
- The administrator can keep drafts and private work separate from published teaching material.
- Students see only published/assigned material and their own submissions, feedback and permitted results.
- Every meaningful edit, publication, submission, grading action and permission change is auditable.
- Offline reading and local drafts are supported, but the server is the source of truth for shared classroom data.

## Recommended technical direction

### Client

Keep the existing web technology as a prototype and build a responsive application that works on phones, tablets and desktop. The current Capacitor wrapper can continue to package the web client as an Android APK. The web client should not own security decisions.

Use adaptive layouts:
- Phone: bottom navigation, one-column reading, thumb-friendly actions.
- Tablet: navigation rail or split-pane browsing and reading.
- Desktop: persistent sidebar, multi-column library and full editor workspace.
- Reader: typography controls, bookmarks, related terms, images/video, previous/next and category breadcrumbs.

### Backend candidate: Supabase

Supabase is the recommended first candidate for this project because its current documented stack combines PostgreSQL, authentication, row-level security, file storage, server-side functions and realtime updates. PostgreSQL suits the relationships among courses, users, books, chapters, submissions, revisions, tests and grades.

This is a recommendation for a prototype decision, not a claim that the service is configured. Before production, compare region availability, data-processing terms, backup/restore, storage and bandwidth pricing, and self-hosting requirements.

Appwrite is a credible alternative if self-hosting and control over the backend infrastructure become more important than managed PostgreSQL convenience. It documents authentication, row/file permissions, storage and realtime services.

### Security rules

- Never treat a local role switch, hidden button, local PIN or client-side flag as access control.
- Authenticate every user with a real server-issued session.
- Enforce permissions on the server/database for every row and every stored file.
- Admin/lecturer permissions are distinct from student permissions.
- A student can read published course material and access their own submissions and results.
- A lecturer can access only the courses and groups assigned to them, unless explicitly granted broader permissions.
- Private drafts and unpublished tests are never publicly readable.
- Use private storage buckets for screenplays, submissions, student videos and private drafts.
- Test both allowed and denied access paths before release.

## Proposed domain model

### Identity and teaching organization
- `profiles`
- `roles` and role assignments
- `courses`
- `classes` / cohorts
- `course_memberships`
- `lecturer_assignments`

### Library and publishing
- `books`
- `book_versions`
- `book_nodes` (part, chapter, section; parent-child hierarchy)
- `content_blocks` (rich text, image, video, audio, PDF, embed, quote, table)
- `media_assets`
- `media_credits`
- `categories` (nested)
- `terms`
- `term_category_links` (many-to-many, with source order and source reference)
- `related_terms`
- `checklists` and checklist items

### Classroom and student work
- `course_modules`
- `lessons`
- `assignments`
- `assignment_resources`
- `submissions`
- `submission_versions`
- `annotations`
- `feedback`
- `rubrics` and rubric criteria
- `grades`

### Tests
- `assessments`
- `questions`
- `question_options`
- `assessment_assignments`
- `attempts`
- `responses`
- `results`

### Governance
- `audit_events`
- `publication_events`
- `notifications`
- `user_preferences`

## Book authoring workflow

1. Create a book with title, subtitle, cover, language, author/contributor credits, source, rights and description.
2. Build a nested table of contents with parts, chapters and sections; the current prototype uses explicit move-up/down controls, with drag-and-drop planned.
3. Add rich content blocks in any order.
4. Upload images, video, audio and PDFs; add captions, alt text, source, license and display position.
5. Preview the book at phone, tablet and desktop widths (full responsive preview remains outstanding).
6. Save as draft, publish, unpublish or assign to a course.
7. Keep version history and allow rollback.

Images and video are media assets linked to content blocks, not base64 blobs embedded in the book's text. Upload progress, file validation, thumbnails, captions and storage permissions are first-class features.

## Screenplay Studio workflow

- Lecturer creates an assignment or private project brief.
- Student submits a screenplay file or supported document.
- Each resubmission creates a new immutable version.
- Lecturer can annotate a version, attach general feedback and assess against a rubric.
- Student sees only their own work and feedback.
- Lecturer can compare versions and keep private notes.
- Administrator can create private projects and personal screenplay collections not visible to students.

The first release should support PDF and DOCX uploads and version history. Native screenplay-format parsing and side-by-side screenplay comparison can follow after the core workflow is stable.

## Assessment workflow

Support multiple choice, multiple select, true/false, short written response, long written response, image/video-based film analysis and practical assignments. Lecturers can set availability windows, time limits, attempt limits, randomization, feedback timing and release of results. Objective questions can be auto-marked; written and practical responses remain lecturer-reviewed unless a rubric-assisted workflow is explicitly enabled.

Students must never receive unpublished answer keys or questions outside their assignment scope.

## Mobile and edge-to-edge design

The development CSS now adds top and bottom safe-area insets and a dedicated vertical content scroller, while keeping the bottom navigation fixed. The actual Android edge-to-edge behavior still requires device verification. Continue refining the layout:

- Draw the app background beneath the status bar.
- Keep the system clock, battery and notification indicators visible.
- Verify actual Android window insets and CSS `env(safe-area-inset-*)` values on physical devices; never hard-code one status-bar height for all phones.
- Keep touch controls outside display cutouts and system gesture regions.
- Collapse the top app bar on scroll.
- Keep primary navigation available and reachable by thumb.
- Support tap controls for every swipe/pinch action; gestures must never be the only way to operate the app.
- Test portrait, landscape, small phones, tablets, foldables, keyboard-open states and both gesture and three-button navigation.

## Delivery phases

### Phase 0 — Source audit and import map
- **Imported:** 27 category nodes, 136 source placements and 113 unique linked dictionary pages. The map includes Dramaturgy and the wipe/transition branch; repeated placements are retained.
- **Verified against both archives:** 426/426 glossary pages and 35/35 checklist pages match by filename; the 27/136/113 category map matches all German term placements; all 623/623 image-reference occurrences match page by page across 196 unique images; 293 incorrect Albanian image paths are repaired and all 1,270 local media references resolve. The missing wipe-transition page image link is restored.
- **Focused content review:** 14 pages already contained explicit translation supplements; a review of 40 shorter pages added four missing German-source details and corrected the filming-location definition. The 11 `supplements` metadata entries are already included in the 426-term index.
- **Still required:** human terminology and sentence-level proofreading across all 426 entries, plus a full check of source credits and license information.

### Phase 1 — Library and reader
- **Implemented in development:** category tree, alphabetical glossary retained, category search with auto-expanded matches, expand/collapse-all controls, and category-term links.
- **Still required:** category breadcrumbs, unified search across books and terms, reader zoom/typography controls, and responsive visual QA on real devices.

### Phase 2 — Authoring workspace
- **Implemented in development:** local structured book editor, nested chapters/subchapters, move-up/down and delete controls, text/image/video/PDF blocks, cover preview, JSON backup/restore, draft/published state and a student-facing book shelf/reader.
- **Still required:** real drag-and-drop, media credits/alt-text management, full book-version history, cross-device publishing and device-level functional testing.

### Phase 3 — Real identity and classroom
- Backend, real authentication, roles, classes, enrollments, course content and assignment distribution.
- Server-enforced permissions and audit trail.

### Phase 4 — Studio and assessment
- Screenplay submissions, version history, annotation, feedback, rubrics, test builder, attempts and grading.

### Phase 5 — Production hardening
- Automated permission tests, backups and restore drills, accessibility checks, responsive device testing, offline behavior and APK release pipeline.

## Current implementation boundary

The current development build is still a local-first prototype. The editor, draft/publish state and book reader share data only inside one device's WebView storage. A local admin PIN is not real teacher authentication, and a locally selected published state does not distribute a book to other students. Phase 3 must add server authentication, course membership, private media storage and server-enforced row/file permissions before this can be used as a real classroom platform.

## Acceptance criteria before calling it complete

- All 27 source category nodes and 136 category placements are represented; repeated placements remain intact.
- The 426 dictionary pages and all 35 original checklist tools remain reachable.
- All 11 supplemental pages are reviewed and deliberately included or documented as excluded.
- All media references resolve, including category illustrations.
- Book creation supports nested structure and image/video/document uploads.
- Admin and student permissions are tested against the backend, including denied access.
- Students cannot read another student's work or unpublished tests.
- Screenplay versioning and lecturer feedback work across separate devices.
- The top and bottom safe areas work on a representative range of Android devices.
- The APK and web app are built from the same versioned source.

## Research references

- Supabase architecture and build progression: https://supabase.com/docs/guides/getting-started/the-supabase-way
- Supabase row-level security and policy testing: https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase Storage access control: https://supabase.com/docs/guides/storage/security/access-control
- Appwrite platform overview: https://appwrite.io/docs
- Appwrite permissions: https://appwrite.io/docs/advanced/security/permissions
- Android edge-to-edge guidance: https://developer.android.com/design/ui/mobile/guides/layout-and-content/edge-to-edge
- Android system bars: https://developer.android.com/design/ui/mobile/guides/foundations/system-bars
- WCAG 2.2: https://www.w3.org/TR/wcag/


---

# Consolidated source document: docs/PLATFORM-REDESIGN.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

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


---

# Consolidated source document: docs/SOURCE-CONTENT-AUDIT.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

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


---

# Consolidated source document: docs/SOURCE-TRANSFER-RECORD.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

# NEXTSHOT source transfer record

- Destination: Palivalu/NEXTSHOT
- Working branch: development
- Source repository: Palivalu/GjuhaFilmike
- Source branch: platform-redesign
- Source commit: d3a2836cbd4c5645a8716bfd8ccf16b1c2a8403d
- Canonical application archive: Gjuha-Filmike-Final.zip
- Application version: 1.1.0
- Original Git blob SHA-1: 46beb8bd81577fcb3715426a0a4e2f7865db98a6
- Transfer verification: reconstructed archive Git blob hash matched the source repository; ZIP integrity test passed.
- Application location: app/Gjuha-Filmike-Final/
- Original archive retained at: source-archives/Gjuha-Filmike-Final.zip
- The source repository and its main branch were not modified.
- The two additional source archives were independently hash-verified; their originals remain in the source repository.


---

# Consolidated source document: docs/WORK-CONTINUATION-CHECKPOINT.md

> Preserved verbatim during handover consolidation. The current status and instructions in Sections 1–13 above take precedence where historical snapshots conflict.

> **Continuity notice (17 December 2026):** This checkpoint preserves historical work and decisions from 16 December. Its old repository/branch/build snapshot is not the live status. For current work, read `docs/NEXTSHOT-HANDOVER.md` first, then `docs/NEXTSHOT-BIGBANG-MASTER-ROADMAP.md` and the original 36-step `docs/MASTER-ROADMAP.md`. The live source of truth is `Palivalu/NEXTSHOT` on `development`. A new session should inspect GitHub Actions and the latest commit before continuing. The separate AI research supplied on 17 December is reference material only, not an approved specification.

# GJUHA FILMIKE — Work Continuation Checkpoint

Updated: 2026-12-16

## Purpose
This checkpoint preserves the serious implementation direction immediately before the discussion narrowed to the redesigned front view. The front view is not the main project and must not displace the content, data, book-system, teaching-platform, and offline-media work.

## Repository state
- Repository: `Palivalu/GjuhaFilmike`
- Active development branch: `platform-redesign`
- Review: Pull Request #3, open and draft: https://github.com/Palivalu/GjuhaFilmike/pull/3
- `main` remains untouched; do not merge without the user's explicit review and approval.
- The latest successful APK build before the current tagline correction was run 49813004929. The latest tagline correction triggered a new build; verify its result before treating that APK as release-ready.
- Current front-view redesign is an initial structural pass, not a completed redesign or completed platform.

## User's latest language correction
The user wants human filmmaking actions described with terms such as `realizim`, `zhvillim`, `përgatitje`, `përpunim`, or `ndërtim`, consistent with the stated belief that creation belongs to Allah alone. Avoid the rejected term family in Albanian platform copy.
Approved homepage sentence:
> Njohuri, mjete dhe metoda për të kuptuar, analizuar dhe realizuar filma.

Do not reintroduce the disallowed wording in user-facing Albanian copy.

## Where substantive work stood before front-view focus
The next planned implementation sequence was:
1. Complete a source/content inventory and German-to-Albanian mapping. Distinguish existing Albanian material, German-only material, translated material, illustrations/media, missing assets, duplicates, credits, and unresolved rights. Preserve all existing content.
2. Verify the actual app package and content counts against source files. Previous audits refer to different snapshots/counts (for example, 426 glossary terms and either 18 checklists/17 analysis tools in one build snapshot, versus 35 checklists in the broader source audit). Reconcile these from the files; do not assume counts are interchangeable.
3. Design and implement the information architecture: Library, Learning, Studio, Assessment; books, parts, chapters, subchapters, categories and subcategories. Avoid reducing the German book's useful hierarchy to a flat list of titles.
4. Rebuild the book authoring workflow: metadata, cover, chapter/subchapter ordering, rich text, images, video, audio, PDF, preview, draft/review/publish, version history, backup and restore.
5. Build the teaching-platform foundation: proper Admin/Teacher/Student roles, courses/classes, enrollment, assignments, screenplay/project submissions, versioned work, feedback, rubrics, tests, progress and secure cross-device sync. Client-side role flags or local PINs are not real security.
6. Make required learning examples self-contained and available offline inside the APK or a documented offline media pack. Do not make students depend on external links to understand a lesson. Use owned, original, public-domain, appropriately licensed, or permission-cleared media; preserve source, creator, license and attribution metadata.
7. Run content, interaction, accessibility, offline, Android-device and release QA before replacing the stable app.

## The 36-point roadmap
The authoritative 36-step scope remains in `docs/MASTER-ROADMAP.md`. All 36 steps must remain represented in the new platform architecture. Features not yet implemented must be labelled honestly (e.g. `Në përgatitje`, `Së shpejti`, `Nën ndërtim`); do not imply they work when they do not.

## Front-view boundary
The new home screen/navigation is one entry point into the platform. It is not the deliverable by itself. Do not spend the next implementation phase polishing only the hero, colors, or navigation while the content map, book hierarchy, editor, media handling, and teaching workflows remain unfinished.

## Completed: first content/media inventory pass (2026-12-16)
- Audited the actual development ZIP artifact from GitHub Actions run 49816367770, not just documentation.
- Verified 426 glossary entries, 35 checklists (18 Check + 17 MCheck), and 11 supplemental classifications; all 11 supplements are already among the 426 terms.
- Verified imported German-derived category map: 27 nodes, 136 placements, 113 unique linked pages; every linked page exists.
- Compared the old Albanian Marker index with the imported map: old 22/110/91; new map adds 5 nodes, 26 placements and 22 unique pages.
- Verified 998 local media files (927 PNG, 29 SVG, 36 JPG, 5 GIF, 1 MP4), 1,270 local HTML src/poster references with zero missing, zero remote media references, and all 998 media assets in offline precache.
- Added scripts/audit-content-media.js to CI. It generates www/content-inventory.sq.json with the detailed term/check/category/media inventory and adds it to offline precache (expected 1,494 manifest entries in the next artifact).
- Full report: docs/CONTENT-MEDIA-INVENTORY.md.
- Open items: the raw German APK is not included in the currently audited development ZIP, so the previous binary comparison is documented but must be revalidated when that archive is available; nine stale CSS image references remain in the legacy clueTip stylesheet and need a focused behavior test.

## Completed: book-system audit and content model (2026-12-16)
- Audited scripts/apply-book-editor.js, scripts/apply-book-reader.js, scripts/validate-book-editor.js and the app's current persistence code.
- Confirmed the existing local editor supports book metadata, cover image, nested chapters/subchapters, manual move up/down, text/image/video/PDF blocks, draft/published visibility, reader/TOC and JSON backup/restore.
- Confirmed important gaps: no audio block, no structured media credits/captions/alt-text/license fields, no immutable book versions/rollback, no review workflow, no drag-and-drop, and no server-side accounts or sync.
- Recorded actual storage: app state in localStorage plus IndexedDB GjuhaFilmikeDB; book media blobs in IndexedDB gjuha-filmike-assets-v1. Local admin PIN and local published status are not security or cross-device publishing.
- Added docs/BOOK-SYSTEM-AUDIT.md with verified behavior and migration risks.
- Added docs/CONTENT-MODEL-V1.md and platform-data/schemas/library-bundle-v1.schema.json. The normalized model separates books, book nodes, blocks, versions, media, categories, terms and many-to-many term-category links.
- Added scripts/validate-content-schema.js and wired it into CI. The schema currently has 9 entity definitions and 39 internal references, all resolved.

## Immediate next task
Run focused functional tests of the existing local book editor/reader and its backup/restore behavior on the actual Android build. Then implement a non-destructive migration prototype that converts a copy of one existing nested local book into the v1 normalized model, preserving all IDs, order, media blobs and hashes. Do not replace the current editor or select a backend until the migration proof passes. Separately, obtain/revalidate the original German source archive and resolve the nine legacy clueTip CSS image references.

## Working rules
- Preserve the old stable version until the new branch is reviewed and accepted.
- Work on `platform-redesign`; do not modify `main` or merge PR #3 without explicit approval.
- Make verifiable commits and builds; distinguish implemented, partially implemented, planned, and unverified.
- Do not ask the user to repeat known decisions or to say “continue” after every small step.
- Do not claim background work continues after the conversation ends.

## 14. User-approved Cinema Feed and conversation minimize behavior — 18 December 2026

The user approved the visual-learning front-page direction for NEXTSHOT. Treat this as the product direction for the redesigned opening experience, while preserving the existing book/reference/learning content and offline-first architecture.

### Cinema Feed direction
- Full-bleed, edge-to-edge vertical visual learning feed; no top category/filter pills or white gutters.
- One film concept per card, using existing locally packaged stills/videos wherever rights and provenance permit.
- Vertical scroll snapping; load/preload media selectively and play only the active card to protect memory, battery and smoothness.
- Floating translucent dark header controls, subtle readability gradients and Android safe-area handling.
- Right-side educational actions only: **Pajisjet**, **Mësova**, **Analizo**, **Kuiz**. No likes, follower controls, vanity counters or social engagement metrics.
- Lower-left topic/title/short explanation with a “Më shumë” expansion, leaving a safe margin for the action column.
- Bottom floating question composer with plus and send controls; rotate Albanian placeholder prompts on app open/refresh.
- Keep the film subject and meaningful visual information clear of overlays; support per-card text-safe positioning where useful.
- The feed is the discovery/learning space. The contextual question-and-answer interface is a layer within that space, not a replacement for the feed.

### Explicitly approved conversation minimize behavior
The user clarified that **Minimizo does not create a floating bubble, dock, or persistent minimized-conversation icon**.

When the user taps **Minimizo** while a conversation panel is open over a feed card:
1. Close/remove the conversation panel completely.
2. Persist the current conversation in **Historiku**, including its messages and associated lesson/card context where available.
3. Return to the clean Cinema Feed.
4. Restore the bottom question composer and choose a fresh Albanian placeholder phrase.
5. Do not show any floating conversation indicator or collapsed chat window.
6. To reopen a previous conversation, the user opens **Menu → Historiku**, selects the saved conversation and resumes it.

Minimizing is not deletion. The conversation remains in history until the user explicitly deletes an individual message or the whole conversation. Deleting a message must remove it from the persisted conversation as well. The history list should support searching and opening prior conversations.

Approved Albanian labels: **Historiku**, **Minimizo**, **Zgjero**, **Fshi mesazhin**, **Fshi bisedën**, **Pastro historikun**.

### Implementation boundary and acceptance criteria
- Implement this behavior as part of the Cinema Feed + contextual conversation overlay, not by hiding the existing full-page ChatGPT-style conversation screen and pretending the feed overlay exists.
- The current source has a persistent conversation archive and history search/delete controls, but the Cinema Feed and its overlaid conversation-panel state are not yet implemented. Do not mark the minimize interaction complete until it is wired to the actual overlay.
- Acceptance test: open a feed card; open its contextual conversation; send a question and receive an answer; tap **Minimizo**; verify the panel disappears, the feed and bottom composer return, no floating icon remains, and the conversation appears in **Historiku**; reopen it from history and verify its messages and context are restored.
- Preserve local/offline persistence. Do not require a network connection for history, minimize, reopen or deletion.


## 15. Cinema Feed implementation checkpoint — 18 December 2026

Initial Cinema Feed implementation has been added to the app source on `development`:
- New `www/cinema-feed.js` builds a full-bleed vertical snap feed from locally indexed Gjuha Filmike terms and the local custom-entry store.
- The feed has a floating NEXTSHOT header-safe zone, per-card topic/title/summary, four learning actions, randomized Albanian prompt copy, and a frosted bottom composer.
- Contextual chat transcript is moved over the feed when the composer is focused; **Minimizo** closes the panel completely, returns the transcript to the feed DOM, and rotates the prompt. There is no minimized floating chat icon.
- `Pajisjet` displays source text without inventing camera specifications; `Mësova` stores local learned IDs; `Analizo` opens the contextual question panel; `Kuiz` presents an initial micro-question interaction.
- Existing archive/history search and deletion remain the persistence/reopen mechanism.

### Important implementation limitations — do not overstate completion
- Current feed cards use restrained CSS-generated cinematic abstract backgrounds, not yet the actual embedded book photographs or video assets. The next media pass must map licensed/local book assets to cards and use IndexedDB asset records where appropriate.
- The current question/answer engine remains local source retrieval, not a generative AI service.
- Conversation history currently stores messages and title. The selected feed-card ID/context is not yet attached to each conversation; add that before claiming full contextual restoration.
- The initial quiz is a functional UI interaction but is not yet an authored, source-linked assessment bank.
- Verify the new feed and minimize flow in Playwright and Android APK before calling the feature production-complete.

Acceptance checks added to `scripts/test-nextshot-ui.js` for feed rendering, chat overlay opening, and minimize behavior. Build status must be checked from the actual GitHub Actions run; do not distribute an APK until a successful build artifact is available.


Implementation batch reference: Cinema Feed source, styles, app entry point and Playwright coverage are committed on `development`; verify the latest Actions run against the branch HEAD before APK delivery.


## 16. Cinema Feed — source media and home-screen completion

- Feed cards now resolve their original page in `legacy/Lex/` and reuse its first locally packaged illustration from `legacy/Lex/Images/`; no remote image dependency is introduced.
- The feed reads teacher-added concepts from the canonical `gjuha-filmike-v1` state key (the same state used by the app), alongside the indexed source glossary.
- On the home screen, the legacy welcome/transcript container is hidden behind the feed; the feed is the sole home content. The standard bottom navigation is hidden only while the Cinema Feed home view is active.
- The source-media browser test waits for at least one original offline illustration to render. The Android build must still pass before an APK is declared ready.


### 16.1 Final feed interaction details

- Mësova restores its amber saved state after an app restart.
- Kuiz uses the selected glossary entry's source definition as its correct answer, rather than a generic unrelated question.
- Pajisjet provides a direct handoff to a local reference search for related equipment; results remain limited to indexed material.
- Each conversation stores the current feed concept. Reopening a conversation from History restores its associated concept card.
- The source illustration resolver uses the original page image when present and a small set of already-packaged film-book illustrations as visual fallbacks.
- The automated drawer-scrim test taps the visible area outside the 84%-width drawer; this is a test-coordinate correction, not a change to drawer behavior.

---

# 17. Consolidated contributor audits, current-state reconciliation and close-out — 18 December 2026

**Purpose:** This is the operational checkpoint. Four independent AI review teams were asked to inspect NEXTSHOT. Teams A–C had limited repository access and supplied mainly conceptual or partial review; Team D supplied the most substantive audit and patch proposal. Their findings are reference input, not authority: claims are accepted only after checking the live repository. This section does not replace the original 36-step roadmap or the BigBang work packages.

## 17.1 Live repository state checked for this close-out

- Repository: `Palivalu/NEXTSHOT`.
- Active working branch: `development`.
- Live `development` HEAD at this update: `c1867d6131be9263db02008f9d38235b88ef0209` — `Reconcile contributor audits and close out current NEXTSHOT work`. The preceding application-code HEAD is `fdd6fd62ab680e398417169ca893837852319edf`.
- Latest development GitHub Actions run: **#345 / run ID `50200000954` — success** on `c1867d6`. It completed archive verification, migrations, content/media checks, Android debug build, APK identity/package verification and artifact uploads. It did **not** run the Playwright UI suite.
- The successful job completed source archive reconstruction, platform migrations, educational-content/offline-media validation, non-destructive book-backup migration tests, Android APK build, APK identity/packaged-web-asset verification and artifact upload.
- The workflow is evidence of a successful CI build and its stated automated checks. It is **not** evidence of physical Android-device testing, airplane-mode acceptance, Play Store readiness, or a locally downloaded and independently inspected APK. The artifact has not been downloaded and verified in the current working environment; do not present a download link until that happens.
- NEXTSHOT `main` remains at `cfc7912532833673206c74264e1f539cc88da118`. Comparison: `development` is 429 commits ahead and 4 behind `main` (diverged); do not merge or reconcile automatically.
- A separate `release/nextshot-rc1` branch now exists at `86924263bdf210416fbf0b0931aea70e023f7f44`, three commits ahead of `development` and not behind. It contains an offline-precache fix and a release-aware workflow. Its successful Actions run **#346 / run ID `50204104689`** ran on predecessor commit `62d31e764be18e2cfbab637c19c9d0e79dd6a1d1`; the workflow validator passed and the Android build/package checks passed. The subsequent workflow-generated commit `8692426` updated the final imported manifest. This branch has not been merged into `development`.
- No open pull requests were returned for the NEXTSHOT repository. The original `Palivalu/GjuhaFilmike` PR #3 remains **open and draft**; it was not merged or modified.
- The only files currently present under `docs/` in the live NEXTSHOT tree are `NEXTSHOT-HANDOVER.md` and `category-labels.sq.json`. The historical reports and roadmap documents listed below have been consolidated as titled sections/appendices inside this master handover; they are not separate files in the current tree. Use this file as the canonical continuity document unless a later commit deliberately splits it out.

## 17.2 What the three contributor audits contributed

The three reports are useful as independent review input, not as a new source of product authority. Their detailed findings were made against the older source snapshot `ded499b9c5be1319b7b81996be0d3405cd27e2d7`. Every finding must therefore be classified against the current branch, not copied forward as if it described today's code.

### Audit A — product, code and offline integrity (cross-checked against both active branches)

Accepted findings:
- Offline shell dependencies must be explicitly precached and validated.
- Import must not erase unrelated existing media or user data.
- Administrative writes need operation-level role checks, not just hidden navigation.
- Local PIN/client role state must never be represented as institutional security.
- Offline, backup, Android navigation/keyboard and device behavior need explicit acceptance tests.
- A passing build is not equivalent to release acceptance.

Reconciled against current `development`:
- **Development branch: NOT FIXED at this snapshot.** `precache-manifest.json` has 1,496 entries but omits four required local files: `./chatgpt-shell.js`, `./chatgpt-shell.css`, `./cinema-feed.js` and `./2025-course-catalogue-v1.json`. The validator `scripts/validate-precache-completeness.js` exists, but `.github/workflows/import-source-archive.yml` on `development` does not invoke it. Its current check only verifies that already-listed manifest paths exist.
- **Release candidate branch: FIX PRESENT AND CI-VALIDATED.** `release/nextshot-rc1` has a 1,500-entry manifest containing all four files; its workflow invokes `node scripts/validate-precache-completeness.js "$WEB"`. Run `50204104689` completed successfully on the release branch's pre-import parent and passed the validator, APK build and package checks. The fix still needs to be brought back to `development` deliberately; do not assume the branches are synchronized.
- **Addressed in source/CI:** destructive `store.clear()` import behavior was replaced by staged asset import, an import journal and startup recovery for interrupted book/media imports. This reduces risk but does not make LocalStorage and IndexedDB one fully atomic database transaction.
- **Addressed in source:** operation-level `requireAdmin(action)` guards were added to multiple admin views, book/editor mutations, import/export and learning-graph operations. This is client-side role enforcement, not a secure authentication boundary.
- **Still open:** real Android Back/keyboard-inset behavior, physical-device matrix, airplane-mode reload and media playback, real-user backup/restore round-trip, robust quota/error recovery, secure institutional identity and server-side authorization.
- **Test-strength caveat:** `test-role-authorization-runtime.js` and `test-book-media-import-recovery.js` are source-contract checks. They must not be described as a full browser security test or an IndexedDB crash simulation.

### Audit B — multilingual corpus and German-to-Albanian mapping

Accepted findings:
- The Albanian corpus is the only complete learning-content language at this stage.
- UI language selection must not be confused with translated educational content.
- German is the source/reference material for missing content and media, not a fourth primary UI language.
- Translation, media provenance, rights and editorial review must be tracked separately.

Reconciled against current `development`:
- A locale-aware content registry/fallback foundation was added in `content-locales.json`, with app shell language state and offline precache updates.
- This is **infrastructure only**. It does not mean the 426 entries, checklists, legacy articles, feed, search or all UI strings have been translated into Macedonian and English.
- SQ remains the canonical complete corpus. MK and EN content packs and full UI dictionaries remain outstanding.
- Historic content evidence remains: 426 glossary entries; 35 checklists (18 Check + 17 MCheck); 27 category nodes; 136 category placements; 113 unique linked pages; 11 supplemental classifications; 998 local media files. The earlier 1,270 local HTML media-reference count and zero-missing-path result are historical audit results and must be rerun against the current exact artifact before release.
- The German source archive and complete German-to-Albanian comparison remain an important content task. Do not claim a complete current binary/content comparison until the German archive is present and its provenance, integrity and rights are verified.
- The 27 proposed Albanian category labels in `category-labels.sq.json` still require editorial review.

### Audit C — student/professor journeys and feature reality

Accepted findings:
- The app's search/retrieval assistant is not a generative AI tutor.
- Feed actions and quiz interactions must be described according to what they really do.
- Professor workflows, student personal tools and institutional workflows must be separated.
- Empty states, first-run guidance, navigation consistency, touch targets, progress and source-linked assessment need end-to-end tests.
- A local same-device workflow is not a classroom, cohort or server-publishing system.

Reconciled against current `development`:
- Some audit findings refer to an older UI snapshot and must not be repeated as current without checking. The current branch includes the Cinema Feed implementation and later interaction work recorded in Sections 14–16 of the consolidated checkpoint.
- The Feed uses local source content and packaged illustrations where available; its question engine is local retrieval, not a generative AI service.
- `Mësova` stores local learned state; `Pajisjet` hands off to indexed local reference material; `Analizo` opens the contextual question flow; `Kuiz` is an initial source-definition-based micro-question. These are useful foundations, not a complete equipment database, structured analysis curriculum or authored assessment bank.
- Conversation history and feed concept association have implementation work recorded in Section 16.1; physical Android and complete end-to-end acceptance still need verification.
- Student bookmarks, notes, history and learning state remain local-device features. Professor authoring/publication and role controls are local workflows, not multi-user institutional services.
- The student/professor plus-button actions must remain role-specific: professor authoring (idea, book, Q&A, lesson/concept, exercise/activity); student personal learning actions (for example note, bookmark, learning question or personal study task). Do not expose professor authoring to students or label local search as AI.

## 17.3 Current implementation close-out — what can be counted as done

The following items are accepted as implemented at the source/CI level, subject to the explicit limits above:

1. The NEXTSHOT repository has a protected working convention: development-only changes; stable `main` and the original GjuhaFilmike source/PR remain untouched.
2. The original source archive is retained and reconstructed/verified by CI.
3. The existing Albanian glossary, checklist, category and media foundation is preserved in the imported app.
4. Offline shell completeness is branch-specific: missing on `development` at `c1867d6`; corrected and CI-validated on `release/nextshot-rc1` (1,500 entries).
5. Book/media import now stages assets and uses a recovery journal rather than clearing the whole asset store.
6. Multiple admin mutation paths have operation-level client-side role guards.
7. Locale-aware content fallback infrastructure exists; full MK/EN translation does not.
8. The Cinema Feed and its core local learning interactions are in the app source, with limitations documented in Sections 15–16.
9. The current development HEAD has a successful CI Android APK build and APK identity/package-content verification.
10. This handover is the canonical consolidated record for product decisions, the original 36-step roadmap, BigBang work packages and contributor audit findings.

## 17.4 Work that remains open — no false completion

### Release-critical product and technical work
- Complete one coherent navigation system and the ChatGPT-like top header/menu + bottom composer/plus behavior. Remove contradictory legacy navigation only after equivalent routes and tests exist.
- Verify the Cinema Feed, chat overlay, minimize-to-history, reopen, delete-message and clear-history journeys on Android; confirm keyboard and safe-area behavior.
- Complete first-run onboarding, clear offline/local-data explanation, useful empty-library state and localized confirmations/errors.
- Complete student and professor end-to-end journeys, including professor idea creation and student-safe personal plus actions.
- Finish search/history behavior for long conversations, published concepts, Q&A and book-body results; every result must open its correct source.
- Build real, authored and source-linked analysis/quiz/activity flows; do not disguise a prefilled search or single-choice micro-question as a complete assessment.
- Reconcile media references and offline package against the exact APK; test fresh install and airplane-mode use.
- Verify real export/import and crash/quota recovery with representative nested books and media. Keep the staged-import limitation documented.
- Perform actual Android phone/tablet and accessibility checks. CI alone is insufficient.

### Multilingual and content work
- Centralize and complete SQ/MK/EN interface strings.
- Pilot human-reviewed MK and EN translations on a controlled set of terms/checklists before scaling.
- Add locale-aware content packs and search/feed/article rendering without silently presenting SQ as translated content.
- Restore/verify the German source archive and complete a stable-ID German-to-Albanian content/media/rights map.
- Reconcile the 1,270 historical HTML media references and all 998 assets on the current artifact; resolve stale legacy CSS image references through a focused behavior test.
- Complete editorial review of all category labels, terminology, source attribution and rights.

### Academic and institutional work
Prepare the following workspaces as explicit, navigable programme areas without inventing curricula, credits, outcomes or accreditation claims:
- Film Directing
- Theatre Directing
- Screenwriting and Dramaturgy
- Film Editing
- Acting
- Cinematography
- Film Production
- Film Analysis
- Theatre Analysis

The programme shells and shared structural elements can be prepared now; authored materials, course mapping, assessment, programme outcomes and accreditation evidence must be added only from verified faculty/institutional sources. Film Analysis and Theatre Analysis are distinct areas and must not be hidden as minor subsections of another discipline.

### Platform work that remains future/institutional
- Secure server-side identity, teacher/student/admin permissions and audit trails.
- Courses, cohorts, enrollment, assignment submission, grading and secure cross-device sync.
- Server-backed canonical publishing/version history and multi-user review.
- Genuine source-grounded generative AI tutoring/analysis with transparent provenance and appropriate privacy controls.
- Full Book II and subsequent book content, authored and reviewed rather than merely listed in the catalogue.

## 17.5 Roadmap accounting — preserve all 36 steps, but do not treat them as 36 remaining tasks

The original 36-step register is a historical scope map. Its checkboxes were never maintained as a live implementation ledger, so the unchecked boxes do **not** mean that all 36 items remain undone. The current implementation evidence and the 100-item acceptance register in Section 18 supersede that old checkbox state. Preserve the original wording and numbering; use this reconciliation for current status:

| Steps | Scope | Current evidence-based status |
|---|---|---|
| 1–6 | Home, navigation, search and mobile shell | Most core destinations, NEXTSHOT shell, navigation, search entry and role-aware composer exist in source. Dynamic identity behavior, full-screen translation, keyboard/safe-area behavior and Android acceptance remain partial/unverified. |
| 7–9 | Categories, glossary, illustrations and media | 426 terms, 35 checks, 11 supplements, 27 category nodes, 136 placements and 113 linked pages are present and checked by CI. Local media path validation exists. Offline shell precache is still broken on `development` but fixed on the release candidate branch. Rights and device/offline acceptance remain open. |
| 10–13 | Book lifecycle, hierarchy, media and backup | Local editor/reader, nested book structures, draft/publish foundations, media metadata and staged backup/migration recovery exist. Full user-data round-trip and transactional recovery are not release-proven. |
| 14–15 | Device QA and Albanian editorial QA | Not complete: physical device/accessibility testing and full human proofreading of all 426 entries remain open. |
| 16–18 | Secure identity, courses, student work and assessment | Local role and student/professor prototypes exist; secure institutional identity, cohorts, submissions, grading and cross-device sync are not implemented. |
| 19–28 | Book II — Generative Cinematography / AI Filmmaking | No complete authored Book II. Research, curriculum design, rights and practical learning materials remain open. |
| 29–36 | Shared book system, activities, reading tools, rights, publishing and catalogue | Significant local foundations exist: structured books, media blocks, activities, notes, learning graph, Q&A and local graph publication. Canonical server publishing, complete learning/assessment, full rights review and release gate remain open. |

Do not delete or renumber the original 36 points. Do not count a point as fully complete merely because a UI, schema or local prototype exists. The 20 BigBang work packages, nine academic workspaces and Section 18 acceptance register expand the scope; they do not erase the 36-point history.

## 17.6 Execution order from this checkpoint

1. **Repository and continuity:** keep this handover current; inspect live branch/CI before each implementation batch; retain source provenance and protected branches.
2. **Core UX finish:** finish one navigation model, top menu/header, role-aware plus actions, history and conversation lifecycle; verify on Android.
3. **Student/professor journeys:** finish the most common complete workflows and honest empty/error states.
4. **Search, Feed and assessment:** source-grounded search and contextual learning; implement real structured analysis and an authored quiz bank.
5. **Books, backup and media:** verify a real nested-book round-trip and every required offline media reference; preserve recovery.
6. **Academic workspace shells:** prepare all nine areas, including Film Analysis and Theatre Analysis, with shared structure and honest empty states; add content only from approved material.
7. **Language:** complete UI localization, then pilot MK/EN learning content and scale through human review.
8. **German source reconciliation and rights:** restore the archive, compare by stable IDs, complete credits/licensing and asset packaging.
9. **Institutional architecture:** only after requirements and migration proof, implement secure accounts, classes, submissions, server publishing and sync.
10. **Release gate:** physical Android acceptance, airplane-mode test, accessibility, real backup/restore, academic/editorial/rights approval and artifact verification.

## 17.7 Session handover rule

A future session must start by reading this master file, inspecting the live `development` HEAD and the latest Actions run, then continuing at the first unfinished item in Section 17.6. Do not restart the project, ask the user to repeat the BigBang, or treat contributor recommendations as completed work. Do not merge PR #3 or touch `main` without explicit user approval.



# 18. Master acceptance register and current position — 18 December 2026

**This is the live status register.** It replaces the old assumption that the 36 unchecked roadmap boxes are 36 unfinished tasks. The 36 original points remain preserved above as historical scope. NEXTSHOT is already a substantial working application; the remaining work is a mix of release hardening, completion of local prototypes, academic content, and future institutional services.

## 18.1 Status language

- **VERIFIED-CI** — the relevant source/content/build check passed in the named GitHub Actions run. This is not physical-device acceptance.
- **IMPLEMENTED-SOURCE** — implementation exists in the current source and/or has explicit automated test assertions, but the relevant end-to-end suite has not run in the latest workflow.
- **LOCAL-PROTOTYPE** — usable same-device/local functionality exists; it is not a secure or multi-user institutional service.
- **PARTIAL** — foundation exists, but one or more acceptance conditions are missing.
- **OPEN** — not implemented or not yet proven.
- **BRANCH-SPLIT** — a fix exists on `release/nextshot-rc1` but not on `development`.

A checkbox in an old roadmap, a test assertion, a mock-up or a successful APK build is not by itself proof of a finished product feature.

## 18.2 Live repository and build facts

- `development`: `c1867d6131be9263db02008f9d38235b88ef0209` (`c1867d6`).
- `main`: `cfc7912532833673206c74264e1f539cc88da118`; development is 429 ahead / 4 behind. Do not merge.
- `release/nextshot-rc1`: `86924263bdf210416fbf0b0931aea70e023f7f44`; 3 commits ahead of development, 0 behind.
- Latest development run: [Actions #345](https://github.com/Palivalu/NEXTSHOT/actions/runs/50200000954) — success on `c1867d6`.
- Release-branch validation/build: [Actions run 50204104689](https://github.com/Palivalu/NEXTSHOT/actions/runs/50204104689) — success on release predecessor `62d31e7`; the workflow-generated follow-up commit is `8692426`.
- Development APK artifact: `NEXTSHOT-1.2.2-APK`, 15,283,411 bytes, artifact digest `sha256:75bceb333ecaa1757eeaa3fe34ad8fa54df8badbb7f91b1b23afcebad5f357eb`. It is a debug APK, not a signed production release.
- Android user-visible label is `NEXTSHOT`. The legacy application ID `mk.gjuha.filmike` is deliberately retained for upgrade compatibility; do not change it casually.
- The current development tree has 1,602 tracked paths. `docs/NEXTSHOT-HANDOVER.md` is the single narrative continuity file; `docs/category-labels.sq.json` is supporting product data. No separate master roadmap/checkpoint files exist at the current tip; their unique content is consolidated into this handover.
- The current development workflow did not run `npm run test:ui` / `scripts/test-nextshot-ui.js`. The E2E script contains broad assertions, but they are not a passing CI result until actually executed.

## 18.3 The 100-point acceptance register

### A. Repository, continuity and governance

- **G01 — VERIFIED-CI:** NEXTSHOT repository and development branch are established.
- **G02 — VERIFIED-CI:** Original `Palivalu/GjuhaFilmike` source archive is retained and archive integrity is checked by CI.
- **G03 — VERIFIED:** NEXTSHOT `main` remains untouched.
- **G04 — VERIFIED:** Original GjuhaFilmike PR #3 remains open/draft and has not been merged.
- **G05 — VERIFIED:** Current development HEAD and latest successful run are recorded above.
- **G06 — PARTIAL:** Release candidate branch exists and has been independently compared; its fix has not been reconciled into development.
- **G07 — VERIFIED:** One master handover is the continuity source; historical roadmaps and audit records are embedded here.
- **G08 — VERIFIED:** Source archives, migration scripts, schemas, fixtures and product evidence remain preserved.
- **G09 — OPEN:** Reconcile the 429-ahead / 4-behind branch divergence only through a reviewed plan; no automatic merge.
- **G10 — OPEN:** Port the verified release-branch precache correction into development and rerun development CI.

### B. NEXTSHOT identity, shell and navigation

- **UX01 — VERIFIED-CI:** User-visible application title/label is NEXTSHOT.
- **UX02 — IMPLEMENTED-SOURCE:** Conversation-first top header and menu shell exist.
- **UX03 — IMPLEMENTED-SOURCE:** Drawer navigation routes to Home, Learning, Reference, Analysis, Library, Studio, Profile and other views.
- **UX04 — IMPLEMENTED-SOURCE:** Student plus menu exposes four personal study actions.
- **UX05 — IMPLEMENTED-SOURCE:** Professor/admin plus menu exposes five authoring actions, including idea/project, book, Q&A, lesson and exercise.
- **UX06 — LOCAL-PROTOTYPE:** Local role switching changes the available quick actions; it is not secure authentication.
- **UX07 — LOCAL-PROTOTYPE:** Conversation history, reopen, per-conversation deletion and clear-history behavior are implemented locally.
- **UX08 — IMPLEMENTED-SOURCE:** Minimize closes the contextual conversation and returns to the feed without a floating bubble.
- **UX09 — PARTIAL:** Search/retrieval opens local source material; complete cross-corpus search and every result route need acceptance coverage.
- **UX10 — OPEN:** Verify Android keyboard, status/navigation bars, safe areas, back behavior, tablet/landscape and touch targets on real devices.

### C. Book I, glossary, categories and reference content

- **CT01 — VERIFIED-CI:** Albanian content index contains 426 glossary entries.
- **CT02 — VERIFIED-CI:** Content index contains 35 checklists (18 Check and 17 MCheck).
- **CT03 — VERIFIED-CI:** 11 supplemental classifications are preserved and are not additional glossary entries.
- **CT04 — VERIFIED-CI:** Category map contains 27 category nodes.
- **CT05 — VERIFIED-CI:** Category map contains 136 placements.
- **CT06 — VERIFIED-CI:** Those placements resolve to 113 unique linked pages.
- **CT07 — VERIFIED-CI:** Current workflow runs local media-path validation against the packaged legacy material.
- **CT08 — IMPLEMENTED-SOURCE:** Cinema Feed cards draw from local indexed terms and use packaged source illustrations/fallbacks.
- **CT09 — PARTIAL:** Search has local glossary, book and published Q&A pathways; coverage and source-opening behavior require the E2E run.
- **CT10 — OPEN:** Complete human terminology, sentence-level, attribution and rights review for all 426 entries.

### D. Structured books, editor, reader and publishing

- **BK01 — LOCAL-PROTOTYPE:** Local book editor and reader foundations exist.
- **BK02 — LOCAL-PROTOTYPE:** Nested parts/chapters/subchapters and content ordering are supported in the existing book model.
- **BK03 — LOCAL-PROTOTYPE:** Text, image, video and PDF content blocks are supported.
- **BK04 — PARTIAL:** Audio block support exists; full playback/caption/device acceptance remains open.
- **BK05 — PARTIAL:** Caption, alt-text, credit and rights metadata fields exist; editorial completeness and accessible rendering need review.
- **BK06 — LOCAL-PROTOTYPE:** Draft/published visibility exists locally; this is not server-backed canonical publishing.
- **BK07 — VERIFIED-CI:** Migration fixtures test identifiers, nested hierarchy, order, media bytes/checksums and structured credits.
- **BK08 — VERIFIED-CI:** Staged media import and import journal/recovery checks replace the earlier destructive clear-store behavior.
- **BK09 — PARTIAL:** Backup transaction/safety test scripts exist and CI runs them; real user-data export/import round-trip remains unproven.
- **BK10 — OPEN:** Make whole-app restore recoverable/transactional across LocalStorage and IndexedDB and prove crash/quota recovery on real data.

### E. Learning graph, activities and learning paths

- **LR01 — VERIFIED-CI:** Learning graph v1 schema and validator exist.
- **LR02 — VERIFIED-CI:** A valid graph fixture is included and validated.
- **LR03 — LOCAL-PROTOTYPE:** Initial graph links shot size and framing concepts to the book/reference corpus.
- **LR04 — LOCAL-PROTOTYPE:** A practical analysis activity and local learner evidence are present.
- **LR05 — LOCAL-PROTOTYPE:** Prerequisite-based next-activity logic exists in the first vertical slice.
- **LR06 — LOCAL-PROTOTYPE:** Local teacher review and reasoned override controls exist.
- **LR07 — LOCAL-PROTOTYPE:** Local-admin authoring supports concepts, activities, source links and prerequisite relationships.
- **LR08 — VERIFIED-CI:** Graph validation checks duplicate/missing identifiers and prerequisite cycles.
- **LR09 — LOCAL-PROTOTYPE:** Draft import/export, local approval, immutable graph snapshots and rollback-from-history foundations exist.
- **LR10 — OPEN:** Build production mastery, explainable recommendation, secure learner history and server-backed teacher review across all programmes.

### F. Academic programmes, Film Analysis and Theatre Analysis

- **AC01 — IMPLEMENTED-SOURCE:** Seven programme spaces exist: Film Directing, Theatre Directing, Film Editing, Screenwriting/Dramaturgy, Acting, Cinematography and Production.
- **AC02 — IMPLEMENTED-SOURCE:** Shared academic subsection structure and resource-navigation foundations exist.
- **AC03 — IMPLEMENTED-SOURCE:** Film Analysis is a separate workspace.
- **AC04 — IMPLEMENTED-SOURCE:** Theatre Analysis is a separate workspace and is not merged into Film Analysis.
- **AC05 — IMPLEMENTED-SOURCE:** Programme resource routes connect to learning, reference, books and analysis.
- **AC06 — VERIFIED-CI:** 2025 source extraction for Film Directing and Acting is represented in the generated catalogue.
- **AC07 — VERIFIED-CI:** Both 2025 programme tables validate 56 rows, 40 required/capstone rows, 16 elective placeholders and 240 ECTS.
- **AC08 — VERIFIED-CI:** Accreditation source register validates seven programme source records and publication safeguards.
- **AC09 — OPEN:** Verify final official source documents and add current approved material for the other five programmes.
- **AC10 — OPEN:** Complete programme-specific outcomes, assessment, faculty-only/student visibility rules and accreditation evidence; do not publish internal extracts as approved curricula.
 
### G. Professor/admin and student workflows

- **PS01 — IMPLEMENTED-SOURCE:** Professor/admin quick actions are separated from student quick actions.
- **PS02 — LOCAL-PROTOTYPE:** New idea/project entry point is wired to the local Studio project editor.
- **PS03 — LOCAL-PROTOTYPE:** New-book action opens local book authoring.
- **PS04 — LOCAL-PROTOTYPE:** Q&A authoring supports draft/published state and requires a source before publication.
- **PS05 — LOCAL-PROTOTYPE:** Lesson/concept and exercise/activity authoring entry points exist.
- **PS06 — LOCAL-PROTOTYPE:** Student personal notes are stored locally and are not official shared material.
- **PS07 — LOCAL-PROTOTYPE:** Saved materials and continue-learning entry points exist.
- **PS08 — IMPLEMENTED-SOURCE:** Student quick actions include reference search.
- **PS09 — LOCAL-PROTOTYPE:** Student document area supports common document/image formats with local storage safeguards.
- **PS10 — OPEN:** Complete dashboards, class groups, enrollment, assignment submission, feedback, rubrics and grading with secure permissions.

### H. Studio and practical filmmaking

- **ST01 — IMPLEMENTED-SOURCE:** Studio project workspace exists.
- **ST02 — LOCAL-PROTOTYPE:** Local project creation is wired.
- **ST03 — LOCAL-PROTOTYPE:** Project listing/search/filter foundations exist.
- **ST04 — PARTIAL:** Local persistence exists; complete edit/delete/backup/export behavior requires end-to-end verification.
- **ST05 — OPEN:** Connect Studio projects to programme competencies, book passages and learning activities.
- **ST06 — OPEN:** Add complete screenwriting, directing, cinematography, editing, acting, sound and production workflows.
- **ST07 — OPEN:** Add production documentation, shot plans, project files and exportable project records.
- **ST08 — OPEN:** Verify Studio persistence and operation offline on Android.
- **ST09 — OPEN:** Define student-private versus professor-reviewed/shared project states.
- **ST10 — OPEN:** Add collaboration only after secure identity and permission architecture exists.

### I. Offline media, backup and source rights

- **OF01 — VERIFIED:** Development manifest contains 1,496 entries.
- **OF02 — BRANCH-SPLIT:** Development manifest omits the four required shell/data files listed in Audit A.
- **OF03 — VERIFIED:** `scripts/validate-precache-completeness.js` exists in development.
- **OF04 — VERIFIED:** Development workflow does not currently call that validator.
- **OF05 — VERIFIED-CI:** Release candidate manifest contains 1,500 entries including all four missing files.
- **OF06 — VERIFIED-CI:** Release candidate workflow invokes the completeness validator; run `50204104689` succeeded.
- **OF07 — OPEN:** Port the release correction into development and verify a new development run.
- **OF08 — PARTIAL:** Historical audit counted 998 local media files; re-count against the exact current release artifact.
- **OF09 — PARTIAL:** Historical audit checked 1,270 local HTML references; current CI validates local legacy media paths, but full exact-APK reconciliation remains.
- **OF10 — OPEN:** Perform airplane-mode install/reload/media playback, rights/licence review and real-device storage/recovery testing.

### J. Language, AI, institutional services and release

- **LA01 — IMPLEMENTED-SOURCE:** SQ/EN/MK interface language framework exists.
- **LA02 — PARTIAL:** Language switching and programme catalogue localization foundations exist; refresh of every active screen is not yet accepted.
- **LA03 — OPEN:** Complete all interface strings, errors, empty states, descriptions and programme details in SQ/EN/MK.
- **LA04 — VERIFIED:** Albanian remains the only complete canonical learning-content corpus.
- **LA05 — OPEN:** Build human-reviewed Macedonian and English content packs; never present SQ as translated content.
- **LA06 — LOCAL-PROTOTYPE:** Current assistant is local indexed retrieval with source links, not generative AI.
- **LA07 — OPEN:** Build a privacy-aware, source-grounded AI tutor/analysis service with provenance and teacher controls.
- **LA08 — OPEN:** Implement secure server-side identity, roles, audit trails and institutional access.
- **LA09 — OPEN:** Implement courses, cohorts, enrollments, submissions, grades, secure publishing and cross-device sync.
- **LA10 — OPEN:** Complete Book II and the remaining eleven-volume curriculum with reviewed authored content.
- **RL01 — VERIFIED-CI:** Development run `50200000954` produced a debug APK at version 1.2.2 / versionCode 4.
- **RL02 — VERIFIED-CI:** APK package ID remains `mk.gjuha.filmike` for upgrade compatibility.
- **RL03 — VERIFIED-CI:** APK identity checks confirm NEXTSHOT branding and packaged shell assets.
- **RL04 — VERIFIED:** Development APK artifact is available in Actions; artifact size and digest are recorded in 18.2.
- **RL05 — OPEN:** Add and run the Playwright UI suite in CI; the latest workflow explicitly leaves it separate.
- **RL06 — OPEN:** Install and test on real Android phone/tablet hardware.
- **RL07 — OPEN:** Verify offline launch, media playback, history, student/professor journeys and backup/restore in airplane mode.
- **RL08 — OPEN:** Complete accessibility, keyboard, safe-area, touch-target, screen-reader and reduced-motion acceptance.
- **RL09 — OPEN:** Produce and verify a signed production/release APK when release gates pass.
- **RL10 — OPEN:** Final academic, language, editorial, rights, security, privacy and technical release approval.

## 18.4 Academic scope clarification

The academic map consists of **seven programme spaces plus two separate analysis workspaces**. Film Analysis and Theatre Analysis are distinct teaching/analysis areas, not additional programme records in the current seven-record accreditation register. Theatre Directing remains a full programme space. Programme shells can be prepared in advance, but course descriptions, outcomes, ECTS, assessment and accreditation claims must come from verified official faculty sources. The 2025 Film Directing and Acting extracts remain internal/unapproved for public curriculum claims until their source status is confirmed.

## 18.5 Current position — where NEXTSHOT actually stands

NEXTSHOT is **past the initial rebuild and core platform-foundation stage**. It has a large preserved Albanian educational corpus, a redesigned NEXTSHOT application shell, a conversation/feed interface, role-specific local actions, programme and analysis workspaces, local book and Studio foundations, a validated learning-graph prototype, accreditation data structures, migration safety work and a successful Android debug build.

It is **not yet a release-accepted institutional platform**. The immediate blockers are concrete:
1. Bring the four-file offline precache correction and validator invocation from `release/nextshot-rc1` into `development`.
2. Run the complete Playwright E2E suite in CI and fix every failure; the test file exists but the latest workflow does not run it.
3. Verify the final UI, plus actions, analysis/programme journeys, keyboard and safe areas on Android hardware.
4. Complete real user-data book/media backup and restore testing, including interrupted import and quota/error recovery.
5. Reconcile the German source/media/rights evidence and complete SQ editorial review; then pilot MK/EN content.
6. Complete the academic workspace content from approved sources, with clear faculty-only versus student visibility.
7. Build secure institutional identity, classes, assignment/submission and server-backed publishing only after the local model and migration boundaries are accepted.
8. Complete Studio workflows, source-grounded AI and the remaining book catalogue as deliberate product work, not as fake empty promises.

**Next session rule:** read this master handover, inspect the live development and release branch heads and their latest Actions runs, then continue at item 1 above. Do not restart from the old 36-point list, do not ask the user to repeat settled decisions, do not create another roadmap, and do not touch NEXTSHOT `main` or the original GjuhaFilmike repository/PR #3 without explicit approval.
