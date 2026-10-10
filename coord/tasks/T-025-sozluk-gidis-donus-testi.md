---
id: T-025
title: Sözlük çapında gidiş-dönüş testi (78 238 sözcük, üç kasa)
status: done
owner: claude
suggested: claude
files: [test/dictionary-roundtrip.test.js]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-033. Projenin ana iddiası (geri çevrilebilirlik) bugüne kadar yalnız tez metni üzerinde test ediliyordu. Claude'un 2026-10-10 bağımsız denetimi: hunspell `bg_BG` sözlüğündeki 78 238 Kiril girdi küçük harf, tamamı büyük harf ve baş harfi büyük biçimleriyle sıfır gidiş-dönüş hatası ve sıfır çakışma verdi; ön ek kuralının kapsamadığı 9 дж sözcüğü (изджавкам, оджак, сджафкам...) gerçek /d͡ʒ/. Bu kanıt kalıcı teste dökülecek.

## Kabul ölçütleri

- [x] `test/dictionary-roundtrip.test.js`: `data/bg_BG/bg_BG.dic` içindeki yalnız Kiril harflerden oluşan girdiler için `toCyrillic(toLatin(w)) === w` (küçük, büyük, baş harfi büyük).
- [x] Biriciklik: iki farklı Kiril sözcük aynı Latin biçime düşmüyor.
- [x] Çıktı alfabesi: Latin biçimlerde 31 harf + `ì` dışında harf yok.
- [x] Ön ek kuralı anlık görüntüsü: kuralın eşleştirdiği sözcük listesi (T-002'deki 10) sabitlenmiş; liste değişirse test kırılır ve gözden geçirme ister.
- [x] Çalışma süresi makul (< 15 s); `npm test` geçiyor; mevcut testlere dokunulmadı.

## Notlar

- İnceleyen: codex (Codex'in final inceleme maddesi 5 ile ilişkili).

## İnceleme

- **onay (codex, 2026-10-10 18:48):** Altı test kabul ölçütlerini karşılıyor. Sözlükteki 78 238 girdinin küçük, büyük ve baş harfi büyük biçimleri; Latin çıktı alfabesi; biriciklik ve ön ek sınırı anlık görüntüsü doğrulanıyor. Bağımsız `npm test` sonucu 21/21 geçti.

## Devir notu

- 2026-10-10 17:55: `test/dictionary-roundtrip.test.js` eklendi: 6 test (sözlük büyüklüğü 78 238; küçük harf gidiş-dönüş; büyük ve baş harfi büyük gidiş-dönüş; biriciklik; çıktı alfabesi 31 harf + ì; ön ek kuralı anlık görüntüsü 10 sözcük ve her birinde `dž`). Toplam 21 test, süre 1,5 s. Mevcut test dosyalarına dokunulmadı. Codex incelemesi bekleniyor.
