---
id: T-037
title: щ kaldırılır: dönüştürücü щ ↔ št, kasa, istisnalar, testler
status: done
owner: claude
suggested: claude
files: [src/translit.js, test/*.js, README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-042. Dönüştürücü: щ → št (Щ → Št ya da ŠT bağlama göre); ters yönde št → щ, Št/ŠT → Щ. İstisna: ш+т'nin gerçekten iki harf olduğu durumlar (ш-sonlu dişil ad + та: пустошта; ST_STEMS listesi) ve yabancı adlar (bilinen sınırlama). Alfabe sabiti 30 harf. Ölçüm (2026-10-10): sözlükte шт içeren sözcük 0; Leipzig korpusunda щ 288 918, шт 74 (neredeyse hepsi yabancı ad; tek Bulgarca kural пустош+та).

## Kabul ölçütleri

- [x] Testler önce güncellenir: щ→št, Щ→Št/ŠT, št→щ, пустошта istisnası, mevcut gidiş-dönüş testleri (tez, sözlük 78 238 × 3 kasa) geçer.
- [x] `ALPHABET` 30 harf; ş girişte yine kabul edilir (ş → щ, eski metinler için) ama üretilmez.
- [x] README: alfabe satırı, bilinen sınırlama (yabancı adlardaki шт).

## Devir notu

- 2026-10-10 22:23: Önce testler güncellendi (щ→št, Щ→Št/ŠT, št→щ, пустошта istisnası, Кшиштоф sınırlaması, opts.stStems, eski ş/ș girdisi), sonra kod: CYR2LAT щ→"št", kasa bağlamı; toCyrillic sözcük bazlı, ST_STEMS. 22/22 test; sözlük 78 238 × 3 kasa sıfır hata. README alfabe ve açıklama; AGENTS/package 31 ifadeleri T-040'ta.
