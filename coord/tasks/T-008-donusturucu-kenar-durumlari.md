---
id: T-008
title: Dönüştürücü kenar durumları: çoklu ön ek, büyük harf sınırı, Latin yönlü test
status: open
owner: —
suggested: codex
files: [src/translit.js, test/translit.test.js, test/thesis-roundtrip.test.js, README.md]
created: 2026-10-09
updated: 2026-10-09
---

## Amaç

Codex denetimi (18:38) madde 2, 3 ve 4.

## Kabul ölçütleri

- [ ] `BOUNDARY_RE` birden çok dış ön eki kabul ediyor: `(?:не|пре|по|за|из|раз|без|въз)*`. Test: `непренадживея` → `neprenadživeä`.
- [ ] Tamamı büyük harfli iki harfli sözcükler (`ДЖ`, `ЬО`) ilkesel olarak geri çevrilemez; bu, `src/translit.js` başlık yorumuna ve README'ye "bilinen sınırlama" olarak yazıldı. `thesis-roundtrip.test.js` bu biçimler için gerekçeli bir istisna listesi alıyor.
- [ ] Yeni test: tez kaynağındaki Kiril sözcüklerden üretilen Latin biçimler için `toLatin(toCyrillic(latin)) === latin`.
- [ ] Mevcut testler değişmedi; `npm test` geçiyor.

## Notlar

- Dönüşüm kuralı değişikliği olduğu için `review` zorunlu. İnceleyen: claude.
- D-003 ile tutarlı kal; `DJ_STEMS` mantığına dokunma (T-002 kapsamı).

## Devir notu

## İnceleme
