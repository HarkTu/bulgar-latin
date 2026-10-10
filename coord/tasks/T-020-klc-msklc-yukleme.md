---
id: T-020
title: .klc dosyası MSKLC grafik arayüzünde açılmıyor (tırnak ve kodlama)
status: open
owner: —
suggested: codex
files: [keyboard/bulgar-latin-trq.klc, README.md, .gitattributes]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Claude, MSKLC 1.4'ü kurup `keyboard/bulgar-latin-trq.klc` dosyasını **File → Load Source File** ile açmayı denedi: "There was a problem loading this keyboard." Komut satırı derleyicisi `kbdutool -v -u -s` aynı dosyayı sorunsuz derliyor (yalnız Türkçe Q'daki gibi beş adet 1015 "iki tuşta aynı karakter" uyarısı). Yani düzen doğru, sorun grafik yükleyicinin biçim beklentisinde.

Deneysel bulgular (geçici kopyalarla, depo dosyasına dokunulmadı):

| Varyant | Sonuç |
|---|---|
| Özgün dosya (ASCII, LF, `DESCRIPTIONS`/`LANGUAGENAMES` tırnaklı) | açılmadı |
| UTF-16 LE BOM + CRLF, tırnaklı | açılmadı |
| UTF-8 (BOM'suz), LF, tırnaksız | açılmadı |
| UTF-16 LE BOM + CRLF, tırnaksız | **açıldı**, başlık "Bulgar Latin - Turkce Q" |

MSKLC'nin kendi kaydettiği bir `.klc` (Load Existing Keyboard → Save Source File As) referans alındı: dosya UTF-16 LE BOM ve CRLF; `DESCRIPTIONS` ve `LANGUAGENAMES` satırları tırnaksız (`0409\tHausa - Custom`); yalnız 0, 1, 2, 6, 7 kaydırma sütunları var (3 = Shift+Ctrl yok; bizdeki 3 sütunu zararsız görünüyor, kaldırmak isteğe bağlı).

## Kabul ölçütleri

- [ ] `DESCRIPTIONS` ve `LANGUAGENAMES` satırlarındaki tırnaklar kaldırıldı.
- [ ] Dosya UTF-16 LE (BOM) ve CRLF olarak kaydedildi; `.gitattributes` ile `*.klc` için `-text` (ya da eşdeğer) tanımlanarak Git'in satır sonu/kodlama dönüştürmesi engellendi.
- [ ] `kbdutool -v -u -s` hatasız derliyor ve MSKLC arayüzü dosyayı açıyor (başlık "Bulgar Latin - Turkce Q"). MSKLC bu makinede kurulu: `C:\Program Files (x86)\Microsoft Keyboard Layout Creator 1.4\` (kbdutool: `bin\i386\kbdutool.exe`).
- [ ] README'deki kurulum adımlarına kodlama notu eklendi.
- [ ] Derleme (DLL/MSI) yapılmayacak; kullanıcı önce düzeni görmek istiyor.

## Notlar

- İnceleyen: claude (MSKLC'de açarak doğrular).
