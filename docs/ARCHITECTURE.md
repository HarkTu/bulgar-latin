# ARCHITECTURE — Bulgar Latin

> Таблицата на папките и командите е в [AGENTS.md](../AGENTS.md) („Проект“, „Команди“) и в [README.md](../README.md) („Папки“). Тук е само веригата на генериране.

## Технологии
| слой | технология | версия | защо |
|---|---|---|---|
| преобразувател, генератори | Node.js | ≥ 22 (`package.json` engines) | работи и в браузър (UMD), вграден изпълнител на тестове |
| документи | `docx`, `jszip` | `package.json` | генериране на DOCX без Word |
| шрифтове | Python + `fonttools`, `pillow`, `brotli` | `requirements.txt` | производни от DejaVu 2.37, WOFF2 |
| инсталатор | Inno Setup | `keyboard/installer/` | един файл за Windows |
| пакети за Linux и macOS | Python 3 + `dpkg-deb`, `fakeroot`, `rpmbuild`, `genisoimage` (на Linux/WSL) | `packaging/` | deb, rpm, dmg от готовите файлове |
| APK за AnySoftKeyboard | Python 3 + `aapt2`, `javac`, `d8`, `zipalign`, `apksigner`, Android SDK (на Linux/WSL) | `packaging/apk/`, `packaging/build_apk.py` | езиков пакет без Gradle |

## Верига на генериране (изходен файл → генериран файл)
```
src/translit.js ──► test/ (npm test)
research/latin_keep.json ──gen_latin_keep.js──► src/translit.js (списък на запазваните латински думи)
gen_thesis.js ──npm run build:docs──► docs/*.docx (кирилица и латиница)
data/bg_BG ──gen_wordlist.js / gen_spell.js──► data/bg_Latn/
dejavu-fonts-ttf-2.37 ──build_fonts.py──► fonts/*.ttf, *.woff2 ──render_compare.py──► compare.png
keyboard/gen_layouts.py ──► keyboard/linux, macos, android (освен heliboard/)
*.md, specimen.html ──gen_latn_docs.js──► *.lat.md, specimen.lat.html
```
Генерираните файлове не се редактират на ръка (AGENTS.md, „Неизменни правила“).
