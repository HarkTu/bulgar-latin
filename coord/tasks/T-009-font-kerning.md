---
id: T-009
title: ď için kancaya göre ayarlanmış kerning çiftlerini temizle
status: in-progress
owner: codex
suggested: codex
files: [build_fonts.py, fonts/*.ttf, compare.png, render_compare.py]
created: 2026-10-09
updated: 2026-10-10
---

## Amaç

DejaVu'da `dcaron` için kerning çiftleri Çek kancasına göre ayarlanmış: eski `kern` tablosunda `r`–`dcaron` +72, `A`–`dcaron` −36; GPOS'ta `dcaron` 54. sınıfta ikinci glif. Yeni glifte kanca olmadığı için bu değerler yanlış (`rď` fazla açık).

## Kabul ölçütleri

- [ ] `build_fonts.py`, `dcaron` içeren kerning çiftlerini `d` ile aynı değerlere çekiyor ya da kaldırıyor; hangisi seçildi ve neden, görev dosyasına yazıldı.
- [ ] `render_compare.py` örneğine `rď`, `Aď`, `ďa` eklendi; `compare.png` yeniden üretildi.
- [ ] 12 stil yeniden üretildi; ad kayıtları denetimi geçiyor.

## Notlar

- Küçük bir tipografi işi. İnceleyen: claude (görsel kontrol).

## Devir notu

- 2026-10-10 10:38: Codex görevi üstlendi. T-007 yalnız LibreOffice kanıt yollarını, T-011 tez içeriğini kilitliyor; T-009'un `build_fonts.py`, `render_compare.py`, `fonts/*.ttf` ve `compare.png` kapsamıyla çakışma yok.

## İnceleme
