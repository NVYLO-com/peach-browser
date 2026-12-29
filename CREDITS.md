# Peach Browser credits and licences

Peach Browser is built on:

- **Chromium** — The Chromium Authors, BSD-3-Clause and others. Full list: `chrome://credits`.
- **ungoogled-chromium** and **ungoogled-chromium-portablelinux** — the ungoogled-software contributors,
  BSD-3-Clause (`LICENSE.ungoogled-chromium`, `LICENSE.portablelinux`).
- **BrowserOS** (https://github.com/browseros-ai/BrowserOS) — inspiration for the agent's home screen; the
  Peach icons and branding files were prepared in a BrowserOS-based project. Source: https://github.com/NVYLO-com/peach-browser.

BrowserOS and BrowserClaw are names of their owners. Peach Browser is not affiliated with or endorsed by them.

The safety blocker in "Peach tools" uses URLhaus data (https://urlhaus.abuse.ch) as packaged by
malware-filter (https://gitlab.com/malware-filter/urlhaus-filter), and phishing data from OpenPhish,
PhishTank and ipthreat.net as packaged by https://gitlab.com/malware-filter/phishing-filter.

Peach Block, the built-in ad blocker, is a changed version of uBlock Origin Lite by Raymond Hill
(GPL-3.0): https://github.com/uBlockOrigin/uBOL-home. The changes are in peach/peach-block/
(change.py lists them) and are under the same licence. It is not made or supported by the uBlock
Origin project. It also uses HaGeZi's Light list (GPL-3.0): https://github.com/hagezi/dns-blocklists

The Geist typeface is by The Geist Project Authors (SIL Open Font License 1.1):
https://github.com/vercel/geist-font

The Gmail, YouTube, Claude, Facebook, GitHub and Google Maps icons on the home page are
trademarks of their owners and only mark links to those sites.

The scam list is Jarelllama's Scam Blocklist (GPL-3.0): https://github.com/jarelllama/Scam-Blocklist. Peach downloads it;
it is not part of the files.

Location on Linux comes from BeaconDB (https://beacondb.net).

The word lists for spell check are Chromium's Hunspell dictionaries, by many authors and under
several licences (Apache-2.0, GPL, LGPL, MPL-1.1, MIT, CC-BY-4.0 and others). See dictionaries/LICENSE and
README.chromium here. Their sources: https://chromium.googlesource.com/chromium/deps/hunspell_dictionaries

The WhatsApp, Telegram, Messenger, Instagram, YouTube Music and Spotify icons are from Simple Icons
(https://simpleicons.org, CC0-1.0). They are trademarks of their owners and only mark links to those sites.

The Sinhala word list is made from LibreOffice's si_LK dictionary, Copyright (C) 2010
Laknath Semage, GPL-3.0-or-later. Its source is in dictionaries/source/, the licence in LICENSE_si_LK.txt.

Subtitles and typing by voice use Transformers.js (Apache-2.0) and ONNX Runtime Web (MIT, Microsoft). The speech model, Whisper base by OpenAI (Apache-2.0), is fetched by the user.

Text in pictures is read by Tesseract.js and the Tesseract language files (Apache-2.0).

The natural voices of "Read aloud" are Piper voices trained by Bryce Beattie on public-domain recordings: Linda (LJ Speech) and
Norman (LibriVox). Their pronunciation comes from eSpeak NG (GPL-3.0-or-later, https://github.com/espeak-ng/espeak-ng), in the
build of phonemizer.js 1.2.1 (Apache-2.0, https://github.com/xenova/phonemizer.js); see read-aloud/.
