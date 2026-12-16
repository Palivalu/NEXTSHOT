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

## Kontrolli teknik i paketës APK të ndërtuar nga GitHub
- Burimet `app.js`, `app.css`, `index.html` dhe `content-index.json` të APK-së përputhen byte-për-byte me blob-et e degës `new-gjuha-filmike` në commit `964f6cc303885fde8e5dbfe7001a7cfb2e75fd7e`.
- Në paketën APK të inspektuar, të gjitha referencat lokale aktive `src`/`poster` në faqet HTML të `legacy` u zgjidhën te skedarë ekzistues.
- `app.js` kaloi kontrollin e sintaksës Node.js.
- Paketa finale e rindërtuar përmban 1,496 skedarë nën `www/`, përfshirë 995 skedarë grafikë/video në bibliotekën `legacy/`.
- 420 referenca aktive lokale për imazhe/video u kontrolluan; asnjë nuk mungon. Në total, kontrolli i të gjitha lidhjeve lokale `src`, `poster` dhe `href` në 464 faqe HTML nuk gjeti burime të prishura.
- Dy kopertinat origjinale nga arkivi gjerman u rikthyen dhe u shtuan në manifestin offline.
- `npm run build` tani ekzekuton validim të numrit të materialeve, ekzistencës së faqeve, lidhjeve lokale dhe sintaksës së JavaScript-it.

## Kufizime të verifikimit
Ky është kontroll strukturor/teknik i materialeve dhe referencave, jo certifikim akademik i çdo fjalie të përkthimit. Redaktimi gjuhësor/terminologjik përfundimtar kërkon shqyrtim njerëzor. Administrimi mbetet lokal; nuk ka autentikim apo sinkronizim server-side.
