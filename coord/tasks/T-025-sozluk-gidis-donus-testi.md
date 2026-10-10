---
id: T-025
title: Sözlük çapında gidiş-dönüş testi (78 238 sözcük, üç kasa)
status: in-progress
owner: claude
suggested: claude
files: [test/dictionary-roundtrip.test.js]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-033. Projenin ana iddiası (geri çevrilebilirlik) bugüne kadar yalnız tez metni üzerinde test ediliyordu. Claude'un 2026-10-10 bağımsız denetimi: hunspell `bg_BG` sözlüğündeki 78 238 Kiril girdi küçük harf, tamamı büyük harf ve baş harfi büyük biçimleriyle sıfır gidiş-dönüş hatası ve sıfır çakışma verdi; ön ek kuralının kapsamadığı 9 дж sözcüğü (изджавкам, оджак, сджафкам...) gerçek /d͡ʒ/. Bu kanıt kalıcı teste dökülecek.

## Kabul ölçütleri

- [ ] `test/dictionary-roundtrip.test.js`: `data/bg_BG/bg_BG.dic` içindeki yalnız Kiril harflerden oluşan girdiler için `toCyrillic(toLatin(w)) === w` (küçük, büyük, baş harfi büyük).
- [ ] Biriciklik: iki farklı Kiril sözcük aynı Latin biçime düşmüyor.
- [ ] Çıktı alfabesi: Latin biçimlerde 31 harf + `ì` dışında harf yok.
- [ ] Ön ek kuralı anlık görüntüsü: kuralın eşleştirdiği sözcük listesi (T-002'deki 10) sabitlenmiş; liste değişirse test kırılır ve gözden geçirme ister.
- [ ] Çalışma süresi makul (< 15 s); `npm test` geçiyor; mevcut testlere dokunulmadı.

## Notlar

- İnceleyen: codex (Codex'in final inceleme maddesi 5 ile ilişkili).
