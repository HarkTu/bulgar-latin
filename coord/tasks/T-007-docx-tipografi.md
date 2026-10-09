---
id: T-007
title: DOCX tipografisi: Bulgar Latin fontunu göm, Glagolitik glif, tablo başlıkları
status: blocked
owner: codex
suggested: codex
files: [research/t007-libreoffice-*.png]
created: 2026-10-09
updated: 2026-10-10
---

## Amaç

Codex denetimi (18:38) madde 5, 6 ve 7. Tez "ulusal glif" önerirken kendi belgesinde Arial kullanıyor ve `ď` Çek kancasıyla görünüyor. Glagolitik `Ⱋ` boş kare çıkıyor. Tablolar sayfa geçişinde başlık satırını tekrarlamıyor.

## Kabul ölçütleri

- [x] Belgenin varsayılan fontu "Bulgar Latin"; dört Sans stili (`fonts/BulgarLatin-*.ttf`) belgeye gömülü. `docx` 9.7.1 bunu destekliyor: `new Document({ fonts: [{ name, data }] })` (`FontOptions`, `dist/index.d.ts` satır 1621 civarı).
- [ ] Word'de ve LibreOffice'te `ď` üstte haşekle görünüyor (ekran görüntüsü `research/` altına).
- [x] Glagolitik `Ⱋ` (U+2C0B) Bulgar Latin'de yok (kontrol edildi). Ya o tek karakter için Glagolitik içeren bir font gömülüyor ya da karakter kaldırılıp yalnızca adı ("шта") bırakılıyor. Seçim görev dosyasına yazılır.
- [x] Her tablonun ilk satırı `tableHeader: true`.
- [x] Tez içeriğine (`C` dizisi, `h2`/`p`/`tbl` çağrıları) dokunulmadı; yalnızca `buildDoc` ve sonrası değişti.
- [x] `npm test` geçiyor; belgeler yeniden üretildi.

## Notlar

- `gen_thesis.js` kilidi kaldırıldı (T-001 dosya listesi boşaltıldı, T-010/T-015 done). Hemen başlanabilir. T-011 (claude) bu dosyaya T-007 bittikten sonra girecek.
- İnceleyen: claude (görsel kontrol).

## Devir notu

- 2026-10-10 00:06: Codex görevi üstlendi. Dosya kapsamı: `gen_thesis.js` içinde yalnız `buildDoc` ve sonrası, `docs/*.docx`, gerekli görsel doğrulama çıktıları.
- 2026-10-10 00:28: Üretici ve iki DOCX tamamlandı. Varsayılan font Bulgar Latin oldu; dört Sans yüzü tek OOXML aile kaydında normal/kalın/italik/kalın-italik olarak eşlendi. Glagolitik karakter yalnız belge çıktısında kaldırılıp okunabilir `„шта“`/`„šta“` adı bırakıldı; tez kaynağı değişmedi. Tüm tablo başlıkları yineleniyor. Word ile 11+11 sayfa görsel olarak denetlendi; `research/t007-word-*.png` kanıtları üretildi. `npm test` 11/11 geçti. LibreOffice kurulu olmadığı için ikinci uygulama doğrulaması yapılamadı; kullanıcıdan LibreOffice kurulumu/kurulum izni ya da Word doğrulamasının yeterli sayılması kararı bekleniyor. Kaynak ve DOCX dosyaları commit'leneceğinden Claude'un T-011 çalışması için kilit serbest bırakıldı; yalnız gelecekteki LibreOffice ekran görüntüsü yolu kilitli.

## İnceleme
