---
id: T-032
title: Windows klavyesi: MSKLC ile derleme ve kurulum paketi
status: done
owner: claude
suggested: claude
files: [keyboard/dist/*, README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-037. `keyboard/bulgar-latin-bgph.klc` MSKLC 1.4 ile derlendi; kurulum paketi depoya alındı; gereksiz çıktılar silindi.

## Kabul ölçütleri

- [x] MSKLC "Build DLL and Setup Package" çalıştırıldı; doğrulama uyarıları yalnız kod sayfası 1251 notları (hata yok).
- [x] `keyboard/dist/bulgar-latin-bgph/`: setup.exe, BLBGPH_amd64.msi, BLBGPH_i386.msi, SHA256SUMS.txt, README.md.
- [x] Silinenler: Itanium MSI ve ia64/amd64/i386/wow64 ara DLL klasörleri (MSI'lerin içinde), Documents\blbgph çıktı klasörü, KeyboardVerify.log, kbdutool geçici derlemesi.
- [x] README: paket konumu ve destek matrisi güncellendi.
- [x] `npm test` geçiyor. Zorunlu inceleme kapsamı dışında (dönüştürücü/test/tez/bağımlılık değil); D-036 modeline göre Claude done yapabilir, Codex sonraki denetimde yeniden açabilir.

## Devir notu

- 2026-10-10 20:01: Paket üretildi ve commit'lendi. Kurulum bu makinede denenmedi (kullanıcı istemedi). Aday: `keyboard/bulgar-latin-trq.klc` (Türkçe Q alternatifi) kullanıcı "gereksiz" sayarsa ayrıca silinir; D-025'te alternatif olarak tutulmuştu, dokunulmadı.
- 2026-10-10 20:29: Hata ve düzeltme: ilk pakette DLL klasörleri silinmişti, kurulum 1603 (dosya bulunamadı) verdi. MSKLC ile yeniden üretildi, tam klasör depoya alındı, SHA-256 yenilendi. Kullanıcı isteğiyle kuruldu: msiexec 0, kayıt a0000402 'Bulgar Latin - BG Phonetic', Preload'a d0010402 eklendi, DLL System32+SysWOW64.
- 2026-10-10 20:37: Codex toplu denetimi: paket README'sindeki kayıt yolunda yazım kaçışından kalan BEL (U+0007) karakteri düzeltildi; imzasız paket ve SmartScreen uyarısı notu eklendi. Netleştirme: 65278a3'teki ilk paket dağıtıma uygun DEĞİLDİ (DLL klasörleri eksik, kurulum 1603); dağıtıma uygun paket 7268ef0 ve sonrası. D-037 metninin düzeltilmesi kullanıcı onayına sunuldu.
