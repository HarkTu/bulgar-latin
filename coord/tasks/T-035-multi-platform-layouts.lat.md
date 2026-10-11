---
id: T-035
title: Klaviaturni podredbi za mnogo platformi: FUTO, FlorisBoard, AnySoftKeyboard, Linux XKB, macOS; obosnovka za Gboard/SwiftKey/Typewise/iOS
status: done
owner: claude
suggested: claude
files: [keyboard/gen_layouts.py, keyboard/android/*, keyboard/linux/*, keyboard/macos/*, keyboard/README.md, README.md]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-035-multi-platform-layouts.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-040. Proučvane (2026-10-10, iztočnicite sa v keyboard/README.md): FUTO priema potrebitelska podredba kato YAML vyv vgradenija v priloženieto redaktor (docs.keyboard.futo.tech, LayoutSpec.md); FlorisBoard — razširenie Flex (zip: extension.json + layouts/characters/*.json; strukturata na vgradenoto org.florisboard.layouts); AnySoftKeyboard — samo črez APK s ezikov paket (LanguagePack README; kompiliraneto iziskva JDK/Gradle, na mašinata näma JDK); Gboard/SwiftKey/Typewise ne priemat potrebitelska podredba; iOS ne priema na sistemno ravnište.

## Kriterii za priemane

- [x] `keyboard/gen_layouts.py` generira ot edin iztočnik: FUTO yaml, FlorisBoard flex, ASK xml, XKB symbols, macOS keylayout.
- [x] Strukturna proverka: sydyržanie na flex zip i 31 bukvi (11/11/9); ASK XML i keylayout XML sa validni (s izklüčenie na prepratkite kym upravlävašti znaci na Ukelele); XKB — 52 klaviša, imenata na keysym sa standartni; FUTO — spisyčen format `[i, ì]`.
- [x] `keyboard/README.md`: tablica na platformite, stypki za instalirane, obosnovka za platformite, za koito ne može da se generira podredba; glavnijat README — tablica i matrica na poddryžkata.
- [x] `npm test` minava.

## Beležki

- Näma proverka na ustrojstvo/mašina (näma Linux, Mac, ustrojstvo s Android). Poleto `popup` na FlorisBoard i pytät za importirane može da zavisät ot versijata; otbeläzano e v dokumenta.
- Codex e otteglen ot proekta (D-039); pregled näma.
