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

- Krahasimi i plotë i arkivave konfirmoi 426/426 faqe fjalori dhe 35/35 lista kontrolli me emra përkatës; 196 ilustrime unike të referuara nga burimi gjerman kanë variante përkatëse në paketën shqipe; ilustrimi i fshirjes (wipe) u rilidh edhe në faqen shqipe. U shtuan plotësimet e identifikuara për catchlight, diffuser, elliptical editing dhe hue; përshkrimi i location u korrigjua sipas burimit.

## Kontrolli teknik i paketës APK të ndërtuar nga GitHub
- Burimet `app.js`, `app.css`, `index.html` dhe `content-index.json` të APK-së përputhen byte-për-byte me blob-et e degës `new-gjuha-filmike` në commit `964f6cc303885fde8e5dbfe7001a7cfb2e75fd7e`.
- Audit i dytë i paketës zbuloi 293 referenca ilustrimesh me prefiksin e vjetër `../bilder/`; skedarët ekzistojnë nën `legacy/Lex/Images/`, ndaj prefiksi riparohet gjatë ndërtimit.
- `app.js` kaloi kontrollin e sintaksës Node.js.
- Paketa finale e rindërtuar përmban 1,496 skedarë nën `www/`, përfshirë 995 skedarë grafikë/video në bibliotekën `legacy/`.
- Pas riparimit, validimi kontrollon 1,270 referenca lokale `src`/`poster` në faqet HTML të `legacy`; të gjitha duhet të zgjidhen te skedarë ekzistues.
- Dy kopertinat origjinale nga arkivi gjerman u rikthyen dhe u shtuan në manifestin offline.
- `npm run build` tani ekzekuton validim të numrit të materialeve, ekzistencës së faqeve, lidhjeve lokale dhe sintaksës së JavaScript-it.

## Kufizime të verifikimit
Ky është kontroll strukturor/teknik i materialeve dhe referencave, jo certifikim akademik i çdo fjalie të përkthimit. Redaktimi gjuhësor/terminologjik përfundimtar kërkon shqyrtim njerëzor. Administrimi mbetet lokal; nuk ka autentikim apo sinkronizim server-side.
