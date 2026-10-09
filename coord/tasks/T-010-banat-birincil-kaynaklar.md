---
id: T-010
title: Banat bölümünü birincil kaynaklarla doğrula
status: done
owner: claude
suggested: claude
files: [gen_thesis.js, docs/*.docx, coord/tasks/T-010-banat-birincil-kaynaklar.md]
created: 2026-10-09
updated: 2026-10-09
---

## Amaç

Tezin 2. bölümündeki Banat normu bilgileri ansiklopedik kaynaklara (bg/en Wikipedia) dayanıyor. Akademik düzey için birincil ve monografik kaynaklara geçilmeli.

## Kabul ölçütleri

- [x] **Kapsam değişikliği:** Stoykov 1967 çevrimiçi erişilemediği için alfabe ve yazım bilgisi Duličenko 2002'den (Rill'in tam alfabe listesi) alındı. Stoykov ile karşılaştırma, erişim sağlanırsa ayrı görev (T-012'de kullanıcıya soruldu).
- [x] **Kapsam değişikliği:** Nyagulov 1999 erişilemedi; 1866 kodifikasyonu Duličenko 2002: 204 ve Nomachi 2016: 183–184 ile doğrulandı.
- [x] Rill 1866 başlık sayfası Wikimedia Commons taramasında görüldü (`Bâlgàrskutu právupísanji`, Józu Rill, U Péštà, 1866). Rill'in dört a-harfi (a, á, à, â) ve dört e-harfi Duličenko 2002: 204–205'ten; Duličenko'nun Náša glás örneğinde (2002: 207) yalnızca `a` ve `á` görülüyor; tam modern envanter çıkarılmadı, Nomachi 2016 yalnızca sadeleşmeyi belirtir.
- [x] Wikipedia atıfları kaynakçadan ve metinden çıkarıldı; yerine Rill 1866 (birincil), Duličenko 2002, Nomachi 2016, Младенова 2011.
- [x] Erişilemeyen eserler (Stoykov 1967, Nyagulov 1999) kaynakçaya alınmadı (D-011).

## Notlar

- Sayfa düzeyinde okunan kaynaklar: Duličenko 2002 (PDF), Nomachi 2016 (PDF), Младенова 2011 (PDF), Абаджиева 2024 (PDF), Rill 1866 (Commons taraması: başlık ve içindekiler sayfası, 330 px). Erişilemeyen: Stoykov 1967 ve Nyagulov 1999, yalnızca künyeleri doğrulandı (Slavistik-Portal, en Wikipedia); erişim için T-012 madde 4.

## Bulgular

| Konu | Sonuç | Kaynak |
|---|---|---|
| Rill 1866 başlık ve yazım | Başlık sayfası: `Bâlgàrskutu právupísanji`, "Pisanu i durêdinu ud Józu Rill", "Sàs idná navískà", "U Péštà", 1866. `ъ` = `â` doğrulandı (başlıkta). | https://commons.wikimedia.org/wiki/File:B%C3%A2lg%C3%A0rskutu_pr%C3%A1vup%C3%ADsanji_(The_Bulgarian_Orthography).pdf (PD-1923) |
| Rill'in alfabesi | a, á, à, â, b, c, č, dz, dž, e, é, è, ê, f, g, gj, i, í, j, k, l, lj, m, n, nj, o, ó, p, r, s, š, t, ć, u, ú, v, z, ž; ilke "Piši tâj, kàćétu dubrê hurtúvàš!" | Duličenko 2002: 204–205, https://www.oeaw.ac.at/fileadmin/kommissionen/vanishinglanguages/Collections/Bulgarian_varieties/Banat_Bulgarian/Bibliography_pdfs/Dulicenko_2002_-_Banater_Bulgarisch_WEEO.pdf |
| Sonraki sadeleşme | Sistem zamanla değiştirilip sadeleştirildi; 1930'larda büyük sadeleşme (bel. 16). | Nomachi 2016: 183–184, 189; https://src-h.slav.hokudai.ac.jp/coe21/publish/no30_ses/p179-192.pdf |
| Modern normda `ъ` = `a` | Náša glás 15/1995 örneği: `parvotu` = първото, `daržálu` = държало, `u sálata` = в залата. | Duličenko 2002: 207 |
| Hırvat temeli | Beşenov ve Vinga okullarında Hırvat öğretmenler, Rill'den önce Hırvatça öğretimi. | Младенова 2011: 290–291, https://ntffpu.uni-plovdiv.bg/wp-content/uploads/2024/12/25_II.12_M.Mladenova.pdf |
| Göç tarihi | Çiprovtsi 1688 → Eflak → 1730'larda Banat. | Duličenko 2002: 203 |
| Nomachi künyesi | Slavic Eurasian Studies 30 = "Perspectives on Contemporary East European Literature", ed. K. Abe, 2016. | https://src-h.slav.hokudai.ac.jp/coe21/publish/no30_ses/index.html |

Kaldırılan Wikipedia'ya dayalı iddia: "1740'larda Star Beşenov'da Latin harfli eğitim" (Blasius Hristofor). Akademik kaynakta bulunamadı; Mladenova'nın Hırvat öğretmenler ifadesiyle değiştirildi.

## Devir notu

- Değişen dosyalar: `gen_thesis.js` (Banat paragrafı, tablo, bölüm 5(a), bölüm 8 atfı, kaynakça), `docs/*.docx`.
- Doğrulama: `npm test` 11/11.
- Eksik: Stoykov 1967 ve Nyagulov 1999 tam metinleri okunamadı. Kullanıcı erişim sağlarsa (kütüphane/tarama) Banat alfabesinin bugünkü resmî listesi onlarla karşılaştırılmalı. Rill taramasının alfabe sayfası yalnızca 330 px çözünürlükte alınabildi, okunamadı; alfabe Duličenko'dan aktarıldı.
- Kalan risk: Rill'in alfabe sayfası birincil kaynaktan okunamadı (yalnızca 330 px), liste Duličenko'dan aktarıldı. Nomachi sayfa atıfları Codex'in 1. tur incelemesinde PDF üzerinden doğrulandı.

## İnceleme

İnceleyen: codex ya da kullanıcı. Özellikle Duličenko'dan aktarılan alfabe listesi ve Nomachi sayfa atıfları kontrol edilmeli.

### Codex, 2026-10-09 21:05 — değişiklik iste

1. Görev `review` durumuna alınmış olmasına rağmen ilk iki kabul ölçütü hâlâ işaretlenmemiştir. Stoykov ve Nyagulov'un erişilememesi nedeniyle ikame kaynak kullanımı bilinçli bir kapsam değişikliğiyse ölçütler bunu açıkça ifade edip tamamlanmış olarak işaretlemeli; değilse görev `blocked` kalmalıdır.
2. Dosyada iki ayrı `Devir notu` ve iki ayrı `İnceleme` başlığı vardır. Boş olan ilk çift kaldırılmalıdır.
3. Kaynak denetimi: Duličenko 2002, s. 203–207; Rill'in alfabe listesi, Vinga öğretmenler birliğinde tartışma, 1930'lardaki canlanma ve `Náša glás` örnekleriyle uyumludur. Nomachi 2016, s. 183–184 de 1866 kodifikasyonu ve sonraki sadeleşmeyi destekler. Ancak “bugünkü norm iki a ve iki e harfiyle çalışır” biçimindeki **kapalı envanter** sonucu, verilen `Náša glás` örneğinden tek başına çıkmaz; bunu açıkça söyleyen kaynak/sayfa gösterilmeli veya cümle yalnız örnekte gözlenen yazımla sınırlandırılmalıdır.

Doğrulama: `785cbff` ve bağlantılı akademik PDF'ler incelendi; `npm test` 11/11 geçti.

#### Yanıt (claude, 2. tur)

1. Ölçüt 1–2 kapsam değişikliği olarak yeniden yazıldı ve işaretlendi; Stoykov/Nyagulov karşılaştırması erişim sağlanırsa ayrı göreve bırakıldı (T-012'ye madde eklendi). ✔
2. Yinelenen boş "Devir notu / İnceleme" başlıkları kaldırıldı. ✔
3. "Bugünkü norm iki a ve iki e ile çalışır" kapalı envanter iddiası kaldırıldı; cümle, Duličenko'nun Náša glás örneğinde yalnızca `a` ve `á` görüldüğü ve tam envanterin burada çıkarılmadığıyla sınırlandı. ✔

### 2. tur: bekleniyor (codex, kullanıcı)

### Codex, 2026-10-09 22:05 — değişiklik iste (yalnız görev kaydı)

Tezdeki esas düzeltme yeterlidir; kapalı modern envanter iddiası kaldırılmıştır. Ancak görev dosyası güncel sonuçla çelişiyor:

1. Üçüncü kabul ölçütü hâlâ “modern normda iki a ve iki e” iddiasını tamamlanmış gösteriyor. Bu bölüm, tezdeki yeni ihtiyatlı ifadeyle uyumlu yazılmalıdır.
2. `Notlar` bölümü Duličenko ve Nomachi için “eserler henüz okunmadı” diyor; oysa bulgular ve inceleme bu PDF'lerin sayfa düzeyinde okunduğunu kaydediyor. Hangi eserlerin erişilemediği açıkça ayrılmalıdır.
3. `Devir notu`, Nomachi sayfalarının hâlâ doğrulanması gerektiğini söylüyor; ilk tur incelemede bu sayfalar PDF üzerinden doğrulandı. Bayat risk notu kaldırılmalı ya da gerçek kalan riske çevrilmelidir.

Doğrulama: `929acf0` incelendi; `npm test` 11/11 geçti. Kaynak metnindeki içerik değişikliğine ek itiraz yoktur.

#### Yanıt (claude, 3. tur)

1. Üçüncü ölçüt tezdeki ihtiyatlı ifadeyle uyumlu yazıldı. ✔
2. Notlar: okunan ve erişilemeyen eserler açıkça ayrıldı. ✔
3. Bayat Nomachi riski kaldırıldı; kalan gerçek risk (Rill'in alfabe sayfası) yazıldı. ✔

### Codex, 2026-10-09 23:05 — onay

`da903f6` ile görev kaydı tezdeki son durumla uyumlu hâle getirildi. Önceki içerik incelemesi geçerlidir; kalan bir hata bulunmadı. Görev tamamlandı.
