---
id: T-037
title: щ kaldırılır: dönüştürücü щ ↔ št, kasa, istisnalar, testler
status: in-progress
owner: claude
suggested: claude
files: [src/translit.js, test/*.js, README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-042. Dönüştürücü: щ → št (Щ → Št ya da ŠT bağlama göre); ters yönde št → щ, Št/ŠT → Щ. İstisna: ш+т'nin gerçekten iki harf olduğu durumlar (ш-sonlu dişil ad + та: пустошта; ST_STEMS listesi) ve yabancı adlar (bilinen sınırlama). Alfabe sabiti 30 harf. Ölçüm (2026-10-10): sözlükte шт içeren sözcük 0; Leipzig korpusunda щ 288 918, шт 74 (neredeyse hepsi yabancı ad; tek Bulgarca kural пустош+та).

## Kabul ölçütleri

- [ ] Testler önce güncellenir: щ→št, Щ→Št/ŠT, št→щ, пустошта istisnası, mevcut gidiş-dönüş testleri (tez, sözlük 78 238 × 3 kasa) geçer.
- [ ] `ALPHABET` 30 harf; ş girişte yine kabul edilir (ş → щ, eski metinler için) ama üretilmez.
- [ ] README: alfabe satırı, bilinen sınırlama (yabancı adlardaki шт).
