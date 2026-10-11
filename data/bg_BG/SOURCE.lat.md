<!-- Генерирано копие на латиница (Bulgar Latin) от SOURCE.md; не редактирай на ръка: npm run build:lat -->

# Bylgarski rečnik za Hunspell

- Izhodno hranilište: <https://github.com/LibreOffice/dictionaries>
- Fajlove: `bg_BG/bg_BG.dic`, `bg_BG/bg_BG.aff`, `bg_BG/COPYING`
- Fiksiran commit: `32b006a2c22a4ac7e8ed3f03346f7b3d85a970a4`
- Data na iztegläne: 2026-10-10
- Proizhod: bylgarskijat pravopisen rečnik na bgOffice; rečnikovata distribucija na LibreOffice.
- Licenz: GNU GPL v2 ot fajla `COPYING`, razprostranävan zaedno s iztočnika.

Pyrvijat red na fajla `bg_BG.dic` objaväva 78 238 rečnikovi edinici. Fajlyt
se čete direktno ot `research/corpus_yo.py`, `gen_spell.js`, `gen_wordlist.js`, `gen_thesis.js` (čislata za ь, тс i дж v razrabotkata)
i `test/dictionary-roundtrip.test.js`; pri broeneto na edinicite afiksnite flagove na Hunspell ne učastvat.

`bg_BG.aff` (afiksni pravila; 58 189 bajta, 1 626 pravila SFX, bez PFX) e izteglen ot syštija commit
na 2026-10-11. SHA-256: `cb6bfc56d6b1e70c812061086d7ec5ad6aaf6d35acd927a035f1cee0188ea477`.
`gen_spell.js` čete tozi fajl i razgryšta slovoformite.
