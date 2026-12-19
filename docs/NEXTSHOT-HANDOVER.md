# NEXTSHOT — Master Handover and 1.0 Execution Record

**Last updated:** 19 December 2026  
**Repository:** https://github.com/Palivalu/NEXTSHOT  
**Authoritative branch:** `main`  
**Product:** NEXTSHOT — FILM KNOWLEDGE. FOR LIFE.  
**Purpose:** This is the single authoritative handover for every future NEXTSHOT session. Read this document before making changes. Do not create parallel roadmaps, competing checkpoints or a new development branch by default.

The original 36-point roadmap and the earlier detailed session history are preserved in [the historical archive](archive/NEXTSHOT-HANDOVER-HISTORY-2026-12-19.md). That archive is evidence of decisions and past work, not the current operating instruction. This document supersedes contradictory historical branch instructions.

---

## 1. Current repository state — source of truth

- **Main is the only active working base.** All approved code, UI, content, tests, documentation, cleanup and release preparation are committed directly to `main`.
- **Latest main commit before this handover update:** `64abf6a7386138e7a877a638c9e7985116ac7d48` (root/app documentation, NEXTSHOT/Book I UI wording, and matching UI regression assertion). This handover update will itself create the next main commit; use the live GitHub main page for the resulting HEAD.
- **Latest previously verified main CI:** run [#50419380047](https://github.com/Palivalu/NEXTSHOT/actions/runs/50419380047), successful on `70d1d78ea9d7dc7b72a8e0cceae7e9009b1de5ec`. The first UI wording change triggered run [#50420379114](https://github.com/Palivalu/NEXTSHOT/actions/runs/50420379114), which correctly caught a stale regression-test assertion expecting the old “KOLEKSIONI THEMELUES” label. The UI assertion was updated in commit `64abf6a7386138e7a877a638c9e7985116ac7d48` to require “LIBRI I · BIBLIOTEKA NEXTSHOT”. The complete CI run [#50420547628](https://github.com/Palivalu/NEXTSHOT/actions/runs/50420547628) completed successfully on `7ac6d3b673a429041f1c8fe86d04a572d6b9be1d`, including UI tests, Android APK build, APK identity/web-asset verification and packaged-permission audit.
- **Pull requests:** no open PRs were returned by the repository search on 19 December 2026. Earlier PRs #1 (German–Albanian editorial review), #2 (Android Back/image viewer) and #3 (product identity/privacy) are merged into main.
- **Working branch policy:** do not resume work on `development`; it is dormant/compatibility-only. Do not create another development stage or parallel branch unless a genuinely risky isolated change requires it and the reason is documented.
- **Historical branches still exist:** `content/de-sq-editorial-review`, `fix/android-back-image-viewer`, `legal/product-identity-privacy-v1`, `development`, and stale `release/nextshot-rc1`. Their work is superseded by main. In particular, do not merge `release/nextshot-rc1`; it contains obsolete ChatGPT-shell references. Branch deletion was not performed in this cleanup and is not a prerequisite for continuing on main.
- **Repository visibility:** public. No visibility change was made. The rights status below remains a blocker for public distribution of the affected book/media.
- **No open PR / no unmerged approved feature branch is required to continue.**

## 2. Product identity and naming rules

NEXTSHOT is the product, platform and Android app name. Use **NEXTSHOT** consistently in user-facing screens, documentation, app display metadata, release names, package artifact names and communications.

**Gjuha Filmike is Book I in the NEXTSHOT Library** — the first book entered into the platform. It is not the platform name, not a separate product identity and not the name of the overall library or platform. It may appear where it correctly identifies Book I, its source, its original authors/publisher, historical provenance or source files.

Do not erase or rename legitimate source references, bibliographic credits, image credits, licence notices, source archives or the actual title of Book I. They are required for provenance and rights review.

Some internal legacy identifiers are intentionally retained for compatibility:
- Android application ID: `mk.gjuha.filmike`. Changing this would break normal in-place upgrades for existing installs.
- Existing source directory: `app/Gjuha-Filmike-Final/`.
- Existing source archive: `source-archives/Gjuha-Filmike-Final.zip`.
- Existing local storage / IndexedDB identifiers and migration readers that preserve existing user data.

These are internal implementation or provenance names, not the shipped product identity. Do not change them as cosmetic cleanup without a migration and upgrade test. User-facing branding must say NEXTSHOT.

**Product mission:** an offline-first film-education and lifelong professional reference platform that connects learning, library/reference, analysis and practical studio work.

Approved homepage sentence: **“Njohuri, mjete dhe metoda për të kuptuar, analizuar dhe realizuar filma.”**

## 3. Product structure and agreed experience

### Main product areas
- **Education:** programmes, courses, learning paths, lessons, activities, assignments, assessment and teacher feedback.
- **Pocket / Library:** canonical books, chapters, glossary, categories, checklists, examples, bookmarks, saved sources and personal notes.
- **Studio:** ideas, projects and practical film/theatre workspaces and tools.
- **Analysis:** Film Analysis and Theatre Analysis are separate workspaces with their own methods and workflows.

### Academic programme spaces
The planned programme spaces are:
1. Film Directing
2. Theatre Directing
3. Screenwriting and Dramaturgy
4. Cinematography
5. Film Editing
6. Acting
7. Production

Populate them from verified, current source documents. Do not invent official course outcomes, ECTS, accreditation, semester structures or institutional claims. Keep professor-only material distinct from student-visible material.

### Interface decisions
- NEXTSHOT-branded, conversation-first workspace; familiar AI-style interaction is an interface pattern, not a claim that a generative AI service is connected.
- The top area carries the NEXTSHOT identity, navigation/menu and account/session actions.
- The bottom plus/action control is role-aware.
- Professor/admin quick actions include adding an idea/project, a new book, a new question-and-answer item, a lesson or an exercise.
- Student quick actions should support personal learning, notes, saved references and learning activities; do not expose administrative editing actions to students.
- Preserve the existing responsive layout, keyboard/Back handling, image viewer and navigation behaviour while refining the interface.
- The main Book I entry should be labelled **“Gjuha Filmike — Libri I”** or equivalent. Do not call it the “founding collection” or use it as the NEXTSHOT platform title.
- The interface can provide local search and source-grounded retrieval. It does **not** currently include a connected generative AI model, cloud AI tutor or server-side conversational assistant.

### Role and security boundary
Local professor/student mode and a local PIN are convenience controls only. They are not secure authentication, encryption or institutional access control. Do not store official grades, sensitive student data or confidential institutional records until secure identity, authorization, audit and retention controls exist.

## 4. Current technical architecture

- Web application: HTML, CSS and JavaScript.
- Android packaging: Capacitor.
- Local persistence: LocalStorage and IndexedDB, including existing legacy storage identifiers and migration paths.
- Offline delivery: service-worker/precache manifest and packaged local media.
- CI: GitHub Actions for validation, UI tests and Android debug build.
- Do not rewrite to Flutter or replace the architecture without a demonstrated technical need and an approved migration plan.
- Do not remove local media or externalise essential learning material merely to reduce repository size. Essential licensed material must remain available offline.

## 5. Latest verified inventory and existing implementation

The last recorded source inventory on main reports:
- 426 glossary entries.
- 35 checklists (18 Check and 17 MCheck).
- 11 supplementary classifications.
- 27 category nodes, 136 category placements and 113 unique linked pages.
- 998 media assets recorded in the repository inventory; 1,270 local HTML media references in the historical source audit.
- Detailed inventory: [CONTENT-ASSET-INVENTORY.csv](CONTENT-ASSET-INVENTORY.csv).
- Rights status: [CONTENT-RIGHTS-REGISTER.md](CONTENT-RIGHTS-REGISTER.md).

These are recorded inventory values, not a guarantee that every item is editorially complete, accessible or legally cleared. Re-run the relevant validators when content or media changes.

Implemented foundations include:
- NEXTSHOT application shell and navigation.
- Book I glossary, category structure, checklists, reader and local library foundations.
- Local editing/publishing states and structured content/media foundations.
- Learning graph, activities and programme-space foundations.
- Separate Film Analysis and Theatre Analysis workspaces.
- Professor/student quick actions and local Q&A source gate.
- Studio project foundations.
- Local notes/documents and backup/recovery protections.
- Android Back handling and image viewer interactions (including zoom/pan behaviours).
- German–Albanian editorial comparison and recorded corrections.
- Offline precache and CI validation.

The existence of a foundation or screen does not mean the full workflow, academic content or production security is complete. Mark each area as implemented, partial, planned or unverified based on tests and real use.

## 6. Verified build and release status

- Android package identity: `mk.gjuha.filmike` (legacy ID retained for upgrade compatibility).
- Last documented Android `versionName`: `1.2.2`; `versionCode`: `4`.
- The successful CI artifacts recorded in the earlier run were a **debug APK**, not a signed production release. Artifact IDs from run #50418570311 were temporary Actions artifacts and expire; do not present them as a permanent release download.
- A successful CI run validates the pipeline, not physical-device acceptance, legal rights, production security or store readiness.
- **NEXTSHOT 1.0.0 is the target product release milestone, not an existing release.** Do not label current debug APKs as NEXTSHOT 1.0.
- Before producing the release, choose the Android release version/versionCode deliberately. The versionCode must be greater than the currently installed build's code; preserve the application ID so existing installations can upgrade.
- Production APK must be signed with a production key. Keep the signing key and credentials outside the repository and CI logs, with secure backup and controlled access.

## 7. Legal, copyright and privacy status

### Book I rights — unresolved release blocker
The rights register identifies the source publisher and authors of *Gjuha Filmike* and preserves the available image/source credits. It does **not** contain a complete set of written permissions authorising NEXTSHOT to reproduce and publicly distribute the whole book and all embedded media.

Before public APK distribution containing Book I:
1. Obtain written permission/licences covering the intended digital reproduction, offline packaging, territory, duration and public distribution from the relevant rights holders; or
2. Verify that an existing licence covers the exact use and satisfy all its conditions; or
3. Remove or replace each uncleared item with original or properly licensed material.

Book text, publisher-owned cover/artwork and third-party photographs/illustrations/videos may require separate rights. Attribution and educational purpose are not substitutes for permission. A takedown process reduces risk but does not create legal immunity.

### Source attribution and project authorship
Treat the original NEXTSHOT platform structure, new application workflows, original code and demonstrably original project documentation as NEXTSHOT project work, subject to the third-party dependency audit. Do not claim the inherited Book I text, cover, illustrations, photographs or third-party media as newly authored NEXTSHOT material. Preserve author, publisher, photographer and open-source credits.

### Operator and contact details
- Declared operator: **PRIAM**.
- Location supplied for project notices: **Tetovë, North Macedonia**.
- Contact: **artidramatik@gmail.com**.
- Do not invent a legal suffix, registered entity status or street/service address. Confirm any legally required identity/address details with the operator and local counsel before public distribution.

### Privacy
The privacy policy describes the inspected offline-first version as storing user work locally, with no NEXTSHOT cloud account or cross-device sync in that version. This must be checked against the final APK, all SDKs, hosting, external links and distribution services. Local backups may contain personal data.

A private individual can still be a data controller; “private operation” is not automatically an exemption from data-protection law. If a faculty/university later determines purposes and means of student-data processing, its role and responsibilities must be assessed separately.

Before release:
- Complete the data-flow map and actual release-build network/SDK audit.
- Verify the legal basis for each purpose and category of personal data.
- Publish the privacy policy at a stable HTTPS URL.
- Complete Google Play Data Safety and all store declarations accurately.
- Review age/minor and education use cases.
- Obtain local privacy and intellectual-property legal review.

Relevant documents:
- [About NEXTSHOT](../app/Gjuha-Filmike-Final/www/about-nextshot.html)
- [Privacy policy](../app/Gjuha-Filmike-Final/www/privacy-policy.html)
- [Rights and content requests](../app/Gjuha-Filmike-Final/www/rights-and-content-requests.html)
- [Content rights register](CONTENT-RIGHTS-REGISTER.md)

## 8. NEXTSHOT 1.0 — release gates and exact order

Do not skip a gate or describe a blocker as complete without evidence.

### Gate 0 — repository and identity hygiene
- Keep `main` as the single working base.
- Keep user-facing branding consistently NEXTSHOT; Book I alone retains the Gjuha Filmike title.
- Preserve compatibility identifiers, source credits, licences, archives, migrations and historical roadmap.
- Keep the master handover and root/app README consistent.
- Run a repository search for obsolete user-facing labels before release. Do not mass-delete legitimate Book I, source, attribution or compatibility references.

### Gate 1 — rights and content
- Resolve Book I text, cover, image, illustration and video permissions.
- Update the rights register with evidence, scope, date and decision.
- Remove/replace material that cannot be cleared.
- Finish editorial review, source comparison and Albanian language quality control.
- Verify every media credit, rights field, alt text/caption and offline file path.

### Gate 2 — product and academic completion
- Finish and test the full workflows in Education, Library/Pocket, Analysis and Studio.
- Complete seven academic programme spaces from verified source documents.
- Maintain distinct Film Analysis and Theatre Analysis workflows.
- Verify professor/admin versus student capabilities and visibility.
- Finish Book I as the first library volume; do not imply the other planned volumes are already authored.
- Preserve and update the original 36-point roadmap status in the historical archive rather than starting another roadmap.

### Gate 3 — physical Android acceptance and data integrity
On at least one representative physical Android device, record pass/fail evidence for:
- Fresh install and launch.
- Upgrade over an existing install without loss of user data.
- Airplane mode and fully offline reading/search/media.
- Back button, gestures, keyboard, modals, image viewer, zoom/pan and navigation.
- Rotation, safe areas, small/large screens and accessibility.
- Language switching and role-specific quick actions.
- Export/import backup, restore, interrupted restore, low-storage/quota failure and restart.
- Confirm books/media, personal notes and projects are not silently lost or overwritten.

### Gate 4 — security and technical assurance
- Generate and review an SBOM for the exact release source and packaged APK.
- Audit direct and transitive dependency licences and required notices.
- Audit APK permissions, SDK behaviour, network calls, storage, backup exposure, data retention and deletion.
- Verify no secrets, signing keys or private credentials are committed.
- Replace local PIN/role selection before any institutional deployment involving real student records.
- Keep CI green for every main commit; record the exact run and artifact.

### Gate 5 — legal, privacy and distribution readiness
- Finalise controller details and contact channels.
- Publish and test the stable HTTPS privacy and rights pages.
- Complete actual data-flow disclosure, Google Play Data Safety and store listing declarations.
- Obtain local legal review of copyright, privacy, minors/education and distribution.
- Do not distribute a public build containing uncleared protected content.

### Gate 6 — signed production release
Only after Gates 1–5 pass:
1. Freeze the release candidate commit on main.
2. Set and verify the production version name and monotonically increasing versionCode.
3. Build the Android release APK.
4. Sign it using the production signing key; securely back up the key.
5. Verify APK signature, package ID, version, permissions and checksum.
6. Test fresh install and upgrade on physical Android devices using the signed APK.
7. Create GitHub Release **NEXTSHOT 1.0.0** with release notes, signed APK, SHA-256 checksum and source commit.
8. Provide the APK download link and installation instructions.
9. Keep the signed release artifact and its checksum available; do not rely on expiring CI artifacts as the only distribution copy.

## 9. Next immediate work queue

The next work must be executed directly on main, in this order:
1. Review this updated handover and verify the latest main CI run after the current documentation/UI changes.
2. Run a repository-wide branding/reference audit. Fix obsolete user-facing names, but preserve Book I title, credits, source archive, legal notices, internal storage identifiers and Android package ID.
3. Resolve rights and permissions for Book I and embedded media; record the evidence or replacement decisions.
4. Perform the physical Android acceptance and backup/restore tests, recording actual device and outcomes.
5. Complete SBOM, APK security/privacy audit and the remaining product/academic acceptance criteria.
6. Complete public policy/store declarations and local legal review.
7. Only then create the signed NEXTSHOT 1.0.0 production release.

Do not spend time deleting files simply because their names are old. Remove only verified obsolete prototypes, dead code or unused assets after dependency/reference checks. Do not delete the source archive, legacy source material, Book I credits, media, rights register, migrations, tests or the 36-point historical roadmap.

## 10. Repository working rules

- **Work directly on `main`.** It is the single source of truth and the base for all future work.
- Commit small, descriptive changes directly to main; run the relevant validators and wait for CI to finish.
- No force-push, history rewrite or reset of main.
- Do not reactivate old feature branches or merge stale `release/nextshot-rc1`.
- Do not create a parallel development branch unless a specific high-risk task genuinely requires isolation.
- Do not treat debug APKs or expired Actions artifacts as production releases.
- Do not claim legal clearance, full functionality, secure institutional roles or AI capabilities without evidence.
- Update this handover after material work with the new main commit, CI result, APK/release state, completed items, blockers and next action.

---

**Current decision (19 December 2026):** NEXTSHOT development and release preparation continue directly on `main`. The product identity is NEXTSHOT; Gjuha Filmike is Book I. CI run [#50420547628](https://github.com/Palivalu/NEXTSHOT/actions/runs/50420547628) passed on `7ac6d3b673a429041f1c8fe86d04a572d6b9be1d` and produced the debug artifact `NEXTSHOT-1.2.2-APK` (not a production-signed release). NEXTSHOT 1.0.0 is not yet released. Public distribution remains blocked by rights clearance and the remaining product, device, security, privacy and signed-release gates.


## 11. Latest verification — 19 December 2026 (authoritative update)

The subsequent main-branch CI run **[#50421215659](https://github.com/Palivalu/NEXTSHOT/actions/runs/50421215659)** completed successfully on commit `01c71a8d5287c2d3c27c1eb3049f90662fc014c0`.

All workflow steps passed:
- source archive reconstruction and platform migration;
- educational content and offline media validation;
- web application build;
- NEXTSHOT browser UI tests;
- Android identity synchronisation;
- non-destructive book backup migration test;
- Android APK build;
- APK identity and packaged web-asset verification;
- packaged Android permission audit;
- artifact and source archive packaging.

Artifacts from that run:
- **APK artifact:** `NEXTSHOT-1.2.2-APK`, artifact ID `17282320772`, 15,305,191 bytes, SHA-256 of the APK file: `65731ae210c90b65e86da691eda4450d0ed71818e9737487a3c5c31cc7368ff7`.
- **Source artifact:** `NEXTSHOT-application-source`, artifact ID `17281843108`.
- Actions artifacts expire; retain a durable release copy separately. The APK is a **debug build**, version 1.2.2 / versionCode 4 as recorded by the project. It is for controlled testing, not a production-signed NEXTSHOT 1.0.0 release.

The APK was downloaded from the successful Actions artifact and its ZIP contents were checked: it contains `app-debug.apk` (22,298,942 bytes). The APK SHA-256 above was calculated from that extracted file. No production signing or physical-device test has been claimed.

### Updated completion status

- **CI / web build / browser UI / Android debug packaging:** PASS on the exact commit above.
- **Offline media path and packaged permissions checks:** PASS in CI; this is not a copyright clearance.
- **Brand identity and Book I distinction:** implementation and regression checks are present; a complete source-tree text audit has not been independently established by GitHub code search in this session.
- **Rights clearance:** BLOCKED — the register still lacks complete permissions for Book I text and embedded third-party media.
- **Physical Android acceptance:** NOT YET VERIFIED — requires testing on an actual device, including upgrade and restore.
- **SBOM / transitive dependency licence audit:** NOT YET VERIFIED.
- **Production privacy and network audit:** NOT YET VERIFIED for the final signed release package.
- **Production signing and NEXTSHOT 1.0.0 release:** NOT DONE; do not promote the debug APK to production.

### Immediate next actions

1. Install the debug APK on a test Android device and execute the physical acceptance checklist in Gate 3; record device model, Android version and pass/fail outcomes.
2. Obtain written rights permission for the book and every applicable third-party media group, or replace/remove uncleared content before any public distribution.
3. Generate and review an SBOM and licence notices for the exact release candidate; perform the final packaged network/privacy/security review.
4. Only after all release gates pass, prepare a production-signed build with a versionCode greater than 4 and publish NEXTSHOT 1.0.0.


## 12. Latest main verification — 19 December 2026

The final identity + student-progress build passed GitHub Actions **run [#50422993447](https://github.com/Palivalu/NEXTSHOT/actions/runs/50422993447)** on main commit `3c942f1761c4940cfdabfe172da3dfc55e760e41`.

All CI steps passed, including source reconstruction, platform migration, educational content/offline media validation, web build, the expanded test command, Playwright browser UI tests, Android identity synchronisation, non-destructive book backup migration, APK build, packaged web-asset/identity verification, Android permission audit and artifact packaging.

### Changes included in this verified build

- Canonical platform identity is `NEXTSHOT` in the content-index metadata and the static drawer fallback. “Gjuha Filmike” remains identified as Book I, not the platform name.
- Added student-only chapter completion and recursive book reading progress, scoped to each published book version.
- Added local persistence and app-backup export/import support for reading progress.
- Added regression checks for reading progress and backup safety to the normal `npm run test:ui` CI command.
- Added source assertions for the static NEXTSHOT brand fallback.
- Existing book, glossary, checklist, media, migration and offline data remain preserved.

### Verified build artifact

- Artifact: `NEXTSHOT-1.2.2-APK`, ID `17282237577`.
- Extracted APK: `app-debug.apk`, 22,299,870 bytes (see artifact; APK SHA-256 below).
- APK SHA-256: `41c610c9b68a037d4b8c032d467f165d60016c483dc25f746284bf9750efea78`.
- Build remains **debug-signed**, versionName `1.2.2`, versionCode `4`; suitable for private testing only, not public production distribution.
- Source artifact ID: `17282148013`.

### Release gate status — unchanged external blockers

- **Content inventory and offline media:** PASS — 426 glossary entries, 35 checklists (18 Check / 17 MCheck), 27 categories, 136 category placements, 113 unique category pages, 11 supplemental classifications, 998 local media files, 1,270 local media references, zero remote media references, 1,503 precache entries, zero missing files/references.
- **CI and browser tests:** PASS on run #50422993447.
- **Packaged Android identity and permissions:** PASS in CI.
- **Third-party rights and redistribution permissions:** BLOCKED until written permission is obtained or uncleared material is replaced/removed.
- **Physical device acceptance and upgrade/restore test:** NOT VERIFIED; requires installation and testing on an actual Android device.
- **Full SBOM:** PARTIAL — npm SPDX SBOM covers 96 packages; Android/Gradle dependency inventory remains to be added. The local Gradle dependency report could not be generated because the wrapper distribution was not available offline.
- **Production signing and NEXTSHOT 1.0.0:** NOT DONE. Do not distribute this debug APK publicly or represent it as the production release.

The debug APK is a private QA build. Before replacing an existing installation, export a backup; debug signing keys can differ between CI runs, so an in-place update may not be accepted by Android. Keep the existing app until the backup and restore test is complete.
