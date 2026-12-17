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
