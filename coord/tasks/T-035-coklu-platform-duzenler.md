---
id: T-035
title: Çok platformlu klavye düzenleri: FUTO, FlorisBoard, AnySoftKeyboard, Linux XKB, macOS; Gboard/SwiftKey/Typewise/iOS gerekçesi
status: done
owner: claude
suggested: claude
files: [keyboard/gen_layouts.py, keyboard/android/*, keyboard/linux/*, keyboard/macos/*, keyboard/README.md, README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-040. Araştırma (2026-10-10, kaynaklar keyboard/README.md): FUTO özel düzeni YAML olarak uygulama içi editöre alır (docs.keyboard.futo.tech, LayoutSpec.md); FlorisBoard Flex uzantısı (zip: extension.json + layouts/characters/*.json; yerleşik org.florisboard.layouts yapısı); AnySoftKeyboard yalnız dil paketi APK'sıyla (LanguagePack README; derleme JDK/Gradle ister, makinede JDK yok); Gboard/SwiftKey/Typewise özel düzen almaz; iOS sistem düzeyinde almaz.

## Kabul ölçütleri

- [x] `keyboard/gen_layouts.py` tek kaynaktan üretir: FUTO yaml, FlorisBoard flex, ASK xml, XKB symbols, macOS keylayout.
- [x] Yapısal doğrulama: flex zip içeriği ve 31 harf (11/11/9); ASK XML ve keylayout XML geçerli (Ukelele kontrol karakteri referansları hariç); XKB 52 tuş, keysym adları standart; FUTO `[i, ì]` liste biçimi.
- [x] `keyboard/README.md`: platform tablosu, kurulum adımları, üretilemeyen platformların gerekçesi; ana README tablo ve destek matrisi.
- [x] `npm test` geçiyor.

## Notlar

- Cihaz/makine doğrulaması yok (Linux, Mac, Android cihaz yok). FlorisBoard `popup` alanı ve içe aktarma yolu sürüme bağlı olabilir; belgede işaretli.
- Codex emekli (D-039); inceleme yok.
