---
id: T-039
title: Klavyeler ve kurulum 0.2: щ tuşu kaldırıldı
status: done
owner: claude
suggested: claude
files: [keyboard/*, release/*]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-042: "klavye layoutu değişecek, yeni bir planlama gerek".

## Tasarım (D-043, kullanıcı düzeltmesi)

İlk uygulamada щ tuşu tek basışta `št` üretiyordu (ligatür; Claude önerisi). Kullanıcı: "böyle bir şeye gerek yok". Son tasarım: щ tuşu yok; `št` iki tuşla (š, t) yazılır. Fiziksel klavyelerde fonetik düzendeki щ konumu (`]`) doğrudan `]` ve `}` verir (`[` ve `{` AltGr+š'de kalır); dokunmatik düzenlerde ikinci sıra 10 tuş (11/10/9, toplam 30 harf). Windows, Linux, macOS ve dört Android düzeni aynı.

## Kurulum

- MSKLC, aynı adlı düzen kuruluyken derlemiyor ("keyboard name 'BLBGPH' is already in use"); kurulu 0.1 kaldırıldı, paket derlendi (ProductCode 45BA246A-28E8-48AB-B208-52DCF7EE0A97; ligatürlü ara derleme EABE6525-… dağıtılmadı), `keyboard/dist/` ve SHA-256 yenilendi.
- `BulgarLatin.iss` 0.2: önce 0.1 MSI'sini kaldırır; `release/BulgarLatin-Setup-0.2.exe` üretildi ve bu makineye kuruldu (exit 0; kayıt a0000402; System32 DLL = dist amd64 DLL).
- `release/BulgarLatin-Setup-0.1.exe` silinmedi (silme onayı yok); release/README'de "eski" olarak işaretli.
- 2026-10-10 22:54: Kullanıcı onayıyla (D-044) `release/BulgarLatin-Setup-0.1.exe` silindi; release/README ve SHA256SUMS güncellendi.
- 2026-10-10 23:00: D-045: `[` ve `{` AltGr+š'den AltGr+`]`'e taşındı (Windows KLC, Linux XKB, macOS). Paket yeniden derlendi (ProductCode BE5366D2-766A-4C81-8834-40DEF1410943), 0.2 kurulum dosyası yenilendi ve kuruldu; DLL'de OEM_6 = ] } [ {.
- 2026-10-10 23:04: D-046: ü → `]` tuşu, parantezler → `\` tuşu (Windows KLC, Linux XKB, macOS). Paket yeniden derlendi (ProductCode 2A355716-48B5-4ED4-9630-33329257727B), 0.2 kurulum dosyası yenilendi.
- 2026-10-10 23:19: D-047: simge denetimi (32 ASCII simgesinin hepsi ANSI ve ISO klavyede yazılabiliyor). Köşe tuşu `[ ]`, AltGr `{ }`; `„` `“` AltGr+Shift+`,`/`.`; `–` AltGr+Shift+`-` (Windows KLC, Linux XKB, macOS). Paket yeniden derlendi (ProductCode 65B39CF7-430C-4152-BB7F-84E637A08B67), 0.2 kurulum dosyası yenilendi.
- 2026-10-11 00:01: D-048: `' "` OEM_5'e, `< >` ISO tuşuna, parantezler OEM_3'e (Windows KLC, Linux XKB, macOS). Paket yeniden derlendi (ProductCode A2FD4C9F-23E2-416A-876C-371B9EC240DF). MSKLC otomasyonu artık tuş vuruşu kullanmıyor: dosya Aç penceresinin metin kutusuna WM_SETTEXT ile yazılıyor, komutlar menü kimliğiyle (258 yükle, 273 derle) WM_COMMAND olarak gönderiliyor, iletişim kutuları metnine göre yanıtlanıyor. Neden: etkin giriş düzeni İngilizce değilken SendKeys harfleri yanlış tuşa çeviriyor; dosyayı komut satırı bağımsız değişkeniyle vermek ise DLL adını dosya adından türetiyor (bulgar-l), kullanılmamalı.
