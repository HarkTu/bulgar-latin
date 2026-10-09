---
id: T-006
title: Tezdeki bütün Kiril sözcüklerle gidiş-dönüş testi
status: open
owner: —
suggested: codex
files: [test/thesis-roundtrip.test.js]
created: 2026-10-09
updated: 2026-10-09
---

## Amaç

Dönüştürücünün temel iddiası geri çevrilebilirlik. Bugünkü testler yaklaşık 30 elle seçilmiş örnek kullanıyor. Tez kaynağında ise yaklaşık 1 300 farklı Kiril sözcük var. Bu sözcüklerin hepsinde `toCyrillic(toLatin(w)) === w` eşitliğinin sağlandığını otomatik olarak denetlemek, düşük riskli ve değerli bir ilk görev.

## Kabul ölçütleri

- [ ] Yeni bir test dosyası `gen_thesis.js` kaynağındaki bütün Kiril sözcükleri çıkarıyor ve her biri için gidiş-dönüş eşitliğini denetliyor.
- [ ] Test, `gen_thesis.js` dosyasını çalıştırmadan, yalnızca kaynak metnini okuyarak çalışıyor. Betiği çalıştırmak `docs/` altına dosya yazar.
- [ ] Bilerek dönüştürülmeyen harfler açıklanmış bir izin listesiyle ele alınıyor. Örnek: tarihî `ѣ`, `ѫ` ve açıkta kalan `ь`.
- [ ] Test başarısız olan bir sözcük bulursa, sözcük ve beklenen ile gerçek çıktı görev dosyasına yazıldı. Dönüştürücü kuralı değiştirilmedi, bu ayrı bir görev ve inceleme gerektirir.
- [ ] Bağımlılık eklenmedi ve `npm test` geçiyor.

## Notlar

- İlgili kararlar: D-001, D-003, D-007.
- `src/translit.js` dosyasına dokunma. Bir hata bulursan rapor et.

## Devir notu

## İnceleme
