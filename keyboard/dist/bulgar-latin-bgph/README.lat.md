<!-- Генерирано копие на латиница (Bulgar Latin) от README.md; не редактирай на ръка: npm run build:lat -->

# Bulgar Latin - BG Phonetic: instalacionen paket za Windows

Izhoden fajl: `keyboard/bulgar-latin-bgph.klc`. Generirane: Microsoft Keyboard Layout Creator 1.4
(Project → Build DLL and Setup Package), 2026-10-10; versija 0.2 (щ = št, D-042). Predupreždenijata pri proverkata sa samo ot vida „znakyt lipsva
v kodova stranica 1251“ (beležka za stari priloženija bez Unicode), greški näma.

**Strukturata na papkite ne biva da se promenä.** MSI fajlovete ne vgraždat DLL fajlovete v sebe si; četat gi ot papkite
`amd64/`, `i386/`, `ia64/`, `wow64/` do täh. Ako tezi papki bydat iztriti, instaliraneto spira s greška
1603 (izprobvano i nablüdavano na 2026-10-10).

## Instalirane na drug kompütyr

1. Kopirajte **cälata** tazi papka (setup.exe, trite MSI fajla, četirite papki s DLL) na celevija kompütyr.
   Ne e dostatyčno da prenesete edin MSI fajl.
2. Startirajte fajla `setup.exe`. Programata izbira spored arhitekturata na kompütyra `BLBGPH_amd64.msi`
   ili `BLBGPH_i386.msi` i iska administratorsko potvyrždenie (UAC).
3. SmartScreen može da pokaže predupreždenieto „Windows zaštiti vašija kompütyr“, zaštoto paketyt ne e podpisan (vž. po-dolu).
   Prodylžete s „Poveče informacija → Izpylni vypreki tova“.
4. Sled kraja na instaliraneto **izlezte ot profila si i vlezte otnovo**. Inače v Nastrojki → Ezik → Bylgarski →
   Klaviaturi podredbata se pokazva kato „Unavailable input method“; sled povtorno vlizane imeto ѝ
   stava „Bulgar Latin - BG Phonetic“.
5. Podredbata se dobavä kym klaviaturite na bylgarskija ezik; ako na kompütyra näma bylgarski ezik, instaliraneto
   go dobavä. V sistemnata oblast se pokazva s etiket BG i se izbira s Win+interval.
6. Proba: izberete podredbata i v tekstovo pole natisnete klavišite `q w [ ] ; '`; träbva da izleze `ä v š ü ď č`. Klavišyt neposredstveno vdäsno ot bukvite dava `'`, a s Shift `"`; klavišyt vlävo ot 1 dava `[` `]`, a s AltGr `{` `}`; pri evropejski tip klaviatura klavišyt vlävo ot Z dava `<` `>`.

Kakvo pravi instaliraneto: kopira fajla `BLBGPH.dll` v `System32` (pri 64-bitova sistema i v `SysWOW64`);
registrira podredbata v `HKLM\SYSTEM\CurrentControlSet\Control\Keyboard Layouts\a0000402`
kato „Bulgar Latin - BG Phonetic“; dobavä я kym spisyka s klaviaturi na potrebitelä, kojto instalira;
vpisva zapis v „Programi i komponenti“. Ne zasäga drugi podredbi, spisyka s ezici i šriftovete.

**Šriftovete se instalirat otdelno.** Klaviaturata izvežda samo znaci ot Unicode. Za da se vižda bukvata `ď`
vyv formata na proekta, träbva da se instalirat i TTF fajlovete ot papkata `fonts/` (desen buton vyrhu fajla →
Instalirane). Ako šriftyt ne e instaliran, tekstyt pak e veren, samo če `ď` se pokazva v češkata si forma (s kukička).

**Premahvane:** „Programi i komponenti“ → „Bulgar Latin - BG Phonetic“. DLL fajlyt i zapisite se iztrivat.

**Podpis:** `setup.exe` i MSI fajlovete nämat podpis na koda (MSKLC ne podpisva). Windows SmartScreen
ili UAC može da pokaže predupreždenie „neizvesten izdatel“; za celostta sravnete kontrolnite sumi
v `SHA256SUMS.txt`.

Instalirana na mašinata na razrabotčika na 2026-10-10 (zapis a0000402; DLL fajlyt v System32 e bajt po bajt ednakyv s amd64 DLL ot tozi paket). Ako e instalirana vyrhu stara versija, novoto povedenie na klavišite se aktivira sled povtorno vlizane v profila. Dokato e instalirana stara versija sys syštoto ime, MSKLC ne kompilira novija paket („keyboard name already in use“); pyrvo se premahva starata.
