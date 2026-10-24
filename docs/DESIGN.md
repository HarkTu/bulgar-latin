# DESIGN — Bulgar Latin

> Визуалният език на проекта е шрифтът. Не се добавят цветове или шрифтове, които не са описани тук или в изходния код.

## Шрифтово семейство
| семейство | стилове | източник |
|---|---|---|
| Bulgar Latin (без серифи) | Regular, Oblique, Bold, BoldOblique | DejaVu Sans |
| Bulgar Latin Serif | Regular, Italic, Bold, BoldItalic | DejaVu Serif |
| Bulgar Latin Mono | Regular, Oblique, Bold, BoldOblique | DejaVu Sans Mono |

- 12 стила, TTF и WOFF2 в `fonts/`; генерират се само с `build_fonts.py`.
- Буквата `ď` се изчертава с национален глиф (не с апострофната форма на чешкия хачек); сравнение в `compare.png`.
- Имената на производните шрифтове не съдържат „Bitstream“ или „Vera“ (лиценз на DejaVu; проверява се от `build_fonts.py`).

## Мострена страница
`specimen.html`: мостра на шрифта, преобразувател на живо, таблица на буквите, правописно ръководство. Копието на латиница `specimen.lat.html` се генерира.

## Азбука (последователност за показване)
```
A B V G D Ď E Ž Z I J K L M N O P R S T U F H C Č Š Y Ö Ü Ä
```
