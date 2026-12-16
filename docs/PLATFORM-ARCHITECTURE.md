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
