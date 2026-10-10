---
id: T-004
title: Windows klavye düzeni
status: in-progress
owner: codex
suggested: codex
files: [keyboard/*, README.md]
created: 2026-10-09
updated: 2026-10-10
---

## Amaç

Bugün hiçbir hazır klavye düzeni alfabenin 31 harfinin hepsini vermiyor. Microsoft Keyboard Layout Creator (MSKLC) ile derlenebilen bir `.klc` kaynak dosyası, alfabeyi gerçekten yazılabilir kılar.

## Kabul ölçütleri

- [ ] `keyboard/` altında bir `.klc` kaynak dosyası var. `ď č š ž ş ä ö ü ì` ve büyük harfleri tek tuşla ya da ölü tuşla yazılabiliyor.
- [ ] Tuş yerleşimi bir tablo olarak README'ye eklendi.
- [ ] Derleme ve kurulum adımları yazıldı. Derlemeyi kullanıcı MSKLC ile yapar.

## Engel

Temel düzen kullanıcının kararı: ABD QWERTY mi, Türkçe Q mu, Bulgarca fonetik mi?

## Devir notu

- 2026-10-10 14:42: Codex görevi üstlendi. D-019 gereği temel Türkçe Q olacak. Önce MSKLC `.klc` biçimi ve Türkçe Q tuş tablosu doğrulanacak; ardından dokuz ek harf ile büyük harf erişimi ve kurulum belgeleri hazırlanacak.

## İnceleme

### Engel kalktı, 2026-10-09

Kullanıcı kararı: temel düzen Türkçe Q (D-019).
