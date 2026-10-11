# Bulgarca Hunspell sözlüğü

- Kaynak depo: <https://github.com/LibreOffice/dictionaries>
- Dosyalar: `bg_BG/bg_BG.dic`, `bg_BG/bg_BG.aff`, `bg_BG/COPYING`
- Sabitlenen commit: `32b006a2c22a4ac7e8ed3f03346f7b3d85a970a4`
- İndirme tarihi: 2026-10-10
- Köken: bgOffice Bulgarca yazım sözlüğü; LibreOffice sözlük dağıtımı.
- Lisans: Kaynakla birlikte dağıtılan `COPYING` dosyasındaki GNU GPL v2.

`bg_BG.dic` dosyasının ilk satırı 78.238 sözlük birimi bildirir. Dosya,
`research/corpus_yo.py` ile doğrudan okunur; Hunspell ek bayrakları sözcük
sayımına katılmaz.

`bg_BG.aff` (ek kuralları; 58 189 bayt, 1 626 SFX kuralı, PFX yok) aynı commit'ten 2026-10-11'de
indirildi. SHA-256: `cb6bfc56d6b1e70c812061086d7ec5ad6aaf6d35acd927a035f1cee0188ea477`.
`gen_spell.js` bu dosyayı okuyup çekimli biçimleri açar.
