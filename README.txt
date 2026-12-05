NA'VI v20.7 — PATH TO FLUENCY
Incremental update for v20.6 Wildlife & Living Scenes

INSTALL
1. In the existing app, export a progress backup and any recordings using the existing tools. Keep all assets and browser storage.
2. Extract the update ZIP. Replace index.html and sw.js in the existing GitHub repository, at the same paths. Commit, then reopen the app when online. Do not change the site origin/path or delete the previous assets. README.txt is optional.
3. Open Review → Path to Fluency v20.7. Daily training is also linked from Hometree.
4. Use Explore Pandora → My private photos and videos to import additional images and video files locally (up to 25 MiB per file). No public redistribution is necessary. The six newest inline visuals were not supplied as accessible file bytes, so they are not embedded in this release. The prior 25 scenes remain unchanged.

FEATURES
New evidence by skill (recognition, recall, spelling, application, reading, listening; speaking self-rated), mistake history and targeted practice, adaptive daily plans, independent topic sample exams with 80% threshold, six curated grammar lab groups plus a verb-form selector, expanded offline dictionary, three branching dialogues, six themed locations, eight original practice-story chapters, private journal, printable HTML worksheets with answer keys, content-quality ledger and report export, full backup/restore of progress and known personal media stores.

BACKUPS
The existing localStorage profile key and all existing IndexedDB names are unchanged. New evidence is stored under path207 in the profile; imported private media uses a separate database. Full backups include progress and records from the known personal voice, dictionary, private dialogue, private still and new scene stores. The restore validates the file and adds missing media records without overwriting existing record keys. Optional progress replacement first writes a recovery snapshot. The full backup can contain private audio, images, writing and learning data; do not upload it to a public repository. The importer currently caps backup files at 200 MiB; original recovery tools remain available. Media-only restore keeps current progress. Restore across multiple stores is not atomic: a failed restore may have added some missing records but does not overwrite existing records. Reload after restoring. Export and inspect a backup before replacing progress.

TESTING AND LIMITATIONS
JavaScript syntax and browser smoke tests used emulated localStorage. New feature screens and representative quiz, dialogue, normalisation and evidence flows were checked. Network and browser-origin restrictions prevented a live GitHub and IndexedDB end-to-end migration/restore test. Do not assume actual browser data has been backed up until the downloaded backup is verified. The dictionary uses supplied source glosses, not a new expert-verified lexicon; uncertain parts of speech are labelled. Exams are samples, not independent proficiency certifications. Stories are original fictional practice; scenes illustrate themes, not necessarily exact locations. Existing synthetic voice remains approximate; no synthetic listening is certified. Original source and audio review limitations remain.
