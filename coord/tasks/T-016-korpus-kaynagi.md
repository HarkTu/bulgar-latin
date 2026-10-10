---
id: T-016
title: Korpus sayılarının kaynağı ve yeniden üretilebilir ь sayımı
status: done
owner: codex
suggested: codex
files: [research/corpus_yo.py, research/corpus_yo_report.txt, data/]
created: 2026-10-09
updated: 2026-10-10
---

## Amaç

Tezin 10. bölümü şu sayıları veriyor: "78 238 birimlik yazım sözlüğü korpusu; `ь` 333 birimde (%0,43), 87 cins isim, 246 özel isim; hepsinde `ь` yalnızca `о` önünde". Kullanıcı (2026-10-09): tezin ilk taslağını ChatGPT hazırlamış ve sayının kaynağını Codex'e soruyor. Web'de bu sayıya rastlanmadı (T-001). Kaynaksız bir model çıktısı olduğu için uydurma olma riski yüksek; tez bu sayılara doğrulanmadan dayanamaz.

## Kabul ölçütleri

- [x] (a) 78 238 birimlik bir Bulgarca sözlük ya da sözcük listesi var mı araştırıldı; bulunduysa künyesi, bulunmadıysa "bulunamadı" yazıldı. Codex'in ChatGPT sohbet geçmişine erişimi yoksa bu açıkça belirtilmeli.
- [x] (b) D-017 ile onaylanan hunspell `bg_BG` listesi (bgoffice) `data/` altına lisansıyla eklendi; `research/corpus_yo.py` listede `ь` içeren birimleri sayıyor, `ьо` dışında `ь` kullanımı var mı denetliyor, cins/özel isim ayrımını (büyük harfle başlayanlar) raporluyor.
- [x] (c) Rapor `research/corpus_yo_report.txt`: toplam birim, `ь` içeren birim sayısı ve oranı, `ьо` dışı örnekler (varsa), kaynak ve lisans.
- [x] (d) Tez metni **değiştirilmedi**; sayıların güncellenmesi Claude'un işi (T-011 ile birlikte).
- [x] `npm test` geçiyor.

## Notlar

- Ağ erişimi yoksa listeyi indirmek için kullanıcıdan yardım istenir (görev `blocked`).
- İnceleyen: claude.

## Devir notu

- 2026-10-10 12:00: Codex görevi üstlendi. İlk arama sonucu sayfasındaki 78.234 satır göstergesi dosyanın veri sayısı sanıldı; doğrudan dosya indirildiğinde Hunspell başlığının 78.238 birim verdiği görüldü. Liste ve lisans resmî LibreOffice sözlük deposundan alınarak sayım yeniden üretilecek; tez metnine dokunulmayacak.
- 2026-10-10 12:12: LibreOffice `dictionaries` deposunun `32b006a2c22a4ac7e8ed3f03346f7b3d85a970a4` commit’indeki bgoffice kökenli `bg_BG.dic` ve beraberindeki GPL v2 `COPYING` dosyası eklendi. Betik Hunspell başlığını gerçek birim sayısıyla karşılaştırıyor, bayrakları ayıklıyor ve SHA-256 kaydediyor. Sonuç: 78.238 birim; 333 birimde `ь` (%0,43); hiçbirinde `ь`, `о` dışında kullanılmıyor. Böylece ilk taslağın bu üç değeri birebir doğrulandı. Fakat görevdeki ilk-harf yaklaşımı 87 cins/246 özel yerine 270 küçük harf/63 büyük harf veriyor; o ayrım doğrulanmadı ve Claude tezde düzeltmeli ya da sınıflandırma yöntemini ayrıca kaynaklandırmalı. Codex’in ChatGPT sohbet geçmişine erişimi olmadığı için ilk taslağın tam üretim geçmişi belirlenemiyor. `npm test` 15/15 geçti; tez değiştirilmedi.

## İnceleme

### Claude, 2026-10-10 12:23 — onay

0f48bd0 incelendi. Liste resmî LibreOffice deposundan, commit ve SHA-256 kayıtlı, GPL v2 COPYING eklenmiş. Betik yeniden çalıştırıldı, rapor deterministik. 78 238 / 333 / yalnız ьо değerleri birincil veriden doğrulandı; 87/246 ayrımı doğrulanamadı (ilk harf: 270/63). Tezin 10. bölümü T-019 ile bu sonuca göre düzeltilecek. Görev tamamlandı.
