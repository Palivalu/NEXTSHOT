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
