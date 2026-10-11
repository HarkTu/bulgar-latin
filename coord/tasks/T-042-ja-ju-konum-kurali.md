---
id: T-042
title: я ve ю konuma göre: ja/ju ve ä/ü (dönüştürücü, testler, korpus, tez, belgeler)
status: in-progress
owner: claude
suggested: claude
files: [src/translit.js, test/*.js, research/letter_freq.*, gen_thesis.js, docs/*.docx, README.md, specimen.html]
created: 2026-10-11
updated: 2026-10-11
---

## Amaç

Kullanıcı kararı D-049. щ = št kararının gerekçesi ("iki ses, iki harf") я ve ю için de tutarlı uygulanır.

## Ölçüm (2026-10-11)

| Dizi | Sözlük (78 238) | Korpus (50,3 M harf) |
|---|---|---|
| шт | 0 | 74 |
| тс | 629 | 17 791 |
| иа | 448 | 39 724 |
| йа | 0 | 53 |
| йу | 0 | 59 |

Korpusta я: sözcük başı 24 832, ünlüden sonra 493 211, ünsüzden sonra 369 332. ю: 17 036 / 5 462 / 51 638.

## Kural

- Kiril → Latin: я/ю, önceki harf ünsüzse (б в г д ж з к л м н п р с т ф х ц ч ш щ) `ä`/`ü`; aksi hâlde `ja`/`ju`. Büyük harf: `Ja`, tümü büyük bağlamda `JA`.
- Latin → Kiril: `j` + `a`/`u` → я/ю; `ä`/`ü` → я/ю (her konumda). `opts.jaStems` ile gerçek й+а kökleri korunabilir.
- Bilinen sınırlamalar: yabancı adlardaki йа/йу (Кайафа, Скайуокър); tek başına büyük Я/Ю (`JA` → Я → `Ja`); ön ek sınırında ünsüzden sonraki я (обява) kural gereği `ä` yazılır, ses olarak /ja/ olsa da.
