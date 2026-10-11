---
id: T-045
title: Kurulum paketi 0.3: yazım denetimi sözlüğü eklendi
status: done
owner: claude
suggested: claude
files: [keyboard/installer/BulgarLatin.iss, keyboard/installer/sozluk-OKU.txt, release/*, README.md, keyboard/README.md]
created: 2026-10-11
updated: 2026-10-11
---

## Amaç

Kullanıcı isteği (2026-10-11, sözleri: "sözlüğü windows kurulum paketine ekle").

## Yapılan

- `BulgarLatin.iss` 0.3: `bg_Latn.dic`/`.aff` → `{commonappdata}\BulgarLatin\hunspell\bg-Latn.dic`/`.aff`, yanında `COPYING` (GPL v2) ve `OKU.txt` (kaynak: `keyboard/installer/sozluk-OKU.txt`; Firefox tabanlı tarayıcılar ve Notepad++ için adımlar).
- Tasarım kararı (Claude): kurulum yalnız dosya kopyalar, hiçbir programın ayarını değiştirmez. Gerekçe: kurulum yönetici olarak çalışır; tarayıcı profillerine tercih yazmak başka kullanıcının profilini etkileyebilir ve geri alınması zordur.
- Sürüm 0.3 (yeni bileşen). `release/BulgarLatin-Setup-0.3.exe` (4 053 120 bayt). Bu makinede 0.2 üzerine sessiz kuruldu: exit 0; sözlük dosyaları depodakilerle aynı; program kaydı 0.3; klavye kaydı yerinde.
- `release/BulgarLatin-Setup-0.2.exe` silinmedi (silme onayı yok); README'de "eski" olarak işaretli.
