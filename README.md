# GJUHA FILMIKE

A film-language learning and reference application in Albanian, built from the Albanian final source package and the German reference structure.

## Development status

- Stable baseline: `main` (kept untouched).
- Active development: `platform-foundation`.
- Review: [Pull Request #1](https://github.com/Palivalu/GjuhaFilmike/pull/1) — draft, not merged.
- Builds: [GitHub Actions](https://github.com/Palivalu/GjuhaFilmike/actions).

## Included in the development branch

- A–Z film terminology glossary: 426 entries.
- Topic browser reconstructed from the German source hierarchy: 27 categories, 136 placements, 113 unique linked pages.
- Analysis/checklist material: 35 tools.
- Albanian legacy dictionary illustrations with repaired relative paths and source-completion corrections.
- Local book editor with nested chapters/subchapters, cover preview, text, image, video and PDF blocks.
- Student-facing book shelf and structured chapter reader with local draft/published visibility.
- Local JSON backup/restore for book structures and linked media.
- Mobile scrolling, safe-area and fixed-navigation improvements.

## Downloading the Android test build

1. Open [GitHub Actions](https://github.com/Palivalu/GjuhaFilmike/actions).
2. Open the latest successful **Build Gjuha Filmike APK** run.
3. Download the `Gjuha-Filmike-APK` artifact and extract `app-debug.apk`.
4. Install it on Android. This is a debug test build, not a production-signed release.

The `Gjuha-Filmike-Modern-Development-ZIP` artifact is the complete updated Android/web project source. It is for development, not Android installation.

## Master roadmap

The complete 36-step implementation, testing and future-book plan is tracked in [docs/MASTER-ROADMAP.md](docs/MASTER-ROADMAP.md). These are planned items, not a claim that they are already functional. The roadmap also defines the requirement for locally bundled, offline-ready book media in the APK and explains the distinction between app-bundled assets and device-local uploads.

## Current limitations

The book editor, administrator PIN, draft/published state, books and media are stored locally on one device/browser. There are not yet secure shared teacher/student accounts, server-enforced permissions, cloud media storage, course enrollment or synchronization across devices. The proposed backend and teaching workflows are documented in [docs/PLATFORM-ARCHITECTURE.md](docs/PLATFORM-ARCHITECTURE.md).

The source comparison confirms page and illustration parity, but full human terminology and sentence-level proofreading of all 426 entries remains outstanding. Real Android-device testing of scrolling, media playback, backup/restore and responsive layouts is also required before release.

## Build overview

The workflow extracts the exact Albanian final ZIP, applies the source-controlled navigation, editor, reader, media-path and source-completion scripts, validates the result, then builds the Android debug APK and development ZIP. See [`.github/workflows/build-apk.yml`](.github/workflows/build-apk.yml).
