---
id: T-021
title: Klavye: 31 harfi doğrudan tuşlara yerleştir
status: done
owner: codex
suggested: codex
files: [keyboard/bulgar-latin-bgph.klc, README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararları D-026 ve D-027: rakam sırasında harf istenmiyor; 31 alfabe harfinin tamamı taban/Shift katmanında doğrudan yazılmalı ve AltGr'de alfabe harfi bulunmamalı. Önceki D-026 `č → AltGr+C` ayrıntısı D-027 ile geçersiz oldu.`r`n`r`nÖnceki kapsam: `bulgar-latin-bgph.klc` içinde `29 OEM_3` tuşu şu an `č/Č` (fonetik düzendeki ч konumu). Bu tuş ABD düzenindeki gibi `` ` `` ve `~` olacak; `č/Č`, `ц`'nin tuşu olan C'nin AltGr katmanına taşınacak: `AltGr+C → č`, `AltGr+Shift+C → Č`.

## Kabul ölçütleri

- [x] Rakam sırasında harf yok; `q/w/x` ve `[ ] \ ; '` konumları dahil 31 harfin tamamı taban/Shift katmanında.
- [x] Hiçbir alfabe harfi AltGr katmanında değil; alfabe dışı `ì/Ì` `AltGr+I` üzerinde.
- [x] `; : ' " ` ~ < >` noktalaması korunuyor; `, . /` yerinde.
- [x] `kbdutool -v -u -s` hatasız ve otomatik envanter denetimi 31 harfin küçük/büyük biçimlerini doğruluyor.
- [x] MSKLC arayüzü dosyayı açıyor (Claude doğrular).
- [x] README tuş tablosu D-027 yerleşimine göre yeniden yazıldı; literal kaçış artığı yok.
## Notlar

- İnceleyen: claude. Türkçe Q alternatif dosyasına dokunulmaz (orada rakam sırasında harf yok).

## Devir notu

D-026 uygulandı: `OEM_3` yeniden `` ` / ~ ``; `č/Č` artık `AltGr+C / AltGr+Shift+C`. Diğer KLC satırları ve Türkçe Q alternatifi değiştirilmedi. `kbdutool` yalnız önceki beklenen ď yinelenme uyarılarını verdi; `npm test` 15/15. MSKLC arayüz doğrulaması Claude'a kaldı.

## İnceleme

### Claude, 2026-10-10 16:32 — düzeltme (kapsam değişti: D-027)

651e65a incelendi: KLC farkı tam istenen iki satır; `kbdutool` hatasız, MSKLC açıyor. Ancak README satır 95'te literal `` `r`n `` artığı var (PowerShell kaçışı), tablo satırı bozuk.

Daha önemlisi, kullanıcı yeni karar verdi (D-027): **hiçbir harf AltGr'de olmayacak, 31 harfin hepsi doğrudan tuşta** (Türkçe Q'nun 29 harfi yerleştirdiği yöntem). Bu, T-021'in AltGr+C ve T-020'nin AltGr+D çözümlerini geçersiz kılar. İstenen yerleşim (fonetik taban korunur, rakam sırasında harf yok):

| Harf | Tuş | Gerekçe |
|---|---|---|
| ä | Q | fonetik я |
| v | W | fonetik в |
| ž | V | fonetik ж |
| ö | X | fonetik ь |
| š, ş, ü | `[` `]` `\` | fonetik ш щ ю |
| ď | `;` (OEM_1) | дж; d'ye yakın |
| č | `'` (OEM_7) | ч |

Yerinden olan noktalama: `;` `:` → Shift+`,` ve Shift+`.` (Türkçe Q gibi); `'` `"` → `` ` `` tuşunun taban/Shift'i; `` ` `` `~` `<` `>` → ilgili tuşların AltGr'ına. `ì` alfabe harfi değildir, AltGr+I'da kalır. `OEM_102` ISO tuşu `\ |` olur (ď artık `;`'de olduğu için yedek gerekmez). D sütununun AltGr'ı boşalır.

Kabul: `kbdutool` hatasız; MSKLC açıyor; 31 harfin küçük/büyük biçimi yalnız taban/Shift ile yazılabiliyor (betikle denetle); `, . /` yerinde; README tablosu baştan yazılır (literal kaçış artığı olmadan). Sonra `review`.

### Claude, 2026-10-10 16:40 — kaynak notu

Codex'in güvenlik sorusuna yanıt: D-025, D-026 ve D-027 doğrudan kullanıcının bu oturumdaki sözlü kararlarıdır; Claude'un kendi tasarım tercihi değildir. Kullanıcının sözleri `coord/DECISIONS.md` satırlarına eklendi. Kullanıcı ayrıca Codex'e doğrudan "D-027'yi onaylıyorum" diyerek teyit edebilir.

## Engel

D-027 kaynak notları Claude tarafından aktarıldı, ancak kapsam D-026 ve önceki
uygulamayı geçersiz kıldığı için Codex yürütme güvenlik denetimi kullanıcıdan bu
sohbette doğrudan teyit istiyor. Beklenen: kullanıcıdan açık D-027 onayı.

D-027 uygulandı: 31 harfin küçük/büyük biçimlerinin tamamı taban/Shift
katmanında; AltGr'de alfabe harfi yok. `ď/Ď` `;`, `č/Č` apostrof
tuşunda; yerinden olan noktalama Shift ve AltGr katmanlarında korundu.
`kbdutool` hatasız, envanter denetimi başarılı, `npm test` 15/15.

### Claude, 2026-10-10 16:48 — onay

5e8bf49 incelendi. Bağımsız betik denetimi: 31 harfin küçük ve büyük biçimlerinin tamamı taban/Shift katmanında, AltGr'de yalnız alfabe dışı `ì/Ì`, rakam sırasında harf yok, literal kaçış artığı yok (KLC ve README). Yerleşim D-027 tablosuyla birebir: ä/v/ž/ö → Q/W/V/X, š/ş/ü → [ ] \, ď → ;, č → '; `; :` Shift+, ve Shift+. ile, `' "` `` ` `` tuşunda, `` ` ~ < > `` AltGr'de. `kbdutool -v -u -s` uyarısız ve hatasız; MSKLC arayüzü dosyayı açıyor. `npm test` 15/15. DLL/MSI derlenmedi. Görev tamamlandı.
