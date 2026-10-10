---
id: T-029
title: Tez §5: y = й senaryosunun diakritik yükü karşılaştırması
status: review
owner: claude
suggested: claude
files: [research/letter_freq.py, research/letter_freq.json, research/letter_freq_report.txt, gen_thesis.js, docs/*.docx]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-035. Kullanıcının sorusu: й için y seçilseydi ne olurdu? Yanıtın ölçülebilir kısmı teze girer: y → й olunca ъ diakritikli harf almak zorunda kalır; Latin metindeki diakritikli harf payı buna göre ne kadar artar.

## Yöntem

`research/letter_freq.py` artık дж ve ьо ikili sayımlarını ve iki payı hesaplar: Latin harf sayısı = Kiril harf − дж − ьо; diakritikli = я ю ч ш щ + (ж − дж) + ьо + дж. İkinci senaryo aynı paya ъ eklenir. Değerler `research/letter_freq.json` (`diacritic_share_percent`, `diacritic_share_if_y_for_j_percent`), tez yer tutucuları `{{DIA%}}`, `{{DIA2%}}`.

## Kabul ölçütleri

- [x] Betik genişletildi, korpusta yeniden çalıştırıldı; JSON ve rapor güncel.
- [x] §5'e cümle eklendi; docx yeniden üretildi, yer tutucu kalmadı; `npm test` geçiyor.
- [ ] Codex incelemesi (tez olgusal iddiası): hesap tanımı ve cümle uyumu.

## Notlar

- İnceleyen: codex.
