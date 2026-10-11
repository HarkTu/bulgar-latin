---
id: T-043
title: Latin sözcük listesi (data/bg_Latn)
status: done
owner: claude
suggested: claude
files: [gen_wordlist.js, package.json, data/bg_Latn/*, README.md]
created: 2026-10-11
updated: 2026-10-11
---

## Amaç

Kullanıcı isteği (2026-10-11, sözleri: "evet, Latin sözcük listesini üret").

## Yapılan

- `gen_wordlist.js` ve `npm run build:wordlist`: `data/bg_BG/bg_BG.dic` içindeki 78 238 sözcük dönüştürücüden geçirilir; her sözcükte gidiş-dönüş ve çakışma denetlenir.
- Çıktı: `data/bg_Latn/bg_Latn.tsv` (Latin, sekme, Kiril) ve `bg_Latn.txt`; `COPYING` (GPL v2) ve `SOURCE.md`.
- Kapsam dışı: çalışan bir Hunspell sözlüğü (`.aff` ek kuralları depoda yok; я/ю konum kuralı yüzünden ek kuralları birebir çevrilemez). Kullanıcıya ayrı görev olarak önerildi.
