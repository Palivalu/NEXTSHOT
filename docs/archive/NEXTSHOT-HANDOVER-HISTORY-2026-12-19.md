# NEXTSHOT — Master Handover

**Last refreshed:** 19 December 2026  
**Purpose:** One clean starting point for the next work session. This document describes the product we have now, what is genuinely complete, what is still unfinished, and exactly where work resumes. It replaces the accumulated session logs and duplicated historical appendices previously stored in this file.

---

> ## Current operating status — 19 December 2026
>
> This status supersedes older branch and legal-readiness statements in the historical notes below.
>
> - **Production branch:** main. Approved, reviewed and CI-passing work is promoted here; no force-push or history rewrite.
> - **Working branch:** development. Focused branches are used for isolated changes and pull requests.
> - **Legal promotion:** PR #3 was merged into main at merge commit a026c1e3d31a62499c2ab6ea6f28e07e42774dd4. The current main HEAD after cleanup is b3fde0cf2563ce9062dabe7a59844304c77179ec. PRIAM, Tetova and artidramatik@gmail.com are used in the privacy, About and rights-request pages.
> - **Copyright register:** docs/CONTENT-RIGHTS-REGISTER.md. The Book I authors, source publisher and available image credits are recorded. This is an attribution/source inventory, NOT a licence clearance.
> - **Critical release blocker:** the repository does not contain written permission covering redistribution of the complete Gjuha Filmike Book I or complete clearance for all embedded photos, illustrations, covers and video. Do not publish an APK containing uncleared Book I material until permission is documented or the material is removed/replaced.
> - **Latest main verification:** run #50418058669 built and checked the main application at commit b3fde0cf2563ce9062dabe7a59844304c77179ec. Source/archive, content/offline, web build, browser UI E2E, Android identity, backup migration, APK build, packaged web-asset verification and Android permission audit all passed. Debug APK and source artifacts were uploaded (artifact IDs 17280890283 and 17280975086). GitHub marks the overall run cancelled during finalization after a subsequent handover-only documentation commit; comparison confirms only this handover file changed afterward. The APK is a debug build, not a signed production release.
> - **Privacy/security:** the inspected app.js, workspace-shell.js and cinema-feed.js use local data stores and local content fetches; no remote API, analytics or tracking call was found in those scripts. The APK declares INTERNET and an app-scoped AndroidX dynamic-receiver protection permission. This is not a complete SDK/SBOM audit. The professor PIN is not secure authentication.
> - **Physical-device acceptance:** Android installation, upgrade, airplane-mode, accessibility and real-device backup/restore tests remain open.
> - **Deployment:** not approved yet. Main promotion and public release are separate decisions; the copyright and device/release gates must pass first.
>
> Previous status blocks and branch instructions later in this document are historical checkpoints. Use this section and the current GitHub branch/Actions state as the authority.
>
> ---
>
## 1. Where we are

NEXTSHOT is **past the initial rebuild and foundation stage**. We have an existing Android application with a substantial Albanian film-education corpus, a redesigned NEXTSHOT interface, academic programme and analysis workspaces, local book/learning/Studio foundations, offline media infrastructure, migration safeguards and successful Android debug builds.

We are now in the **product consolidation, verification and completion stage**. The job is not to restart the old 36-point plan. The job is to finish and improve the product that already exists, remove obsolete interface/code only when proven unused, fill real gaps, and reach a reliable release.

**Current state in one sentence:** the core product and many local workflows exist; the biggest remaining gaps are reliable offline/release verification, complete academic and book content, robust backup/restore, secure institutional services, and fully tested practical Studio and analysis workflows.

## 2. Product definition

**NEXTSHOT — FILM KNOWLEDGE. FOR LIFE.**

An offline-first film-education and lifelong professional reference platform. It serves three connected purposes:

- **Education:** programmes, courses, learning paths, lessons, exercises, assignments, assessment and teacher feedback.
- **Pocket reference:** books, glossary, categories, checklists, examples, saved sources and notes.
- **Studio:** practical filmmaking and theatre workspaces, projects, analysis and professional workflows.

The book/reference corpus remains the canonical knowledge layer. Learning paths and AI assistance must connect back to identifiable source material; they must not replace, flatten or invent the books.

Approved homepage sentence: **“Njohuri, mjete dhe metoda për të kuptuar, analizuar dhe realizuar filma.”**

## 3. Product structure and settled decisions

### Main areas
- **Home / Cinema Feed:** a useful, source-grounded starting point, not a social network or an endless generic feed.
- **Education:** programmes, courses, lessons, activities, learning paths and evidence.
- **Reference / Library:** canonical books, glossary, categories, checklists, examples, bookmarks and notes.
- **Analysis:** Film Analysis and Theatre Analysis are separate workspaces.
- **Studio:** practical work, ideas, projects and professional tools.
- **Profile / Settings:** language, personal preferences and account-related controls.

### Academic map
Seven programme spaces are present in the application structure:
1. Film Directing
2. Theatre Directing
3. Screenwriting and Dramaturgy
4. Cinematography
5. Film Editing
6. Acting
7. Production

Film Analysis and Theatre Analysis are two separate additional workspaces, not merged into one programme. Programme shells may be prepared before all teaching material is ready. Do not invent or publish official course outcomes, ECTS, accreditation claims or assessment rules: use verified faculty documents.

### Interface and role actions
- Keep NEXTSHOT branding visible in the app; the Android application ID remains `mk.gjuha.filmike` for upgrade compatibility.
- The top header/menu and conversation-first interaction shell are implemented.
- The bottom plus action is role-aware. Professor/admin actions include adding an idea/project, book, Q&A, lesson and exercise. Student actions are personal learning/reference actions. Continue to refine these around real tasks, not to copy ChatGPT mechanically.
- The local role selector is a prototype convenience, **not secure authentication**.
- The minimize action closes the current conversation and returns to the feed; it must not create a floating bubble.
- Cinema Feed and the conversation shell should work together without hiding essential navigation or the source library.

### Content and language
- Albanian is the canonical complete learning-content language.
- English and Macedonian interface localization exists in part; do not imply the full learning corpus is translated.
- German source material is used to identify missing Albanian text, categories and illustrations. Map and review material before importing; preserve IDs, hierarchy, meaning, image attribution and rights.
- Technical/international terms may remain in English where an Albanian translation is unnatural.
- Essential approved media belongs in the offline package. External links are supplementary, not replacements for essential course material.

### Future collection
Preserve the planned twelve-volume structure:
I. Gjuha Filmike  
II. Kinematografia Gjenerative  
III. Dramaturgjia dhe Skenarizmi  
IV. Kinematografia dhe Gjuha Vizuale  
V. Montazhi dhe Postproduksioni  
VI. Regjia e Filmit  
VII. Aktrimi dhe Personazhi në Film  
VIII. Skenografia / Bota Filmike  
IX. Zëri / Muzika / Akustika  
X. Produksioni  
XI. Teoria / Historia / Kritika  
XII. Animacioni / VFX

The catalogue is a direction, not a claim that all twelve books are already authored.

## 4. What already exists

Statuses used below:
- **CI-VERIFIED:** automated repository/workflow check has passed.
- **IN SOURCE:** implementation exists, but full end-to-end/device acceptance is still required.
- **LOCAL FOUNDATION:** a functional local prototype exists; it is not a secure institutional service.
- **PARTIAL:** some pieces exist, but the acceptance requirement is not complete.
- **OPEN:** not yet implemented or not yet proven.

### A. Existing content and source library
- **CI-VERIFIED:** Albanian content index contains 426 glossary entries.
- **CI-VERIFIED:** 35 checklists exist (18 Check and 17 MCheck).
- **CI-VERIFIED:** 11 supplementary classifications are preserved within the content system.
- **CI-VERIFIED:** 27 category nodes, 136 category placements and 113 unique linked pages are represented.
- **CI-VERIFIED:** repository checks validate local paths for the retained legacy content.
- **IN SOURCE:** Cinema Feed cards use local indexed material and packaged source illustrations/fallbacks.
- **PARTIAL:** full human editorial, attribution, accessibility and rights review of the entire corpus is not complete.

### B. Books and media
- **LOCAL FOUNDATION:** local book editor and reader foundations exist.
- **LOCAL FOUNDATION:** nested parts, chapters, subchapters, ordering and structured content blocks exist.
- **IN SOURCE:** text, image, video and PDF block support exists.
- **PARTIAL:** audio support and caption/alt-text/credit/rights fields need complete UI and device acceptance.
- **CI-VERIFIED:** migration fixtures cover identifiers, nested hierarchy, ordering, media bytes/checksums and structured credits.
- **LOCAL FOUNDATION:** local draft/publish states exist; this is not secure, server-backed canonical publishing.
- **IN SOURCE:** the general app-data backup now excludes the book catalogue/media payload and explicitly warns before replacing local edits, notes, projects and learning data; restore preserves the existing book catalogue and its IndexedDB media. The dedicated book backup remains the only path for restoring books and their media together.
- **IN SOURCE:** interrupted book-backup recovery is idempotent: after restart it detects whether IndexedDB asset promotion committed, completes metadata commit when final assets exist, safely completes promotion when staging is intact, or restores prior metadata only when promotion did not commit. If state is ambiguous, it preserves the recovery journal rather than deleting evidence/assets.
- **PARTIAL:** real user-data round-trip, quota-failure simulation and Android crash/restart acceptance are not yet proven.

### C. Learning and teaching
- **CI-VERIFIED:** learning graph v1 schema, fixture and validator exist.
- **LOCAL FOUNDATION:** the first learning slice connects shot-size/framing concepts to book/reference sources.
- **LOCAL FOUNDATION:** a practical analysis activity, local learner evidence and prerequisite-based next activity exist.
- **LOCAL FOUNDATION:** local teacher review and reasoned override exist.
- **LOCAL FOUNDATION:** local authoring supports concepts, activities, source links, prerequisites, validation and JSON import/export.
- **LOCAL FOUNDATION:** draft review, local approval, numbered published snapshots and rollback-from-history foundations exist.
- **OPEN:** production mastery, explainable recommendation, secure learner history and multi-programme teacher oversight.

### D. Programmes and accreditation
- **IN SOURCE:** seven programme spaces and shared academic subsection/navigation foundations exist.
- **IN SOURCE:** Film Analysis and Theatre Analysis are separate workspaces.
- **CI-VERIFIED:** Film Directing and Acting 2025 source extracts are represented in the catalogue.
- **CI-VERIFIED:** their current validation checks 56 rows, 40 required/capstone rows, 16 elective placeholders and 240 ECTS.
- **CI-VERIFIED:** the accreditation source register validates seven programme source records and publication safeguards.
- **OPEN:** verify current official source documents and populate the other programme spaces with approved faculty material.
- **OPEN:** complete programme-specific outcomes, assessments, evidence and student/faculty visibility rules.

### E. Student, professor and Studio
- **IN SOURCE:** separate student and professor/admin quick-action sets exist.
- **LOCAL FOUNDATION:** professor idea/project, book, Q&A, lesson and exercise authoring entry points exist.
- **LOCAL FOUNDATION:** Q&A drafts require a source before publication.
- **LOCAL FOUNDATION:** student notes, saved material, continue-learning and document entry points exist.
- **IN SOURCE:** Studio project workspace and project creation/list/search foundations exist.
- **IN SOURCE:** Studio create/edit/delete and versioned JSON export/import are implemented. Import validates the versioned format, limits file/project/text sizes, rejects duplicate IDs, merges only new IDs and never overwrites existing local projects. The Playwright suite covers edit, delete, export and restoring a deleted project from the exported JSON. Offline persistence and the automated result remain pending.
- **OPEN:** connect Studio projects to programme competencies, book sources, learning activities and production documentation.

### F. Build and platform
- **CI-VERIFIED:** development CI has produced Android debug APKs.
- **CI-VERIFIED:** NEXTSHOT branding is used for the user-visible app label.
- **CI-VERIFIED:** the legacy Android application ID is retained to preserve upgrade compatibility.
- **IN SOURCE:** development now includes all four missing offline assets (1,500 manifest entries) and runs the precache-completeness validator; automated CI result is pending.
- **IN SOURCE:** the existing Playwright UI regression suite is now wired into development CI, including Chromium installation; automated CI result is pending.
- **OPEN:** physical Android, airplane-mode, accessibility, signed release and production acceptance remain.

## 5. Historical repository checkpoint — superseded 19 December 2026

Repository: [Palivalu/NEXTSHOT](https://github.com/Palivalu/NEXTSHOT)  
Active working branch: [development](https://github.com/Palivalu/NEXTSHOT/tree/development)  
Single continuity document: this file.

- **development:** offline manifest, precache validator and Playwright UI regression integration have been committed after the clean handover refresh. The exact current HEAD is the latest commit on this branch.
- **main at that historical checkpoint:** `cfc7912532833673206c74264e1f539cc88da118`. This is no longer the production policy; see the current operating status at the top of this document.
- **release/nextshot-rc1:** `86924263bdf210416fbf0b0931aea70e023f7f44`. This branch contains the verified offline-precache/workflow correction, but now diverges from development (release is 3 commits ahead and 1 behind). Do not merge the whole branch blindly; port and review the two relevant file changes.
- **Latest successful development application build before the handover-only commit:** [Actions run 50200000954](https://github.com/Palivalu/NEXTSHOT/actions/runs/50200000954), on `c1867d6`.
- **Release candidate validation/build:** [Actions run 50204104689](https://github.com/Palivalu/NEXTSHOT/actions/runs/50204104689), successful on the release branch's pre-import parent. The follow-up workflow commit is `8692426`.
- **Development APK:** debug APK, version 1.2.2 / versionCode 4, artifact `NEXTSHOT-1.2.2-APK`, 15,283,411 bytes. This is not a signed production release and CI does not prove physical-device behavior.
- **Development offline correction:** the manifest now contains 1,500 entries, including `chatgpt-shell.js`, `chatgpt-shell.css`, `cinema-feed.js` and `2025-course-catalogue-v1.json`. The development workflow now invokes `scripts/validate-precache-completeness.js`. CI execution is pending.
- **Release branch correction:** its manifest contains 1,500 entries and includes those four files; its workflow runs `scripts/validate-precache-completeness.js`. This passed in run `50204104689`.
- **UI regression integration:** `scripts/test-nextshot-ui.js` is now part of development CI via `npm run test:ui`, with Chromium installed in the workflow. Coverage includes Studio project edit/delete/JSON export. CI execution is pending.
- The last development commit updated only this handover. Its Actions run was still in progress when checked; check its result before relying on it.

## 6. What is not complete — honest boundaries

These are real remaining requirements, not reasons to rebuild what already works:

1. **Offline and release integrity:** the four-file precache correction and validator call are now in development. Await the workflow result; do not repeat manual checks unnecessarily.
2. **UI regression:** Playwright/E2E is now wired into CI. Address only failures reported by the run; the suite covers student/professor actions, navigation, search/source opening, Cinema Feed, programmes, analysis and Studio.
3. **Android acceptance:** install on physical phone/tablet; verify safe areas, keyboard, back navigation, orientation, touch targets, accessibility and airplane-mode use.
4. **Backup and recovery:** prove real user-data export/import, interrupted import, storage quota failure and recovery without destroying existing data.
5. **Content parity:** complete the German-to-Albanian omission/illustration map and confirm all media rights/credits. Re-count media against the exact packaged build.
6. **Academic content:** populate programme spaces from official faculty documents; keep faculty-only and student-visible content distinct.
7. **Books:** finish Book I editorial review; author Book II and later volumes as real reviewed content, not empty catalogue entries.
8. **Studio and analysis:** create/edit/delete and JSON export are implemented. Remaining work is offline persistence acceptance and deeper links to source material, activities and programme competencies.
9. **Multilingual support:** finish SQ/EN/MK interface coverage; translate learning content only through reviewed content packs.
10. **Institutional platform:** secure server-side accounts/roles, classes, enrollment, assignments, submissions, assessment, audit trails and cross-device sync.
11. **AI:** current retrieval is local/source-indexed, not a generative AI tutor. Any future AI must be source-grounded, cite its material and respect teacher/student permissions.
12. **Release:** accessibility, privacy, security, rights, editorial and academic approval; signed production APK only after all required gates pass.

## 7. The next work sequence

Work in this order. Do not restart the project or reopen completed foundations without evidence of a defect.

### Priority 1 — consolidate the known release fix
- Inspect the exact diff between `development` and `release/nextshot-rc1`.
- Port only the offline manifest and workflow validator changes into `development`.
- Run development CI. Confirm the manifest is complete and the packaged application passes checks.
- Do not merge the entire release branch.

### Priority 2 — prove the current interface
- Add `npm run test:ui` to the appropriate CI workflow.
- Run the existing E2E suite and fix failures.
- Verify the professor/student plus menus and all main destinations.
- Verify the Cinema Feed and minimize behavior against the accepted interaction direction.

### Priority 3 — prove real data safety and Android behavior
- Test backup/restore with representative real local content.
- Verify offline use on physical Android hardware.
- Test accessibility, language switching, safe areas and navigation.

### Priority 4 — finish the academic and content product
- Complete the German-to-Albanian source/media parity map and rights register.
- Populate the academic workspaces from verified faculty sources.
- Complete Film Analysis and Theatre Analysis teaching/assessment flows.
- Complete Studio workflows and the book catalogue.

### Priority 5 — institutional services and release
- Design and implement secure identity, permissions, cohorts, assignments and server-backed publishing.
- Add source-grounded AI only after permissions and source provenance are defined.
- Complete release QA and signed production delivery.

## 8. Cleanup rules — what to remove and what to preserve

The previous handover accumulated session logs, duplicated roadmaps and full copies of old audit documents. That material has been removed from this clean handover; only the decisions, verified state and current work remain here.

**Do not delete legacy application material just because its folder or package name says GjuhaFilmike.** The legacy directory contains the original glossary/checklist pages, illustrations and supporting assets used by the preserved corpus. It is product source material until a complete dependency, content, rights and offline audit proves a file is redundant.

Preserve:
- `source-archives/Gjuha-Filmike-Final.zip` and its integrity evidence.
- Original IDs, Albanian source content, German source material, category mappings, illustrations, credits and rights information.
- Current application source, schemas, migration tools, tests, fixtures and CI workflows.
- The legacy Android application ID until a safe upgrade/migration strategy is approved.
- The original `Palivalu/GjuhaFilmike` repository and PR #3.

Remove or consolidate only after proof:
- Duplicate historical handover/checkpoint/roadmap narratives.
- Dead UI code and obsolete screens after dependency and navigation tests.
- Duplicate assets only after content references, manifest, rights and package checks.
- Old dependencies only after build and runtime regression tests.

Never remove source content, media, IDs, migrations or test fixtures merely to make the repository look smaller.

## 9. Historical roadmap and external reviews

The old 36-point roadmap is **historical scope**, not the current task list. Many of its requirements were completed or superseded during subsequent development. Its numbering is retained for traceability; it must not be used to imply that 36 tasks remain.

The later BigBang scope expanded the product to the seven academic programmes, two separate analysis workspaces, professor/student workflows, Studio, offline books/media, accreditation, language support, institutional services and future AI. This clean handover is the current operational summary of that expanded scope.

Four external AI teams were asked to review the project. Teams A–C had limited repository access and gave partial/conceptual feedback. Team D provided the strongest technical review, especially the offline-precache correction. Its claims were checked against the actual branches; its patch was not accepted blindly. The release branch contains the independently validated fix described above.

## 10. Working rules for the next session

- Start by reading this document and checking the live `development` HEAD and latest Actions run.
- Continue from Priority 1 above. Do not restart from the 36-point list.
- Work on `development` only.
- Promote reviewed, CI-passing changes to `main`; never force-push or rewrite its history.
- Never merge the original GjuhaFilmike PR #3 or overwrite the original repository.
- Preserve working functions and canonical content. Refactor only after dependency and regression checks.
- Do not claim a feature is complete because a mock-up, schema or local prototype exists.
- Distinguish local prototype from secure multi-user/institutional capability.
- Do not create parallel handovers, status reports or roadmaps. Update this one file when the actual state changes.
- Do the work, run the relevant tests once, report the result and the next concrete task. Avoid repeated unnecessary test/build cycles.

**Starting point:** NEXTSHOT is an advanced working product under development, not a blank rebuild. Offline completeness and UI regression are wired into development CI; Studio now has a guarded JSON import/export path. The latest UI run remains unverified. Continue with backup/recovery and real-device acceptance, then complete the academic/content and Studio workflows.


## 11. Product consolidation pass — 18 December 2026

The fourth-team product-quality recommendations were reviewed and the low-risk, high-value changes below were applied on `development`:

- Renamed the active conversation/navigation assets from `chatgpt-shell.js/.css` to `workspace-shell.js/.css`; updated the HTML references and offline manifest, then removed the old files. The app no longer carries ChatGPT branding in active shell filenames.
- Changed the npm package identity from `gjuha-filmike` to `nextshot`. The Android application ID remains `mk.gjuha.filmike` deliberately, to preserve upgrade compatibility; do not change it without a migration plan.
- Changed app-data backup exports to `nextshot-app-backup-YYYY-MM-DD.json` and book backup exports to `nextshot-books-backup-YYYY-MM-DD.json`. Import validators accept both the new NEXTSHOT format identifiers and the legacy Gjuha Filmike identifiers.
- Renamed the packaged learning graph example to `learning-graph-sample.json`; updated the app loader and offline manifest. It is explicitly a sample, not a complete curriculum.
- Added `about-nextshot.html` and routed About to it. It describes content provenance/third-party rights, local data handling, local professor-mode limitations and the distinction between programme guides and accredited curricula.
- The role badge now says `PROFESOR · LOKAL`; the account description explicitly says the mode applies only on this device.

Preservation decisions:
- The original `app/Gjuha-Filmike-Final/` path, `www/legacy/` corpus, original source archive, LocalStorage key `gjuha-filmike-v1`, and IndexedDB name `gjuha-filmike-assets-v1` remain unchanged. These are compatibility/source boundaries, not user-facing brand names.
- The German source ZIP remains a comparison source, not an asset bundle to ship. No German-only images were imported without documented redistribution rights.
- Empty Cordova compatibility files are not removed in this pass: their runtime/build relevance must be proven first.
- No claims of full EN/MK learning-content translation, institutional login, secure authentication, accreditation or generative AI were added.

**Verification status after this pass:** changes are committed on `development`; the next CI run must validate the renamed assets, package metadata, manifest and existing UI/build suite. A green CI run is still not physical-device airplane-mode acceptance. Backup format compatibility is implemented in the import validators but needs the existing automated test suite and a real-data round-trip on Android before it is marked fully accepted.


---

## 12. Master backlog and execution order — 18 December 2026

This section supersedes earlier work-order/status statements in Sections 5–7 where they conflict. It is the single list for future work. Proposed features remain proposed until implemented and tested.

### 12.1 Latest verified checkpoint

**CI #404: SUCCESS** — https://github.com/Palivalu/NEXTSHOT/actions/runs/50402315171  
Commit: `3baab7d75cde68e09eec3fddedc27887128b0885`.

Passed: source archive integrity, migration, content/offline-media validation, web build, Playwright UI tests, Capacitor sync and Android identity, book-backup migration test, APK build, APK identity/package checks, artifact upload.

APK artifact: `NEXTSHOT-1.2.2-APK` (debug build), artifact ID `17274055218`, 15,287,823 bytes, SHA-256 `5aed6734bdeb763715ad9915f4d56df435a0ea240c85c4c51cbe33d00dbbad93`. Download from the Actions run above. GitHub expiry: 17 January 2027.

**Important:** this is a CI-built debug APK, not a signed production release. Automated success is not proof of physical-device operation or airplane-mode acceptance. Next gate: install this exact APK on real Android hardware.

### 12.2 Future feature register

**Learning / student**
- Continue/resume the last lesson, chapter, analysis or activity.
- Personal learning history and progress evidence.
- Quiz feedback that sends an incorrect answer to its explanation and source page.
- Explainable next-step recommendations based on prerequisites and learning gaps.
- Distraction-reduced reading/screening focus mode.
- Export personal notes, bookmarks and saved references.
- Student plus actions: note, bookmark, ask teacher, activity or project idea; keep the menu small and useful.
- Optional screening/reflection journal linked to a film and analysis task.

**Books / reference / search**
- Better navigation and continuity across volumes, chapters and content blocks.
- Cross-links between glossary, books, checklists, examples, lessons and exercises.
- Search Albanian and English together, including technical terms and synonyms.
- Complete SQ/EN/MK interface strings; eliminate mixed-language screens after language switching.
- Keep Albanian as the canonical learning corpus until reviewed translations exist.
- Versioned editorial/translation workflow with source attribution and reviewer status.
- Keep authored book content distinct from editorial notes, sample graphs and official curricula.

**Film and theatre analysis**
- Film Analysis workflow: film/source, viewing notes, sequence/shot observations, formal analysis, interpretation, evidence, draft, submission and feedback.
- Separate Theatre Analysis workflow: performance context, staging, space, mise-en-scène, acting, dramaturgy, sound/light, observation and critical response.
- Templates, rubrics, source links and teacher feedback.
- Separate teacher-only assessment notes from student-visible feedback. Do not turn either workspace into a generic essay editor.

**Studio / production**
- Full project lifecycle: development, pre-production, production, post-production and delivery.
- Practical documents: screenplay, treatment, shot list, storyboard references, call sheets, production and post-production notes.
- Link projects to lessons, books, analysis, programme outcomes and assessment evidence.
- Templates for directing, theatre, screenwriting, cinematography, editing, acting, sound and production.
- Project attachments and robust offline backup after storage/quota tests.
- Preserve existing JSON import/export, adding version migration and conflict handling before expanding it.

**Cinema Feed / conversation**
- Curated source-grounded feed: concepts, reading prompts, screenings, course notices and permitted student work; not an unmoderated social feed.
- Conversation answers link back to the exact source/book/page/activity.
- Clearly distinguish current local retrieval from any future generative AI.
- Keep top navigation and role-aware bottom plus actions; remove duplicate navigation that confuses users.

**Academic / faculty**
- Complete all seven programme spaces from current approved faculty documents.
- Keep Film Analysis and Theatre Analysis separate.
- Build syllabi, outcomes, ECTS, methods, assessments, practice and literature from approved sources only.
- Distinguish faculty-only material from student-visible material.
- Add accreditation evidence/comparison only with verified sources and permissions.

**Institutional / future AI**
- Secure accounts, server-side roles, faculty/course/cohort/enrollment management.
- Teacher publishing, assignments, submissions, assessment, feedback and audit trail.
- Cross-device sync, conflict resolution, retention and recovery.
- Future AI assistant grounded in approved NEXTSHOT material, with citations, source permissions, uncertainty handling and teacher controls. Current local retrieval is not a generative AI tutor.

### 12.3 Ordered work plan — easiest to hardest

**Phase 1 — quick cleanup**
1. Verify latest development HEAD and preserve CI #404 as the green baseline.
2. Audit visible branding and remove leftover user-facing legacy/ChatGPT wording; preserve compatibility paths, IDs and storage keys.
3. Search live code for stale names such as `chatgpt-shell`, `learning-graph-demo` and old backup labels; fix live references, not historical records.
4. Audit professor-only mutation guards for book/chapter/block edits, publishing, imports and backup actions; add tests proving student mode cannot perform them.
5. Remove duplicate/confusing navigation and test every menu/plus destination.
6. Correct copy that could imply secure login, complete translation, accreditation or generative AI when not true.

**Phase 2 — small features**
7. Export notes, bookmarks and saved references.
8. Improve resume/continue-learning.
9. Add source-linked wrong-answer explanations.
10. Improve SQ/EN search and synonyms; test language switching.
11. Add reading/screening focus mode.
12. Improve Cinema Feed context and source return links.
13. Complete SQ/EN/MK UI string coverage.

**Phase 3 — reliability and offline**
14. Install the exact CI #404 APK on physical Android hardware.
15. Test fresh-install and cached airplane mode for books, glossary, images and local workflows.
16. Test Android back, keyboard, safe areas, orientation, text scaling, accessibility and touch targets.
17. Test low storage, large media, interrupted imports and recovery after forced app termination.
18. Prove real-data app backup and separate book/media backup round-trips without cross-deleting data.
19. Check large media import for base64 memory spikes and OOM risk.
20. Audit every user/imported HTML rendering boundary for sanitization; test script, event-handler and unsafe URL payloads.
21. Verify service-worker update, cache invalidation and precache behavior on device.

**Phase 4 — corpus and academic**
22. Complete German↔Albanian page and illustration mapping.
23. Complete media rights/credits review; do not package German-only or third-party media without redistribution permission.
24. Finish human editorial review of flagged Albanian entries.
25. Revalidate corpus counts, links and packaged media.
26. Complete Film Analysis and Theatre Analysis teaching/assessment workflows.
27. Populate seven programmes from current approved faculty sources; verify ECTS/accreditation before publication.
28. Finish Book I editorially and develop later volumes as authored/reviewed content, not empty placeholders.

**Phase 5 — Studio**
29. Complete practical Studio lifecycle and templates.
30. Link projects, analysis, lessons, evidence and programme outcomes.
31. Add attachments and extended offline project backup after storage/migration tests.

**Phase 6 — legal and production**
32. Prepare rights/provenance memo for the legacy corpus and third-party works/illustrations, including Filmsprache / Close-Up / AMMMa references; classify redistribution, citation-only and excluded material.
33. Publish an accurate Privacy Policy and complete Android Play Data safety disclosures based on actual data flows.
34. Review local data, exports, logs, analytics, permissions and future cloud services for privacy/security.
35. Verify Android target SDK, Play requirements and dependency advisories at release time.
36. Create signed production build, test upgrade path, release notes, screenshots and truthful store listing.

**Phase 7 — institutional future**
37. Design secure identity, institutional roles, classes, cohorts and enrollment.
38. Implement server-side publishing, assignments, submissions, assessment, feedback and audit trails.
39. Implement permission-aware sync, conflict resolution, retention and disaster recovery.
40. Introduce source-grounded generative AI only after source permissions, privacy, citations and teacher/student boundaries are enforced.

### 12.4 Release gates

- **A — automated build:** CI, content/media validators, browser UI suite, Android identity and packaged assets. **PASSED — run #404.**
- **B — device acceptance:** exact APK installed; navigation, roles, backup, storage, Android behavior and airplane mode tested. **OPEN.**
- **C — content/academic/legal:** corpus, rights, programme sources, privacy and public disclosures verified. **OPEN.**
- **D — production:** signed build, upgrade test, target SDK/store compliance and final QA. **OPEN.**

### 12.5 Backlog maintenance

Keep this in this master handover only. When an item is completed, update the relevant existing section and cite the commit/test/device evidence. Do not mark mockups or local prototypes as complete. Do not delete difficult items; defer them with a reason. Preserve legacy sources and identifiers until a tested migration proves they are unnecessary.


### 12.6 Additional ideas captured from the independent fourth-team review

These are useful additions to the product backlog. They are not release blockers unless explicitly moved into the v1 acceptance list.

**Near-term student/reference enhancements**
- **Copy definition with citation:** copy a glossary definition together with its source/reference line, formatted for use in student essays and research notes.
- **Resume last position:** remember the last opened glossary term, checklist, book chapter and reading position, with a clear “continue” action.
- **Quiz-to-glossary:** every incorrect quiz response should offer a direct link to the relevant term or explanation.
- **Screening/focus mode:** larger readable text, reduced distractions, checklist-first controls and a clear way to return to the lesson.
- **Bilingual search:** search Albanian definitions and English technical terms together without pretending the whole corpus is translated.
- **Side-by-side term comparison:** compare two related concepts and show their sources and distinctions.
- **Professor weekly pack export:** let a professor package selected readings, terms, checklists and activities as a compact offline teaching pack. Keep this local/export-based until secure class distribution exists.

**Medium-term optional enhancements**
- Share a glossary term as a clean image/card, with source attribution and NEXTSHOT branding.
- Spaced review of bookmarked terms only; no streak pressure, guilt mechanics or manipulative notifications.
- Optional personal field “I saw this in film …” attached to a term, stored locally unless the user explicitly exports it.
- Tablet two-pane layout for reading/reference on one side and notes or analysis on the other.

**Explicitly out of scope**
- Director viewfinder, depth-of-field calculator, sun tracker and similar utility clones; these are separate products, not the core NEXTSHOT learning/reference platform.
- A social network feed that requires always-online operation.
- Duolingo-style streak pressure, hearts, guilt loops or dark-pattern notifications.
- Unsourced/fabricated AI explanations.
- Unsupported accreditation or ECTS claims.

### 12.7 Corrected immediate sequence after CI #404

The earlier Phase 1–3 grouping above is a broad backlog, not permission to delay device acceptance behind optional UI features. Because CI #404 is now green, the actual next sequence is:

1. **Device smoke first:** install the exact CI #404 APK; check online and airplane-mode journeys for a glossary term, image, checklist, local note and Cinema Feed item.
2. **Role safety:** verify student mode cannot create/edit/publish/import professor content; verify local professor mode and its limitations.
3. **Backup safety:** export and import one representative book backup and one app-data backup; confirm existing books/media and other data are preserved as documented.
4. **Honesty and naming pass:** confirm NEXTSHOT branding, new backup filenames, About/privacy copy, source attribution and no false AI/accreditation/security claims.
5. **Small UX wins:** copy definition + citation, export notes/bookmarks, resume last position, quiz-to-term links, bilingual search and focus mode.
6. **Hardening:** large-media/low-memory tests, interrupted import, HTML sanitization, accessibility, safe areas, keyboard/back/orientation and service-worker update behavior.
7. **Content and academic work:** German–Albanian gap/media map, rights and editorial review, then verified academic programme and analysis content.
8. **Studio completion:** practical lifecycle, documents, templates and programme/learning links.
9. **Public/institutional readiness:** privacy policy, Play disclosures, signing/target SDK/store checks, then secure accounts, cohorts, assignments, sync and any explicitly scoped source-grounded AI.

This corrected sequence is authoritative for the next work session. CI #404 is the completed Phase 0; do not spend more time re-solving it unless a later commit breaks the green baseline.

### 12.8 Minimum “it works” acceptance checklist

Do not call the app release-candidate ready until all of these are evidenced:

- [x] CI green on a known SHA (run #404, commit `3baab7d75cde68e09eec3fddedc27887128b0885`).
- [x] Debug APK built and identity/package assets verified in CI.
- [ ] Exact APK installs and opens on physical Android hardware.
- [ ] Online and airplane-mode journey works for a glossary term, required media/image, checklist and local note.
- [ ] Student is blocked from professor-only write/publish/import actions.
- [ ] One app-data backup and one books/media backup round-trip without data loss.
- [x] User-facing app branding is NEXTSHOT; legacy Android application ID is retained for upgrade continuity.
- [x] About page describes local data and the educational/reference scope honestly.
- [x] No unsupported accreditation or secure institutional-login claims in the product copy reviewed so far.
- [ ] Final user-facing copy and store listing pass, including a fresh scan for obsolete ChatGPT branding.

A checked CI item means only the automated CI assertion passed. It does not substitute for physical-device evidence.


---

## 13. Core Android interaction correction — 18 December 2026

### 13.1 Implementation and merge

The independent APK review identified a critical usability risk: normal Android Back navigation was not explicitly handled for transient overlays, and custom programme/analysis destinations were not consistently represented in browser history.

Implemented on `fix/android-back-image-viewer`, reviewed through PR #2 and squash-merged into `development`.

- PR: https://github.com/Palivalu/NEXTSHOT/pull/2
- Merge commit: `8d7da44abbd771a43e8176988e908939594d8838`
- No changes to `main`.

### 13.2 Back navigation contract

The Android App plugin is now included (`@capacitor/app` 8.1.2). The intended priority is:

1. Close full-screen image viewer.
2. Close modal; if the form has unsaved edits, ask before discarding.
3. Close Cinema Feed sheet.
4. Close professor/student plus sheet.
5. Close drawer.
6. Close overflow menu.
7. Return one logical step in page history.
8. At Home, minimize the app instead of force-exiting it.

Custom history is included for Programmes, Programme Detail, Film/Theatre Analysis and Student Documents. Android's native input method remains responsible for dismissing the keyboard before the app receives Back; do not blur a still-focused input as a substitute for knowing whether the keyboard is visible.

### 13.3 Image viewer

Educational images in the main document, book/reader content, and Cinema Feed source stills can open in a full-screen viewer.

- Pinch zoom from 1× to 4×.
- Pan while zoomed.
- Double-tap to zoom to 2× at the tapped point; double-tap again to return to fit.
- Swipe down to dismiss at fit size.
- Android Back and Escape close the viewer.
- Caption and available source credit are retained.
- Focus returns to the originating image control.
- Reader A− / A+ remains text-size control only; the previous reader gesture that scaled the whole document was removed.

### 13.4 Automated validation

PR validation run #50408050474 passed:

- Node dependency installation and web validation.
- Playwright browser UI tests, including modal discard confirmation, overlay Back priority, custom page history, image pinch/pan/double-tap/swipe and Cinema Feed image opening.
- Capacitor Android sync and identity checks.
- Non-destructive book backup migration test.
- Android APK build and packaged asset verification.
- Artifact upload.

APK artifact from the successful PR build:
- Name: `NEXTSHOT-1.2.2-APK`
- Artifact ID: `17275389767`
- Size: 15,287,826 bytes
- SHA-256: `47d9cbfeb902bef9e8bc3825853d3ac382bff8db1c126f599aca9a2d7e87fa2c`
- Run: https://github.com/Palivalu/NEXTSHOT/actions/runs/50408050474
- Artifact expiry: 17 January 2027.

This is a CI-built debug APK, not the signed production release. The PR build tree is identical to the squash-merged source tree. A post-merge `development` build is also running; use its artifact as the preferred canonical test package when available.

### 13.5 Physical-device acceptance remains open

Automated browser tests do not prove Android hardware behaviour. On a clean test device, test both Android gesture navigation and three-button navigation:

- Drawer, plus sheet, overflow, Cinema Feed sheet and modal: one Back closes only the topmost layer.
- Dirty modal: Back asks before discarding; cancel leaves edits intact.
- Reader, glossary, books, Programmes, Programme Detail, Analysis and Student Documents: Back returns exactly one step.
- Home: Back backgrounds/minimizes the app; reopening restores it.
- Keyboard: Android IME dismisses first; next Back navigates.
- Image viewer from a glossary/article image, book image and Cinema Feed still: pinch, pan, double-tap, swipe down, Back, caption/credit and focus restoration.
- Verify text A− / A+ changes text without changing image scale.
- Verify feed vertical scrolling still works and does not open the viewer accidentally.
- Verify all of the above offline where the content is local.

Do not uninstall the existing user installation to install a debug APK until the required app-data and separate books/media backups have been exported and verified. Debug signing may differ between CI runs. Prefer a clean test device for this QA pass. Physical-device results are still NOT TESTED until evidence is returned.

### 13.6 Release status after this correction

- [x] Browser UI automation passed on PR #2.
- [x] Capacitor Android sync/identity passed.
- [x] Backup migration test passed.
- [x] Debug APK built and packaged assets verified.
- [ ] Physical Android hardware Back and image gesture testing.
- [ ] Full offline, role-separation, data restore and deep regression testing.
- [ ] Production signing and signed AAB.

Current status: suitable for the next internal QA cycle; not approved for public release.

---

## 14. Product feature decisions — prioritized beyond basic reliability

Do not add features just because they are fashionable. The following backlog is ranked by NEXTSHOT's film-education and professional-reference purpose. Implement only after the core interaction and offline acceptance gates are stable.

### Priority 1 — Everyday reference quality

1. Resume exact reading position in books, glossary pages and checklists.
2. Copy a definition with a proper source citation and bibliographic metadata.
3. Search across Albanian, English and Macedonian equivalents, synonyms and aliases.
4. Compare two related terms side by side, with distinctions and source references.
5. Link quizzes and exercises back to the exact glossary terms and book sections they test.

### Priority 2 — Film-specific learning tools

6. Frame annotation: place markers, arrows and notes on a still/diagram; keep the original image and source credit intact.
7. Shot-by-shot analysis timeline: timecode, shot size, angle, camera movement, duration, action, lighting, sound and edit.
8. Side-by-side frame/shot comparison with synchronized notes and source attribution.
9. Theatre blocking map: stage space, actor positions, movement paths and cues.

These are stronger differentiators than generic calculators because they directly support film and theatre directing, analysis and teaching.

### Priority 3 — Student and professor workflows

10. Student learning portfolio: analyses, exercises, projects and teacher feedback, exportable as a reviewed portfolio.
11. Professor weekly teaching pack: selected readings, terms, checklists, exercises and references in one offline package.
12. Spaced review of saved terms without streak pressure or guilt mechanics.
13. Personal observation note — “I saw this in a film” — linked to a term, frame or analysis.
14. Offline content-pack update manager with storage estimate, version, rights and integrity checks.

### Priority 4 — Device and sharing polish

15. Tablet two-pane reading/reference layout.
16. Share a term as a clean image/card with source attribution.
17. Continue improving screen-reader labels, captions/transcripts, contrast, dynamic text and minimum 48dp touch targets.

### Keep out of scope for now

- Director viewfinder, depth-of-field calculator and sun tracker.
- Always-online social feed.
- Duolingo-style streaks or pressure-based gamification.
- Unsourced generative AI answers presented as educational authority.
- Generic features that do not improve film learning, analysis, teaching or professional practice.

### Execution rule

Do not start Priority 1 until the physical-device Back/image viewer smoke test passes. Then implement one small, testable feature slice at a time, with source/rights metadata, offline behaviour, student/professor permissions and automated regression coverage.


---

## 15. Authoritative continuation checkpoint — 19 December 2026

**This section is the single active handover.** It supersedes earlier “next step”, phase-zero, and active acceptance lists in Sections 12–14 where they repeat work already completed. Earlier sections remain as implementation history and technical detail; they are not instructions to restart or repeat audits.

### Current repository/build baseline

- Working branch: `development`.
- Current source checkpoint before this handover update: `67a62ee3c05fe72831c1913e4faf16fd8688a8c0`.
- Latest full development CI at that checkpoint: **run #434 / 50408922550 — SUCCESS**.
- Run URL: https://github.com/Palivalu/NEXTSHOT/actions/runs/50408922550
- All 20 workflow steps completed successfully, including source archive reconstruction/integrity, migration, content/offline-media validation, web build, Playwright UI tests, Capacitor Android sync/identity, book-backup migration test, Android APK build, packaged-asset verification and artifact upload.
- Canonical internal QA APK from this development run: artifact `17275879227`, `NEXTSHOT-1.2.2-APK`, 15,297,670 bytes, SHA-256 `5483c28c535e2f35131592b69c61992e73be020c95b0519fc995bad2d743e9d6`.
- Matching source package: artifact `17276301870`, `NEXTSHOT-application-source`, SHA-256 `15f7073fb0dd2fd452c4c75aec8e804a8b8045520583e49198a41ea7312a4848`.
- Both artifacts expire 17 January 2027. Download page: https://github.com/Palivalu/NEXTSHOT/actions/runs/50408922550
- Earlier PR build #50408050474 is superseded by this successful development build. The cancelled run #50408517919 is not a failure to fix; it was superseded by #50408922550.

### Completed — do not repeat unless a later change breaks it

- [x] NEXTSHOT identity, package naming, backup naming and About/trust information updated; legacy Android application ID retained for continuity.
- [x] Obsolete ChatGPT shell filenames/references and old demo filename removed/replaced; current shell is named as NEXTSHOT workspace shell.
- [x] Offline precache manifest and CI completeness validation integrated.
- [x] Playwright browser UI tests integrated into CI.
- [x] German–Albanian editorial comparison completed for the reviewed corpus; 9 glossary corrections and category-label review merged. Rights-restricted German-only media was not imported.
- [x] Additional reviewed glossary corrections (catchlight, location, hue, storyboards) committed.
- [x] Book import crash recovery made idempotent and tested.
- [x] App-data backup scope made explicit; book/media backup remains separate; migration test passes.
- [x] Studio project JSON export/import and round-trip browser tests implemented.
- [x] Learning graph and local editorial publishing foundations implemented; retrieval remains source-grounded, not generative AI.
- [x] Film Directing, Theatre Directing, Screenwriting/Dramaturgy, Cinematography, Editing, Acting and Production programme spaces are present; Film and Theatre Analysis remain separate.
- [x] NEXTSHOT conversation-first shell, feed, navigation, local role-aware actions and local reference workflows are integrated.
- [x] Android Back priority stack, logical route history, unsaved-form confirmation and full-screen image viewer implemented and merged in PR #2.
- [x] Automated regression and Android packaging pipeline passed on latest development run #434.

### Remaining work — only these are active gates

**A. Physical Android acceptance (one focused pass, not repeated CI audits)**
- [ ] Install the exact APK from run #434 on a test Android device.
- [ ] Test Back with gesture navigation and three-button navigation: overlays, dirty modal, page history, Home minimize/reopen and keyboard dismissal.
- [ ] Test image viewer from glossary/article, book and Cinema Feed: pinch, pan, double-tap, swipe-down, Back, caption/credit and return focus.
- [ ] Test a representative offline journey: glossary term, local image/media, checklist, note and feed item.

**B. Data and permissions**
- [ ] Verify student mode cannot perform professor-only create/edit/publish/import actions.
- [ ] Perform one real-device app-data backup/restore round-trip.
- [ ] Perform one separate books/media backup/restore round-trip; verify files and metadata, not merely that the import reports success.

**C. Content and academic accuracy**
- [ ] Complete content/media gap and rights review for the remaining German source material; do not import unlicensed assets.
- [ ] Verify current approved source documents before labelling programme curricula, ECTS or accreditation as official. Keep unverified sections clearly marked as working/reference material.
- [ ] Complete the outstanding SQ/EN/MK interface string coverage and test language switching; do not claim the full corpus is translated.

**D. Release engineering**
- [ ] Complete accessibility, low-memory/large-media, interrupted-import and service-worker update checks.
- [ ] Reconcile the four known main-only commits with development before promotion; preserve their useful changes and do not force-push or erase history.
- [ ] Produce production signing credentials/AAB and complete current Play Store policy, target SDK, privacy and data-safety disclosures.
- [ ] Promote to main only after gates A–D pass and the release candidate is approved.

### Working rule from this checkpoint

1. Treat every checked item above as completed baseline. Do not re-audit or re-implement it without a concrete regression or new evidence.
2. Use run #434 and its APK as the current internal QA baseline. A later source change requires its own CI result; unchanged work does not require another build.
3. Record new work in this handover by changing the relevant checkbox/status here. Do not create parallel handover, session-plan or “remaining steps” documents.
4. Do not delete Git commit history or old release evidence to make the log look shorter. Preserve the audit trail; this document is the concise current status.
5. Do not restart from the source archive. Continue from the existing `development` branch and the completed baseline above.

**Release status:** substantial implementation progress; internal QA baseline built and CI-green; physical-device acceptance and release gates remain open. Not yet a signed public release.


---

## 16. Authorship, intellectual property and privacy/legal readiness — 19 December 2026

This section records a source inspection, not a legal certification.

### 16.1 NEXTSHOT identity and legacy identifiers

- The user-facing app title, web manifest name, page title and npm package name are NEXTSHOT.
- The current Capacitor Android application ID remains `mk.gjuha.filmike`. This is an internal Android package identifier retained deliberately for installation/update continuity; it is not the displayed product name. Changing it would create a separate Android app identity and could prevent existing installations from updating in place.
- `Gjuha Filmike` remains visible intentionally as the title of the founding reference collection. The old `legacy/` content directory, original source archive, local storage keys and IndexedDB database names are retained for data/content compatibility. They are not claims that NEXTSHOT is still branded as Gjuha Filmike.
- Old backup format strings remain accepted only for backward-compatible import. New exports use NEXTSHOT names and formats.
- No ChatGPT/OpenAI branding is present in the inspected current `index.html`, manifest, About page, package metadata or current shell filenames. This is a targeted inspection, not yet a complete binary/string scan of every bundled legacy page and asset.

### 16.2 Authorship and inspiration — essential distinction

The NEXTSHOT platform's own product direction, structure, interface implementation and new project work should be credited to its actual creators. Using familiar interaction conventions or being inspired by general ideas is not, by itself, the same as copying protected source code, artwork, text or branding.

However, the founding `Gjuha Filmike` reference corpus is not represented in the repository as wholly original NEXTSHOT-authored text or imagery. The retained source-credit page explicitly identifies the source book as `Filmsprache von A bis Z`, publisher Schöningh / Westermann, and names its authors and image contributors. The repository also retains the source publisher's cover images, image credits and a legacy open-source licence notice. German-source comparison and editorial corrections do not transfer ownership of the underlying source work or its illustrations.

Therefore:
- Do not describe every glossary definition, source illustration, cover or inherited interactive component as newly authored by NEXTSHOT.
- Do not remove attribution or third-party licence notices to make the product appear wholly original.
- Treat the NEXTSHOT platform implementation, original new material, editorial additions, adapted/translated source material, third-party media and open-source components as separate rights categories.
- Before public distribution, document the actual permission/licence basis for reproducing the source book's text, cover art and credited images in an app. Attribution alone is not a distribution licence.
- Keep an asset/content rights register with owner, creator, source, licence/permission, allowed uses, attribution wording and evidence. If permission cannot be established for an item, replace it with original or properly licensed material, or omit it from the public build.
- Preserve notices for jQuery, jQuery UI, jQuery clueTip, Touch Punch and all other third-party software actually shipped. Generate and review a complete dependency/software bill of materials for the final APK/AAB, including transitive dependencies and their licences.

The North Macedonia Copyright and Related Rights Law treats individual written, software, photographic and audiovisual works as protected subject matter; ideas and methods alone are not protected in the same way as their concrete expression. See WIPO Lex's text of the law, including Articles 12, 16–18 and 21–26: https://www.wipo.int/wipolex/en/text/437390. This is a general legal framework, not a conclusion about any specific asset's ownership or licence.

### 16.3 Privacy and security findings from inspected source

- The inspected app data layer stores user state in browser localStorage and IndexedDB on the device.
- The inspected `app.js` loads its JSON catalogues using relative local paths; no analytics, Firebase, Supabase, Sentry, OpenAI API or remote user-data endpoint was identified in that file during this targeted review.
- App data and book/media backups are user-triggered exports and may contain personal notes or project information.
- The professor/admin mode and PIN are local controls only. They are not secure authentication, encryption, institutional access control or protection suitable for confidential student records.
- The About page already discloses local storage, backup sensitivity, local professor-mode limitations, third-party rights and the non-accredited status of programme placeholders.
- The inspected About page is not yet a complete standalone privacy policy: it does not identify the legal data controller/contact, map every data category and purpose, set retention/deletion rules, explain data-subject rights and complaint routes, or describe any third-party SDK/hosting/store processing.
- No publicly hosted, app-specific privacy-policy URL was verified in this inspection. The current About page alone is not sufficient evidence of Google Play privacy-policy compliance.
- A complete network/SDK/Android-permission review remains necessary for the final packaged build; the targeted app.js inspection must not be described as a full security audit.

### 16.4 Legal/privacy work still required before public release

- [ ] Establish who is the data controller for each deployment: independent app publisher, faculty/university, or another legal entity; document any processor relationships.
- [ ] Map all data flows, including Android permissions, device identifiers, diagnostics/crash reporting, embedded media, external links, hosting, Play services and any future sync.
- [ ] Prepare a complete privacy policy in the app and at a stable public HTTPS URL; identify controller/contact, data categories, purposes/legal bases, recipients/transfers, retention/deletion, user rights and complaint contact.
- [ ] Complete Google Play Data safety declarations consistently with actual app behaviour, SDKs and the privacy policy. Google Play requires an in-app and public privacy policy even where the app claims not to access personal/sensitive data: https://support.google.com/googleplay/android-developer/answer/9859455 and https://support.google.com/googleplay/android-developer/answer/10787469.
- [ ] Review the North Macedonia Law on Personal Data Protection (Official Gazette 42/20, amended 294/21) against the actual deployment and controller role; the AZLP lists the law and provides controller guidance: https://azlp.mk/en/pdpa/regulations-and-documents/laws/ and https://azlp.mk/en/controllers/frequently-asked-questions-and-answers/.
- [ ] If used by a faculty with student records, establish institutional controller/processor responsibilities, lawful basis, access controls, retention, deletion, security and any required agreements before storing grades, assessments or identifiable student work.
- [ ] Complete the source-text, cover-art, image/video and software licence register; resolve permissions before commercial/public distribution.
- [ ] Complete final APK/AAB string, metadata, package, permission, network and dependency licence scans.

**Historical conclusion (updated by the current operating status above):** NEXTSHOT's visible product identity is updated and the inspected local data architecture is privacy-minimising by design, but it is not accurate to call the app legally certified, fully privacy-compliant or free of all third-party rights obligations. The correct approach is to assert authorship of the work actually created by the NEXTSHOT team, preserve lawful source credits, and clear every inherited asset and dependency before public release.


---

## 17. Product identity and privacy implementation — 19 December 2026

A dedicated implementation branch legal/product-identity-privacy-v1 was created from development.

### Product identity
- Reframed the legacy application README as NEXTSHOT product documentation.
- Explicitly describes NEXTSHOT's original product direction, information architecture, interface/workflows and new software work without claiming inherited third-party material as original.
- Preserves the founding “Gjuha Filmike” collection as a source collection and retains author, publisher, image-credit and open-source license notices.
- Expanded the in-app About page to explain the product/source distinction and link to a separate privacy policy.

### Privacy notice
- Added www/privacy-policy.html as a standalone Albanian-language policy page and included it in the offline precache manifest.
- Covers controller identity, categories and purposes, local storage, legal basis, recipients/transfers, retention/deletion, data-subject rights, security, minors/education and change/contact procedures.
- Grounded the legal framework in North Macedonia's Law on Personal Data Protection (Official Gazette 42/2020 and amendments) and AZLP's official guidance on information rights and legal basis.
- The policy deliberately marks controller name, address and privacy contact as mandatory pre-publication fields. They must not be guessed. It also states the current local-only design and the limits of the code review.

### Important release gates
1. Confirm the real data controller for the intended distribution (individual operator, faculty, university or another legal entity) and provide its official address/contact.
2. Complete the full app/APK review: Android permissions, all bundled/transitive SDKs, hosting/store processing, external links, analytics/diagnostics and any network calls outside the inspected core JavaScript.
3. Verify data flows and retention on the actual release build; then complete the Google Play Data Safety form and publish the policy at a stable public HTTPS URL.
4. If used institutionally or with minors, approve controller/processor roles, lawful basis, notices, access controls, retention/deletion and any required agreements before entering student records.
5. Keep all third-party source and software notices; complete the content/media rights register before redistributing uncleared source material.

**Historical status:** the first draft was not merged. The current operator information and rights register are recorded at the top of this document. This remains no declaration of legal certification or final privacy compliance.


---

## 18. Historical legal implementation checkpoint — superseded by current operating status

User confirmed NEXTSHOT is operated privately, not as a faculty/university-controlled product. User also clarified “Gjuha Filmike” is Book I in the NEXTSHOT library, the first book entered into the platform, not the name or founding identity of the platform.

Changes prepared on legal/product-identity-privacy-v1:
- Reframed all product-facing descriptions accordingly: NEXTSHOT is the platform; Gjuha Filmike is Book I.
- The first privacy-policy draft described a private natural-person operator. This was subsequently corrected to identify the operator as PRIAM, Tetova, with the supplied contact email.
- Added a standalone rights-and-content-requests page with a good-faith notice process. It asks a claimant to identify themselves, the protected work/right, the exact material location, their authority and the accuracy of the notice.
- Procedure: review credible notices promptly; temporarily restrict access while checking where appropriate; remove or replace material without delay if authorization is absent or infringement is confirmed; keep only minimum evidence needed to handle the claim and protect legal rights.
- Clarifies educational intent and attribution are not substitutes for permission; no advance admission of infringement or waiver of legal rights.
- Linked the rights page from About and privacy notice and added it to offline precache.

Legal source reviewed: WIPO Lex consolidated copyright-law record for North Macedonia, including Articles 12, 14–18, 51, 160–168; and AZLP guidance on the information a controller must provide. The rights-notice workflow is a prudent operational policy, not a statutory safe harbour or guarantee against claims.

Still required before external release:
1. Insert operator's full legal name and a dedicated contact email; determine a lawful public correspondence address that protects personal home privacy while satisfying disclosure duties.
2. Complete full source/media rights register; obtain permissions/licences or remove uncleared material before distribution.
3. Verify complete APK, Android permissions, SDKs, store/hosting and network processing; publish stable public HTTPS policy and complete store declarations.
4. Have a North Macedonian IP/privacy lawyer review the final public terms and any institutional/minor use.

No home address or personal contact was invented. The PR remains a draft and is not merged.


## 19. Production branch policy and copyright clearance — 19 December 2026

- main is the production branch. It receives approved, reviewed and passing work; development remains the working branch.
- The legal implementation branch is being prepared for promotion to main through a main-targeted pull request. Do not merge the full product tree until its main-targeted CI passes and the diff is reviewed.
- PRIAM and Tetova are the operator/location details supplied for the product. Do not infer or invent a legal form or street address.
- Book I is Gjuha Filmike. The source attribution identifies Katharina Barkowsky, Kerstin Hüsemann, Johannes Rose and Olaf Schneider as authors, Schöningh Verlag as publisher, and additional language/illustration credits. It is not to be represented as wholly original NEXTSHOT content.
- The content-rights register documents the current evidence and explicitly marks complete Book I redistribution permission and all-media clearance as unresolved. This is a hard public-release blocker.
- Latest successful build run #440 is evidence for the source state at commit 3cebbae757abe1af9602d73c8295d7f003d7dda0 only. The subsequent legal and workflow edits require fresh CI.
