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
