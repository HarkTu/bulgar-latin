# Bulgar Latin - BG Phonetic: Windows kurulum paketi

Kaynak: `keyboard/bulgar-latin-bgph.klc`. Üretim: Microsoft Keyboard Layout Creator 1.4
(Project → Build DLL and Setup Package), 2026-10-10. Doğrulama uyarıları yalnız
"karakter 1251 kod sayfasında yok" türünden (Unicode olmayan eski uygulamalar için not), hata yok.

Kurulum: `setup.exe` çalıştırılır; mimariye göre `BLBGPH_amd64.msi` ya da `BLBGPH_i386.msi`
kurulur. Ardından Windows Ayarlar → Zaman ve dil → Dil → Bulgarca → Klavyeler içinde
"Bulgar Latin - BG Phonetic" seçilir. Kaldırma: Programlar ve Özellikler.

Itanium (ia64) MSI'si ve ara DLL klasörleri pakete alınmadı. Özetler: `SHA256SUMS.txt`.
Bu paket geliştirici makinesinde kurulup denenmedi.
