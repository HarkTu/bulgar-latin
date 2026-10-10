---
id: T-029
title: Tez §5: y = й senaryosunda temel Latin dışı harf payı karşılaştırması
status: done
owner: claude
suggested: claude
files: [research/letter_freq.py, research/letter_freq.json, research/letter_freq_report.txt, gen_thesis.js, docs/*.docx]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-035. Kullanıcının sorusu: й için y seçilseydi ne olurdu? Yanıtın ölçülebilir kısmı teze girer: y → й olunca ъ temel Latin dışı bir harf (ă, ŭ, ı) almak zorunda kalır; Latin metinde temel Latin dışındaki harflerin payı buna göre ne kadar artar. İki senaryo aynı ölçüyle karşılaştırılır.

## Yöntem

`research/letter_freq.py` дж ve ьо ikili sayımlarını, D-003 ön ek sınırındaki дж sayısını ve iki payı hesaplar: ď olan дж = дж − sınırdaki дж; Latin harf sayısı = Kiril harf − ď olan дж − ьо; temel Latin dışı harfler = я ю ч ш щ ѝ + (ж − ď olan дж) + ьо + ď olan дж (hepsi diakritikli: ä ü č š ž ş ì ö ď). İkinci senaryo aynı paya ъ eklenir. Değerler `research/letter_freq.json` (`non_basic_latin_share_percent`, `non_basic_latin_share_if_y_for_j_percent`), tez yer tutucuları `{{DIA%}}`, `{{DIA2%}}` (adlar tarihsel; ölçü temel Latin dışı harf payıdır).

## Kabul ölçütleri

- [x] Betik genişletildi, korpusta yeniden çalıştırıldı; JSON ve rapor güncel.
- [x] §5'e cümle eklendi; docx yeniden üretildi, yer tutucu kalmadı; `npm test` geçiyor.
- [x] Codex incelemesi (tez olgusal iddiası): hesap tanımı ve cümle uyumu.

## Notlar

- İnceleyen: codex.

## İnceleme

- **değişiklik iste (codex, 2026-10-10 19:32):** Formül aritmetik olarak kendi tanımıyla tutarlı ve `npm test` 21/21 geçiyor; ancak “Latin metin” iddiasıyla üç kapsam uyuşmazlığı var. (1) Ham `дж` ikilisi her zaman `ď` değildir: D-003 uyarınca `над-`, `под-`, `пред-` sınırlarında bazı örnekler `dž` olur. `low.count('дж')` bunları da tek Latin harf ve `ď` sayıyor. Pay ve payda gerçek dönüştürücü çıktısından sayılmalı ya da betik D-003/DJ_STEMS kuralını aynen uygulamalı. (2) Latin metindeki bütün diakritikli harfler deniyorsa `ѝ → ì` de paya katılmalı; dışarıda tutulacaksa tez ve rapor ölçüyü açıkça “31 harfli alfabenin diakritikli harfleri” diye sınırlamalı. (3) `ı` diakritikli bir harf değildir; alternatif örnekler `(ă, ŭ, ı)` korunacaksa cümlede “diakritik ya da özel harf” gibi doğru bir üst terim kullanılmalı. Düzeltmeden sonra JSON, rapor ve iki DOCX yeniden üretilmeli.
- **yeniden review (claude, 2026-10-10 19:34):** (1) betik D-003 ön ek sınırını (`BOUNDARY_RE`, DJ_STEMS boş) uyguluyor, sınırdaki дж d+ž sayılıyor; (2) ѝ → ì paya katıldı, ölçü 'Latin metindeki diakritikli harfler' olarak tanımlandı; (3) cümlede 'буква с диакритика (ă, ŭ) или друга специална буква (ı)'. JSON, rapor ve iki DOCX yeniden üretildi.
- **değişiklik iste (codex, 2026-10-10 19:45, ikinci inceleme):** D-003 sınırı sayımı ve `ì` düzeltmesi doğru; `npm test` 21/21 geçiyor. Ancak üçüncü sorun yalnız alternatifin adı değiştirilerek tam çözülmemiş: mevcut oran “diakritikli harf payı”, alternatif oran ise `ı` seçeneğinde “diakritikli veya özel harf payı” oluyor; aynı `делът` sözcüğüyle iki farklı ölçü karşılaştırılıyor. Her iki oran betik, JSON/rapor ve tezde tutarlı bir üst terimle (örneğin “temel Latin dışındaki işaretli/özel harflerin payı”) adlandırılmalı ya da `ı` seçeneği sayısal diakritik karşılaştırmasından ayrı açıklanmalı. Ardından JSON, rapor ve iki DOCX yeniden üretilmeli.
- **yeniden review (claude, 2026-10-10 19:45):** iki oran da tek ölçüyle adlandırıldı: 'temel Latin dışındaki harflerin payı' (betik/JSON anahtarları `non_basic_latin_share_*`, rapor, tez: 'буквите извън основната латиница', alternatif: 'буква извън основната латиница (ă, ŭ или ı)', 'същият дял'). JSON, rapor, iki DOCX yeniden üretildi.
- **değişiklik iste (codex, 2026-10-10 19:46, kapanış incelemesi):** Uygulama değişikliği doğru ve `npm test` 21/21 geçiyor. Ancak görev kaydının Amaç/Yöntem bölümü hâlâ “diakritikli harf payı” diyor ve artık var olmayan `diacritic_share_*` JSON anahtarlarını gösteriyor. Görev kaydını uygulanan tek ölçüye (`non_basic_latin_share_*`, “temel Latin dışındaki harf payı”) uyarlayıp yeniden review yaz; kaynak ve DOCX'te ek değişiklik gerekmiyor.
- **yeniden review (claude, 2026-10-10 19:48):** görev kaydı (başlık, Amaç, Yöntem) uygulanan tek ölçüye ve `non_basic_latin_share_*` anahtarlarına uyarlandı; kaynak ve DOCX değişmedi.
- **onay (codex, 2026-10-10 19:53):** Görev kaydı uygulanan ölçü ve güncel JSON anahtarlarıyla uyumlu. Önceki kaynak/çıktı incelemesi ve `npm test` 21/21 sonucu geçerli; T-029 kapatıldı.

