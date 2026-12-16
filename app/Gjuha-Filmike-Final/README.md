# GJUHA FILMIKE

Aplikacion edukativ në shqip për studimin e gjuhës filmike, fjalorin A–Z dhe analizën e filmit.

## Përmbajtja
- 426 zëra të fjalorit dhe 35 lista kontrolli.
- Materialet origjinale vizuale dhe interaktive të integruara lokalisht.
- Ndërfaqe responsive për telefon, tablet dhe desktop.
- Navigim me pesë seksione, kërkim, bibliotekë personale, shënime dhe ruajtje lokale.
- Lexues me zmadhim/zvogëlim me butona dhe gjest pinch, si dhe kalim ndërmjet termave me swipe horizontal.
- Kopertinat e librit burimor dhe kreditë e autorëve/botuesit ruhen te faqja “Rreth përmbajtjes”.
- Panel administrimi lokal për shtim/redaktim materialesh dhe eksport/import kopjeje rezervë.

## Nisja
Kërkohet Node.js 22 ose më i ri.

```bash
npm install
npm run build
```

## Android APK
```bash
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

GitHub Actions ndërton APK-në nga dega `platform-foundation` për testim; dega `main` mbetet versioni stabil dhe nuk ndryshohet pa miratim.

## Shënim për administrimin
Të dhënat admin dhe redaktimet ruhen lokalisht në pajisjen/shfletuesin. PIN-i është mbrojtje lokale kundër ndryshimeve aksidentale, jo autentikim server-side. Për përdorim të sinkronizuar në disa pajisje nevojitet backend dhe autentikim real.

## Burimet
Për autorësinë e librit, botuesin, kreditet e figurave dhe licencat, shih `www/legacy/Info/`.


## Librat e strukturuar dhe lexuesi

- Hyr te **Unë → Hyr si admin** dhe krijo fjalëkalimin lokal në pajisje.
- Në panelin admin krijo libër, vendos titullin, autorin, përshkrimin dhe kopertinën.
- Shto kapituj/nënkapituj dhe blloqe teksti, fotografie, video ose PDF.
- Ruaj librin si **Draft** gjatë punës; zgjidh **Publikuar** dhe ruaje për ta shfaqur në Bibliotekën e studentit në të njëjtën pajisje.
- Studentët hapin **Biblioteka → Librat** dhe zgjedhin librin për të lexuar kapitujt.
- Kopjet rezervë përfshijnë strukturën dhe skedarët e lidhur. Ruaji para ndërrimit/pastrimit të pajisjes.

**Kufizim:** publikimi dhe të dhënat janë lokale në këtë version. Nuk ka ende llogari reale mësimdhënësi/studenti, sinkronizim mes pajisjeve apo ruajtje cloud. Këto kërkojnë backend dhe politika server-side.
