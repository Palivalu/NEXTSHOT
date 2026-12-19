# NEXTSHOT — Content and copyright register

**Review date:** 19 December 2026  
**Operator declared for NEXTSHOT:** PRIAM · Tetova, North Macedonia  
**Contact for rights notices:** artidramatik@gmail.com  
**Status:** inventory and source-credit review completed; distribution rights are NOT fully cleared.

## 1. Scope and method

This register records what can be verified from the repository, the retained source archive, source attribution pages and licence notices. A filename, source archive, visible credit, educational purpose or successful build is not proof of permission to reproduce or distribute a work.

The register distinguishes:
- provenance and attribution evidence;
- software licence notices;
- permission to reproduce and distribute book text, photographs, illustrations, covers, video and other third-party works.

## 2. Book I — Gjuha Filmike

The source attribution page at app/Gjuha-Filmike-Final/www/legacy/Info/index.html identifies:

- **Source copyright notice:** © 2011–2016 Bildungshaus Schulbuchverlage Westermann Schroedel Diesterweg Schöningh Winklers GmbH.
- **Source publisher:** Schöningh Verlag, Jühenplatz 1–3, 33098 Paderborn.
- **Book authors:** Katharina Barkowsky, Kerstin Hüsemann, Johannes Rose and Olaf Schneider.
- **Language supervision:** Simone Duxbury-Ziemer and Samantha Hooton.
- **Icon design in the source material:** Barbara Schneider.

The source page also records individual image credits, including works attributed to Vincent van Es, Sascha Burkard/Fotolia, Eliot Lash (CC BY-SA 3.0), Caro/Frank Sorge, Focus Features/Cinetext, Mike1024 (public domain), Konstantin Sutyagin/Fotolia, Zoonar.com/Ingo Schulz, vario images, and the publisher archive.

**Important finding:** the repository preserves this attribution information, but it does not contain a complete set of signed permissions or licence grants authorising NEXTSHOT/PRIAM to redistribute the entire book, its text, cover artwork and all embedded third-party media. The source copyright notice and publisher attribution make the source clear; they do not grant redistribution rights.

## 3. Media inventory

The current source branch contains:
- **998** image/video/media-type files across the repository tree (including legacy book media and app artwork). Every file is listed with its path, Git blob hash, size, type, asset group and current rights-review status in [CONTENT-ASSET-INVENTORY.csv](CONTENT-ASSET-INVENTORY.csv);
- **1,484** files in the legacy content directory;
- source audit records **995** graphic/video files in the legacy package and **1,270** local HTML media references.

The automated build validates that local references resolve and that offline precache paths exist. This verifies package integrity and offline availability, not copyright ownership or licence scope.

### Media clearance status

| Asset group | Evidence found | Rights status | Required action |
|---|---|---|---|
| Book cover images | Publisher/source credit and retained original files | **Not cleared for redistribution** | Obtain written permission or replace/remove before public distribution |
| Images credited to named photographers/agencies | Individual credits; some named licence/public-domain claims | **Partially documented; not fully cleared** | Verify each exact asset, source, licence version, attribution and conditions |
| Other publisher-archive images | General source credit | **Not cleared individually** | Obtain publisher permission or replace/remove |
| German-language SVG illustrations | Retained source artwork and source archive | **Not cleared for redistribution** | Confirm ownership/licence and derivative/localisation rights |
| App-created NEXTSHOT interface and original code | Project source and commit history | **Project-created work, subject to third-party dependency audit** | Preserve authorship history and audit embedded dependencies |
| App icon and branding assets | NEXTSHOT project assets | **Project asset; provenance should be retained** | Confirm all constituent artwork is original or licensed |
| Videos and animated files | Present in local package | **Not cleared as a group** | Asset-by-asset provenance and permission review |

No unverified media has been labelled “free to use” merely because it is available in the archive or is educational.

## 4. Software and third-party code

The legacy www/legacy/Info/licenses.html preserves MIT-style licence notices for jQuery, jQuery UI, jQuery clueTip and jQuery UI Touch Punch. These notices must remain with the relevant software.

The current application package declares Capacitor Android/Core/App and Playwright dependencies. This register is not yet a complete software bill of materials: transitive npm/Gradle dependencies and their licence texts have not all been inventoried in this review. The build workflow installs dependencies and builds the APK, but that is not a licence audit.

**Required before a commercial/public release:** generate and review an SBOM for the exact release commit and APK, confirm all notices are included, and check any copyleft, attribution, source-offer or redistribution conditions.

## 5. What is cleared and what is not

### Can be treated as NEXTSHOT project work
- The NEXTSHOT product concept and product naming created for this project.
- The newly developed platform structure, application workflows and original code authored for NEXTSHOT, subject to the dependency audit.
- Original documentation and content demonstrably authored for NEXTSHOT.

### Must remain separately attributed and not be claimed as NEXTSHOT-authored
- Gjuha Filmike Book I and its identified authors.
- Publisher-owned source material and cover images.
- Third-party photographs, illustrations, SVGs, video and other media.
- Third-party software and open-source components.

### Not yet established
- A licence or written permission covering redistribution of the complete Gjuha Filmike Book I inside an APK or other public distribution channel.
- Complete rights clearance for every embedded photograph, illustration, cover and video.
- Complete third-party software dependency/SBOM clearance.

## 6. Release gate

**Do not publish or distribute a public APK containing uncleared Book I content until one of the following is documented for each protected item or applicable collection:**

1. written permission/licence from the relevant rights holder covering the intended digital reproduction, offline packaging and public distribution; or
2. a verified licence that permits the intended use and whose conditions are satisfied; or
3. removal/replacement of the uncleared item with an original or properly licensed alternative.

For Book I as a whole, obtain permission from the party authorised to license the relevant book text and publisher-owned material. Separate permissions may still be needed for third-party photographs and illustrations.

A rights-holder notice should be sent to **artidramatik@gmail.com**. The published rights procedure provides for temporary restriction during review, prompt removal/replacement where permission cannot be established, correction of false or missing attribution, and an appropriate clarification/apology where warranted. Amicable settlement is voluntary and is not a condition for removal.

## 7. Conclusion

The source and attribution inventory is now documented. The repository has preserved the named authors, publisher and available image credits. **The copyright clearance itself is not complete.** The key unresolved item is permission to distribute Gjuha Filmike Book I and the rights status of its embedded media. This is a release blocker, not a reason to misrepresent the book as NEXTSHOT's original work.

This register is an operational audit, not legal advice or a legal opinion. Have the final permissions and release arrangement reviewed by a North Macedonian intellectual-property lawyer.
