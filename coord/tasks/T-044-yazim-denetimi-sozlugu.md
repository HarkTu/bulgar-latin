---
id: T-044
title: Bulgar Latin yazım denetimi sözlüğü (Hunspell)
status: done
owner: claude
suggested: claude
files: [gen_spell.js, package.json, data/bg_BG/bg_BG.aff, data/bg_Latn/hunspell/*, test/spell.test.js, README.md]
created: 2026-10-11
updated: 2026-10-11
---

## Amaç

Kullanıcı isteği (2026-10-11, sözleri: "yazım denetimi sözlüğünü de üret"; indirme onayı: "evet, indir ve sözlüğü üret").

## Yapılan

- `data/bg_BG/bg_BG.aff` indirildi (LibreOffice/dictionaries, sözlükle aynı sabit commit; 58 189 bayt; SHA-256 kaynak notunda).
- `gen_spell.js` + `npm run build:spell`: Kiril açılım → dönüştürme → Latin kural türetme → küme eşitliği doğrulaması. Ayrıntı `data/bg_Latn/SOURCE.md`.
- Çıktı: `data/bg_Latn/hunspell/bg_Latn.dic` (104 873 satır) ve `bg_Latn.aff` (6 631 kural; TRY, KEY, MAP, REP).
- `test/spell.test.js`: üreticiden bağımsız denetleyici; örnek metin, çekimli biçimler, büyük harf, yanlış ve eski yazımların reddi. 30/30.

## Bulgular

- Sözlüğün bütün çekimli biçimleri açıldığında 867 136 farklı Kiril biçim çıkıyor; 867 135'i gidiş-dönüşte korunuyor, çakışma yok. Geri dönmeyen tek biçim `хвърлейа` kaynak sözlüğün hatası. Bu, 78 238 köklü testten on kat geniş bir geri çevrilebilirlik kanıtı; teze henüz yazılmadı.
- Kaynak sözlükte `ѝ` yok; Latin sözlüğe `ì` olarak eklendi.

## Açık kalan

- Gerçek Hunspell motoruyla ve bir uygulamada deneme (araç kurulumu gerekir; kullanıcı onayı bekler).
- LibreOffice `.oxt` ya da Firefox `.xpi` paketi.
- 867 135 biçimlik sonucu teze (§12) ve teste işlemek.
