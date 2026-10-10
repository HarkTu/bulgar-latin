# Bulgar Latin - BG Phonetic: Windows kurulum paketi

Kaynak: `keyboard/bulgar-latin-bgph.klc`. Üretim: Microsoft Keyboard Layout Creator 1.4
(Project → Build DLL and Setup Package), 2026-10-10. Doğrulama uyarıları yalnız "karakter 1251
kod sayfasında yok" türünden (Unicode olmayan eski uygulamalar için not), hata yok.

**Klasör yapısı değiştirilmemelidir.** MSI dosyaları DLL'leri içlerine gömmez; yanlarındaki
`amd64/`, `i386/`, `ia64/`, `wow64/` klasörlerinden okur. Bu klasörler silinirse kurulum 1603
hatasıyla durur (2026-10-10'da denendi ve görüldü).

Kurulum: `setup.exe` çalıştırılır; mimariye göre `BLBGPH_amd64.msi` ya da `BLBGPH_i386.msi`
kurulur (yönetici onayı ister). Sonuç: `BLBGPH.dll` System32 ve SysWOW64'e kopyalanır, düzen
`HKLM\SYSTEM\CurrentControlSet\Control\Keyboard Layouts\a0000402` altında "Bulgar Latin - BG Phonetic" olarak kaydedilir ve
kuran kullanıcının Bulgarca dili altındaki klavyelere eklenir. Kaldırma: Programlar ve Özellikler.
Özetler: `SHA256SUMS.txt`.

**İmza:** `setup.exe` ve MSI dosyaları kod imzası taşımaz (MSKLC imzalamaz). Windows SmartScreen ya da
UAC "bilinmeyen yayıncı" uyarısı gösterebilir; bütünlük için SHA-256 özetlerini karşılaştırın. Geliştirici makinesinde 2026-10-10'da kurulup doğrulandı.
