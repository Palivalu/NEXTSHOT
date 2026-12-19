# NEXTSHOT — FILM KNOWLEDGE. FOR LIFE.

NEXTSHOT është një platformë offline-first për edukimin filmik, referencën profesionale dhe punën praktike në film e teatër.

## Identiteti i produktit

NEXTSHOT është produkt më vete: koncepti dhe drejtimi i platformës, arkitektura e hapësirave, ndërfaqja, rrjedhat e punës dhe zhvillimet e reja të softuerit janë pjesë e këtij projekti. Përdorimi i ideve të përgjithshme dhe i konventave të zakonshme të ndërfaqeve nuk nënkupton kopjim të një produkti tjetër.

“Gjuha Filmike” është Libri I në bibliotekën NEXTSHOT, pra libri i parë i futur në platformë. Nuk është emri i platformës dhe as pretendim se çdo pjesë e atij libri është krijuar rishtazi nga NEXTSHOT. Libri ruan burimin, autorët, botuesin, kreditë e figurave dhe njoftimet e licencave që i përkasin materialeve të përfshira. Mos i hiq këto njoftime dhe mos shpërnda materiale të palëve të treta pa bazë të verifikuar ligjore. Për njoftime të arsyetuara mbi të drejtat, shih www/rights-and-content-requests.html.
Metadata e aplikacionit në `www/content-index.json` duhet ta emërtojë platformën `NEXTSHOT`; titujt individualë të librit dhe termave ruajnë emërtimet e tyre burimore.

## Çfarë përfshin

- 426 zëra të fjalorit dhe 35 lista kontrolli në Librin I të bibliotekës NEXTSHOT.
- Referencë, bibliotekë, shënime dhe ruajtje lokale.
- Mësim, programe akademike, analiza filmi/teatri dhe Studio projektesh.
- Ndërfaqe responsive dhe paketim Android me Capacitor.
- Funksione offline-first me të dhëna lokale në pajisje.

## Privatësia dhe kufizimet aktuale

Versioni aktual ruan të dhënat e përdoruesit lokalisht në pajisje dhe nuk ofron llogari cloud ose sinkronizim ndërmjet pajisjeve. Kopjet rezervë mund të përmbajnë të dhëna personale. Modaliteti/PIN-i lokal i profesorit nuk është autentikim institucional ose mekanizëm sigurie për dosje studentësh.

Politika e veçantë gjendet te www/privacy-policy.html. Operatori i deklaruar është PRIAM, Tetovë; kontakti është artidramatik@gmail.com. Para përdorimit publik, njoftimi duhet kontrolluar kundrejt konfigurimit përfundimtar të APK-së, shërbimeve të shpërndarjes dhe mënyrës reale të përdorimit.

## Zhvillimi

`main` është dega e vetme aktive dhe baza e punës. Të gjitha ndryshimet, dokumentacioni, testet dhe përgatitja e release-it vazhdojnë drejtpërdrejt në `main`. Degët historike nuk janë baza e punës dhe nuk duhen riaktivizuar pa arsye të dokumentuar. Çdo ndryshim duhet të kalojë validuesit, testet UI dhe ndërtimin Android në CI. APK-ja debug nuk është version i nënshkruar për publikim.

    npm install
    npm run build
    npm run test:ui
    npx cap sync android

## Burimet dhe licencat

- Kreditë dhe autorësia e koleksionit burimor: www/legacy/Info/index.html
- Njoftimet e licencave të komponentëve të trashëguar: www/legacy/Info/licenses.html
- Identiteti, burimet dhe privatësia: www/about-nextshot.html dhe www/privacy-policy.html
- Dokumenti kryesor i vazhdimësisë: docs/NEXTSHOT-HANDOVER.md
