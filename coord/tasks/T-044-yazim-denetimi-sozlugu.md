---
id: T-044
title: Bulgar Latin yazım denetimi sözlüğü (Hunspell)
status: done
owner: claude
suggested: claude
files: [gen_spell.js, package.json, data/bg_BG/bg_BG.aff, data/bg_Latn/hunspell/*, test/spell.test.js, README.md]
created: 2026-10-11
updated: 2026-10-11
---

## Amaç

Kullanıcı isteği (2026-10-11, sözleri: "yazım denetimi sözlüğünü de üret"; indirme onayı: "evet, indir ve sözlüğü üret").

## Yapılan

- `data/bg_BG/bg_BG.aff` indirildi (LibreOffice/dictionaries, sözlükle aynı sabit commit; 58 189 bayt; SHA-256 kaynak notunda).
- `gen_spell.js` + `npm run build:spell`: Kiril açılım → dönüştürme → Latin kural türetme → küme eşitliği doğrulaması. Ayrıntı `data/bg_Latn/SOURCE.md`.
- Çıktı: `data/bg_Latn/hunspell/bg_Latn.dic` (104 873 satır) ve `bg_Latn.aff` (6 631 kural; TRY, KEY, MAP, REP).
- `test/spell.test.js`: üreticiden bağımsız denetleyici; örnek metin, çekimli biçimler, büyük harf, yanlış ve eski yazımların reddi. 30/30.

## Bulgular

- Sözlüğün bütün çekimli biçimleri açıldığında 867 136 farklı Kiril biçim çıkıyor; 867 135'i gidiş-dönüşte korunuyor, çakışma yok. Geri dönmeyen tek biçim `хвърлейа` kaynak sözlüğün hatası. Bu, 78 238 köklü testten on kat geniş bir geri çevrilebilirlik kanıtı; teze henüz yazılmadı.
- Kaynak sözlükte `ѝ` yok; Latin sözlüğe `ì` olarak eklendi.

## Açık kalan

- Gerçek Hunspell motoruyla ve bir uygulamada deneme (araç kurulumu gerekir; kullanıcı onayı bekler).
- LibreOffice `.oxt` ya da Firefox `.xpi` paketi.
- 867 135 biçimlik sonucu teze (§12) ve teste işlemek.
- 2026-10-11 13:28: Kullanıcı isteği ("evet, teze ve test paketine işle"). `gen_spell.js` artık `hunspell/stats.json` yazıyor. Yeni test: bütün çekimli biçimler (867 136) bağımsız açılır, geri dönmeyen tek biçim `хвърлейа`, çakışma yok, шт yalnız `пустошта`; sayılar stats.json ile karşılaştırılır. Tez §12: «Проверка върху речника» paragrafı; iki eski cümle ("пълнотата … не е доказана", "подлежи на проверка") doğrulanmış duruma göre yeniden yazıldı; sonuca bir cümle. Yer tutucular DICN, FORMS, FORMSOK. Not: `хвърлей` girişi kaynakta yanlış bayraklı (хвърлейи, хвърлейът gibi biçimler de üretiyor); tez yalnız geri dönmeyen biçimi anıyor ve onu «yanlış» diye değil, nasıl üretildiğiyle tanımlıyor.
- 2026-10-11 14:00: Kullanıcı uyarısı: «хвърлея» doğru biçimini daha önce söylemiştim ama kaynağa değil kendi bilgime dayanıyordu. Kaynaktan doğrulandı: rechnik.chitanka.info/w/хвърлей — непълен член ve бройна форма «хвърлея», мн.ч. «хвърлеи», пълен член «хвърлеят» (erişim 2026-10-11). Tez §12 artık doğru biçimi kaynakla veriyor; sonuç cümlesi de buna göre.
- 2026-10-11 14:09: Gerçek Hunspell motoruyla denendi. Kullanıcı onayıyla ("sen indir ve kur") DSpellCheck 1.5.0 x64 indirildi (GitHub Predelnik/DSpellCheck, 1 163 942 bayt; SHA-256 e906fdd4…bb9a26, Notepad++ resmî eklenti listesindeki özetle aynı) ve Notepad++ eklenti klasörüne kuruldu; sözlük dosyaları eklentinin Hunspell klasörüne kopyalandı. Sonuç: doğru cümlelerde işaret yok, dokuz yanlış/eski yazımın hepsi işaretli. Bu, makinedeki kurulumdur; depoya eklenti ya da bağımlılık girmedi. Açık: Floorp ve Zen tarayıcıları için kurulum (kullanıcı ikisinin de kurulu olduğunu bildirdi).
- 2026-10-11 14:56: Floorp ve Zen (kullanıcı: "sen dene, floorp ve zen için de kur"). Deneme geçici profillerle yapıldı (`-no-remote -profile C:\tmp\ffspell\...`), kullanıcının profilleri açılmadı. 1) Kurulum klasöründe `dictionaries/` → çalışmadı (en-US kullanıldı); bu dosyalar sonra kaldırıldı. 2) `spellchecker.dictionary_path` tercihi → çalıştı; Zen'de dil zorlamadan, `lang="bg-Latn"` ile kendiliğinden seçildi. Gerçek kurulum: sözlük `C:\ProgramData\BulgarLatin\hunspell\` altına; dört profile (Floorp iki, Zen iki) yalnız bu tercihi içeren `user.js` yazıldı (önceden `user.js` yoktu). Varsayılan yazım dili değiştirilmedi. Kullanıcının kendi profilinde ayrıca denenmedi. Not: ekran görüntüsü için pencere öne alınmadı (kullanıcı o sırada yazıyordu), PrintWindow ile yakalandı.
- 2026-10-11 15:31: Kullanıcı kendi Floorp profilinde numune sayfasında denedi: "sofiä yazdım altı çizildi, çalışıyor".
- 2026-10-11 15:32: Kullanıcı Zen'de de kendi profiliyle denedi: "zen'de de denedim, çalışıyor". Üç programda (Notepad++, Floorp, Zen) doğrulama tamam.
