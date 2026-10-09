---
id: T-006
title: Tezdeki bütün Kiril sözcüklerle gidiş-dönüş testi
status: done
owner: codex
suggested: codex
files: [test/thesis-roundtrip.test.js]
created: 2026-10-09
updated: 2026-10-09
---

## Amaç

Dönüştürücünün temel iddiası geri çevrilebilirlik. Bugünkü testler yaklaşık 30 elle seçilmiş örnek kullanıyor. Tez kaynağında ise yaklaşık 1 300 farklı Kiril sözcük var. Bu sözcüklerin hepsinde `toCyrillic(toLatin(w)) === w` eşitliğinin sağlandığını otomatik olarak denetlemek, düşük riskli ve değerli bir ilk görev.

## Kabul ölçütleri

- [x] Yeni bir test dosyası `gen_thesis.js` kaynağındaki bütün Kiril sözcükleri çıkarıyor ve her biri için gidiş-dönüş eşitliğini denetliyor.
- [x] Test, `gen_thesis.js` dosyasını çalıştırmadan, yalnızca kaynak metnini okuyarak çalışıyor. Betiği çalıştırmak `docs/` altına dosya yazar.
- [x] Bilerek dönüştürülmeyen harfler açıklanmış bir izin listesiyle ele alınıyor. Örnek: tarihî `ѣ`, `ѫ` ve açıkta kalan `ь`.
- [x] Test başarısız olan bir sözcük bulursa, sözcük ve beklenen ile gerçek çıktı görev dosyasına yazıldı. Dönüştürücü kuralı değiştirilmedi, bu ayrı bir görev ve inceleme gerektirir.
- [x] Bağımlılık eklenmedi ve `npm test` geçiyor.

## Notlar

- İlgili kararlar: D-001, D-003, D-007.
- `src/translit.js` dosyasına dokunma. Bir hata bulursan rapor et.

## Devir notu

- `test/thesis-roundtrip.test.js`, `gen_thesis.js` dosyasını çalıştırmadan kaynak metnini okuyor ve 1.287 benzersiz Kiril sözcüğü çıkarıyor.
- Her sözcük için `toCyrillic(toLatin(word)) === word` eşitliği denetlendi; başarısız sözcük bulunmadı.
- Bulgar alfabesi dışındaki tarihî ve yabancı Kiril harfleri ile açıkta kalan `ь`, gerekçeli bir izin listesinde tutuluyor. Envantere açıklanmamış yeni bir harf girerse test ayrıca hata veriyor.
- Dönüştürücü kuralları ve bağımlılıklar değiştirilmedi.
- Doğrulama: `npm test` geçti (11/11).
- Kalan iş veya bilinen risk yok.

## İnceleme
