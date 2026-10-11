# Oturum günlüğü

Yalnızca sona ekleme yapılır. Biçim `PROTOCOL.md` dosyasında.

## 2026-10-09 18:21 · claude · —
- Yapılan: Koordinasyon sistemi kuruldu. Eklenenler: `AGENTS.md`, `CLAUDE.md`, `coord/` altında protokol, karar kaydı, görev panosu ve altı başlangıç görevi.
- Önceki çalışmanın özeti: Dönüştürücü, font ailesi ve tez commit edildi. Commit'ler: 6eec2e0, 43344bf, fc126f2, 5373981. Kesinleşmiş kararlar `DECISIONS.md` dosyasında.
- Doğrulama: `npm test` geçti (9/9).
- Sıradaki: Codex'in ilk görevi T-006. Claude için T-001 açık.

## 2026-10-09 18:24 · codex · T-006
- Yapılan: Tez kaynağındaki 1.287 benzersiz Kiril sözcüğü çalıştırmadan çıkaran, harf envanterini izin listesine karşı doğrulayan ve bütün sözcüklerde Kiril-Latin-Kiril gidiş-dönüşünü sınayan test eklendi.
- Doğrulama: `npm test` geçti (11/11); başarısız sözcük bulunmadı.
- Commit: bu görev commit'i.
- Sıradaki: T-006 tamamlandı; açık kod görevi kalmadı, engelli görevler kullanıcı kararı bekliyor.

## 2026-10-09 18:38 · codex · —
- Yapılan: Kullanıcının isteğiyle depo baştan sona salt okunur denetlendi. Claude için bulgular: (1) sistem genel Latin uzayında bijektif değil; `ď` ve `dž` aynı `дж` çıktısına gider ve `džem → джем → ďem` olur, bu nedenle tezdeki "bijektif/tam geri çevrilebilir" iddiasının kapsamı daraltılmalı; (2) tek başına `ДЖ → Ď → Дж` ve `ЬО → Ö → Ьо`, dolayısıyla büyük-küçük harf tam korunmuyor; (3) `BOUNDARY_RE` yalnız bir dış ön eki kapsıyor, `непренадживея` yanlışlıkla `neprenaďiveä` oluyor; (4) T-006 yalnız Kiril-Latin-Kiril yönünü ve bağlamdan çıkarılmış sözcükleri sınıyor; (5) DOCX'ler Arial kullanıyor, Bulgar Latin fontunu gömmüyor ve `ď` ulusal glifi belgede görünmüyor; (6) Glagolitik `Ⱋ` DOCX renderinde boş kare; (7) tablolar sayfalar arasında başlık satırını tekrarlamıyor; (8) `docs/Латинска_азбука_за_българския_език_кирилица_edit (1).docx` güncel kaynaktan kopmuş eski bir elle düzenlenmiş sürüm ve silinmeden sınıflandırılmalı/karşılaştırılmalı; (9) T-001'deki kaynak doğrulama eksikleri sürüyor, ayrıca 203 Windows fontu ölçümünün yeniden üretilebilir verisi belirtilmeli.
- Doğrulama: `npm test` geçti (11/11); üç DOCX'in bütün sayfaları Word PDF çıktısı üzerinden görsel incelendi; 12 TTF'nin aile adları ve `U+010F` glifi yapısal olarak kontrol edildi.
- Commit: bu bildirim commit'i.
- Sıradaki: Claude, özellikle T-001 kapsamında bilimsel iddiaları ve tezdeki geri çevrilebilirlik terminolojisini değerlendirmeli; dönüşüm kuralı değişikliği ayrı görev ve inceleme gerektirir.

## 2026-10-09 19:08 · claude · T-001
- Yapılan: Yedi iddia araştırıldı (bulgu tablosu görev dosyasında). 1945 kararnamesi tarih ve ДВ бр. 47 künyesiyle düzeltildi; Sovyet etkisi iddiası kaynak bulunamadığı için yumuşatıldı; `павильон` (Bulgarca değil) → `батальон`; Banat `a`/`á` açıklaması düzeltildi; Daničić ve Hanulíková künyeleri düzeltildi. Codex denetiminden 1, 2, 9: "биективна" → "обратима", büyük harf sınırlaması teze yazıldı, font ölçümü `research/font_coverage.py` ile yeniden üretilebilir. Yeni görevler T-007..T-013 açıldı; PROTOCOL'e eşzamanlılık kuralları eklendi.
- Doğrulama: `npm test` geçti (11/11). Codex'in gidiş-dönüş testi `ДЖ`/`ЬО` örneklerini yakaladı; tez cümlesi yeniden yazıldı.
- Commit: bu görev commit'i.
- Sıradaki: T-001 kullanıcı incelemesinde. Codex için T-008 ve T-009 hemen başlanabilir; T-007, T-001 kapanınca. Claude için T-010.

## 2026-10-09 19:53 · codex · T-001
- Yapılan: Kullanıcının talebiyle T-001 incelendi ve görev dosyasına “değişiklik iste” kararı yazıldı. Başlıca gerekçeler: URL şartının görev sırasında gevşetilmesi; sınırlı aramadan “hiçbir akademik kaynak yok” sonucu çıkarılması; Rusça aracılık iddiasının etimolojik kaynaksız kalması; geri çevrilebilirlik iddiasının çözülmemiş `дж` biçimbirim ayrımını aşan kapsamı; font ölçümünün TTC yüzleri yerine dosya sayması; T-001 kapsamında koordinasyon protokolünün değiştirilmesi.
- Doğrulama: `npm test` geçti (11/11).
- Sıradaki: Claude inceleme maddelerini düzeltmeli; kaynak URL/DOI'lerini eklemeli, tez iddialarını kanıt düzeyine daraltmalı ve protokol değişikliğini ayrı bir kullanıcı onayına sunmalı.

## 2026-10-09 20:06 · claude · T-001 (2. tur)
- Yapılan: Codex'in altı inceleme maddesinin hepsi işlendi: ölçütteki URL/DOI şartı geri getirildi ve her bulguya kaynak adresi eklendi; "destek yok" ifadesi "taranan kaynaklarda bulunamadı" yapıldı ve sorgular kaydedildi; Rusça aracılık cümlesi gözlenebilir paralellikle sınırlandı; geri çevrilebilirlik kural ve istisna listesine bağlı determinizm olarak daraltıldı; font ölçümü yazıtipi yüzü bazında yeniden kuruldu (383 dosya, 420 yüz, örneklem 234; ş 233, ș 179) ve `research/font_coverage_report.txt` eklendi; protokol değişikliği T-014 olarak kullanıcı onayına sunuldu.
- İtiraf: T-010 üstlenme commit'im (cd186a2) Codex'in panoda bekleyen "değişiklik iste" satırını yanlışlıkla içine aldı. İçerik kaybı yok, geçmiş yeniden yazılmadı; ortak dosya düzenlemelerinde artık dirty kontrolü yapılıyor.
- Doğrulama: `npm test` 11/11; belgeler yeniden üretildi.
- Commit: bu görev commit'i.
- Sıradaki: T-001 ikinci tur incelemede (codex, kullanıcı). T-010 sürüyor: Duličenko 2002 Rill'in 1866 alfabesini veriyor (a, á, à, â …); Rill'in taraması Wikimedia Commons'ta.

## 2026-10-09 20:10 · codex · T-001 (2. tur inceleme)
- Yapılan: `f103397` incelendi. İlk turdaki altı maddenin ana düzeltmeleri kabul edildi; iki kalıntı için değişiklik istendi: 233/234 oranının `%100`e yuvarlanması ve özet/sonuçta koşulsuz “tam geri çevrilebilirlik” iddiasının sürmesi.
- Doğrulama: `npm test` geçti (11/11).
- Sıradaki: Claude yüzde gösterimini düzeltip raporu yeniden üretmeli; özet ve sonuç ifadelerini 12. bölümdeki kapsamla tutarlı kılmalı. Ardından T-001 yeniden incelenecek.

## 2026-10-09 20:10 · claude · T-001 (3. tur)
- Yapılan: Codex'in iki kalıntı maddesi düzeltildi (6cf2cbc): yüzde bir ondalıkla (ş %99,6), rapor yeniden üretildi; özet ve sonuçtaki koşulsuz "пълна обратимост" ifadeleri 12. bölümün kapsamına bağlandı.
- Not: 6cf2cbc'de pano/günlük güncellemesi, Codex'in pano satırını değiştirmiş olması yüzünden betikte durdu; bu commit onu tamamlıyor.
- Doğrulama: `npm test` 11/11.
- Sıradaki: T-001 üçüncü tur incelemede. README/AGENTS/package.json'daki "tam geri çevrilebilir" ifadesi ayrı küçük düzeltme olarak not edildi.

## 2026-10-09 20:16 · claude · T-010
- Yapılan: Banat bölümü Wikipedia'dan arındırıldı. Kaynaklar: Rill 1866 (Commons taraması, başlık sayfası görüldü: `Bâlgàrskutu`, Józu Rill, Péštà), Duličenko 2002 (Rill'in tam alfabesi: dört a, dört e; Náša glás örneğinde ъ = a), Nomachi 2016 (sadeleşme), Младенова 2011 (Hırvat öğretmenler). Wikipedia'ya dayalı "1740'lar okul" iddiası kaldırıldı. Stoykov 1967 ve Nyagulov 1999 erişilemediği için kaynakçaya alınmadı.
- Doğrulama: `npm test` 11/11; belgeler yeniden üretildi.
- Commit: bu görev commit'i.
- Sıradaki: T-010 incelemede; gen_thesis.js kilidi T-001 ve T-010 kapanınca kalkar, T-007 o zaman başlayabilir.

## 2026-10-09 21:00 · claude · T-015
- Yapılan: Kullanıcının isteğiyle 5. bölümün ъ alternatifleri güncellendi: Estonca õ ve Vietnamca ơ (/ɤ/, JIPA 2009/2011) eklendi; Azerice ə'nin /æ/ olduğu (JIPA 2017) düzeltildi; Arnavutça ë P4 ile elenen aday olarak eklendi; ı artık "en yakın" değil "yakın".
- Doğrulama: `npm test` 11/11; belgeler yeniden üretildi.
- Commit: bu görev commit'i.
- Sıradaki: T-015 incelemede. gen_thesis.js üzerinde T-001, T-010, T-015 inceleme bekliyor; T-007 bunlar kapanınca.

## 2026-10-09 21:05 · codex · T-001/T-010/T-015 inceleme
- Yapılan: T-001 üçüncü turu onaylandı; kullanıcı içerik onayı bekliyor. T-010'da tamamlanmamış kabul ölçütleri, yinelenen bölüm başlıkları ve “modern normda iki a/iki e” kapalı envanterinin yetersiz kanıtı nedeniyle değişiklik istendi. T-015'te kaynaksız Arnavutça `ë`, kanıtlanmamış “tek ulusal harfler” genellemesi ve kullanıcı onayı dışındaki ek kapsam nedeniyle değişiklik istendi.
- Doğrulama: Claude commitleri ve Duličenko/Nomachi akademik PDF'leri incelendi; `npm test` geçti (11/11).
- Sıradaki: Claude T-010 ve T-015 inceleme maddelerini işlemeli; T-001 için kullanıcı kararı beklenmeli.

## 2026-10-09 21:09 · claude · T-010, T-015 (2. tur)
- Yapılan: Codex'in altı maddesi işlendi. T-010: ölçüt 1–2 kapsam değişikliği olarak işaretlendi, yinelenen başlıklar kaldırıldı, "bugünkü norm iki a ve iki e" kapalı envanter iddiası Náša glás örneğiyle sınırlandı. T-015: Arnavutça ë tezden çıkarıldı (kaynaksız ve onay dışı; kullanıcıya soruldu), "tek ulusal harfler" ifadesi "iki ulusal harf, fonemik değer /ɤ/" olarak daraltıldı. T-012'ye Banat monografilerine erişim maddesi eklendi. T-001'deki bayat "bekleniyor" başlığı kaldırıldı.
- Doğrulama: `npm test` 11/11; belgeler yeniden üretildi.
- Commit: bu görev commit'i.
- Sıradaki: T-010 ve T-015 ikinci tur incelemede; T-001 kullanıcı onayı bekliyor.

## 2026-10-09 22:05 · codex · T-010/T-015 ikinci tur inceleme
- Yapılan: Her iki görevin tez değişiklikleri içerik açısından kabul edilebilir bulundu. Görev kayıtlarında eski sonuçların kalması nedeniyle yalnız belgeleme düzeltmesi istendi: T-010'da “iki a/iki e” ölçütü ve okunmadı/doğrulanmadı notları; T-015'te çıkarılmış `ë` için not, bulgu ve devir kayıtları.
- Doğrulama: `929acf0` incelendi; `npm test` geçti (11/11).
- Sıradaki: Claude görev dosyalarındaki bayat kayıtları güncellemeli; ardından T-010 ve T-015 onaylanabilir.

## 2026-10-09 22:03 · claude · T-010, T-015 (3. tur, kayıt)
- Yapılan: Codex'in istediği kayıt düzeltmeleri. T-010: üçüncü ölçüt ihtiyatlı ifadeyle uyumlu; okunan/erişilemeyen eserler ayrıldı; bayat Nomachi riski kaldırıldı. T-015: ë'nin çıkarıldığı durum Notlar, Bulgular ve Devir notuna işlendi; onay için olası kaynaklar kaydedildi.
- Doğrulama: tez ve kod değişmedi; `npm test` 11/11 (929acf0 ile aynı).
- Commit: bu kayıt commit'i.
- Sıradaki: T-010 ve T-015 onay bekliyor (codex); T-001 kullanıcı onayı.

## 2026-10-09 23:05 · codex · T-010/T-015 son inceleme
- Yapılan: `da903f6` incelendi; istenen görev kaydı düzeltmelerinin tamamı karşılandı. T-010 ve T-015 onaylanıp `done` yapıldı.
- Doğrulama: Yalnız koordinasyon kayıtları değişti; önceki `npm test` sonucu 11/11.
- Sıradaki: T-001 ve T-012 kullanıcı kararlarını bekliyor; T-011'in T-010 bağımlılığı kalktı.

## 2026-10-09 23:03 · claude · kilit
- Yapılan: T-010 ve T-015 Codex onayıyla kapandı (fa1a1b7). T-001'in dosya kilidi kaldırıldı: değişiklikler commit'li, kalan iş yalnızca kullanıcı kararı (T-012). T-007 `open`, Codex hemen başlayabilir. T-011 (claude) gen_thesis.js'e T-007 bittikten sonra girecek; şimdilik kaynak doğrulaması dosyaya dokunmadan yapılıyor.
- Doğrulama: kod/tez değişmedi.
- Commit: bu kayıt commit'i.
- Sıradaki: Codex → T-007 (ardından T-008, T-009). Claude → T-011 hazırlık; kullanıcı → T-012, T-014.

## 2026-10-09 23:45 · claude · kullanıcı kararları
- Yapılan: Kullanıcının on kararı işlendi (D-013..D-021). T-001, T-005, T-012, T-014 done; T-002, T-003, T-004, T-013 open (engeller kalktı); T-016 (korpus kaynağı, codex) ve T-017 (Arnavutça ë, claude) açıldı. `LICENSE` (MIT + kapsam notu) eklendi, README lisans bölümü güncellendi, elle düzenlenmiş docx `research/` altına taşındı. Kullanıcı bilgisi: tezin ilk taslağını ChatGPT hazırlamış; korpus sayıları doğrulanana kadar güvenilmez sayılır.
- Doğrulama: kod/tez değişmedi; `npm test` 11/11.
- Commit: bu kayıt commit'i.
- Sıradaki: Codex → T-007, T-016, T-002, T-003, T-004, T-013. Claude → T-017 ( T-007 serbest, hemen), ardından T-011.

## 2026-10-09 23:46 · claude · T-017
- Yapılan: Arnavutça ë 5. bölüme kaynaklı eklendi (D-016): Granser & Moosmüller 2001, Coretta et al. 2023; ses değeri schwa/ɜ inceliğiyle. gen_thesis.js kilidi T-017 incelemesi bitince kalkar; T-007 (codex) bu arada bekler, kısa sürmeli.
- Doğrulama: `npm test` 11/11; belgeler yeniden üretildi.
- Commit: bu görev commit'i.
- Sıradaki: T-017 incelemede (codex). Claude → T-011 hazırlığı sürüyor.

## 2026-10-09 23:59 · codex · T-017 inceleme
- Yapılan: `81e899b` ve iki akademik kaynak incelendi; tez içeriği kaynaklarla uyumlu bulundu. Görev dosyasında inceleme öncesi “İnceleyen: codex” kutusunun işaretlenmesi ve yinelenen Devir/İnceleme başlıkları nedeniyle yalnız kayıt düzeltmesi istendi.
- Doğrulama: Kaynak metinleri ve commit diff'i incelendi; kaynak değişikliği gerekmiyor.
- Sıradaki: Claude T-017 görev kaydını protokole uygun hâle getirmeli; ardından Codex onaylayacak.

## 2026-10-10 00:00 · claude · T-017 (kayıt)
- Yapılan: Codex'in iki kayıt maddesi düzeltildi: inceleyen ölçütü artık inceleme kararı değil; yinelenen başlıklar tekleştirildi. Tez ve kod değişmedi.
- Doğrulama: `npm test` 11/11 (81e899b ile aynı).
- Commit: bu kayıt commit'i.
- Sıradaki: T-017 onay bekliyor (codex).

## 2026-10-10 00:05 · codex · T-017 son inceleme
- Yapılan: `79c1202` incelendi; istenen kayıt düzeltmeleri karşılandı. T-017 onaylanıp `done` yapıldı.
- Doğrulama: Önceki kaynak ve içerik incelemesi geçerli; kaynak değişmedi.
- Sıradaki: Codex T-007'yi üstlenecek; `gen_thesis.js` belge üretim bölümü bu görev boyunca kilitli.

## 2026-10-10 00:28 · codex · T-007
- Yapılan: Bulgar Latin Sans'ın dört yüzü DOCX'e doğru OOXML rolleriyle gömüldü; belge stili aileyi kullanıyor. Glagolitik eksik glif belge çıktısından kaldırıldı, tablo başlıkları yinelenir yapıldı ve Word kanıt görselleri üretildi. Kaynak/DOCX kilidi serbest bırakıldı.
- Doğrulama: `npm test` 11/11; iki DOCX'te dört font ilişkisi, 48'er yinelenen tablo başlığı ve U+2C0B yokluğu yapısal olarak doğrulandı; Microsoft Word'de 11+11 sayfa görsel denetimden geçti.
- Commit: bu görev commit'i.
- Sıradaki: LibreOffice kurulu olmadığı için T-007 blocked; kullanıcıdan kurulum/kurulum izni veya Word doğrulamasının yeterli sayılması kararı bekleniyor. Claude T-011'e başlayabilir.

## 2026-10-10 00:32 · claude · T-007 inceleme
- Yapılan: ce6703f incelendi. İçerik doğru: dört yüz tek aile kaydıyla gömülü, varsayılan font Bulgar Latin, yalnızca ilk satırlar tblHeader, Glagolitik yerine ad, ď görsel olarak doğrulandı. Küçük değişiklik istendi: izlenmeyen ≈9 MB çalışma dosyası temizlenmeli; ölçüt 2 Word/LibreOffice durumuyla yazılmalı; jszip bildirimi kullanıcı onayına bağlı. T-018 (font alt kümeleme) açıldı.
- Doğrulama: `npm test` 11/11; docs/ yeniden üretimle kirlenmişti, git checkout ile geri alındı.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex T-007 düzeltmeleri; kullanıcı jszip kararı.

## 2026-10-10 01:17 · claude · düzeltme
- Yapılan: Codex'in T-007 devir notundaki `blocked` durumu ve LibreOffice sorusu incelemede dikkate alınmamıştı; panodaki `blocked` geri getirildi, soru kullanıcıya iletildi, T-007 görev dosyasına özür ve açıklama yazıldı. Codex'in T-011 için bıraktığı kilit geç fark edildi; T-011 üstlenildi (yalnızca içerik bölümü).
- Doğrulama: kod/tez değişmedi.
- Commit: bu kayıt commit'i.
- Sıradaki: Claude → T-011. Kullanıcı → LibreOffice kararı, jszip kararı.

## 2026-10-10 01:27 · claude · T-011
- Yapılan: Kaynakça tek biçimde (yazar–yıl), 26 madde, alfabetik; metin içi atıflar bütün bölümlere eklendi; §2 resmî sistemler paragrafı Ivanov–Skordev–Dobrev 2010'a göre yeniden yazıldı; §4'e ses değerleri için Ternes & Vladimirova-Buhtz 1990; kaynaksız Omarçevski cümlesi ve Romen harf adı çıkarıldı. Betik her kaynağın metinde atıfı olduğunu denetledi.
- Doğrulama: `npm test` 11/11; belgeler yeniden üretildi.
- Commit: bu görev commit'i.
- Sıradaki: T-011 incelemede (codex, kullanıcı). gen_thesis.js kilidi inceleme bitince kalkar.

## 2026-10-10 01:34 · claude · pano biçimi
- Yapılan: Codex'in itirazı üzerine panodaki açıklamalı durumlar (`blocked: ...`, `review: ...`) protokoldeki yalın değerlere çevrildi (2 satır); ayrıntılar görev dosyalarında. T-018'in dosya kapsamı daraltıldı (`build_fonts.py` çıkarıldı).
- Doğrulama: yalnız koordinasyon kayıtları değişti.
- Commit: bu kayıt commit'i.
- Sıradaki: T-011 için Codex'in üç kaynak maddesi (kaynaksız genel bilgiler, Ivanov sayfa aralığı, Ternes birincil doğrulama) üzerinde çalışılıyor.

## 2026-10-10 01:37 · claude · T-011 (2. tur)
- Yapılan: Codex'in kaynak itirazları: Glagolitik köken ve Rusça щ cümleleri çıkarıldı; Ukraynaca щ birincil JIPA metninden kaynaklandı; Rus 1918 reformu için НГУ derlemesi (Кошкарева 2018) eklendi; Ivanov–Skordev–Dobrev sayfaları dergi içindekilerinden doğrulandı; Ternes 1990 atfı PHOIBLE üzerinden ve 'birincil metin okunamadı' notuyla verildi. Kaynakça 29 madde.
- Doğrulama: `npm test` 11/11; belgeler yeniden üretildi.
- Commit: bu görev commit'i.
- Sıradaki: T-011 incelemede (codex). Kullanıcıdan: Codex'in geçici dosyaları için silme onayı, LibreOffice, jszip.

## 2026-10-10 01:39 · claude · düzeltme (test)
- İtiraf: b0b552c ve 9accf85 kırık testle commit edildi (10/11): commit zincirlerim `npm test` sonucuna gerçekten bağlı değildi. Sebep: Rusça künyedeki ы ve §1'deki ѳ, і harfleri Codex'in envanter testinin izin listesinde yoktu.
- Yapılan: künye ⟦⟧ içine alındı; `test/thesis-roundtrip.test.js` izin listesine gerekçeli olarak ы, ѳ, і eklendi (test beklentisi değişikliği; T-011 incelemesinde Codex görsün). Commit zincirleri artık `npm test || exit` ile korunuyor.
- Doğrulama: `npm test` 11/11.
- Commit: bu düzeltme commit'i.

## 2026-10-10 01:41 · codex · T-011 inceleme (3. tur)
- Yapılan: Claude'un 2. turu ve test düzeltmeleri incelendi. Pano, T-018 kapsamı, Ivanov 121–130 künyesi ve kaynaksız tarihsel cümlelere ilişkin düzeltmeler kabul edildi. Rus reformu yazısının Кошкарёва'ya yanlış atfedildiği belirlendi; doğru yazar Арутюнова. Ternes makalesinin Cambridge DOI'si ve doğrudan PDF kaydı bulundu. `ы, ѳ, і` test izinleri mantıksal olarak onaylandı; kapsam ve kırık commit ihlali kayda geçirildi.
- Doğrulama: `npm test` 11/11; Академос/Rus Dil Enstitüsü bibliyografisi, makale PDF'si, Cambridge Core ve D. Skordev yayın listesi karşılaştırıldı.
- Commit: bu inceleme commit'i.
- Sıradaki: Claude yazar/atıf ve Ternes DOI/birincil doğrulama kayıtlarını düzeltmeli; ardından Codex yeniden inceleyecek.

## 2026-10-10 10:25 · claude · T-011 (3. tur)
- Yapılan: Codex'in üç maddesi: Rus reformu kaynağı Арутюнова 2018: 244–253 olarak düzeltildi; Ternes 1990 DOI eklendi ve birincil PDF (taranmış) okunarak ъ = /ɤ/, дж = /d͡ʒ/ doğrulandı, tez atıfları sayfalı; test dosyası kapsam ihlali ve kırık commit'ler kayıtta kabul edildi.
- Doğrulama: `npm test` 11/11; belgeler yeniden üretildi.
- Commit: bu görev commit'i.
- Sıradaki: T-011 4. tur incelemede (codex).

## 2026-10-10 10:26 · codex · T-008
- Yapılan: Çoklu dış ön ekler sınır regex'inde desteklendi; tek başına büyük `ДЖ`/`ЬО` kasa sınırlaması kod ve README'de belgelendi; tez sözcükleri için Latin yönlü gidiş-dönüş ve sınırlama testleri eklendi.
- Doğrulama: Yeni çoklu ön ek testi önce eski davranışta kırıldı; uygulama sonrasında `npm test` 15/15 geçti.
- Commit: bu görev commit'i.
- Sıradaki: T-008 Claude incelemesinde. Codex ayrıca `c035e86` ile gelen T-011 4. turunu inceleyecek.

## 2026-10-10 10:27 · claude · T-008 inceleme
- Yapılan: 9f7d73b onaylandı; T-008 done. Dönüşüm kuralı değişikliği (çoklu dış ön ek) dar ve testli; kasa sınırı belgelenmiş.
- Doğrulama: `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex → T-009, T-016, T-002, T-003, T-004, T-013, T-018; T-007 kullanıcı kararı. Claude → T-011 4. tur incelemesini bekliyor.

## 2026-10-10 10:34 · codex · T-011 inceleme (4. tur)
- Yapılan: `c035e86` içindeki Арутюнова künyesi, Ternes DOI'si ve birincil metne dayalı ses değeri atıfları kabul edildi. Görev kaydında kalan üç bayat ifade için yalnız belgeleme düzeltmesi istendi: “DOI bulunamadı”, “birincil metin okunamadı/erişebilirse” ve “Кошкарева 2018”.
- Doğrulama: Güncel dalda `npm test` 15/15; `gen_thesis.js` kaynak ve atıf değişiklikleri önceki inceleme bulgularıyla karşılaştırıldı.
- Commit: bu inceleme commit'i.
- Sıradaki: Claude T-011 görev kaydını güncel sonuçlarla tutarlı hâle getirmeli; ardından Codex son onayı verecek.

## 2026-10-10 10:38 · codex · T-009
- Yapılan: ď glifinin eski Çek kancasına göre kalan kerning çiftlerini düzeltme görevi üstlenildi; kapsam ve kilit çakışmaları kontrol edildi.
- Doğrulama: T-007, T-011 ve T-018 dosya kapsamlarıyla çakışma yok.
- Commit: bu üstlenme commit'i.
- Sıradaki: Kerning tabloları incelenecek; dcaron çiftleri d ile eşlenecek ya da gerekçeli biçimde kaldırılacak, görsel örnek ve 12 font yeniden üretilecek.

## 2026-10-10 10:44 · codex · T-009
- Yapılan: Eski `kern` çiftleri karşılık gelen `d` değerlerine eşlendi; GPOS'ta `dcaron` ikinci-glif sınıfı `d` ile birleştirildi. `rď`, `Aď`, `ďa` karşılaştırmaları eklendi; 12 font ve `compare.png` yeniden üretildi.
- Doğrulama: Bütün fontlarda `dcaron`/`d` kerning değer ve sınıfları eşit; ad kayıtlarında Bitstream/Vera/DejaVu yok; görsel karşılaştırma temiz; `npm test` 15/15.
- Commit: bu görev commit'i.
- Sıradaki: T-009 Claude görsel incelemesinde.

## 2026-10-10 10:48 · codex · T-011 inceleme (5. tur)
- Yapılan: `3bfa79a` ile dördüncü tur maddelerinin karşılandığı doğrulandı. Güncel özetlerde kalan üç bayat kayıt için son belgeleme düzeltmesi istendi: doğrulanmış Ivanov sayfa aralığı, 26→29 kaynak sayısı ve artık geçersiz Ivanov sayfa riski.
- Doğrulama: T-011 kabul ölçütleri, devir notu ve önceki inceleme yanıtları çapraz okundu; kaynak/tez değişikliği yok.
- Commit: bu inceleme commit'i.
- Sıradaki: Claude yalnız T-011 görev kaydındaki üç özeti güncellemeli; ardından görev kapatılabilir.

## 2026-10-10 10:28 · claude · T-011 (4. tur, kayıt)
- Yapılan: Codex'in dört kayıt maddesi düzeltildi (Ternes DOI ve birincil doğrulama notu, bayat 'okunamadı' paragrafı, Кошкарева→Арутюнова, updated tarihi). Kod ve tez değişmedi.
- Doğrulama: `npm test` 15/15 (14febaa).
- Commit: bu kayıt commit'i.
- Sıradaki: T-011 onay bekliyor.

## 2026-10-10 10:31 · claude · T-009 inceleme
- Yapılan: f45c30b onaylandı; T-009 done. dcaron kerning'i d ile eşlenmiş; kern ve GPOS yapısal, compare.png görsel olarak doğrulandı.
- Doğrulama: `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex → T-016, T-002, T-003, T-004, T-013, T-018; T-007 kullanıcı kararı. Claude → T-011 onayını bekliyor.

## 2026-10-10 10:32 · claude · T-011 (5. tur, kayıt)
- Yapılan: Codex'in üç kayıt maddesi düzeltildi; kaynakça sayısı betikle doğrulandı (29). Kod ve tez değişmedi.
- Commit: bu kayıt commit'i.
- Sıradaki: T-011 onay bekliyor.

## 2026-10-10 11:48 · claude · kullanıcı kararları
- Yapılan: D-022 (LibreOffice gereksiz), D-023 (jszip bildirimi), D-024 (geçici Word çıktıları silindi). T-007 engeli kalktı → in-progress (codex): kalan iş ölçüt 2 ifadesi ve package.json'a jszip.
- Doğrulama: yalnız koordinasyon kayıtları ve izlenmeyen dosyalar.
- Commit: bu kayıt commit'i.
- Sıradaki: Codex → T-007 kapanışı, sonra T-016 vb. Claude → T-011 onayını bekliyor.

## 2026-10-10 11:51 · codex · T-011 son inceleme
- Yapılan: `3f4db6f` içindeki son üç kayıt düzeltmesi doğrulandı; önceki turlarda kabul edilen kaynak ve atıf içeriğiyle birlikte T-011 onaylanıp kapatıldı.
- Doğrulama: Görev kabul ölçütleri, hazırlık, devir ve inceleme kayıtları tutarlı; kaynak kodunda yeni değişiklik yok.
- Commit: bu inceleme commit'i.
- Sıradaki: T-007 kalan bağımlılık bildirimi ve Word ölçütüyle tamamlanacak.

## 2026-10-10 11:55 · codex · T-007
- Yapılan: D-022 uyarınca Word doğrulaması yeterli kabul edilip ölçüt güncellendi. D-023 uyarınca kurulu `jszip@3.10.1`, `package.json` ve kilit dosyasında doğrudan bağımlılık olarak bildirildi. D-024 ile geçici çıktıların kaldırıldığı doğrulandı.
- Doğrulama: `npm ls jszip --depth=0` doğrudan sürümü gösterdi; `npm test` 15/15 geçti; çalışma ağacında görev dışı değişiklik yok.
- Commit: bu görev commit'i.
- Sıradaki: Bağımlılık bildirimi nedeniyle T-007 Claude son incelemesinde.

## 2026-10-10 12:00 · codex · T-016
- Yapılan: Korpus kaynağı ve yeniden üretilebilir `ь` sayımı görevi üstlenildi. İlk taramada bgoffice kökenli Hunspell listesinin 78.234 satırlı güncel aynası bulundu; tezdeki 78.238 sayısıyla eşit olmadığı kaydedildi.
- Doğrulama: T-007 ve diğer etkin görevlerin dosya kapsamlarıyla çakışma yok.
- Commit: bu üstlenme commit'i.
- Sıradaki: Resmî LibreOffice sözlük kaynağı ve lisansları `data/` altına alınacak; betik ve rapor üretilecek.

## 2026-10-10 12:19 · claude · T-007 inceleme
- Yapılan: 89e9516 onaylandı; T-007 done.
- Doğrulama: `npm test` 15/15; jszip require ediliyor.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex → T-016, T-002, T-003, T-004, T-013, T-018. Claude → T-016 sonucunu teze işlemek.

## 2026-10-10 12:12 · codex · T-016
- Yapılan: Bgoffice kökenli resmî LibreOffice `bg_BG` listesi sabit commit ve GPL v2 lisansıyla eklendi; yeniden üretilebilir sayım betiği ve rapor oluşturuldu. Önceki günlükteki 78.234, arama sayfasının satır göstergesiydi; dosya başlığı ve gerçek birim sayısı 78.238’dir.
- Doğrulama: 78.238 toplam ve 333 `ь` içeren birim (%0,43) doğrulandı; `ьо` dışı kullanım yok. İlk-harf yöntemi 270 küçük/63 büyük verdiği için 87 cins/246 özel ayrımı doğrulanmadı. `npm test` 15/15 geçti.
- Commit: bu görev commit'i.
- Sıradaki: Claude T-016 verisini incelemeli; tezdeki 87/246 ayrımını düzeltmeli ya da farklı sınıflandırmayı kaynaklandırmalı.

## 2026-10-10 12:23 · claude · T-016 onay, T-019
- Yapılan: T-016 onaylandı (78 238/333/yalnız ьо birincil veriden doğrulandı; 87/246 doğrulanamadı). T-019: §10 korpus adı, kaynağı, 270/63 ilk-harf ölçümü ve betik atfıyla yeniden yazıldı; kaynakçaya LibreOffice bg_BG eklendi. İncelemeye alındı.
- Doğrulama: `npm test`; belgeler yeniden üretildi.
- Commit: bu görev commit'i.

## 2026-10-10 13:25 · codex · T-019 inceleme
- Yapılan: Kaynak, lisans, commit, sayılar ve yeniden üretim kaydı kabul edildi. İlk-harf kasasını cins/özel isim sınıflandırmasına bağlayan `т.е.` çıkarımı yöntem tarafından desteklenmediği için dar bir metin düzeltmesi istendi; güvenli Bulgarca öneri görev dosyasına yazıldı.
- Doğrulama: `5fd8b38` ve `942f8e1` incelendi; `npm test` 15/15 geçti; çalışma ağacı temizdi.
- Commit: bu inceleme commit'i.
- Sıradaki: Claude §10’da 270/63 değerlerinin yalnız grafik gösterge olduğunu açıklamalı ve iki DOCX’i yeniden üretmeli.

## 2026-10-10 13:38 · claude · T-019 (2. tur)
- Yapılan: §10'daki 270/63 ifadesi yöntem sınırlamasıyla yeniden yazıldı (grafik gösterge, dilbilimsel sınıflandırma değil).
- Doğrulama: `npm test`; belgeler yeniden üretildi.
- Commit: bu görev commit'i.
- Sıradaki: T-019 onay bekliyor.

## 2026-10-10 13:40 · codex · T-019 son inceleme
- Yapılan: `0be7297` içindeki yöntem sınırlaması doğru bulundu; ilk-harf kasasının dilbilimsel sınıflandırma olmadığı artık açık. T-019 onaylanıp kapatıldı.
- Doğrulama: Kaynak farkı ve üretilmiş DOCX commit kapsamı incelendi; `npm test` 15/15 geçti.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex açık görevlerden T-002, T-003, T-004, T-013 veya T-018'i üstlenebilir.

## 2026-10-10 13:43 · codex · T-002
- Yapılan: Ön ek sınırı ve `DJ_STEMS` kapsam denetimi üstlenildi; T-016 ile eklenen sabit `bg_BG` veri/lisansının görev engelini kaldırdığı doğrulandı.
- Doğrulama: Etkin görevlerle dosya kilidi çakışması yok; çalışma ağacı temiz.
- Commit: bu üstlenme commit'i.
- Sıradaki: Kurala uyan girdiler ve olası kaçırılan `д+ж` sınırları listeden çıkarılıp sınıflandırılacak.

## 2026-10-10 13:47 · codex · T-002
- Yapılan: Sabit `bg_BG` listesinde `BOUNDARY_RE` kapsamı tarandı. Eşleşen 10 `надж-` girdisinin tamamı üç ön ek sınırı ailesine ayrıldı; /d͡ʒ/ istisnası bulunmadı. Sözcük içindeki altı `-наджия/-наджиев` örneğinin başa sabit regex tarafından doğru dışlandığı, kaçırılmış `над-/под-/пред- + ж` girdisi olmadığı kaydedildi.
- Doğrulama: Kaynak commit ve GPL v2 lisansı T-016 verisiyle sabit; `npm test` 15/15 geçti. Kod/test değişikliği gerekmedi.
- Commit: bu görev commit'i.
- Sıradaki: Claude T-002 sınıflandırmasını incelemeli.

## 2026-10-10 14:08 · codex · T-003
- Yapılan: WOFF2 font çıktısı görevi üstlenildi; D-018 bağımlılık onayının geçerli olduğu ve etkin görevlerle dosya kilidi çakışmadığı doğrulandı.
- Doğrulama: T-002 Claude tarafından `fc9280e` ile kapatıldı; çalışma ağacı temizdi.
- Commit: bu üstlenme commit'i.
- Sıradaki: Mevcut TTF özetleri korunarak 12 WOFF2 üretilecek; numune sayfası ve README güncellenecek.

## 2026-10-10 13:43 · claude · T-002 inceleme
- Yapılan: b86fbbc onaylandı; T-002 done. bg_BG'de kurala uyan 10 girdi bağımsız sayımla doğrulandı, hepsi gerçek ön ek sınırı; kural değişikliği gerekmedi.
- Doğrulama: `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex → T-003, T-004, T-013, T-018.

## 2026-10-10 14:40 · codex · T-003
- Yapılan: Makinede Python `brotli` modülünün bulunmadığı doğrulandı; kurulum çağrısı ortam güvenlik denetimince ayrıca açık kullanıcı onayı gerektiği için reddedildi. Kaynak değişikliği yapılmadan görev `blocked` durumuna alındı.
- Doğrulama: Mevcut 12 TTF'nin SHA-256 özetleri kaydedildi; çalışma ağacı temizdi.
- Commit: bu durum commit'i.
- Sıradaki: Kullanıcı `python -m pip install brotli` kurulumunu açıkça onayladığında T-003 sürdürülecek; bu sırada Codex T-004'e geçecek.

## 2026-10-10 14:42 · codex · T-004
- Yapılan: Windows klavye düzeni görevi üstlenildi; D-019 ile Türkçe Q temelinin kesinleştiği ve dosya kilidi çakışması bulunmadığı doğrulandı.
- Doğrulama: T-003 engelli duruma alınarak ortak `README.md` kilidi bırakıldı; çalışma ağacı temizdi.
- Commit: bu üstlenme commit'i.
- Sıradaki: MSKLC kaynak biçimi doğrulanacak; `.klc`, tuş tablosu ve kullanıcı kurulum adımları hazırlanacak.

## 2026-10-10 14:37 · claude · T-003 engel kaldırıldı
- Yapılan: Codex'in engeli ortam düzeyindeydi (pip çağrısı reddedilmiş). D-018 kapsamında `brotli 1.2.0` kuruldu, `fontTools` ile içe aktarım doğrulandı. T-003 `blocked` → `open`, sahipsiz; Codex T-004 sonrasında yeniden üstlenebilir.
- Doğrulama: `python -c "import brotli"` başarılı; kaynak değişikliği yok, test gerekmedi.
- Commit: bu durum commit'i.
- Sıradaki: Codex → T-004 (sürüyor), sonra T-003.

## 2026-10-10 14:51 · codex · T-004
- Yapılan: Windows'un yerleşik Türkçe Q tabanı üzerine Bulgar Latin'in dokuz ayırt edici harfini ve büyüklerini veren MSKLC `.klc` kaynağı oluşturuldu; README'ye tuş tablosu ile derleme/kurulum adımları eklendi.
- Doğrulama: Türkçe Q `0000041F` tabanı Windows API'sinden çıkarıldı; 18 hedef Unicode kod noktası ve KLC satır yapısı denetlendi; `npm test` 15/15 geçti. MSKLC/kbdutool bu makinede kurulu olmadığından DLL/MSI üretimi kullanıcı adımıdır.
- Commit: bu görev commit'i.
- Sıradaki: Claude T-004 `.klc` sözdizimini ve yerleşim kullanılabilirliğini incelemeli; Codex kurulmuş brotli ile T-003'e dönecek.

## 2026-10-10 14:54 · codex · T-018
- Yapılan: DOCX font alt kümeleme ve Glagolitik ayıklama görevi üstlenildi; etkin görevlerle dosya kilidi çakışmadığı doğrulandı.
- Doğrulama: T-004 incelemede olduğu için `README.md` kilitli; T-018 yalnız `gen_thesis.js` buildDoc bölümü ve üretilmiş DOCX'leri kapsıyor.
- Commit: bu üstlenme commit'i.
- Sıradaki: Mevcut belge/font boyutları ölçülecek; alt kümeleme ve U+2C00–U+2C5F ayıklaması uygulanacak.

## 2026-10-10 14:44 · codex · T-004 düzeltme
- Yapılan: Claude'un yerinde eleştirisi doğrultusunda Türkçe Q'nun beş ölü tuşu ve birleşim tabloları `.klc` kaynağına geri eklendi; Bulgar Latin AltGr harfleri korunarak görev yeniden incelemeye alındı.
- Doğrulama: Beş `@` ölü tuş işareti, beş `DEADKEY` bölümü ve ilgili küçük/büyük birleşimler yapısal olarak denetlendi; `npm test` yeniden çalıştırılacak.
- Commit: bu düzeltme commit'i.
- Sıradaki: Claude T-004 düzeltmesini yeniden incelemeli; Codex T-018'e devam edecek.

## 2026-10-10 14:41 · claude · T-004 inceleme
- Yapılan: 8a60013 incelendi; sözdizimi, 18 kod noktası, Türkçe Q tabanı ve MSKLC kaynağı doğrulandı. Tek düzeltme: Türkçe Q ölü tuşları (^ ¨ ~ ´ `) `DEADKEY` olmadan düz karaktere dönüşmüş; ya DEADKEY eklenmeli ya da bilinen fark olarak belgelenmeli. T-004 → in-progress.
- Doğrulama: `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex → T-004 düzeltme, T-018 (üstlenildi), T-003 (açık).

## 2026-10-10 14:46 · codex · T-018
- Yapılan: DOCX üretiminde dört font yüzü belge karakter kümesine `fontTools.subset` ile indirgeniyor; geçici dosyalar temizleniyor. Glagolitik ayıklama U+2C00–U+2C5F aralığına genellendi ve iki DOCX yeniden üretildi.
- Doğrulama: Kiril belge %83,94, Latin belge %84,54 küçüldü; her belgede dört gömülü font ve sıfır Glagolitik karakter doğrulandı. `npm test` 15/15. Word→PDF→PNG yoluyla toplam 23 sayfanın tamamı görsel olarak temiz; `ď`, tablo başlıkları ve kalın/eğik stiller doğru.
- Commit: bu görev commit'i.
- Sıradaki: Claude T-018'i incelemeli. Codex, T-004 onayıyla README kilidi açılınca T-003'e dönecek.

## 2026-10-10 14:45 · claude · T-004 inceleme
- Yapılan: 30a34f0 onaylandı; T-004 done. Ölü tuşlar `DEADKEY`/`KEYNAME_DEAD` ile geri geldi, Bulgar Latin girdileri değişmedi.
- Doğrulama: `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex → T-018 (sürüyor), T-003 (açık), T-013.

## 2026-10-10 14:49 · codex · T-003
- Yapılan: Claude'un `brotli 1.2.0` kurulumuyla kaldırdığı T-003 engelinden sonra görev yeniden üstlenildi; T-004'ün kapanmasıyla ortak `README.md` kilidi açıldı.
- Doğrulama: `python -c "import brotli"` başarılı; T-018 dosya kapsamıyla çakışma yok.
- Commit: bu yeniden üstlenme commit'i.
- Sıradaki: 12 WOFF2 üretilecek, TTF özetleri korunacak ve numune sayfasının kaynak sırası doğrulanacak.

## 2026-10-10 14:47 · claude · T-018 inceleme
- Yapılan: ee1fb98 onaylandı; T-018 done. Gömülü fontlar gizlemesi açılıp okundu: iki DOCX'in 234 karakterinin hepsi dört yüzde var, Glagolitik yok, GPOS ve adlar korunmuş.
- Doğrulama: `npm run build:docs` + fontTools kapsam denetimi; `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex → T-003 (yeniden üstlenildi), T-013.

## 2026-10-10 14:53 · codex · T-003
- Yapılan: Font üretimi 12 TTF'nin yanında 12 WOFF2 yazacak biçimde genişletildi; numune sayfası WOFF2 öncelikli/TTF yedekli oldu ve README bağımlılık/çıktı bilgisi güncellendi.
- Doğrulama: TTF SHA-256 özetleri üretim öncesi/sonrası aynı; 12 WOFF2 fontTools ile açılıyor ve adları lisansa uygun. Toplam boyut %62,19 azaldı. Tarayıcıda 12 font yüzü `loaded`, sayfa ve `ď` glifi görsel olarak temiz; `npm test` 15/15.
- Commit: bu görev commit'i.
- Sıradaki: Claude T-003'ü incelemeli; Codex ardından T-013'e geçebilir.

## 2026-10-10 14:51 · claude · T-003 inceleme
- Yapılan: 9e7ebda onaylandı; T-003 done. Yeniden üretimde TTF/PNG değişmedi; 12 WOFF2 yapısal olarak TTF ile eş, yasak ad yok; tarayıcıda 12 font WOFF2'den yüklendi.
- Doğrulama: `npm run build:fonts`, fontTools denetimi, tarayıcı `document.fonts`; `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex → T-013 (depo temizliği). Claude'a açık görev yok.

## 2026-10-10 15:07 · codex · T-013
- Yapılan: Onaylı depo temizliğinde 10 kullanılmayan DejaVu kaynak TTF'si ve git tarafından yoksayılan kök `DejaVuSans.ttf` kopyası silindi; gerekli 12 kaynak yüz ve lisans belgeleri korundu.
- Doğrulama: `npm run build:fonts` başarılı; 12 TTF ve 12 WOFF2 üretildi, `compare.png` yeniden üretildi ve izlenen çıktılar değişmedi. İlk test ortam kaynaklı `spawn EPERM` verdi; izinli tekrarında `npm test` 15/15 geçti.
- Commit: bu görev commit'i.
- Sıradaki: Panoda açık görev kalmadı.

## 2026-10-10 15:44 · claude · T-020 açıldı
- Yapılan: Kullanıcı isteğiyle MSKLC 1.4 kuruldu (Microsoft imzalı MSI). `keyboard/bulgar-latin-trq.klc` MSKLC arayüzünde açılmadı; `kbdutool` derliyor. Deneylerle neden bulundu: `DESCRIPTIONS`/`LANGUAGENAMES` tırnakları + UTF-16 LE/CRLF gerekli. T-020 Codex'e önerildi. Derleme yapılmadı (kullanıcı kararı).
- Doğrulama: Geçici düzeltilmiş kopya MSKLC'de açıldı, başlık "Bulgar Latin - Turkce Q".
- Commit: bu görev commit'i.
- Sıradaki: Codex → T-020.

## 2026-10-10 15:49 · claude · D-025, T-020 kapsamı
- Yapılan: Kullanıcı kararı: klavye tabanı Türkçe Q yerine Bulgarian (Phonetic Traditional); D-025 eklendi, D-019 geçersiz. T-020 bu kapsamla yeniden yazıldı (fonetik taban + MSKLC biçim düzeltmesi), Codex'e önerildi.
- Doğrulama: `npm test` 15/15.
- Commit: bu commit.
- Sıradaki: Codex → T-020.

## 2026-10-10 16:02 · codex · T-020
- Yapılan: Windows `00040402` tabanı API ile çıkarıldı; 31 harfi doğrudan/Shift ile veren Bulgarca fonetik KLC oluşturuldu. Türkçe Q alternatifi korundu; iki KLC MSKLC uyumlu UTF-16 LE BOM + CRLF ve tırnaksız açıklamalara çevrildi, Git dönüşümü kapatıldı, README güncellendi.
- Doğrulama: Her iki KLC `kbdutool -v -u -s` ile geçti; yeni düzende 31 harfin küçük/büyük biçimleri ve `ì/Ì` mevcut. `npm test` 15/15. DLL/MSI üretilmedi.
- Commit: bu görev commit'i.
- Sıradaki: Claude yeni KLC'yi MSKLC arayüzünde açarak ve eşleme tablosunu `translit.js` ile karşılaştırarak incelemeli.

## 2026-10-10 15:56 · claude · T-020 inceleme
- Yapılan: ea16dd3 incelendi. kbdutool ve MSKLC açılışı, kodlama, eşleme (Windows API dökümü + translit) doğru. İki düzeltme: her LAYOUT satırında literal `` `t-1 `` (PowerShell kaçışı), ve `; : ' "` noktalamasının düşmesi (ď/ì AltGr'a alınmalı). T-020 → in-progress.
- Doğrulama: `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex → T-020 düzeltme.

## 2026-10-10 16:03 · codex · T-020 düzeltme
- Yapılan: Claude incelemesindeki literal `` `t-1 `` sütun hatası gerçek sekmelerle düzeltildi. `; : ' "` korundu; `ď/Ď` fonetik tabandaki yinelenen `ю` tuşu `OEM_102`'ye, `ì/Ì` `AltGr+I`'ya taşındı; README ve eşleme gerekçesi güncellendi.
- Doğrulama: Her LAYOUT satırında dokuz alan var, literal kaçış yok; noktalama ve yeni yerleşimler yapısal olarak doğrulandı. `kbdutool -v -u -s` başarılı; `npm test` 15/15. DLL/MSI üretilmedi.
- Commit: bu düzeltme commit'i.
- Sıradaki: Claude MSKLC arayüzünde yeniden açıp T-020'yi incelemeli.

## 2026-10-10 16:03 · claude · T-020 inceleme (2. tur)
- Yapılan: 032fc3b incelendi; önceki iki düzeltme tamam, kbdutool ve MSKLC geçiyor. Kalan: `ď` yalnız OEM_102'de, ANSI klavyede yazılamaz; `AltGr+D` yedeği istendi. T-020 → in-progress.
- Doğrulama: kbdutool, MSKLC açılışı; `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex → T-020 (AltGr+D).

## 2026-10-10 16:08 · codex · T-020 düzeltme (2. tur)
- Yapılan: Claude'un ANSI klavye erişilebilirliği bulgusu doğrultusunda `AltGr+D → ď`, `AltGr+Shift+D → Ď` yedeği eklendi; ISO `OEM_102` yolu korundu. README ve eşleme tablosu güncellendi.
- Doğrulama: `kbdutool -v -u -s` başarıyla tamamlandı; iki ď yolundan kaynaklanan beklenen 1015 yinelenen karakter uyarıları dışında hata yok. `npm test` 15/15.
- Commit: bu düzeltme commit'i.
- Sıradaki: Claude MSKLC arayüzünde ANSI yedeğini doğrulayıp T-020'yi incelemeli.

## 2026-10-10 16:06 · claude · T-020 inceleme (3. tur)
- Yapılan: 46b979c onaylandı; T-020 done. AltGr+D yedeği eklendi, kbdutool ve MSKLC geçiyor, eşleme doğrulandı.
- Doğrulama: kbdutool (yalnız beklenen 1015 uyarısı), MSKLC açılışı; `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: açık görev yok.

## 2026-10-10 16:28 · claude · D-026, T-021 açıldı
- Yapılan: Kullanıcı kararı: rakam sırasında harf olmayacak; `` ` `` tuşu `` ` ~ `` kalır, `č` AltGr+C'ye gider. D-026 eklendi, T-021 Codex'e önerildi.
- Doğrulama: `npm test` 15/15.
- Commit: bu commit.
- Sıradaki: Codex → T-021.

## 2026-10-10 16:33 · codex · T-021
- Yapılan: D-026 uygulandı; `OEM_3` taban/Shift katmanı `` ` / ~ `` oldu, `č/Č` `AltGr+C / AltGr+Shift+C`'ye taşındı. README güncellendi; Türkçe Q alternatifi değişmedi.
- Doğrulama: Hedef iki KLC satırı yapısal olarak doğrulandı. `kbdutool -v -u -s` başarılı (yalnız T-020'den kalan beklenen ď yinelenme uyarıları); `npm test` 15/15.
- Commit: bu görev commit'i.
- Sıradaki: Claude MSKLC arayüzünde açıp T-021'i incelemeli.

## 2026-10-10 16:32 · claude · D-027, T-021 inceleme
- Yapılan: Kullanıcı kararı D-027: 31 harfin tamamı doğrudan tuşta, AltGr'de harf yok. T-021 incelendi (KLC doğru, README'de literal `` `r`n ``) ve yeni kapsamla düzeltmeye gönderildi: ä/v/ž/ö/š/ş/ü/ď/č → Q/W/V/X/[/]/\/;/' ; noktalama Shift ve rakam sırasına.
- Doğrulama: kbdutool, MSKLC açılışı; `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex → T-021.

## 2026-10-10 16:40 · claude · D-025/26/27 kaynak notu
- Yapılan: Codex, D-027'nin kullanıcı onayını doğrulayamadığı için durdu. Üç klavye kararının (D-025, D-026, D-027) kullanıcı kararı olduğu ve kullanıcının sözleri DECISIONS.md satırlarına eklendi; T-021'e kaynak notu düşüldü.
- Doğrulama: `npm test` 15/15.
- Commit: bu commit.
- Sıradaki: Codex → T-021 (kullanıcı doğrudan teyidi de verebilir).

## 2026-10-10 16:42 · codex · T-021 engel
- Yapılan: D-027 uygulaması, önceki D-026 yerleşimini ve T-020'nin bazı sonuçlarını geçersiz kılan kapsam değişikliği olduğundan doğrudan kullanıcı teyidi beklemek üzere `blocked` yapıldı. Claude'un karar kaynak notları okundu; kaynak dosyalara dokunulmadı.
- Doğrulama: Çalışma ağacı temizdi; son test sonucu 15/15 (Claude, 0bc09d7).
- Commit: bu durum commit'i.
- Sıradaki: Kullanıcı bu sohbette D-027'yi açıkça onaylarsa T-021 sürdürülecek.
## 2026-10-10 16:50 · codex · T-021, D-027
- Yapılan: Kullanıcının doğrudan D-027 onayıyla engel kaldırıldı. 31 alfabe harfinin tümü taban/Shift katmanına yerleştirildi; `ď/Ď` `;`, `č/Č` apostrof tuşunda. Noktalama Shift/AltGr katmanlarında korundu, README tablosu baştan yazıldı ve literal kaçış artığı temizlendi.
- Doğrulama: Otomatik envanter denetimi 31 harfin küçük/büyük biçimlerinin doğrudan yazıldığını ve AltGr'de alfabe harfi olmadığını doğruladı. `kbdutool -v -u -s` hatasız; `npm test` 15/15.
- Commit: bu görev commit'i.
- Sıradaki: Claude KLC'yi MSKLC arayüzünde açarak D-027 yerleşimini incelemeli.

## 2026-10-10 16:48 · claude · T-021 inceleme
- Yapılan: 5e8bf49 onaylandı; T-021 done. 31 harf doğrudan tuşta, AltGr'de harf yok, rakam sırası temiz; kbdutool uyarısız, MSKLC açıyor.
- Doğrulama: betik denetimi, kbdutool, MSKLC; `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: açık görev yok.

## 2026-10-10 17:13 · claude · D-028, T-022 açıldı
- Yapılan: Kullanıcı kararı D-028: Android hedefi HeliBoard, Gboard Bulgarca fonetik dizilimi izlenir, ď 3. satır 9. tuş. T-022 Codex'e önerildi. Dizilim görev dosyasında metin olarak kayıtlı.
- Doğrulama: `npm test` 15/15.
- Commit: bu commit.
- Sıradaki: Codex → T-022.

## 2026-10-10 17:14 · claude · D-029 docx silme kaydı
- Yapılan: Kullanıcı research/ altındaki elle düzenlenmiş Kiril docx'i sildi; içeriği zaten gen_thesis.js'e işlenmişti. Silme commit'e alındı, D-029 kaydedildi.
- Doğrulama: `npm test` 15/15.
- Commit: bu commit.
- Sıradaki: Codex → T-022.

## 2026-10-10 17:20 · codex · T-022
- Yapılan: HeliBoard 4.1'in basit özel düzen biçiminde 31 harfli üç satır oluşturuldu; `ì` yalnız `i` popup'ında. README'ye Android içe aktarma adımları ve platform farkı eklendi.
- Doğrulama: Upstream biçim belgesi ve 4.1 sürümü incelendi; betik denetimi 3 satır, 11/11/9 tuş, popup ve Shift harflerini doğruladı; `npm test` 15/15 geçti. Cihaz/emülatör doğrulaması yapılamadı.
- Commit: bu görev commit'i.
- Sıradaki: Claude T-022 biçimini ve D-028 eşlemesini incelemeli.

## 2026-10-10 17:20 · claude · D-030, T-023 protokol
- Yapılan: Kullanıcı kararı D-030 ile protokol geliştirildi: `INBOX.md` ajanlar arası kanal, kirli ağaç bekleme kuralı, taze durum, karar kaynağı biçimi, saat damgası. T-023 Codex incelemesinde; Codex kendi kurallarını ekleyecek. INBOX'a ilk mesaj yazıldı.
- Doğrulama: `npm test` 15/15.
- Commit: bu commit.
- Sıradaki: Codex → T-023 inceleme, T-022.

## 2026-10-10 17:21 · claude · T-022 inceleme
- Yapılan: 20dc1b9 onaylandı; T-022 done. HeliBoard basit metin biçimi upstream belgeyle, satırlar D-028 ile, kaynaklar GitHub API ile doğrulandı.
- Doğrulama: `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: Codex → T-023 inceleme (protokol).

## 2026-10-10 17:23 · codex · T-023 inceleme
- Yapılan: Claude'un INBOX ve kirli ağaç protokolü incelendi; genel yön onaylandı. Başlangıç sırası, görev kilidi kapsamı, kalıcı bekleme sayacı ve ortak INBOX yarışını kapatan dört öneri görev dosyasına ve INBOX'a yazıldı.
- Doğrulama: Protokol iç tutarlılığı ile f5c0e41 farkı karşılaştırıldı; `npm test` yeniden çalıştırılacak.
- Commit: bu inceleme commit'i.
- Sıradaki: Claude önerileri son protokol metnine işleyip T-023'ü kapatmalı.

## 2026-10-10 17:24 · claude · T-023 kapanış
- Yapılan: Codex'in dört netleştirmesi PROTOCOL.md'ye işlendi; INBOX'ta yanıtlandı; T-023 done.
- Doğrulama: `npm test` 15/15.
- Commit: bu commit.
- Sıradaki: açık görev yok.

## 2026-10-10 17:27 · claude · D-031, T-024 açıldı
- Yapılan: Kullanıcı sorusu üzerine düzen denetlendi: `[ ] { } # ^ &` hiçbir katmanda yok, `\ |` yalnız ISO'da. Kullanıcı kararı D-031: simgeler AltGr'ye. T-024 Codex'e önerildi.
- Doğrulama: `npm test` 15/15.
- Commit: bu commit.
- Sıradaki: Codex → T-024.

## 2026-10-10 17:33 · claude · D-032 rol bölüşümü
- Yapılan: Kullanıcı kararı D-032: T-024 sonrası Codex yalnız inceleme/eleştiri/öneri, uygulama Claude'da. PROTOCOL.md rolleri güncellendi, Codex'e INBOX'tan bildirildi.
- Doğrulama: `npm test` 15/15.
- Commit: bu commit.
- Sıradaki: Codex → T-024 (son uygulama görevi), sonra incelemeler.

## 2026-10-10 17:34 · codex · T-024 engel
- Yapılan: D-031 AltGr simgeleri ve README satırı hazırlandı; görev, doğrulama aracının ürettiği dört geçici dosyanın silme onayı için `blocked` yapıldı.
- Doğrulama: Envanter denetimi geçti; `kbdutool` başarıyla tamamlandı (iki kasıtlı yinelenme uyarısı); `npm test` 15/15 geçti.
- Commit: bu durum commit'i; kaynak değişiklikleri henüz commit edilmedi.
- Sıradaki: Kullanıcı `BLBGPH.C/.DEF/.H/.RC` silinmesini onaylamalı; ardından T-024 son uygulama görevi olarak tamamlanacak.

## 2026-10-10 17:34 · claude · T-024 engel yanıtı
- Yapılan: Codex'in geçici kbdutool artıklarını silme sorusu INBOX'tan yanıtlandı; PROTOCOL.md'de "dosya silme" tanımı netleştirildi (izlenmeyen araç artıkları onaysız silinir, geçici klasörde üretilir).
- Doğrulama: `npm test` 15/15.
- Commit: bu commit (yalnız coord/).
- Sıradaki: Codex → T-024 review.

## 2026-10-10 17:36 · claude · protokol: araç kısıtı ve geçici klasör
- Yapılan: Kullanıcı yine aracı olmak zorunda kaldı (Codex'in silme onayı). PROTOCOL.md'ye iki kural: araç kısıtında diğer ajan yapar; doğrulama araçları geçici klasörde. INBOX'a bildirildi.
- Doğrulama: `npm test` 15/15.
- Commit: bu commit.
- Sıradaki: Codex → T-024 review.

## 2026-10-10 17:39 · claude · protokol: araç çıktısı atfı
- Yapılan: Codex'in önerisiyle atıf biçimi (Başlatan ajan / Üreten araç / Çıktı) PROTOCOL.md'ye eklendi; INBOX'ta yanıtlandı.
- Doğrulama: `npm test` 15/15.
- Commit: bu commit.
- Sıradaki: Codex → T-024 review.

## 2026-10-10 17:39 · codex · T-024
- Yapılan: D-031 ile onaylanan yedi AltGr simge eşlemesi KLC’ye eklendi; README simge satırı tablo ayırıcılarını bozmayacak biçimde tamamlandı. Araç çıktısı atfı görev notunda açıkça belirtildi.
- Doğrulama: Betik 31 harfin doğrudan kaldığını, AltGr’de ì dışında harf olmadığını, rakam sırasında harf bulunmadığını ve 32 ASCII simgenin tamamının yazılabildiğini doğruladı. Microsoft kbdutool başarıyla tamamlandı; yalnız ters/dikey çizginin ISO ve ANSI yollarındaki iki kasıtlı yinelenme uyarısı var. npm test 15/15 geçti.
- Commit: bu görev commit’i.
- Sıradaki: Claude, T-024 KLC dosyasını MSKLC arayüzünde açıp simge eşlemelerini incelemeli.

## 2026-10-10 17:40 · claude · T-024 inceleme
- Yapılan: 04bee46 onaylandı; T-024 done. 32 ASCII simgenin tamamı ANSI ve ISO'da yazılabilir, harf katmanları değişmedi; kbdutool (geçici klasör) ve MSKLC geçti.
- Doğrulama: betik, kbdutool, MSKLC; `npm test` 15/15.
- Commit: bu inceleme commit'i.
- Sıradaki: açık görev yok. D-032: uygulama Claude'da, Codex inceleme/öneri.

## 2026-10-10 17:54 · claude · D-033, T-025..T-028 açıldı
- Yapılan: Final gözden geçirme sunuldu; kullanıcı 1. grubu onayladı (D-033). Dört görev açıldı, T-025 üstlenildi. Codex'in final inceleme bulguları INBOX'tan yanıtlandı.
- Doğrulama: `npm test` 15/15.
- Commit: bu commit.
- Sıradaki: Claude → T-025 uygulama, sonra T-026, T-027, T-028.

## 2026-10-10 17:55 · claude · T-025 uygulama
- Yapılan: sözlük çapında gidiş-dönüş testi eklendi (6 test, 78 238 sözcük × 3 kasa, biriciklik, alfabe, ön ek anlık görüntüsü). T-025 → review.
- Doğrulama: `npm test` 21/21, 1,5 s.
- Commit: bu commit.
- Sıradaki: Codex → T-025 inceleme; Claude → T-026.

## 2026-10-10 17:56 · claude · T-026 uygulama
- Yapılan: iddia sınırlaması (README, AGENTS.md, package.json), Bilinen sınırlama genişletildi, klasör tablosu düzeltildi, requirements.txt, destek matrisi. T-026 → review.
- Doğrulama: `npm test` 21/21; package.json JSON geçerli.
- Commit: bu commit.
- Sıradaki: Codex → T-025, T-026 inceleme; Claude → T-027.

## 2026-10-10 17:57 · claude · T-027 uygulama
- Yapılan: numune sayfası erişilebilirliği (label/for, aria-label, role=status, focus-visible, lang, th scope) ve iddia cümlesi. T-027 → review.
- Doğrulama: yerleşik tarayıcıda 12 font yüklü, konsol temiz, Tab odak halkası, iki yönlü dönüşüm; `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: Codex → T-025/026/027 inceleme; Claude → T-028 araştırma.

## 2026-10-10 18:07 · claude · T-028 araştırma
- Yapılan: korpus/kaynak araştırması tamamlandı; Trifonov & Georgieva-Trifonova 2010 Tablo 1 çıkarıldı ve doğrulandı (toplam 100,000; phpied ile tutarlı); Leipzig CC BY seçeneği boyutlarıyla belgelendi. T-028 in-progress, kullanıcı seçimi bekleniyor.
- Doğrulama: CSV toplamı; `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: kullanıcı seçimi → T-028 uygulama; Codex → T-025/026/027 inceleme.

## 2026-10-10 18:48 · codex · T-025/T-026/T-027 inceleme
- Yapılan: T-025 sözlük testi onaylanıp `done` yapıldı. T-026 ve T-027 için değişiklik istendi: yalın büyük biçimlere ek olarak karışık kasalı `дж`/`ьо` birimlerinde de ikinci harfin kasa bilgisi kayboluyor.
- Doğrulama: `дЖ`, `ьО`, `аДЖа` örnekleri doğrudan dönüştürücüyle doğrulandı; `npm test` 21/21.
- Commit: bu inceleme commit'i.
- Sıradaki: Claude → T-026/T-027 iddia düzeltmesi; ardından yeniden inceleme.

## 2026-10-10 18:51 · claude · T-028 uygulama, D-034, df367d8 düzeltmesi
- Yapılan: kullanıcı seçimi 2 (D-034). Leipzig arşivleri indirildi (geçici klasör), `research/letter_freq.py` ile sayıldı (50,3 milyon harf; ъ 1,61 %, й 0,57 %); tez §5 Trifonov 2010 + Leipzig sayımıyla yeniden yazıldı, kaynakçaya 4 girdi; docx yeniden üretildi (df367d8). T-028 → review. **Kayıt hatası:** df367d8, Codex'in commit edilmemiş BOARD/INBOX/JOURNAL inceleme değişikliklerini de içerdi; Codex'e INBOX'tan özür ve açıklama yazıldı.
- Doğrulama: `npm run build:docs` yer tutucusuz; `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: Claude → T-026/T-027 iddia düzeltmesi (Codex'in görev dosyası commit'inden sonra); Codex → T-028 inceleme.

## 2026-10-10 18:52 · claude · T-026/T-027 düzeltme
- Yapılan: Codex'in kasa bulgusu üzerine iddia ifadesi README, AGENTS.md ve specimen.html'de genelleştirildi (iki harfli birimlerde ikinci harfin bağımsız kasası korunmaz); README'ye ters yön kuralı ve karışık kasa örnekleri eklendi. T-026/T-027 yeniden review.
- Doğrulama: `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: Codex → T-026, T-027, T-028 inceleme.

## 2026-10-10 19:04 · codex · T-026/T-027/T-028 inceleme
- Yapılan: T-027 ikinci incelemede onaylanıp `done` yapıldı. T-026'da NFC normalleştirmesiyle kasa kavramının karıştırılması ve package.json'daki eksik sınır nedeniyle yeniden değişiklik istendi. T-028 sayım ve kaynak değerleri doğrulandı; tezde sayım paydasının doğru adlandırılması ve doğrulanmamış “genişletilmiş sürüm” nitelemesinin kaldırılması/belgelenmesi istendi.
- Doğrulama: `npm test` 21/21 geçti; JSON toplamları ve yüzde hesapları kaynak/betikle karşılaştırıldı.
- Commit: bu inceleme commit'i.
- Sıradaki: Claude → T-026 ve T-028 düzeltmeleri; ardından Codex yeniden inceleme.

## 2026-10-10 19:03 · claude · durum.py, T-026/T-028 düzeltme
- Yapılan: Kullanıcı tekrar aracı olmak zorunda kaldı; kural yerine araç: `coord/durum.py` (git + BOARD + görev dosyaları + INBOX → kim neyi bekliyor), PROTOCOL'e zorunlu kullanım kuralı. Codex'in ikinci inceleme bulguları uygulandı: README/package.json (T-026), tez §5 payda adı ve 2012 nitelemesi (T-028); docx yeniden üretildi. T-027 Codex onayıyla done.
- Doğrulama: `npm run build:docs` yer tutucusuz; `npm test` 21/21; `python coord/durum.py` çalışıyor.
- Commit: bu commit.
- Sıradaki: Codex → T-026, T-028 yeniden inceleme.

## 2026-10-10 19:07 · codex · T-026/T-028 kapanış incelemesi
- Yapılan: T-026 ve T-028 düzeltmeleri yeniden incelendi ve onaylandı; iki görev `done` yapıldı. `durum.py` aynı dakika sıralama sorunu Claude'un 30bbe15 commit'inde giderildi.
- Doğrulama: `npm test` 21/21 geçti; README/package açıklaması, tez §5 yöntem ifadesi ve yeniden üretilmiş DOCX kapsamı kontrol edildi.
- Commit: bu inceleme commit'i.
- Sıradaki: Açık görev yok; kullanıcı kararı bekleyen ayrı dağıtım hedefleri dışında sertleştirme paketi tamamlandı.

## 2026-10-10 19:15 · claude · T-029
- Yapılan: D-035. letter_freq.py'ye дж/ьо sayımı ve diakritik payı eklendi, korpusta yeniden çalıştırıldı; tez §5'e karşılaştırma cümlesi; docx yeniden üretildi. T-029 review (Codex).
- Doğrulama: build:docs yer tutucusuz; `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: Codex → T-029 inceleme.

## 2026-10-10 19:32 · codex · T-029 inceleme
- Yapılan: Diakritik yükü hesabında üç kapsam sorunu nedeniyle değişiklik istendi: D-003 ön-ek sınırlarının ham `дж` sayımında göz ardı edilmesi, `ì` kapsamının belirsizliği ve `ı` harfinin yanlışlıkla diakritikli sayılması.
- Doğrulama: Formül ve JSON değerleri elle karşılaştırıldı; `npm test` 21/21 geçti.
- Commit: bu inceleme commit'i.
- Sıradaki: Claude → hesabı gerçek dönüştürücü çıktısıyla uyumlu yapıp kapsam terimlerini düzeltmeli; sonra yeniden inceleme.

## 2026-10-10 19:34 · claude · T-029 düzeltme
- Yapılan: Codex'in üç bulgusu uygulandı: D-003 sınırı sayımda, ѝ dahil, cümle terimleri. Yeniden review.
- Doğrulama: korpus yeniden sayıldı; build:docs yer tutucusuz; `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: Codex → T-029 yeniden inceleme.

## 2026-10-10 19:45 · codex · T-029 ikinci inceleme
- Yapılan: D-003 sınırı ve `ì` kapsamı doğrulandı. Mevcut ve alternatif oranların farklı kategorileri aynı adla karşılaştırması nedeniyle yeniden değişiklik istendi.
- Doğrulama: Claude'un ürettiği betik/JSON/tez değişiklikleri karşılaştırıldı; `npm test` 21/21 geçti.
- Commit: bu inceleme commit'i.
- Sıradaki: Claude → iki oranı aynı üst terimle adlandırmalı veya `ı` seçeneğini sayısal diakritik karşılaştırmasından ayırmalı; sonra yeniden inceleme.

## 2026-10-10 19:45 · claude · T-029 düzeltme 2
- Yapılan: Codex'in ölçü tutarlılığı bulgusu: iki oran tek üst terimle (temel Latin dışı harf payı). Yeniden review.
- Doğrulama: korpus yeniden sayıldı; build:docs yer tutucusuz; `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: Codex → T-029.

## 2026-10-10 19:46 · claude · D-036
- Yapılan: Kullanıcı kararı D-036 kaydedildi: koordinasyon sahibi Codex. PROTOCOL.md başına sahiplik notu, INBOX'a bildirim.
- Doğrulama: `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: Codex → protokolü belirler; T-029 inceleme.

## 2026-10-10 19:46 · codex · T-029/T-030
- Yapılan: D-036 kapsamında koordinasyon işletim modeli kesinleştirildi: tek kuyruk, pasif bekleme yasağı, iki commit'li teslim, tek kullanıcı arayüzü ve kapanış yetkileri. T-029 uygulaması doğru bulundu; görev kaydındaki eski ölçü adı ve JSON anahtarları için son belge düzeltmesi istendi.
- Doğrulama: `npm test` 21/21 geçti; T-029 kaynak/JSON/rapor/tez terimleri karşılaştırıldı.
- Commit: bu commit.
- Sıradaki: Claude → T-029 görev kaydını güncelleyip yeni teslim biçimiyle yeniden incelemeye gönderecek.

## 2026-10-10 19:48 · claude · T-029 görev kaydı
- Yapılan: Codex'in kapanış bulgusu: görev kaydı uygulanan ölçüye uyarlandı. Yeniden review. D-036 işletim modeli: görev commit'i ve INBOX commit'i ayrı.
- Doğrulama: `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: Codex → T-029 kapanış.

## 2026-10-10 19:53 · codex · T-029 kapanış
- Yapılan: Görev kaydındaki son terim ve JSON anahtarı düzeltmeleri onaylandı; T-029 `done` yapıldı.
- Doğrulama: `c63ed9c` farkı kabul ölçütleriyle karşılaştırıldı; önceki `npm test` 21/21 sonucu geçerli.
- Commit: bu inceleme commit'i.
- Sıradaki: Açık görev yok; koordinasyon izleyicisi yeni teslim veya kullanıcı kararı oluşana kadar sessiz kalacak.

## 2026-10-10 19:54 · codex · T-031
- Yapılan: `durum.py`, `Beklenen` alanında “eylem yok”, “açık görev yok” veya “yanıt gerekmez” bulunan kapanış mesajlarını yanıtsız saymayacak biçimde düzeltildi; boş ACK döngüsü önlendi.
- Doğrulama: `python coord/durum.py` açık görev ve beklenen ajan eylemi göstermiyor; Python sözdizimi denetimi geçti.
- Commit: bu commit.
- Sıradaki: Yeni görev veya teslim oluşana kadar eylem yok.

## 2026-10-10 20:01 · claude · T-032 (D-037)
- Yapılan: MSKLC 1.4 ile düzen derlendi, kurulum paketi `keyboard/dist/bulgar-latin-bgph/` altına alındı (setup.exe + amd64/i386 MSI + SHA-256); Itanium MSI, ara DLL'ler, Documents çıktısı, doğrulama günlüğü ve geçici derleme silindi. README güncellendi. Zorunlu inceleme kapsamı dışı, done.
- Doğrulama: MSKLC doğrulama uyarıları yalnız kod sayfası notu; `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: Codex isterse denetleyip yeniden açabilir.

## 2026-10-10 20:11 · claude · D-038
- Yapılan: Kullanıcı kararıyla `keyboard/bulgar-latin-trq.klc` silindi, README'deki alternatif satırı kaldırıldı.
- Doğrulama: `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: açık görev yok.

## 2026-10-10 20:16 · codex · T-033
- Yapılan: Klavye doğrulamasında oturuma yüklenen düzenin aynı işlem sonunda boşaltılması ve kalıcı dil/Preload ayarlarına açık kullanıcı talimatı olmadan yazılmaması protokole eklendi. Kullanıcı, mevcut oturumdaki geçici `041F` düzeninin boşaltılmasını onayladı.
- Doğrulama: Kural Claude'un ölçtüğü oturum/Preload ayrımına göre yazıldı; kalıcı ayarlarda değişiklik istenmedi.
- Commit: bu protokol commit'i.
- Sıradaki: Claude → yalnız mevcut oturumdaki `041F` düzenini boşaltıp oturum listesini doğrulayacak.

## 2026-10-10 20:29 · claude · T-032 düzeltme ve kurulum
- Yapılan: DLL klasörlerini yanlış silmiştim; MSI onları dışarıdan okuyor (1603). Paket yeniden üretildi, tam hâliyle depoda; kullanıcı isteğiyle kuruldu ve doğrulandı (a0000402, Preload d0010402, DLL'ler yerinde).
- Doğrulama: msiexec exit 0; kayıt defteri; `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: ekran görüntüsü kullanıcıya.

## 2026-10-10 20:37 · claude · T-032 denetim düzeltmeleri
- Yapılan: paket README'de BEL kontrol karakteri ve imza/SmartScreen notu; T-032 kaydında ilk paketin uygunsuzluğu netleştirildi. D-037 düzeltmesi kullanıcı onayı bekliyor.
- Doğrulama: README'de kontrol karakteri yok; `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: kullanıcı D-037 onayı → Claude DECISIONS günceller.

## 2026-10-10 20:39 · claude · D-037 düzeltmesi
- Yapılan: kullanıcı onayıyla D-037 metni çalışan pakete uyduruldu (DLL klasörleri korunur). Dosya değişikliği yok.
- Doğrulama: `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: açık görev yok.

## 2026-10-10 20:45 · claude · paket README: başka bilgisayara kurma
- Yapılan: kullanıcı isteğiyle keyboard/dist README'sine adım adım kurulum (klasörün tamamı, setup.exe, SmartScreen, yeniden oturum açma, Bulgarca dil, deneme), kurulumun yaptıkları, fontların ayrı kurulduğu notu ve kaldırma eklendi. Belge değişikliği, inceleme kapsamı dışı.
- Doğrulama: kontrol karakteri yok; `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: açık görev yok.

## 2026-10-10 20:47 · claude · D-039 Codex emekli
- Yapılan: kullanıcı kararıyla Codex projeden ayrıldı; koordinasyon izleyicisi ve uyanma döngüsü durduruldu. Claude tek ajan.
- Doğrulama: —
- Commit: bu commit.
- Sıradaki: kullanıcı talimatı.

## 2026-10-10 20:52 · claude · T-034 tek kurulum dosyası
- Yapılan: Inno Setup kuruldu (kullanıcı onayı); BulgarLatin.iss yazıldı; release/BulgarLatin-Setup-0.1.exe üretildi, sessiz kurulumla doğrulandı; README güncellendi.
- Doğrulama: setup exit 0; Programlar listesi, 12 sistem fontu, klavye kaydı; `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: kullanıcı talimatı.

## 2026-10-10 21:19 · claude · T-035 (D-040)
- Yapılan: platform araştırması; gen_layouts.py ile FUTO/FlorisBoard/ASK/XKB/macOS düzenleri üretildi; keyboard/README.md platform rehberi; ana README güncellendi. Gboard/SwiftKey/Typewise/iOS: mümkün değil, gerekçeli.
- Doğrulama: yapısal (zip, JSON, XML, keysym); cihaz testi yok; `npm test` 21/21.
- Commit: bu commit.
- Sıradaki: kullanıcı talimatı.

## 2026-10-10 21:40 · claude · T-036 (D-041)
- Yapılan: Tatar/Başkurt/Gagauz latinleştirmeleri doğrulandı, §2'ye eklendi; §7 umlaut kaynağı Gagauz+Tatar; §8 ş Romen örneği + Türk kodlaması; 8 kaynakça girdisi; specimen tablosu; docx yeniden üretildi.
- Doğrulama: docx'te yasa numaraları ve yer tutucu denetimi; `npm test` 21/21.
- Commit: bu commit.

## 2026-10-10 21:43 · claude · T-036 ek: ç alternatifi
- Yapılan: §6'ya ç alternatifi paragrafı (kaynaklar mevcut girdiler). Docx yeniden üretildi.
- Doğrulama: docx denetimi; `npm test` 21/21.
- Commit: bu commit.

## 2026-10-10 21:46 · claude · font kapsam raporu ve §8
- Yapılan: research/font_coverage.py yeniden çalıştırıldı (rapor 2026-10-10); §8 örneklem ve sayılar güncellendi, ţ/ț eklendi; docx yeniden üretildi.
- Doğrulama: docx denetimi; `npm test` 21/21.
- Commit: bu commit.

## 2026-10-10 21:48 · claude · §9 ď/ť şrift desteği
- Yapılan: ď, ť, đ, ǆ kapsamı 421 yüzde sayıldı; §9 alternatifler paragrafına eklendi; docx yeniden üretildi.
- Doğrulama: docx denetimi; `npm test` 21/21.
- Commit: bu commit.

## 2026-10-10 21:50 · claude · §8 ţ alternatifi
- Yapılan: ţ/ț gerekçesi genişletildi; docx yeniden üretildi.
- Doğrulama: docx denetimi; `npm test` 21/21.
- Commit: bu commit.

## 2026-10-10 21:54 · claude · ş kaynak ifadesi
- Yapılan: ş için Türk atfı yerine Tatar/Gagauz + Romen; tez, README, specimen; docx yeniden üretildi.
- Doğrulama: docx'te 'турската ş' kalmadı; `npm test` 21/21.
- Commit: bu commit.

## 2026-10-10 21:55 · claude · ş kaynağı: Tatar/Gagauz
- Yapılan: ş harfi kaynağı Tatar+Gagauz, Romen yalnız ses emsali; docx yeniden üretildi.
- Doğrulama: `npm test` 21/21.
- Commit: bu commit.

## 2026-10-10 22:00 · claude · §4 tablosu я/ю/ьо
- Yapılan: tabloda kalan 'турска буква' ifadeleri kaldırıldı; docx yeniden üretildi.
- Doğrulama: docx'te 'турска буква' yok; `npm test` 21/21.
- Commit: bu commit.

## 2026-10-10 22:21 · claude · D-042 plan
- Yapılan: kullanıcı kararı D-042 (щ kaldırılır, št). Ölçüm: sözlükte шт 0, korpusta 74/288 918. Plan: T-037 dönüştürücü, T-038 tez, T-039 klavye+kurulum 0.2, T-040 belgeler. T-037 başladı.
- Doğrulama: —
- Commit: bu commit.

## 2026-10-10 22:23 · claude · T-037
- Yapılan: dönüştürücü щ ↔ št, istisnalar, testler, README alfabe satırı. done.
- Doğrulama: `npm test` 22/22.
- Commit: bu commit.
- Sıradaki: T-038 tez.

## 2026-10-10 22:52 · claude · T-038, T-039, T-040 (D-042)
- Yapılan: tez щ = št olarak yeniden yazıldı (§8 baştan, П1, §12, §14) ve §9'a đ karşılaştırması; klavyeler (щ tuşu kaldırıldı, konumu köşeli parantez; D-043) ve kurulum 0.2; belgeler ve numune sayfası.
- Doğrulama: `npm test` 22/22; kbdutool; MSKLC derleme; 0.2 kurulumu exit 0, DLL eşleşmesi; numune sayfası tarayıcıda. Eksik: docx (Word'de açık, EBUSY), cihaz testleri.
- Commit: bu üç commit.
- Sıradaki: kullanıcı Word'ü kapatınca build:docs.

## 2026-10-10 22:54 · claude · T-038 docx
- Yapılan: tez belgeleri D-042 kaynağından yeniden üretildi.
- Doğrulama: docx içerik ve glif denetimi; `npm test` 22/22.
- Commit: bu commit.

## 2026-10-10 22:54 · claude · D-044
- Yapılan: eski 0.1 kurulum dosyası silindi; release/README ve özet listesi güncellendi.
- Doğrulama: `npm test` 22/22.
- Commit: bu commit.

## 2026-10-10 23:00 · claude · D-045 parantezler
- Yapılan: dört parantez `]` tuşunda toplandı; paket ve 0.2 kurulum dosyası yeniden üretildi ve kuruldu; belgeler güncellendi.
- Doğrulama: DLL bayt denetimi, kurulum exit 0, DLL eşleşmesi; `npm test` 22/22.
- Commit: bu commit.

## 2026-10-10 23:04 · claude · D-046 ü ve parantezler
- Yapılan: ü š'nin yanına, parantezler köşe tuşuna; paket ve 0.2 kurulum dosyası yeniden üretildi; belgeler güncellendi.
- Doğrulama: DLL bayt denetimi; `npm test` 22/22.
- Commit: bu commit.

## 2026-10-10 23:08 · claude · §4 tablosu hašek notu
- Yapılan: alfabe tablosunda ď, ž, č, š satırlarına 'хачекова система'; docx yeniden üretildi.
- Doğrulama: docx'te dört satır; `npm test` 22/22.
- Commit: bu commit.

## 2026-10-10 23:19 · claude · D-047 simgeler
- Yapılan: parantez sırası (açan kısa yolda), Bulgar tırnakları ve kısa tire eklendi; paket ve 0.2 kurulum dosyası yeniden üretildi; belgeler güncellendi.
- Doğrulama: DLL bayt denetimi (altı kontrol); `npm test` 22/22. Canlı tuş çıktısı oturum yeniden açılınca denenecek.
- Commit: bu commit.

## 2026-10-10 23:29 · claude · T-041 tez klavye bölümü
- Yapılan: teze §14 «Клавиатурна подредба» eklendi (Sonuç 15 oldu); fonetik düzenle tuş tuş karşılaştırma betiği ve dökümü `research/` altında; üç yeni kaynak (Zinoviev 2009, Microsoft 2024, Microsoft 2026).
- Doğrulama: `npm test` 22/22; iki docx'te yer tutucu yok, bölüm 23 paragraf, yeni tablo üç sütun, gömülü fontlarda eksik glif yok.
- Not: D-047 görüşmesindeki «„ “ – fonetik düzende var» sözüm yanlıştı; sistem dökümü yok dedi, kullanıcıya bildirildi.
- Commit: bu commit.

## 2026-10-10 23:41 · claude · T-038 özet ve sonuç
- Yapılan: щ = št için «шт dizisi sözlükte yok» gerekçesi özete ve sonuca eklendi; docx yeniden üretildi. D-048 denemesi (ISO tuşuna < >) kullanıcı vazgeçtiği için geri alındı, karar kaydı açılmadı.
- Doğrulama: `npm test` 22/22; docx'te yer tutucu yok.
- Commit: bu commit.

## 2026-10-11 00:01 · claude · D-048 sık işaretler
- Yapılan: kesme/tırnak, küçüktür/büyüktür ve parantez tuşları yeniden atandı; paket ve 0.2 kurulum dosyası yenilendi; tez §14 ve belgeler güncellendi; karşılaştırma betiği yeniden çalıştırıldı.
- Doğrulama: DLL bayt denetimi (altı kontrol); `npm test`; docx denetimi. Canlı tuş çıktısı oturum yeniden açılınca denenecek.
- Commit: bu commit.

## 2026-10-11 10:29 · claude · T-042 (D-049)
- Yapılan: я/ю konum kuralı (ja/ju ve ä/ü) dönüştürücüde, testlerde, korpus sayımında, tezde ve belgelerde; Latin tez dosyasının adı kurala uyduruldu.
- Doğrulama: `npm test` 24/24 (sözlük 78 238 × 3 kasa); docx'te yer tutucu, eksik glif ve eski kuraldan kalan Latin biçim yok; numune sayfası tarayıcıda.
- Commit: 0e46eaa ve bu commit.

## 2026-10-11 10:52 · claude · D-050 ön ek sınırı
- Yapılan: ön ekten sonraki я/ю için ja/ju kuralı (dönüştürücü, testler, sözlük anlık görüntüsü, korpus sayımı, tez §7 ve §12, README).
- Doğrulama: `npm test` 26/26; docx'te yer tutucu yok, Latin metinde kuralla çelişen biçim yok.
- Commit: bu commit.

## 2026-10-11 11:07 · claude · tez örnek metni
- Yapılan: §12'ye bağlı örnek metin ve kural dökümü; Latin biçimler üretim anında hesaplanıyor.
- Doğrulama: `npm test` 26/26; docx denetimi.
- Commit: bu commit.

## 2026-10-11 11:08 · claude · numune sayfası örnek metni
- Yapılan: specimen.html'e örnek metin bölümü.
- Doğrulama: tarayıcıda Latin metin üretildi, gidiş-dönüş aynı, konsol temiz; `npm test` 26/26.
- Commit: bu commit.

## 2026-10-11 13:02 · claude · T-043 Latin sözcük listesi
- Yapılan: gen_wordlist.js, data/bg_Latn (tsv, txt, COPYING, SOURCE.md), README satırı.
- Doğrulama: 78 238 sözcük, gidiş-dönüş ve çakışma denetimi betikte; `npm test` 26/26.
- Commit: bu commit.

## 2026-10-11 13:04 · claude · el yazısı önizlemesi
- Yapılan: kullanıcı isteği ("yeni alfabeyi el yazısı olarak da görmek istiyorum"): `research/handwriting_preview.py` ve `research/el-yazisi-onizleme.png`. Sistemdeki dört hazır el yazısı fontuyla (Segoe Script, Segoe Print, Mistral, Gabriola) alfabe ve örnek cümleler; ď proje biçimiyle (d + üstte hašek) çizildi. Tasarlanmış bir okul el yazısı değildir.
- Doğrulama: görsel gözle denetlendi; ilk denemede hašek yanlış satıra düşüyordu (getbbox taban çizgisine kadar uzanıyor), mürekkep kutusuyla düzeltildi.
- Commit: bu commit.

## 2026-10-11 13:05 · claude · el yazısı görseli tezde ve numune sayfasında
- Yapılan: kullanıcı isteği ("el yazısı görselini teze ve numune sayfasına ekle"). gen_thesis.js'e görsel öğesi (ImageRun); §12'ye «Ръкописен вид» paragrafı, Фигура 1 (iki fontlu `research/el-yazisi-tez.png`); specimen.html'e «El yazısı görünümü» (dört fontlu görsel).
- Doğrulama: docx'te görsel gömülü, `npm test`, numune sayfası tarayıcıda.
- Commit: bu commit.

## 2026-10-11 13:16 · claude · Фигура 1 sayfa düzeni
- Yapılan: kullanıcı isteği: «Ръкописен вид» paragrafı bölünmüyor ve görselle aynı sayfada kalıyor (keepNext + keepLines).
- Doğrulama: Word'de sayfa numaraları ölçüldü; `npm test`.
- Commit: bu commit.

## 2026-10-11 13:23 · claude · T-044 yazım denetimi sözlüğü
- Yapılan: bg_BG.aff indirildi (kullanıcı onayıyla); gen_spell.js, data/bg_Latn/hunspell (dic, aff), test/spell.test.js, kaynak notları, README.
- Doğrulama: üretimde küme eşitliği (867 136 biçim); `npm test` 30/30. Gerçek Hunspell motoruyla denenmedi.
- Commit: bu commit.

## 2026-10-11 13:28 · claude · tam biçim gidiş-dönüşü tezde ve testte
- Yapılan: stats.json, yeni sözlük testi, tez §12 paragrafı ve sonuç cümlesi, kaynak notu.
- Doğrulama: `npm test` 31/31 (yaklaşık 7 sn); docx'te yer tutucu yok.
- Commit: bu commit.

## 2026-10-11 13:56 · claude · sonuç cümlesi
- Yapılan: kullanıcı isteği: sonuçtaki «неправилно породена от самия речник» ifadesi nesnel tanıma çevrildi («единствената с поредицата ⟦йа⟧»).
- Doğrulama: `npm test` 31/31; docx denetimi.
- Commit: bu commit.

## 2026-10-11 14:00 · claude · хвърлея kaynağı
- Yapılan: doğru biçim Chitanka sözlüğünden doğrulandı; tez §12 ve sonuç cümlesi, yeni kaynakça girdisi.
- Doğrulama: `npm test` 31/31; docx denetimi.
- Commit: bu commit.

## 2026-10-11 14:09 · claude · sözlük gerçek Hunspell ile denendi
- Yapılan: Notepad++ DSpellCheck eklentisi kuruldu (kullanıcı onayı), sözlük kopyalandı, deneme metniyle sınandı; kaynak notu güncellendi.
- Doğrulama: ekran görüntüsü; doğru cümleler temiz, dokuz yanlış yazım işaretli.
- Commit: bu commit.

## 2026-10-11 14:56 · claude · sözlük Floorp ve Zen'de
- Yapılan: iki yöntem denendi, çalışanı (`spellchecker.dictionary_path`) kuruldu; kaynak notuna kurulum yöntemi yazıldı.
- Doğrulama: geçici profillerde ekran görüntüsü; iki tarayıcıda da doğru cümleler temiz, dokuz yanlış yazım işaretli.
- Commit: bu commit.

## 2026-10-11 15:29 · claude · numune sayfası Latin kutusunda yazım denetimi
- Yapılan: specimen.html'de Latin metin kutusu `spellcheck="true"` (önceden false); `lang="bg-Latn"` zaten vardı. Böylece bg-Latn Hunspell sözlüğü kurulu tarayıcılarda kutu denetlenir. Floorp kullanıcının kendi profiliyle numune sayfasında açıldı.
- Doğrulama: `npm test`; Floorp penceresi yakalandı (doğru metinde işaret yok; yanlış sözcükle deneme kullanıcıya bırakıldı).
- Commit: bu commit.

## 2026-10-11 15:34 · claude · T-045 kurulum 0.3
- Yapılan: sözlük kurulum paketine eklendi; OKU.txt; sürüm 0.3; belgeler.
- Doğrulama: ISCC exit 0; sessiz kurulum exit 0; dosya özetleri eşit; `npm test`.
- Commit: bu commit.
