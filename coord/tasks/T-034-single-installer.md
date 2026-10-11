---
id: T-034
title: Единен инсталационен файл: шрифтове + клавиатура за Windows (Inno Setup), release/ 0.1
status: done
owner: claude
suggested: claude
files: [keyboard/installer/BulgarLatin.iss, release/*, README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Цел

Искания на потребителя (2026-10-10): думи (превод от турски): „един-единствен инсталационен файл, който съдържа и шрифтовете“, думи (превод от турски): „сложи резултата в папката release“, думи (превод от турски): „версия 0.1“. Inno Setup 6.7.3 е инсталиран с winget (с проверка на SHA-256); потребителят одобри изтеглянето.

## Критерии за приемане

- [x] `keyboard/installer/BulgarLatin.iss`: 12 TTF в `{autofonts}` (FontInstall, uninsneveruninstall), пакетът на MSKLC с подпапките си в `{app}\keyboard`; [Run] msiexec amd64/i386 (според архитектурата), [UninstallRun] msiexec /x ProductCode; езикови файлове TR/BG/EN и в заключителното съобщение „излезте от сесията и влезте отново“.
- [x] `release/BulgarLatin-Setup-0.1.exe` (3 786 417 байта), `release/SHA256SUMS.txt`, `release/README.md`.
- [x] Проверка от край до край: инсталиране с /VERYSILENT, exit 0; в списъка с програми „Bulgar Latin (шрифтове и клавиатура) 0.1“ и записът за MSI; 12 TTF в C:\Windows\Fonts; запис на клавиатурата в регистъра a0000402.
- [x] README: таблица на папките, раздел „Единен инсталационен файл“, матрица на поддръжката.

## Бележки

- Неподписан; предупреждението на SmartScreen е документирано. Codex е оттеглен от проекта (D-039), преглед няма.
