---
id: T-035
title: Клавиатурни подредби за много платформи: FUTO, FlorisBoard, AnySoftKeyboard, Linux XKB, macOS; обосновка за Gboard/SwiftKey/Typewise/iOS
status: done
owner: claude
suggested: claude
files: [keyboard/gen_layouts.py, keyboard/android/*, keyboard/linux/*, keyboard/macos/*, keyboard/README.md, README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Цел

Решение на потребителя D-040. Проучване (2026-10-10, източниците са в keyboard/README.md): FUTO приема потребителска подредба като YAML във вградения в приложението редактор (docs.keyboard.futo.tech, LayoutSpec.md); FlorisBoard — разширение Flex (zip: extension.json + layouts/characters/*.json; структурата на вграденото org.florisboard.layouts); AnySoftKeyboard — само чрез APK с езиков пакет (LanguagePack README; компилирането изисква JDK/Gradle, на машината няма JDK); Gboard/SwiftKey/Typewise не приемат потребителска подредба; iOS не приема на системно равнище.

## Критерии за приемане

- [x] `keyboard/gen_layouts.py` генерира от един източник: FUTO yaml, FlorisBoard flex, ASK xml, XKB symbols, macOS keylayout.
- [x] Структурна проверка: съдържание на flex zip и 31 букви (11/11/9); ASK XML и keylayout XML са валидни (с изключение на препратките към управляващи знаци на Ukelele); XKB — 52 клавиша, имената на keysym са стандартни; FUTO — списъчен формат `[i, ì]`.
- [x] `keyboard/README.md`: таблица на платформите, стъпки за инсталиране, обосновка за платформите, за които не може да се генерира подредба; главният README — таблица и матрица на поддръжката.
- [x] `npm test` минава.

## Бележки

- Няма проверка на устройство/машина (няма Linux, Mac, устройство с Android). Полето `popup` на FlorisBoard и пътят за импортиране може да зависят от версията; отбелязано е в документа.
- Codex е оттеглен от проекта (D-039); преглед няма.
