---
id: T-016
title: Korpus sayılarının kaynağı ve yeniden üretilebilir ь sayımı
status: in-progress
owner: codex
suggested: codex
files: [research/corpus_yo.py, research/corpus_yo_report.txt, data/]
created: 2026-10-09
updated: 2026-10-10
---

## Amaç

Tezin 10. bölümü şu sayıları veriyor: "78 238 birimlik yazım sözlüğü korpusu; `ь` 333 birimde (%0,43), 87 cins isim, 246 özel isim; hepsinde `ь` yalnızca `о` önünde". Kullanıcı (2026-10-09): tezin ilk taslağını ChatGPT hazırlamış ve sayının kaynağını Codex'e soruyor. Web'de bu sayıya rastlanmadı (T-001). Kaynaksız bir model çıktısı olduğu için uydurma olma riski yüksek; tez bu sayılara doğrulanmadan dayanamaz.

## Kabul ölçütleri

- [ ] (a) 78 238 birimlik bir Bulgarca sözlük ya da sözcük listesi var mı araştırıldı; bulunduysa künyesi, bulunmadıysa "bulunamadı" yazıldı. Codex'in ChatGPT sohbet geçmişine erişimi yoksa bu açıkça belirtilmeli.
- [ ] (b) D-017 ile onaylanan hunspell `bg_BG` listesi (bgoffice) `data/` altına lisansıyla eklendi; `research/corpus_yo.py` listede `ь` içeren birimleri sayıyor, `ьо` dışında `ь` kullanımı var mı denetliyor, cins/özel isim ayrımını (büyük harfle başlayanlar) raporluyor.
- [ ] (c) Rapor `research/corpus_yo_report.txt`: toplam birim, `ь` içeren birim sayısı ve oranı, `ьо` dışı örnekler (varsa), kaynak ve lisans.
- [ ] (d) Tez metni **değiştirilmedi**; sayıların güncellenmesi Claude'un işi (T-011 ile birlikte).
- [ ] `npm test` geçiyor.

## Notlar

- Ağ erişimi yoksa listeyi indirmek için kullanıcıdan yardım istenir (görev `blocked`).
- İnceleyen: claude.

## Devir notu

- 2026-10-10 12:00: Codex görevi üstlendi. İlk kaynak taraması bgoffice kökenli listenin güncel dağıtım aynalarında 78.234 satır olarak göründüğünü gösterdi; bu, tezdeki 78.238 sayısına yakın ama aynı değil. Liste ve üçlü lisans dosyaları resmî LibreOffice sözlük deposundan alınarak sayım yeniden üretilecek; tez metnine dokunulmayacak.

## İnceleme
