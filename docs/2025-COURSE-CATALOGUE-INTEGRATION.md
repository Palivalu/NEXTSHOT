# 2025 course catalogue integration

The build pipeline converts `platform-data/accreditation/2025-course-catalogue-v1.csv` into the offline JSON catalogue `www/2025-course-catalogue-v1.json`.

## Scope and integrity

- Film Directing: 56 rows across semesters I–VIII; 40 required/capstone rows and 16 elective placeholders; listed total 240 ECTS.
- Acting: 56 rows across semesters I–VIII; 40 required/capstone rows and 16 elective placeholders; listed total 240 ECTS.
- The importer validates all counts and ECTS sums before packaging.
- Course titles are preserved as extracted from the source. Empty course codes and empty weekly-hour cells remain empty/null rather than being inferred.
- Elective placeholders are not elective options. The separate list of elective alternatives is not added to mandatory course totals.

## Publication safeguard

This is an internal verified extraction from the 2025 programme elaborats, not proof that an accreditation decision is currently in force. The app labels the catalogue accordingly. Staff personal information from the source elaborats is not included. Programme publication must remain subject to confirmation of the official decision and validity period.
