---
id: T-041
title: Tez: §14 Klavye düzeni bölümü
status: done
owner: claude
suggested: claude
files: [gen_thesis.js, docs/*.docx, research/kbd_compare.py, research/kbd_compare.json, research/kbd_compare_report.txt, research/kbd_bgph1_dump.txt, keyboard/README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı isteği (2026-10-10, sözleri: "teze klavye düzeni bölümünü ekle"). Tezde klavye düzeni anlatılmıyordu.

## Yapılan

- `gen_thesis.js`: yeni "14. Клавиатурна подредба"; "Заключение" 15 oldu ve bölüme atıf cümlesi aldı. Alt başlıklar: Основа, Правила, Съответствие с фонетичната подредба, tablo (dört sıra; taban ve Shift), Препинателни знаци и символи, Натовареност, Сензорни клавиатури, Реализация и ограничения.
- `tbl()` isteğe bağlı sütun genişliği alıyor (yeni tablo üç sütun: 1326/3850/3850; eski tablolar değişmedi).
- `research/kbd_compare.py` + `research/kbd_bgph1_dump.txt`: Windows "Bulgarian (Phonetic Traditional)" (KLID 00040402, KBDBGPH1.DLL) dökümü ile `keyboard/bulgar-latin-bgph.klc` tuş tuş karşılaştırılır; sonuç `research/kbd_compare.json` (tez `{{KBDSAME}}` buradan okur) ve `kbd_compare_report.txt`.
- Yer tutucular: `{{KBDSAME}}` = 27; `{{KBD4%}}` = 2,34 (š ü ď č harflerinin Leipzig korpusundaki payı; š = ш + щ), `{{KBD26%}}` = 97,66.

## Doğrulanan olgular ve kaynakları

| İddia | Kaynak |
|---|---|
| БДС 5237-78 ağırlıklı olarak daktilo için; fonetik düzen yaygın ama БДС ile standartlaşmamış; geleneksel fonetik düzen QWERTY'nin Kiril harflerle değiştirilmiş biçimi; Bulgarca metin için „ “ ve – gerekli | Zinoviev, A. «Разширени български клавиатурни подредби», arXiv:0905.0484 [cs.HC], 2009 (özet, §3.1, §3.2; ar5iv üzerinden okundu) |
| Windows'ta düzenin adı "Bulgarian (Phonetic Traditional)", KLID 00040402 | Microsoft Learn, "Windows keyboard layouts" (ms.date 28.09.2026) |
| MSKLC 1.4 | Microsoft indirme sayfası (yayın 15.07.2024) |
| 30 harfin 27'si Kiril karşılığının tuşunda; taşınan č ve ü; ď yeni; Shift+3/6/7 = № € §; fonetik düzende # & ^ ` ~ [ ] { } \ \| yok; 32 ASCII simgesi yazılabiliyor; ölü tuş ve AltGr'de harf yok | `research/kbd_compare.py` (sistem dökümü, Windows 10.0.19044) |

Teze **alınmayanlar** (doğrulanamadı ya da kaynaklar çelişiyor): БДС 5237:2006'nın kabul durumu (Zinoviev "Aralık 2006'da kabul edildi" diyor, bir Ubuntu posta listesi iletisi kabul edilmediğini söylüyor); Gboard/SwiftKey/iOS'un özel düzen kabul etmediği; Android uygulamalarının açık kaynak oluşu.

## Düzeltme

Claude, D-047 görüşmesinde kullanıcıya „ “ ve – işaretlerinin "fonetik düzende var" olduğunu söylemişti. Sistem dökümü bunun yanlış olduğunu gösterdi: Windows "Bulgarian (Phonetic Traditional)" düzeninde bu işaretler yok. Karar (D-047) bu iddiaya dayanmıyor ve depoda bu iddia yazılı değil; kullanıcıya bildirildi.

## Açık kalan

- Düzen değişirse `python -I research/kbd_compare.py` yeniden çalıştırılmalı ve tez yeniden üretilmeli (`keyboard/README.md`'ye not düşüldü).
- Linux, macOS, Android düzenleri cihazda denenmedi; kullanıcı testi yok. Tez bunu "Реализация и ограничения" paragrafında açıkça yazıyor.
- 2026-10-11 00:01: D-048 sonrası §14 güncellendi: «Препинателни знаци и символи» paragrafı yeniden yazıldı (sık işaretler doğrudan ya da Shift ile; Amerikan ve Avrupa tuş yerleşimi farkı), tablonun ilk iki satırı ve karşılaştırma paragrafındaki köşe tuşu cümlesi uyarlandı.
