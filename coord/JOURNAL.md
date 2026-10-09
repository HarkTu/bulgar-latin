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
