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
