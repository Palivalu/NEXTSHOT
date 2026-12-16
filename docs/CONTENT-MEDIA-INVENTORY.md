# GJUHA FILMIKE — Inventari i përmbajtjes dhe mediave

**Data e auditimit:** 16.12.2026  
**Dega:** platform-redesign  
**Paketa e audituar:** Gjuha-Filmike-Modern-Development-ZIP, GitHub Actions run 49816367770  
**Qëllimi:** inventari i materialit ekzistues dhe kontrolli i hartës së kategorive para punës së mëtejshme në arkitekturën e platformës.

## 1. Përmbledhja e verifikuar

| Elementi | Gjendja e paketës së audituar |
|---|---:|
| Skedarë në www/ | 1,497 |
| Faqe HTML gjithsej | 465 |
| Faqe HTML në legacy/ | 464 |
| Terma të fjalorit shqip | 426 |
| Lista kontrolli | 35 (18 Check + 17 MCheck) |
| Klasifikime plotësuese | 11; të gjitha janë brenda 426 termave, jo 11 faqe shtesë |
| Kategori/nënkategori në hartën e re | 27 |
| Vendosje termash në kategori | 136 |
| Faqe unike të lidhura nga kategoritë | 113 |
| Skedarë grafikë dhe video | 998 |
| Referenca lokale src/poster në faqet HTML legacy | 1,270; asnjë e munguar |
| Referenca të jashtme src/poster në HTML legacy | 0 |
| Skedarë në manifestin offline | 1,493; të gjithë ekzistojnë |
| Skedarë media të përfshirë në cache offline | 998/998 |

Auditimi u ekzekutua mbi ZIP-in real të prodhuar nga workflow, jo vetëm mbi përshkrimet në dokumentacion. Skripti i auditimit kaloi me sukses. Në vazhdim skripti gjeneron edhe inventarin JSON të plotë dhe e shton në cache offline; kjo shton një skedar dhe e çon manifestin nga 1,493 në 1,494 hyrje në build-in e ri.

## 2. Fjalori dhe listat e kontrollit

- content-index.json përmban 426 hyrje fjalori. ID-të dhe emrat e skedarëve janë unikë; të gjitha kanë titull, tekst dhe fushë kërkimi.
- Të 426 faqet përkatëse ekzistojnë te legacy/Lex/.
- content-index.json përmban 35 lista kontrolli: 18 në legacy/Check/ dhe 17 në legacy/MCheck/. Të gjitha faqet përkatëse ekzistojnë.
- 11 skedarët në listën supplements janë gjithashtu në listën e 426 termave. Pra, nuk duhen numëruar si 11 faqe të reja jashtë fjalorit. Duhet të ruhen si klasifikim shtesë në modelin e të dhënave.
- Të gjitha hyrjet e kontrolluara kanë fushat title, text dhe search; kjo është verifikim strukturor, jo redaktim akademik apo gjuhësor.

## 3. Harta gjermanisht–shqip e kategorive

Harta e re category-index.sq.json është e ndërtuar nga hierarkia burimore gjermane dhe ruan emrin gjerman në sourceName krahas emrit shqip në name.

| Matja | Indeksi i vjetër brenda paketës shqipe | Harta e re e importuar |
|---|---:|---:|
| Nyje kategorish | 22 | 27 |
| Vendosje termash | 110 | 136 |
| Faqe unike të lidhura | 91 | 113 |

Diferenca e verifikuar: harta e re rikthen **5 nyje kategorish, 26 vendosje dhe 22 faqe unike** që nuk ishin të lidhura në indeksin e vjetër shqip. Faqet e 22 termave ekzistonin tashmë në fjalorin shqip; mungesa ishte në indeksin e kategorive, jo në korpusin e faqeve.

Katër degët kryesore:

1. **Kuadri dhe kinematografia** — Mise-en-scène, ndriçimi, objektivi, fokusi, madhësia e kuadrit, perspektiva e kamerës, lëvizja e kamerës (me tri nënkategori) dhe perspektiva rrëfimore.
2. **Montazhi dhe postproduksioni** — montazhi, parimi i vazhdimësisë, kalimet/tranzicionet, ritmi dhe koha.
3. **Tingulli (zhurmat dhe muzika)** — atmosfera zanore, efekti zanor, muzika, të folurit/zëri.
4. **Dramaturgjia** — struktura me tre akte, struktura me pesë akte, udhëtimi i heroit, konstelacioni i personazheve.

Të 136 vendosjet dhe 113 faqet unike të hartës së re u kontrolluan; asnjë lidhje nuk mungon. Vendosjet e përsëritura ruhen që i njëjti term të mund të shfaqet në më shumë se një kategori.

## 4. Inventari i mediave dhe funksionimi offline

Paketimi përmban 998 skedarë media:

| Formati | Numri |
|---|---:|
| PNG | 927 |
| SVG | 29 |
| JPG | 36 |
| GIF | 5 |
| MP4 | 1 |
| **Gjithsej** | **998** |

Biblioteka legacy/Lex/ përmban ilustrimet e fjalorit, pesë variante dendësie ekrani (ldpi, mdpi, hdpi, xhdpi, xxhdpi) dhe videon lokale distance.mp4. Materialet e listave të kontrollit ndodhen te legacy/Check/Images/ dhe legacy/MCheck/Images/. Kopertinat dhe informacioni i burimit ruhen te legacy/Info/.

Kontrolli i 1,270 referencave src/poster në faqet HTML legacy dha zero skedarë të munguar dhe zero referenca të jashtme. Të 998 skedarët media janë në manifestin offline; të gjitha 1,493 hyrjet e manifestit ekzistojnë në paketë. Kjo verifikon praninë dhe përfshirjen në cache, jo ende çdo rast riprodhimi në çdo pajisje apo në modalitetin airplane mode.

### Çështje e vogël e hapur në CSS legacy

legacy/jquery/jquery.cluetip.css përmban nëntë URL të vjetra për imazhe pritjeje/shigjetash që nuk gjenden në legacy/jquery/images/. Faqja legacy/Check/check_composition.html ngarkon plugin-in clueTip, por konfigurimi aktual në legacy/jquery/refs.js e ka waitImage=false dhe arrows=false; prandaj këto nëntë imazhe nuk kërkohen nga konfigurimi aktiv. Referencat CSS mbeten të vjetra dhe duhen pastruar ose zëvendësuar me shigjeta/spinner CSS nëse këto opsione aktivizohen në të ardhmen. Nuk janë llogaritur si media mësimore të munguara.

## 5. Autorësia, botuesi dhe licencat

legacy/Info/index.html ruan të dhënat e burimit gjerman, botuesin, autorët e librit, mbikëqyrjen gjuhësore, dizajnin e ikonave dhe kreditë e figurave. legacy/Info/licenses.html ruan njoftimet e licencave të bibliotekave open-source.

Këto faqe dhe kredite duhen ruajtur gjatë çdo riorganizimi. Inventari nuk jep miratim të ri për ripërdorim publik ose komercial të figurave; statusi i licencës së secilit material duhet të mbahet i dallueshëm nga fakti që skedari gjendet lokalisht.

## 6. Kufiri i krahasimit me burimin gjerman

Dokumentet ekzistuese SOURCE-CONTENT-AUDIT.md dhe CATEGORY-IMPORT-MAP.md regjistrojnë krahasimin e mëparshëm me de.ammma.filmsprache_1.5.0.zip: 426/426 faqe fjalori, 35/35 faqe listash kontrolli dhe hierarkinë gjermane me 27 nyje, 136 vendosje e 113 faqe unike.

Megjithatë, ZIP-i i zhvillimit që u auditua tani përmban projektin shqip dhe nuk përmban binarin origjinal gjerman. Kështu që këto shifra gjermane janë **rezultat i auditimit të mëparshëm të dokumentuar**, jo një krahasim binar i përsëritur në këtë ekzekutim. Për ta mbyllur këtë pikë me siguri të plotë duhet të kemi përsëri në dispozicion arkivin gjerman origjinal dhe ta krahasojmë me inventarin e ri. Nuk po pretendohet se ky hap është kryer sot.

## 7. Çfarë na tregon ky inventar për arkitekturën e ardhshme

- Fjalori A–Z dhe shfletimi sipas kategorive janë dy pamje të të njëjtit korpus 426-termësh; asnjëra nuk duhet ta zëvendësojë tjetrën.
- Lidhja term–kategori duhet të jetë shumë-me-shumë dhe të ruajë renditjen burimore dhe vendosjet e përsëritura.
- 11 klasifikimet plotësuese duhen modeluar si etiketa/klasifikime të veçanta, jo si faqe të reja.
- Media duhet të ketë identifikues, rrugë lokale, format, madhësi, përshkrim/tekst alternativ, kredi, licencë dhe gjendje offline.
- Faqet burimore HTML janë korpus i ruajtur; përmbajtja e tyre nuk duhet rishkruar ose zëvendësuar gjatë rindërtimit të ndërfaqes.
- Kjo paketë nuk provon ekzistencën e një sistemi të plotë me llogari të sigurta, sinkronizim server-side apo platformë të përfunduar për klasa. Këto mbeten punë të veçanta sipas pikave 16–18 të Master Roadmap.

## 8. Daljet e auditimit

- www/content-inventory.sq.json — inventar i plotë, i gjeneruar gjatë build-it, me 426 terma, 35 lista kontrolli, pemën e kategorive dhe rrugët/madhësitë e të 998 mediave. Përfshihet në manifestin offline.
- scripts/audit-content-media.js — kontroll automatik i numrave, lidhjeve, skedarëve lokalë dhe manifestit offline.
- docs/MASTER-ROADMAP.md — regjistri autoritativ i 36 pikave; ky audit nuk i shënon ato si të përfunduara.

**Përfundim:** Inventari aktual shqip dhe harta e re e kategorive kalojnë kontrollet strukturore. Hapat e hapur janë ri-verifikimi me binarin gjerman, kontrolli i nëntë referencave CSS legacy, auditimi vizual/akademik i faqeve dhe më pas vazhdimi i arkitekturës së bibliotekës e platformës mësimore.
