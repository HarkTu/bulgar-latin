# Kesinleşmiş kararlar

Buradaki kararlar kullanıcı tarafından verilmiştir. Bir ajan bunları kendi başına değiştiremez. Değişiklik önerisi için `BOARD.md` üzerinde bir görev açılır ve kullanıcıya sorulur. Gerekçelerin tamamı tezde, karşılık gelen bölümdedir.

| No | Karar | Tarih | Tezdeki yeri |
|---|---|---|---|
| D-001 | Alfabe 31 harftir. Her Kiril harfe tek Latin harf karşılık gelir, digraf yoktur. | 2026-06 | Bölüm 3, 4 |
| D-002 | `дж` = `ď` (U+010F). Bulgar Latin fontlarında `ď` Çek kancasıyla değil, üstte haşekle çizilir. Kod noktası standart kalır. | 2026-06 | Bölüm 9 |
| D-003 | Ön ek sınırı: `над-`, `под-`, `пред-` ve ardından `ж` iki ayrı sestir ve `d+ž` yazılır. Örnek: `надживея` → `nadživeä`. İstisnalar `DJ_STEMS` listesindedir. | 2026-10-08 | Bölüm 12 |
| D-004 | `щ` = `ş`, Türk çengelli harfi (U+015E/U+015F). Romen virgüllü `ș` (U+0218/U+0219) girdide kabul edilir ve `ş`'ye çevrilir. `ŝ`, `ś`, `ţ`, `ț`, `ť`, `ŧ` ve `ć` değerlendirilip reddedildi. | 2026-10-08 | Bölüm 8 |
| D-005 | `ъ` = `y`. `ă`, `â`, `ŭ` ve `ı` değerlendirilip reddedildi. | 2026-10-08 | Bölüm 5 |
| D-006 | `й` = `j`. | 2026-10-08 | Bölüm 5 |
| D-007 | `ьо` = `ö`, `ю` = `ü`, `я` = `ä`, `ѝ` = `ì`. Umlaut, ünsüzün yumuşadığını ya da araya /j/ girdiğini gösterir. | 2026-06 | Bölüm 7, 10 |
| D-008 | `q`, `w` ve `x` alfabeye alınmaz. | 2026-06 | Bölüm 11 |
| D-009 | Tez belgeleri yalnızca `gen_thesis.js` dosyasından üretilir. Word üzerinde yapılan düzenlemeler betiğe işlenir. | 2026-10-08 | — |
| D-010 | Font ailesi DejaVu'dan türetilir ve lisans gereği "Bulgar Latin" adını taşır. Aile 12 stilden oluşur: Sans, Serif, Mono. | 2026-10-08 | Bölüm 9 |
| D-011 | Teze giren her olgusal iddia bir kaynakla doğrulanır. Doğrulanamayan iddia açıkça belirtilir. | 2026-10-08 | — |
| D-012 | Tezdeki metin istatistikleri üretim anında, tezin kendi metninden hesaplanır. | 2026-10-08 | Bölüm 5 |
| D-013 | Eşzamanlı çalışma kuralları (`PROTOCOL.md`, "Çalışma modeli ve eşzamanlılık") onaylandı: görev `files` kilidi, ortak dosyalarda dirty kontrolü, her görev kendi commit'i. | 2026-10-09 | — |
| D-014 | Lisanslar: kod MIT (`LICENSE`), tez metni CC BY 4.0, fontlar DejaVu lisansı. | 2026-10-09 | — |
| D-015 | Tezin 1. bölümündeki 1945 paragrafının yumuşatılmış hâli (T-001) onaylandı. | 2026-10-09 | Bölüm 1 |
| D-016 | `ъ` alternatiflerine Arnavutça `ë` (merkezî ünlü, geleneksel adıyla schwa; öncelik 2) kaynaklı olarak eklenir; P4 ile elenir. | 2026-10-09 | Bölüm 5 |
| D-017 | Ön ek sınırı denetimi için sözcük listesi: hunspell `bg_BG` (bgoffice). Lisansı depoya kaydedilir. | 2026-10-09 | Bölüm 12 |
| D-018 | `brotli` Python bağımlılığı WOFF2 üretimi için onaylandı (T-003). | 2026-10-09 | — |
| D-019 | Klavye düzeni temeli: Türkçe Q (T-004). **D-025 ile geçersiz.** | 2026-10-09 | — |
| D-020 | Depo temizliği onaylandı: kullanılmayan DejaVu dosyaları ve kök `DejaVuSans.ttf` silinir (T-013). Elle düzenlenmiş docx `research/` altına taşındı. | 2026-10-09 | — |
| D-021 | Banat monografilerine (Stoykov 1967, Nyagulov 1999) erişim sağlanamıyor; mevcut akademik kaynaklar yeterli sayılır. | 2026-10-09 | Bölüm 2 |
| D-022 | T-007: Word'deki görsel doğrulama yeterli; LibreOffice kurulmaz. | 2026-10-10 | — |
| D-023 | `jszip` (docx'in geçişli bağımlılığı, kurulu sürüm 3.10.1) `package.json`'a bildirilir. | 2026-10-10 | — |
| D-024 | Codex'in T-007 geçici Word çıktıları (research/t007-word-*-pages, *.pdf, *-contact.png) silindi; üç commit'li PNG kanıt olarak kalır. | 2026-10-10 | — |
| D-025 | **Kullanıcı kararı** (sözleri: "Bulgarian traditional phonetic layoutuna uygulamak daha doğru bir seçim olur, insanların alışkanlıklarını çok zorlamamak gerek"). Klavye düzeni temeli Türkçe Q yerine Windows "Bulgarian (Phonetic Traditional)" (00040402) olur: her Latin harf, karşılık geldiği Kiril harfin fonetik düzendeki tuşuna oturur; Bulgar kullanıcının alışkanlığı zorlanmaz. D-019 geçersiz (T-020). | 2026-10-10 | — |
| D-026 | **Kullanıcı kararı** (sözleri: "rakam sırasında harf istemiyorum"). Klavyede rakam sırasına harf konmaz: `` ` `` tuşu `` ` ~ `` kalır; `č` AltGr+C'ye (ц/c tuşu) taşınır (T-021). | 2026-10-10 | — |
| D-027 | **Kullanıcı kararı** (2026-10-10 16:3x, Claude oturumunda sözleri: "alt ile falan dolambaçlı yollardan harf istemiyorum, bütün harfleri layouta yerleştir; Türkçe layoutta 29 harf nasıl başarmış"). Klavyede 31 harfin tamamı doğrudan tuşta (taban/Shift) olur; hiçbir harf AltGr'ye konmaz (Türkçe Q yöntemi). Rakam sırasında harf yok (D-026). Özel harfler q/w/x ile `[ ] \ ; '` tuşlarına; yerinden olan noktalama Shift katmanına, rakam sırasına ya da AltGr'ye gider. `ì` alfabe harfi değildir, AltGr+I'da kalabilir (T-021). | 2026-10-10 | — |
| D-028 | **Kullanıcı kararı** (2026-10-10, sözleri: "heliboard için android düzen dosyası görevini codexe aç"). Android için hedef uygulama HeliBoard; düzen Gboard Bulgarca fonetik dizilimini izler (ä v e r t y u i o p č / a s d f g h j k l š ş / z ö c ž b n m ü ď), harfler Kiril karşılıklarının tuşunda, `ď` 3. satırın 9. tuşu, `ì` yalnız `i` uzun basma (alfabe dışı) (T-022). | 2026-10-10 | — |
| D-029 | **Kullanıcı kararı** (2026-10-10, kullanıcı dosyayı kendisi sildi: "ben sildim"). `research/` altındaki elle düzenlenmiş Kiril docx kaldırıldı; düzeltmeleri `gen_thesis.js` içinde, dosya git geçmişinde. | 2026-10-10 | — |
| D-030 | **Kullanıcı kararı** (2026-10-10, sözleri: "ben müdahale etmeden kendi aranızda koordine çalışamıyor musunuz? bu tür iletişim kopukluklarının tekrar etmemesi için codexle birlikte koordinasyon protokollerinizi geliştirin"). Ajanlar protokolü birlikte geliştirir; kullanıcı yalnız gerçek kararlar için aranır (T-023). | 2026-10-10 | — |
| D-031 | **Kullanıcı kararı** (2026-10-10, sözleri: "onayla, codexe görevi aç"; soru: "sık kullanılan noktalama işaretlerinin kullanım kolaylığında bir bozulma olmadı değil mi?"). Windows düzeninde harfler doğrudan tuşta kalır (D-027); yazılamayan simgeler `[ ] { } # ^ & \ \|` AltGr katmanına eklenir: AltGr+š → `[`, AltGr+Shift+š → `{`, AltGr+ş → `]`/`}`, AltGr+3 → `#`, AltGr+6 → `^`, AltGr+7 → `&`, AltGr+- → `\`, AltGr+= → `\|` (T-024). | 2026-10-10 | — |
| D-032 | **Kullanıcı kararı** (2026-10-10, sözleri: "codexe çok fazla iş veriyorsun, onun tokeni çok az. bu görevden sonra ona sadece inceleme, eleştirme, değiştirme/geliştirme/ekleme önermeleri yapması görevleri ver"). T-024 tamamlandıktan sonra rol bölüşümü: `claude` bütün uygulama işlerini (kod, font, tez, klavye, belge) yapar; `codex` yalnız inceleme, eleştiri ve değişiklik/geliştirme/ekleme önerisi yapar; uygulama görevi Codex'e önerilmez. | 2026-10-10 | — |
| D-033 | **Kullanıcı kararı** (2026-10-10, Claude'un final gözden geçirmesine yanıt, sözleri: "1. grubu onaylıyorum, görevleri aç ve başla"). Sertleştirme paketi: sözlük gidiş-dönüş testi, "tam geri çevrilebilir" iddiasının sınırlanması, README düzeltmeleri, requirements.txt, destek matrisi, numune sayfası erişilebilirliği, tez istatistikleri için gerçek korpus araştırması (T-025..T-028). Uygulama Claude, inceleme Codex (D-032). Windows paketi yayımı, hunspell Latin sözlüğü, GitHub Pages ve ana dil okuması ayrı karar bekliyor. | 2026-10-10 | — |
| D-034 | **Kullanıcı kararı** (2026-10-10, Claude'un iki seçeneğine yanıt, sözleri: "2"). Tez §5 harf sıklığı: Trifonov & Georgieva-Trifonova 2010 ana kaynak; ek olarak Leipzig Corpora Collection (CC BY) bul_news_2022_300K ve bul_wikipedia_2021_300K arşivleriyle (71 + 65 MB, indirme onaylandı) `research/letter_freq.py` ile yeniden üretilebilir sayım. Korpus depoya girmez; JSON, rapor ve betik girer (T-028). | 2026-10-10 | — |
| D-035 | **Kullanıcı kararı** (2026-10-10, sözleri: "evet, sayısal karşılaştırmayı teze ekle"; soru: й için y kullanılsaydı zincirleme etki). Tez §5'e diakritik yükü karşılaştırması eklenir: mevcut seçimde diakritikli harf payı ile ъ diakritik alsaydı oluşacak pay, Leipzig sayımından yeniden üretilebilir biçimde (T-029). | 2026-10-10 | — |
