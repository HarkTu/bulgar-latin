---
id: T-045
title: Инсталационен пакет 0.3: добавен е правописният речник
status: done
owner: claude
suggested: claude
files: [keyboard/installer/BulgarLatin.iss, keyboard/installer/dictionary-README.txt, release/*, README.md, keyboard/README.md]
created: 2026-10-11
updated: 2026-10-11
---

## Цел

Искане на потребителя (2026-10-11, думи (превод от турски): „добави речника в инсталационния пакет за windows“).

## Направено

- `BulgarLatin.iss` 0.3: `bg_Latn.dic`/`.aff` → `{commonappdata}\BulgarLatin\hunspell\bg-Latn.dic`/`.aff`, до тях `COPYING` (GPL v2) и `README.txt` (изходен файл: `keyboard/installer/dictionary-README.txt`; стъпки за браузърите на основата на Firefox и за Notepad++).
- Проектно решение (Claude): инсталаторът само копира файлове и не променя настройките на никоя програма. Обосновка: инсталаторът работи с администраторски права; записването на настройки в профилите на браузърите може да засегне профила на друг потребител и трудно се отменя.
- Версия 0.3 (нов компонент). `release/BulgarLatin-Setup-0.3.exe` (4 053 120 байта). На тази машина е инсталиран тихо върху 0.2: exit 0; файловете на речника са същите като в хранилището; записът на програмата е 0.3; записът на клавиатурата в регистъра е на място.
- `release/BulgarLatin-Setup-0.2.exe` не е изтрит (няма одобрение за изтриване); в README е отбелязан като „стар“. Изтрит на 2026-10-11 с одобрението на потребителя (T-048).
