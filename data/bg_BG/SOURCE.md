# Български речник за Hunspell

- Изходно хранилище: <https://github.com/LibreOffice/dictionaries>
- Файлове: `bg_BG/bg_BG.dic`, `bg_BG/bg_BG.aff`, `bg_BG/COPYING`
- Фиксиран commit: `32b006a2c22a4ac7e8ed3f03346f7b3d85a970a4`
- Дата на изтегляне: 2026-10-10
- Произход: българският правописен речник на bgOffice; речниковата дистрибуция на LibreOffice.
- Лиценз: GNU GPL v2 от файла `COPYING`, разпространяван заедно с източника.

Първият ред на файла `bg_BG.dic` обявява 78 238 речникови единици. Файлът
се чете директно от `research/corpus_yo.py`, `gen_spell.js`, `gen_wordlist.js`, `gen_thesis.js` (числата за ь, тс и дж в разработката)
и `test/dictionary-roundtrip.test.js`; при броенето на единиците афиксните флагове на Hunspell не участват.

`bg_BG.aff` (афиксни правила; 58 189 байта, 1 626 правила SFX, без PFX) е изтеглен от същия commit
на 2026-10-11. SHA-256: `cb6bfc56d6b1e70c812061086d7ec5ad6aaf6d35acd927a035f1cee0188ea477`.
`gen_spell.js` чете този файл и разгръща словоформите.
