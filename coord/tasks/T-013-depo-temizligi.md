---
id: T-013
title: Depo temizliği: kullanılmayan DejaVu dosyaları ve kök kopyası
status: in-progress
owner: codex
suggested: codex
files: [dejavu-fonts-ttf-2.37/, DejaVuSans.ttf, build_fonts.py, README.md]
created: 2026-10-09
updated: 2026-10-10
---

## Amaç

`dejavu-fonts-ttf-2.37/` paketinin tamamı commit'li; 12 stil dışındaki Condensed, ExtraLight ve MathTeXGyre fontları (birkaç MB) kullanılmıyor. Kökteki `DejaVuSans.ttf` paketteki kopyanın aynısı, `.gitignore` ile dışlanmış ama diskte duruyor.

## Kabul ölçütleri

- [ ] Kullanılmayan TTF'ler kaldırıldı; `LICENSE`, `AUTHORS`, `README.md` kaldı.
- [ ] `build_fonts.py` ve `render_compare.py` yalnızca kalan dosyalara başvuruyor; `npm run build:fonts` çalışıyor.
- [ ] Kök `DejaVuSans.ttf` silindi.

## Engel

Dosya silme kullanıcı onayı gerektirir (AGENTS.md). Kullanıcı onaylayınca `open`.

## Devir notu

Codex görevi üstlendi. D-020 ile silme onayı mevcut; kaynak başvuruları ve
saklanacak 12 TTF doğrulandıktan sonra temizlik uygulanacak.

## İnceleme

### Engel kalktı, 2026-10-09

Kullanıcı onayı: silme işlemleri onaylandı (D-020).
