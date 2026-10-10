---
id: T-021
title: Klavye: rakam sırasından harfi kaldır, č → AltGr+C
status: blocked
owner: codex
suggested: codex
files: [keyboard/bulgar-latin-bgph.klc, README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı (D-026): rakam sırasında harf istenmiyor. `bulgar-latin-bgph.klc` içinde `29 OEM_3` tuşu şu an `č/Č` (fonetik düzendeki ч konumu). Bu tuş ABD düzenindeki gibi `` ` `` ve `~` olacak; `č/Č`, `ц`'nin tuşu olan C'nin AltGr katmanına taşınacak: `AltGr+C → č`, `AltGr+Shift+C → Č`.

## Kabul ölçütleri

- [x] `29 OEM_3`: taban `0060`, Shift `007e`; AltGr sütunları `-1`.
- [x] `2e C`: taban `c/C`, AltGr `010d/010c`.
- [ ] Başka tuş değişmedi; `kbdutool -v -u -s` hatasız; MSKLC arayüzü dosyayı açıyor (Claude doğrular).
- [x] README tuş tablosu ve gerekçe güncellendi (`č`: `AltGr+C`, ц ile aynı tuş ailesi).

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
