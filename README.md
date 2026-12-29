# Peach Browser

Downloads of Peach, a Chromium browser with a built-in ad blocker and an agent that works with your own AI.

**Get it at [peachbrowser.com](https://peachbrowser.com)** or from the [releases](../../releases/latest).

| Device | File |
|---|---|
| Linux (Ubuntu, Debian, Mint) | `.deb` for Intel and AMD (`amd64`) or ARM (`arm64`), updated with the system's updates |
| Linux (others) | `.AppImage` (`x86_64` or `aarch64`), updates itself |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.akyyra.carbon) |
| Windows 10 and 11 | `Peach-Setup-….exe`, or the `.zip` without installing; for Intel and AMD (`x64`) or ARM (`arm64`); updates itself |
| macOS 13 or later | `.dmg` for Apple chips (`arm64`) or Intel (`x64`), updates itself |

The Windows and Mac files are not signed with a paid certificate yet, so the system shows a warning the first time.

## What is in this repository

- **Releases:** the files to download. The release called "Update feed" is read by Peach to find updates.
- **`peach-block/`:** the source code of Peach Block, the ad blocker inside Peach. It is a changed version of
  [uBlock Origin Lite](https://github.com/uBlockOrigin/uBOL-home) by Raymond Hill, under the
  [GNU GPL version 3](peach-block/LICENSE). It is not made or supported by the uBlock Origin project.
  `build.sh` fetches the original and `change.py` makes every change.
- **`read-aloud/`:** the part of Peach that makes the natural voices speak. It uses [eSpeak NG](https://github.com/espeak-ng/espeak-ng)
  through [phonemizer.js](https://github.com/xenova/phonemizer.js) and is under the [GNU GPL version 3](read-aloud/LICENSE.espeak-ng) or later.
- **`branding/`:** the Peach icon and branding files.
- **`.github/workflows/build.yml`:** builds and tests the Windows, Mac and ARM versions. Peach's own source is not public.
- **`dictionaries/`:** the licences of the spell check word lists, and the source of the Sinhala one.
- **`CREDITS.md`:** the other projects Peach is built on.
