NA’VI v20.5 — FOUNDATIONS OF FLUENCY

INSTALL (GitHub Pages)
1. Back up progress and personal recordings using the existing app settings.
2. Replace only index.html and sw.js at the root of the existing repository.
3. Commit and reload the same site address. If the old version persists, reload again after the new service worker activates.
4. Open Practice > Foundations of Fluency. Keep the original media files, source JSON packs, dictionary audio, and other assets in the repository.
5. Do not clear site data. No storage keys, prior lesson IDs, or private dialogue IndexedDB store are changed.

WHAT CHANGED
- Protected one question variant for each eligible concept allocated to each compact workbook round (325 rounds checked in browser). Existing adaptive review is appended instead of replacing required content.
- Mastery evidence guides choice vs. recall vs. construction variants where available; older saved progress and scores are retained. New exercises also have a separate catch-up hub.
- 77 new source-derived grammar/application drills, 8 reading passages, 14 cultural questions, and 3 contextual scene prompts; dialogue comprehension and exact-reference listening practice.
- 90 workbook contents objectives mapped to indexed exercises, including adapted drills for workbook exercise headings. Not a full answer key for every original exercise item.
- Clarified lexical distinctions; normalized apostrophe typography, case, spacing and final punctuation while retaining lexical accents. Selected valid case/word-order variants are explicitly listed. Does not constitute a complete grammar parser.
- Vocabulary evidence panel covers original source bank and currently loaded vocabulary. Audit statuses distinguish literal source/dictionary matches from items needing manual review.

AUDIT LIMITATIONS
- 537 vocabulary audit rows (including 371 original source-bank pairs, seed and current runtime entries; duplicates across sources retained). Automated cross-check against supplied workbook and dictionary PDF is not certification of every translation or POS. Uncertain entries are marked for review.
- All 264 cultural pages inventoried and existing indexed questions flagged for manual semantic review. 14 new source-checked cultural questions added; many pages are reading-only or illustrations and do not yet have dedicated scored questions.
- 93/93 audio clip intervals are within original MP3 durations. Spoken labels and cut edges are not acoustically verified. No private recording automatically approved or republished. Existing private review and synthetic fallback retained.
- Representative video frames inspected; 3 unambiguous action/movement exercises added. Full device/media playback remains untested.
- Browser smoke test used about:blank with emulated local storage because ordinary navigation is blocked in this environment. Tested startup, full compact-bank selection and reading rendering; not a live GitHub deployment or real device/storage migration test.
