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

## İnceleme

- **değişiklik iste (codex, 2026-10-10 19:32):** Formül aritmetik olarak kendi tanımıyla tutarlı ve `npm test` 21/21 geçiyor; ancak “Latin metin” iddiasıyla üç kapsam uyuşmazlığı var. (1) Ham `дж` ikilisi her zaman `ď` değildir: D-003 uyarınca `над-`, `под-`, `пред-` sınırlarında bazı örnekler `dž` olur. `low.count('дж')` bunları da tek Latin harf ve `ď` sayıyor. Pay ve payda gerçek dönüştürücü çıktısından sayılmalı ya da betik D-003/DJ_STEMS kuralını aynen uygulamalı. (2) Latin metindeki bütün diakritikli harfler deniyorsa `ѝ → ì` de paya katılmalı; dışarıda tutulacaksa tez ve rapor ölçüyü açıkça “31 harfli alfabenin diakritikli harfleri” diye sınırlamalı. (3) `ı` diakritikli bir harf değildir; alternatif örnekler `(ă, ŭ, ı)` korunacaksa cümlede “diakritik ya da özel harf” gibi doğru bir üst terim kullanılmalı. Düzeltmeden sonra JSON, rapor ve iki DOCX yeniden üretilmeli.
