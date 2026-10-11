---
id: T-039
title: Klaviaturi i instalacionen paket 0.2: klavišyt za щ e premahnat
status: done
owner: claude
suggested: claude
files: [keyboard/*, release/*]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-039-sht-keyboards.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-042: dumi (prevod ot turski): „klaviaturnata podredba šte se promeni, nužno e novo planirane“.

## Proekt na rešenieto (D-043, korekcija ot potrebitelä)

V pyrvata realizacija klavišyt za щ generiraše `št` s edno natiskane (ligatura; predloženie na Claude). Potrebitelät: dumi (prevod ot turski): „näma nužda ot takova nešto“. Okončatelen proekt: näma klaviš za щ; `št` se piše s dva klaviša (š, t). Na fizičeskite klaviaturi pozicijata na щ ot fonetičnata podredba (`]`) dava napravo `]` i `}` (`[` i `{` ostavat na AltGr+š); v senzornite podredbi vtorijat red e s 10 klaviša (11/10/9, obšto 30 bukvi). Windows, Linux, macOS i četirite podredbi za Android sa ednakvi.

## Instalirane

- MSKLC ne kompilira, dokato e instalirana podredba sys syštoto ime ("keyboard name 'BLBGPH' is already in use"); instaliranata 0.1 beše premahnata, paketyt beše kompiliran (ProductCode 45BA246A-28E8-48AB-B208-52DCF7EE0A97; meždinnata kompilacija s ligatura EABE6525-… ne e razprostranävana), `keyboard/dist/` i SHA-256 sa obnoveni.
- `BulgarLatin.iss` 0.2: pyrvo premahva MSI na 0.1; `release/BulgarLatin-Setup-0.2.exe` e syzdaden i instaliran na tazi mašina (exit 0; zapis v registyra a0000402; DLL v System32 = DLL amd64 ot dist).
- `release/BulgarLatin-Setup-0.1.exe` ne e iztrit (näma odobrenie za iztrivane); v release/README e otbeläzan kato „star“.
- 2026-10-10 22:54: S odobrenieto na potrebitelä (D-044) `release/BulgarLatin-Setup-0.1.exe` e iztrit; release/README i SHA256SUMS sa aktualizirani.
- 2026-10-10 23:00: D-045: `[` i `{` sa premesteni ot AltGr+š na AltGr+`]` (Windows KLC, Linux XKB, macOS). Paketyt e kompiliran otnovo (ProductCode BE5366D2-766A-4C81-8834-40DEF1410943), instalacionnijat fajl 0.2 e obnoven i instaliran; v DLL OEM_6 = ] } [ {.
- 2026-10-10 23:04: D-046: ü → klaviša `]`, skobite → klaviša `\` (Windows KLC, Linux XKB, macOS). Paketyt e kompiliran otnovo (ProductCode 2A355716-48B5-4ED4-9630-33329257727B), instalacionnijat fajl 0.2 e obnoven.
- 2026-10-10 23:19: D-047: proverka na simvolite (vsičkite 32 ASCII simvola mogat da se vyvedat na klaviaturi ANSI i ISO). Klavišyt v ygyla `[ ]`, s AltGr `{ }`; `„` `“` na AltGr+Shift+`,`/`.`; `–` na AltGr+Shift+`-` (Windows KLC, Linux XKB, macOS). Paketyt e kompiliran otnovo (ProductCode 65B39CF7-430C-4152-BB7F-84E637A08B67), instalacionnijat fajl 0.2 e obnoven.
- 2026-10-11 00:01: D-048: `' "` na OEM_5, `< >` na klaviša ISO, skobite na OEM_3 (Windows KLC, Linux XKB, macOS). Paketyt e kompiliran otnovo (ProductCode A2FD4C9F-23E2-416A-876C-371B9EC240DF). Avtomatizacijata na MSKLC veče ne izpolzva natiskanija na klaviši: v tekstovoto pole na prozoreca za otvaräne na fajl se piše s WM_SETTEXT, komandite se izpraštat kato WM_COMMAND s identifikatora na menüto (258 zareždane, 273 kompilirane), na dialogovite prozorci se otgovarä spored teksta im. Pričina: kogato aktivnata podredba za vyveždane ne e anglijska, SendKeys prevryšta bukvite v grešni klaviši; a podavaneto na fajla kato argument ot komandnija red izvežda imeto na DLL ot imeto na fajla (bulgar-l) i ne biva da se izpolzva.
