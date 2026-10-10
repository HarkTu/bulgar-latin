---
id: T-013
title: Depo temizliği: kullanılmayan DejaVu dosyaları ve kök kopyası
status: done
owner: codex
suggested: codex
files: [dejavu-fonts-ttf-2.37/, DejaVuSans.ttf, build_fonts.py, README.md]
created: 2026-10-09
updated: 2026-10-10
---

## Amaç

`dejavu-fonts-ttf-2.37/` paketinin tamamı commit'li; 12 stil dışındaki Condensed, ExtraLight ve MathTeXGyre fontları (birkaç MB) kullanılmıyor. Kökteki `DejaVuSans.ttf` paketteki kopyanın aynısı, `.gitignore` ile dışlanmış ama diskte duruyor.

## Kabul ölçütleri

- [x] Kullanılmayan TTF'ler kaldırıldı; `LICENSE`, `AUTHORS`, `README.md` kaldı.
- [x] `build_fonts.py` ve `render_compare.py` yalnızca kalan dosyalara başvuruyor; `npm run build:fonts` çalışıyor.
- [x] Kök `DejaVuSans.ttf` silindi.

## Engel

Dosya silme kullanıcı onayı gerektirir (AGENTS.md). Kullanıcı onaylayınca `open`.

## Devir notu

10 kullanılmayan kaynak font (MathTeXGyre, ExtraLight ve sekiz Condensed yüz)
kaldırıldı; depodan 4.859.248 bayt eksildi. Üretimde gereken 12 kaynak TTF ile
`LICENSE`, `AUTHORS` ve `README.md` korundu. Git tarafından yoksayılan kök
`DejaVuSans.ttf` kopyası da silindi. `npm run build:fonts` 12 TTF ve 12 WOFF2
üretti; `compare.png` kaynakla yeniden üretildi ve izlenen çıktılarda fark
oluşmadı. İlk `npm test` kısıtlı ortamda `spawn EPERM` nedeniyle başlayamadı;
izinli ikinci çalıştırma 15/15 geçti.

## İnceleme

### Engel kalktı, 2026-10-09

Kullanıcı onayı: silme işlemleri onaylandı (D-020).
