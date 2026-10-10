---
id: T-038
title: Tez: щ = št (§8 yeniden yazıldı), П1, §12, §14; §9 đ karşılaştırması
status: done
owner: claude
suggested: claude
files: [gen_thesis.js, research/letter_freq.*, research/font_coverage_dj.*, test/thesis-roundtrip.test.js, docs/*.docx]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-042 ve "đ'yi §9'a dengeli biçimde yaz" isteği (2026-10-10).

## Yapılan

- Özet, П1 ("tek fonem için digraf yok"), ISO 9 tablosu, §4 harf tablosu (Щ → Št št), §5 payda listesi, §6 ç paragrafının son cümlesi, §12 (št kuralı ve пустошта istisnası), §13 (Ş kod noktası çıkarıldı), §14 (30 harf; 4+3 temel dışı harf).
- §8 baştan: karar, Romen ⟦șt⟧ emsali (Ferrand 2008, Transkribus 2023, DEX 2009), dört gerekçe (fonolojik, sistem, morfolojik т~щ nöbetleşmesi, pratik), geri çevrilebilirlik ölçümü (sözlükte шт 0; korpusta щ 288 918, шт 74), bedel (+%0,57 metin), reddedilen tek harfli adaylar.
- §9: font cümlesi `research/font_coverage_dj.py` raporuna bağlandı (421 yüz; č 254, đ 250, ď 248, ť 246, ġ 229, ĝ 226, ǆ 60) ve đ için dengeli karşılaştırma paragrafı (đ'nin üstünlüğü: her fontta doğru görünür; karşı gerekçeler: ses değeri /d͡ʑ/, sistem, Đ/Ð/Ɖ kod karışıklığı).
- Yeni kaynaklar: Landau et al. 1995 (JIPA 25(2), 83–86; PHOIBLE PH 1139 ile doğrulandı: d̠ʒ ve dʑ ayrı segmentler), Unicode Consortium 2026 (Names List 18.0, U+0110 çapraz başvuruları 00D0 ve 0189; dosyadan okundu).
- `research/letter_freq.py`: шт sayımı ve D-042'ye göre temel Latin dışı harf payı (4,77 %; y = й senaryosunda 6,38 %).
- Test: tez örneklerindeki Кшиштоф, Махараштра, шт için bilinen sınırlama listesi.

## Açık kalan

- **DOCX yeniden üretilemedi:** `docs/Латинска азбука … (кирилица).docx` Word'de açık (EBUSY). Kaynak commit'lendi; kullanıcı Word'ü kapatınca `npm run build:docs` çalıştırılıp iki docx commit edilecek. 22:52 itibarıyla docs/ eski (31 harfli) sürümü gösteriyor.
- 2026-10-10 22:54: Kullanıcı Word'ü kapattı; `npm run build:docs` çalıştı, iki docx yeniden üretildi. Denetim: yer tutucu yok, 30 harf, yeni §8 ve Landau atfı mevcut, gömülü fontlarda eksik glif yok; `npm test` 22/22. Açık kalan madde kapandı.
- 2026-10-10 23:08: Kullanıcı uyarısı: §4 tablosunda umlaut satırları 'умлаутна система' notunu taşırken hašek satırları eşdeğer notu taşımıyordu (ilk commit'ten beri). ď, ž, č, š satırlarına 'хачекова система' eklendi; docx yeniden üretildi.
- 2026-10-10 23:41: Kullanıcı isteği ("bulgarca sözlükte š ve t'nin asla yan yana gelmediği için bu harf ayrımını savunabilirsin"; "evet, özete ve sonuca ekle"): §8'deki geri çevrilebilirlik gerekçesi özet paragrafına ve sonuç bölümüne birer cümle olarak eklendi (sayılar yer tutuculardan).
