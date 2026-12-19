# NEXTSHOT — Master Handover

**Last verified:** 19 December 2026  
**Repository:** https://github.com/Palivalu/NEXTSHOT  
**Purpose:** This is the single current starting point for all NEXTSHOT work. The prior long-form handover, including the original 36-point roadmap and historical session notes, is preserved at [docs/archive/NEXTSHOT-HANDOVER-HISTORY-2026-12-19.md](archive/NEXTSHOT-HANDOVER-HISTORY-2026-12-19.md). Historical statements in that archive are not current instructions.

---

## 1. Authoritative project and branch state

- **Product:** NEXTSHOT — FILM KNOWLEDGE. FOR LIFE.
- **Operator details supplied by the owner:** PRIAM, Tetova, North Macedonia; artidramatik@gmail.com. Do not invent a legal suffix or street address.
- **Production and active working branch:** `main`. Continue approved work directly on `main`; do not return to development-only workflows.
- **Latest tested application-code baseline:** `4ae2943efae9eb0ad70d05869db9211b1bad8552`. The later commits in this cleanup checkpoint only archive and rewrite handover documentation; use the live `main` branch page for the current HEAD.
- **`development`:** fast-forwarded to the exact `main` commit on 19 December 2026. It is dormant/compatibility-only, not the working branch.
- **Pull requests:** #1 German–Albanian editorial review, #2 Android Back/image viewer, and #3 platform/legal promotion are all closed as merged. Their approved work is represented on `main`.
- **Historical branches:** `content/de-sq-editorial-review`, `fix/android-back-image-viewer`, and `legal/product-identity-privacy-v1` are superseded by the merged work on `main`. `release/nextshot-rc1` is stale and must not be merged: its workflow and precache manifest still reference the removed ChatGPT shell prototype. Branch deletion was not available through the connected GitHub actions; no historical branch was force-rewritten or deleted.
- **Repository visibility:** public. No visibility change has been made.

## 2. Latest verified build

- **GitHub Actions:** [run #50418570311](https://github.com/Palivalu/NEXTSHOT/actions/runs/50418570311) — completed successfully on `main` at `4ae2943efae9eb0ad70d05869db9211b1bad8552`.
- Successful steps include source/archive reconstruction, content and offline checks, migration scripts, web build, Playwright UI tests, Android identity, backup migration, APK build, packaged web-asset comparison, APK permission audit, and both artifact uploads.
- **Android identity:** application ID `mk.gjuha.filmike` (retained for upgrade compatibility), versionName `1.2.2`, versionCode `4`.
- **APK:** debug build only; artifact ID `17280357117`, approximately 15.3 MB.  
- **Source archive artifact:** ID `17279634150`, approximately 92.1 MB. Both artifacts expire on 18 January 2027. Find them under the Actions run's Artifacts section.
- This is a successfully tested debug build, **not** a signed production release and not evidence of physical-device acceptance.

## 3. Product definition and agreed structure

NEXTSHOT is an offline-first film-education and lifelong professional reference platform. Gjuha Filmike is **Book I**, not the platform name.

- **Education:** programmes, courses, learning paths, lessons, activities, assignments, assessment and teacher feedback.
- **Pocket / Library:** canonical books, glossary, categories, checklists, examples, bookmarks, saved sources and notes.
- **Studio:** practical film/theatre workspaces, ideas, projects and professional tools.
- **Analysis:** Film Analysis and Theatre Analysis remain separate workspaces.
- **Academic programme spaces:** Film Directing, Theatre Directing, Screenwriting and Dramaturgy, Cinematography, Film Editing, Acting, and Production. Shells may be prepared before content is complete; never invent official course outcomes, ECTS or accreditation claims.
- **Interface:** NEXTSHOT-branded, conversation-first workspace shell; top navigation and role-aware bottom plus actions. Professor/admin actions include adding ideas/projects, books, Q&A, lessons and exercises. Student actions are personal learning/reference actions.
- **Role security:** local role selection/PIN is a prototype convenience, not secure institutional authentication.
- **AI boundary:** the familiar AI-style interface is present, but this offline build has no connected generative AI model. Search and retrieval are local/source-grounded.

Approved homepage sentence: **“Njohuri, mjete dhe metoda për të kuptuar, analizuar dhe realizuar filma.”**

Preserve the twelve-volume collection plan from the historical handover. A catalogue entry is not a claim that a volume is already authored.

## 4. Verified content and repository inventory

Latest main tree after the handover archive: **1,572 files** (1,612 tree entries including directories).

- 426 glossary entries.
- 35 checklists (18 Check and 17 MCheck).
- 11 supplementary classifications.
- 27 category nodes, 136 category placements and 113 unique linked pages.
- 998 packaged media assets; detailed inventory: [CONTENT-ASSET-INVENTORY.csv](CONTENT-ASSET-INVENTORY.csv).
- Rights findings and unresolved permissions: [CONTENT-RIGHTS-REGISTER.md](CONTENT-RIGHTS-REGISTER.md).
- German–Albanian editorial review and CSV are present on `main`. The UI regression test and workspace-shell/cinema-feed files from PR #2 are also present on `main`; their current blobs were checked against the merged feature branch.
- The original source ZIP is retained at `source-archives/Gjuha-Filmike-Final.zip` (about 11.8 MB) as a reproducible source archive. No `transfer-staging` directory is present. Do not remove the source archive, legacy source, rights/credit pages, offline media, migration scripts or tests as “leftovers”.
- The superseded `chatgpt-shell.js/css` prototype is removed from `main`; `workspace-shell.js/css` is the active shell.
- No generated APK, node_modules directory or Android build output is committed to the main tree; builds are stored as expiring Actions artifacts.

## 5. What is complete versus what is not

**Automated verification passed:** current source reconstruction, content counts, local precache path checks, migration tests, browser UI E2E, web build, Android debug build, package identity, packaged asset equality and permission allowlist.

**Implemented foundations, still requiring real-world acceptance:** local book editor/reader and publication states; structured content/media blocks; local learning graph and activities; programme spaces; separate analysis workspaces; professor/student quick actions; local Q&A source gate; Studio project workflows; local notes/documents; offline-first storage and backup/recovery protections.

**Not yet proven or complete:** complete Book I and embedded-media rights clearance; complete editorial/accessibility review; physical Android acceptance; real-device backup/restore and failure recovery; full dependency/SBOM/security review; secure institutional accounts and role enforcement; complete academic content and faculty/student visibility; fully integrated Studio and analysis workflows; signed production release and store/legal disclosures; generative AI backend.

## 6. Release blockers — do not describe the app as production-ready

1. **Copyright and media rights — hard blocker.** The repository does not contain complete written permission to redistribute all of Gjuha Filmike Book I or every embedded photograph, illustration, cover and video. Author/publisher attribution and educational purpose are not substitutes for permission. Obtain written permissions/licences or remove/replace uncleared material before public APK distribution.
2. **Public repository exposure.** The repository is currently public while Book I clearance is unresolved. Recommended immediate risk reduction: make the repository private until clearance is complete. This change has not been made; obtain the owner's explicit approval before changing visibility.
3. **Physical Android testing.** Test fresh install, upgrade from the existing package, airplane mode, Android Back/keyboard/gestures, image viewer, safe areas, accessibility, device rotation and real backup/restore.
4. **Security and dependency audit.** Produce a complete dependency inventory/SBOM and review transitive packages, SDK behaviour, network access, data storage, retention and deletion. The inspected core scripts are not a full packaged-app security audit.
5. **Institutional access.** Replace the local role/PIN prototype before storing real student records or operating classes, submissions, assessment and teacher oversight across devices.
6. **Privacy and distribution.** Publish the privacy policy at a stable HTTPS URL, verify actual release-build data flows, complete Google Play Data Safety/store declarations, and obtain qualified local legal review.
7. **Production signing.** Create and securely retain the production signing key, define release versioning, and build/test a signed release only after the above gates pass.

## 7. Next real work — ordered execution

### P0 — protect content and establish rights
- Decide whether to make the public repository private while rights are unresolved.
- Contact the Book I authors/publisher and relevant image/video rights holders; obtain written scope, territory, duration and distribution permissions.
- If permission is unavailable, create a removal/replacement plan for every uncleared text/media item while preserving lawful attribution and the platform's original work.
- Update the rights register with evidence and decision dates. Do not claim clearance until evidence is recorded.

### P1 — real-device acceptance and data safety
- Install the latest debug APK on physical Android devices; test fresh install and upgrade without losing existing local data.
- Exercise offline reading/search/media, Android Back, keyboard, image viewer, safe areas, accessibility and language switching.
- Test book backup separately from general app-data backup; test restore, interrupted restore, low-storage/quota failure and app restart. Verify that student notes/projects and book media are not lost or silently overwritten.

### P2 — technical release assurance
- Complete dependency/SBOM and packaged APK security/privacy audit.
- Verify all permissions, SDKs, network calls, storage and data-retention behaviour on the actual release build.
- Add/enable branch rules that prevent force-push and deletion of `main`, while preserving the agreed direct-to-main workflow if desired.
- CI now runs only for pushes to `main` and pull requests targeting `main`; the obsolete development auto-commit/import path and transfer-staging trigger were removed. The workflow uses a read-only repository token, a per-ref concurrency group, and reconstructs from the retained hash-verified source ZIP if the imported app tree is missing.
- Keep CI green on every main change. The current main branch is not protected by a GitHub branch-protection rule.

### P3 — finish the educational product
- Continue the German-to-Albanian source map and content parity review; keep the German source as a comparison reference, not an automatic import source.
- Complete the seven programme spaces from verified faculty documents, including Film Directing and Theatre Directing. Maintain faculty-only versus student-visible distinctions.
- Complete Film Analysis and Theatre Analysis as distinct workflows.
- Continue Book I editorial review; develop later volumes as real authored/reviewed content, not empty catalogue shells.
- Complete media alt text, captions, credits, rights fields and accessibility.
- Connect Studio projects and learning activities to canonical book sources and programme competencies.
- Preserve the original 36-point roadmap in the archived handover; update its completion status rather than restarting it or losing items.

### P4 — institutional and AI services
- Design secure server-side identity, teacher/student roles, classes, enrolment, submissions, assessment, audit trail, sync and retention before institutional deployment.
- Treat generative AI as a later, separately scoped service: source-grounded retrieval, citations to the canonical library, teacher controls, student permissions, privacy and cost limits. Do not imply the current offline app already has an AI tutor.

### P5 — signed release and deployment
- Only after rights, physical-device, security, privacy, academic and accessibility gates pass: publish the HTTPS policy, complete store declarations, sign the APK, test upgrade path, and prepare release notes/distribution.

## 8. Repository working rules

- Work on **`main`**. It is the single source of truth.
- Keep commits small and descriptive. Run the relevant tests and wait for the main Actions run to finish successfully.
- Do not force-push, rewrite history, or merge the stale `release/nextshot-rc1` branch.
- Do not create another development stage or parallel branch unless a genuinely risky isolated change requires it.
- Do not delete source archives, legacy content, media, author/publisher credits, rights records, migration scripts, tests or the archived roadmap merely to reduce file count.
- Keep this handover current after material changes: update the main commit, CI run, artifact/release status, completed work, blockers and next actions.
- The prior handover and original 36-point plan are preserved in [the dated archive](archive/NEXTSHOT-HANDOVER-HISTORY-2026-12-19.md). This current document is authoritative.

---

**Current decision:** continue NEXTSHOT development and consolidation directly on `main`. Automated CI is green. Public production distribution remains blocked primarily by Book I/media rights clearance and the remaining device, security, privacy and signed-release gates.
