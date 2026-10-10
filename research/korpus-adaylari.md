# Tez §5 harf sıklığı için korpus ve kaynak adayları (T-028, araştırma aşaması)

Hazırlayan: claude, 2026-10-10. Bütün erişimler 2026-10-10 tarihlidir.

Sorun: tezin 5. bölümünde ⟦ъ⟧ ve ⟦й⟧ sıklıkları tezin kendi metninden hesaplanıyor
("в текста на настоящата разработка"). Kendine gönderme; akademik okur için zayıf.

## A. Trifonov & Georgieva-Trifonova 2010 (hakemli, açık erişim) — önerilen ana kaynak

- Künye: Tihomir Trifonov, Tsvetanka Georgieva-Trifonova, "Information System for
  Investigation on the Modern Bulgarian Language", *5th International Symposium on
  Applied Informatics and Related Areas (AIS 2010)*, Óbuda University, 12 Kasım 2010,
  s. 69–74, ISBN 978-615-5018-07-7. Açık erişim: http://hdl.handle.net/20.500.14044/24467
  (PDF: https://oda.uni-obuda.hu/bitstream/handle/20.500.14044/24467/28483_paper_18.pdf).
- Genişletilmiş dergi sürümü (ücretli, tablo doğrulanamadı): aynı yazarlar, "Research on
  Letter and Word Frequency in the Modern Bulgarian Language", *International Journal of
  Knowledge-Based Organizations* 2(3), 2012, 74–90, DOI 10.4018/ijkbo.2012070105.
- Korpus (2010 makalesi, s. 71): 1 090 497'den fazla sözcük kullanımı; %37,14 kurgu,
  %30,15 bilimsel ve popüler bilim, %13,08 gazete, %19,63 hukuk metinleri, resmî
  bültenler ve diğer türler.
- Tablo 1 (harflerin göreli sıklığı, %): PDF'in metin akışından çıkarıldı; Kiril harf
  etiketleri gömülü yazı tipinde okunamadığı için değerler tablodaki alfabetik sıraya
  (iki sütun × 15 satır) göre eşlendi. Doğrulama: 30 değerin toplamı tam 100,000; sıralama
  bağımsız bir sayımla (C, phpied 2024) tutarlı. Değerler `trifonov2010_table1.csv`.
- Tez için gereken değerler: **ъ 1,832 %**, **й 0,590 %**, oran 3,1 ("около три пъти" ✓).
  Ayrıca ь 0,014 %, ю 0,138 %, я 1,957 %, щ 0,612 %, ш 0,615 %.
- Sınırlılık: Kiril harf etiketleri çıkarımla eşlendi; dergi sürümündeki tablo görülemedi.
  Tezde "табл. 1, с. 71" diye atıf yapılır; eşleme yöntemi bu dosyada kayıtlıdır.

## B. Leipzig Corpora Collection (CC BY) — yeniden üretilebilir sayım seçeneği

- Sağlayıcı: Wortschatz Leipzig (Leipzig Üniversitesi). Lisans: indirilen metin
  korpusları CC BY ("The text corpora offered for download are made available under the
  Creative Commons licence CC BY", https://wortschatz-leipzig.de/en/usage).
- Atıf: D. Goldhahn, T. Eckart, U. Quasthoff, "Building Large Monolingual Dictionaries at
  the Leipzig Corpora Collection: From 100 to 200 Languages", *LREC 2012*, s. 759–765.
- Bulgarca korpuslar (https://wortschatz-leipzig.de/en/download/bul): News 2007/2019/2020/
  2022; Newscrawl 2011/2015/2017; Wikipedia 2007/2010/2014/2016/2021; 10K–1M cümle.
- Arşiv boyutları (HEAD isteği, indirilmedi): bul_news_2022_1M 234 MB; bul_wikipedia_2021_1M
  216 MB; bul_news_2022_300K 71 MB; bul_wikipedia_2021_300K 65 MB.
- Yöntem: `*-sentences.txt` dosyasında Kiril harfleri sayan betik (`research/letter_freq.py`);
  BAS 2017 çalışmasına göre 4 000 harflik örnek bile kararlı tahmin verir
  (https://www.math.bas.bg/smb/2017_PK/tom_2017/pdf/178-180.pdf), 300K cümle fazlasıyla yeterli.
- Gerektirir: kullanıcı onayıyla 65–71 MB indirme; korpus depoya eklenmez (.gitignore),
  yalnız betik ve rapor eklenir.

## C. phpied.com 2024 (blog, çapraz denetim; tezde atıf önerilmez)

- Stoyan Stefanov, "Letter frequency in the Bulgarian language", 1 Kasım 2024,
  https://www.phpied.com/letter-frequency-in-bulgarian-language ; CSV:
  https://www.phpied.com/files/blogimages/bgletterfreq/letters.csv
- 5 000 kitap (Bulgar yazarlar ve çeviriler), yaklaşık 613 milyon harf (CSV sayımlarının
  toplamı). ъ 2,02 %, й 0,71 % (oran 2,85); ь 0,02 %, ю 0,11 %, я 1,90 %.
- Hakemli değil, yöntem belgelenmemiş; yalnız A'nın sıralamasını doğrulamak için kullanıldı.

## D. Bulgarian National Corpus (БНК, IBL-BAS) — uygun değil

- https://dcl.bas.bg/bulnc/en/ ; erişim kişisel ve ticari olmayan amaçlarla, toplu indirme
  yok; harf sayımı yeniden üretilemez. Kaynak olarak yalnız büyüklük bilgisi anılabilir.

## Öneri

1. §5'teki cümleyi A'ya dayandır: "В корпус от над 1,09 млн. словоупотреби ... ⟦ъ⟧ 1,83 %,
   ⟦й⟧ 0,59 % (Trifonov, Georgieva-Trifonova 2010: 71, табл. 1)"; tezin kendi sayımı
   ikincil örnek olarak kalabilir ({{Ъ%}}, {{Й%}} yer tutucuları).
2. İsteğe bağlı ikinci kanıt: B ile yeniden üretilebilir sayım (65–71 MB indirme onayı gerekir).
3. C ve D tezde anılmaz.
