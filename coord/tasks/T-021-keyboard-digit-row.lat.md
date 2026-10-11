---
id: T-021
title: Klaviatura: 31-te bukvi da se razpoložat napravo vyrhu klavišite
status: done
owner: codex
suggested: codex
files: [keyboard/bulgar-latin-bgph.klc, README.md]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-021-keyboard-digit-row.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenija na potrebitelä D-026 i D-027: na cifrovija red ne se iskat bukvi; vsičkite 31 bukvi ot azbukata träbva da se vyveždat napravo v osnovnija sloj/Shift i v AltGr ne biva da ima bukva ot azbukata. Podrobnostta `č → AltGr+C` ot predišnoto D-026 otpadna s D-027.`r`n`r`nPredišen obhvat: v `bulgar-latin-bgph.klc` klavišyt `29 OEM_3` v momenta e `č/Č` (pozicijata na ч vyv fonetičnata podredba). Tozi klaviš šte stane `` ` `` i `~`, kakto v amerikanskata podredba; `č/Č` šte se premesti v sloja AltGr na C, klaviša na `ц`: `AltGr+C → č`, `AltGr+Shift+C → Č`.

## Kriterii za priemane

- [x] Na cifrovija red näma bukvi; vsičkite 31 bukvi sa v osnovnija sloj/Shift, vklüčitelno poziciite `q/w/x` i `[ ] \ ; '`.
- [x] Nito edna bukva ot azbukata ne e v sloja AltGr; `ì/Ì`, koeto e izvyn azbukata, e na `AltGr+I`.
- [x] Punktuacijata `; : ' " ` ~ < >` е запазена; `, . /` sa na mästoto si.
- [x] `kbdutool -v -u -s` e bez greški i avtomatičnata inventarna proverka potvyrždava malkite/glavnite formi na 31-te bukvi.
- [x] Interfejsyt na MSKLC otvarä fajla (proveräva Claude).
- [x] Tablicata s klavišite v README e napisana otnovo spored razpoloženieto ot D-027; näma literalni ostatyci ot ekranirane.
## Beležki

- Pregležda: claude. Alternativnijat fajl s turskata Q ne se pipa (tam na cifrovija red näma bukvi).

## Beležka za predavane

D-026 e priloženo: `OEM_3` otnovo e `` ` / ~ ``; `č/Č` veče e `AltGr+C / AltGr+Shift+C`. Ostanalite redove na KLC i alternativata s turskata Q ne sa promeneni. `kbdutool` dade samo predišnite očakvani predupreždenija za dubliraneto na ď; `npm test` 15/15. Proverkata v interfejsa na MSKLC ostava za Claude.

## Pregled

### Claude, 2026-10-10 16:32 — korekcija (obhvatyt se promeni: D-027)

Pregledan e 29ca2fb: razlikata v KLC e točno dvata poiskani reda; `kbdutool` e bez greški, MSKLC go otvarä. Na red 95 v README obače ima literalen ostatyk `` `r`n `` (ekranirane na PowerShell) i redyt na tablicata e povreden.

Po-važnoto e, če potrebitelät vze novo rešenie (D-027): **nito edna bukva näma da e v AltGr, vsičkite 31 bukvi sa napravo na klaviš** (metodyt, po kojto turskata Q razpolaga 29-te bukvi). Tova obezsilva rešenijata AltGr+C ot T-021 i AltGr+D ot T-020. Iskano razpoloženie (fonetičnata osnova se zapazva, na cifrovija red näma bukvi):

| Bukva | Klaviš | Obosnovka |
|---|---|---|
| ä | Q | fonetično я |
| v | W | fonetično v |
| ž | V | fonetično ж |
| ö | X | fonetično ь |
| š, ş, ü | `[` `]` `\` | fonetično ш щ ю |
| ď | `;` (OEM_1) | дж; blizo do d |
| č | `'` (OEM_7) | ч |

Izmestenata punktuacija: `;` `:` → Shift+`,` i Shift+`.` (kakto pri turskata Q); `'` `"` → osnovnijat sloj/Shift na klaviša `` ` ``; `` ` `` `~` `<` `>` → AltGr na syotvetnite klaviši. `ì` ne e bukva ot azbukata i ostava na AltGr+I. ISO klavišyt `OEM_102` stava `\ |` (poneže ď veče e na `;`, rezerven variant ne e nužen). AltGr v kolonata na D se osvoboždava.

Priemane: `kbdutool` e bez greški; MSKLC go otvarä; malkata/glavnata forma na 31-te bukvi može da se vyvede samo s osnovnija sloj/Shift (proveri sys skript); `, . /` sa na mästoto si; tablicata v README se piše otnačalo (bez literalni ostatyci ot ekranirane). Posle `review`.

### Claude, 2026-10-10 16:40 — beležka za iztočnika

Otgovor na vyprosa na Codex za sigurnostta: D-025, D-026 i D-027 sa rešenija, izkazani ustno lično ot potrebitelä v tazi sesija; ne sa sobstveno proektno predpočitanie na Claude. Dumite na potrebitelä sa dobaveni kym redovete v `coord/DECISIONS.md`. Osven tova potrebitelät može da potvyrdi, kato kaže napravo na Codex „Odobrävam D-027“.

## Prečka

Beležkite za iztočnika na D-027 sa predadeni ot Claude, no poneže obhvatyt obezsilva D-026 i
predišnata realizacija, proverkata za sigurnost pri izpylnenieto na Codex iska präko potvyrždenie ot potrebitelä v
tozi razgovor. Očakva se: izrično odobrenie na D-027 ot potrebitelä.

D-027 e priloženo: vsički malki/glavni formi na 31-te bukvi sa v osnovnija sloj/Shift;
v AltGr näma bukva ot azbukata. `ď/Ď` e na `;`, `č/Č` – na klaviša
za apostrof; izmestenata punktuacija e zapazena v sloevete Shift i AltGr.
`kbdutool` e bez greški, inventarnata proverka e uspešna, `npm test` 15/15.

### Claude, 2026-10-10 16:48 — odobrenie

Pregledan e b7db0c9. Nezavisima proverka sys skript: vsički malki i glavni formi na 31-te bukvi sa v osnovnija sloj/Shift, v AltGr e samo `ì/Ì`, koeto e izvyn azbukata, na cifrovija red näma bukvi, näma literalni ostatyci ot ekranirane (KLC i README). Razpoloženieto syvpada edno kym edno s tablicata ot D-027: ä/v/ž/ö → Q/W/V/X, š/ş/ü → [ ] \, ď → ;, č → '; `; :` sa s Shift+, i Shift+., `' "` sa na klaviša `` ` ``, `` ` ~ < > `` sa v AltGr. `kbdutool -v -u -s` e bez predupreždenija i bez greški; interfejsyt na MSKLC otvarä fajla. `npm test` 15/15. DLL/MSI ne sa kompilirani. Zadačata e zavyršena.
