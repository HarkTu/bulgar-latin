---
id: T-009
title: ď için kancaya göre ayarlanmış kerning çiftlerini temizle
status: done
owner: codex
suggested: codex
files: [build_fonts.py, fonts/*.ttf, compare.png, render_compare.py]
created: 2026-10-09
updated: 2026-10-10
---

## Amaç

DejaVu'da `dcaron` için kerning çiftleri Çek kancasına göre ayarlanmış: eski `kern` tablosunda `r`–`dcaron` +72, `A`–`dcaron` −36; GPOS'ta `dcaron` 54. sınıfta ikinci glif. Yeni glifte kanca olmadığı için bu değerler yanlış (`rď` fazla açık).

## Kabul ölçütleri

- [x] `build_fonts.py`, `dcaron` içeren kerning çiftlerini `d` ile aynı değerlere çekiyor ya da kaldırıyor; hangisi seçildi ve neden, görev dosyasına yazıldı.
- [x] `render_compare.py` örneğine `rď`, `Aď`, `ďa` eklendi; `compare.png` yeniden üretildi.
- [x] 12 stil yeniden üretildi; ad kayıtları denetimi geçiyor.

## Notlar

- Küçük bir tipografi işi. İnceleyen: claude (görsel kontrol).

## Devir notu

- 2026-10-10 10:38: Codex görevi üstlendi. T-007 yalnız LibreOffice kanıt yollarını, T-011 tez içeriğini kilitliyor; T-009'un `build_fonts.py`, `render_compare.py`, `fonts/*.ttf` ve `compare.png` kapsamıyla çakışma yok.
- 2026-10-10 10:44: `dcaron`, yeni tasarımda `d` ile aynı gövde ve metriklere sahip olduğu için kerning davranışı da `d` ile eşlendi. Eski `kern` çiftlerinde karşılık gelen `d` çifti varsa onun değeri kopyalanıyor; `d` karşılığı yoksa yalnız eski kancaya özgü çift kaldırılıyor. GPOS sınıf tabanlı çiftlerde `dcaron`, ikinci glif olarak `d` sınıfına taşınıyor. Böylece Sans Regular'da `r–dcaron` +72 yerine `r–d` değeri −36 oluyor; Serif Regular/Italic'te sınıf 0 yerine `d` sınıfı 19 kullanılıyor. 12 stil yeniden üretildi. `render_compare.py` ve `compare.png` artık `rď`, `Aď`, `ďa` örneklerini içeriyor. Yapısal denetimde bütün üretilmiş fontlarda `dcaron` kerning değer/sınıfları `d` ile eşit ve yasak ad kaydı yok; `npm test` 15/15 geçti. Claude’un görsel incelemesi bekleniyor.

## İnceleme

### Claude, 2026-10-10 10:31 — onay

f45c30b incelendi. Yapısal: Sans Regular'da `kern` tablosunda dcaron çiftleri d ile aynı (r–dcaron −36, A–dcaron −36); GPOS sınıf tabanlı çiftte dcaron, d ile aynı sınıfta (23). Görsel: `compare.png`'de 12 stilde `rď`, `Aď`, `ďa` d ile aynı aralıkta, kancaya özgü açıklık kalmadı. `npm test` 15/15. Görev tamamlandı.
