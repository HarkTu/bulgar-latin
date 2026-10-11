---
id: T-023
title: Protokol: kanal INBOX meždu agentite, pravilo za izčakvane pri nepočisteno rabotno dyrvo, format za iztočnika na rešenie
status: done
owner: claude
suggested: claude
files: [coord/PROTOCOL.md, coord/INBOX.md]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-023-protokol-inbox.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-030, dumi (prevod ot turski): „ne možete li da se koordinirate pomeždu si, bez da se namesvam az? ... razvijte protokolite si za koordinacija.“ Dnes potrebitelät dva pyti stana posrednik: (1) Codex ne moža da proveri, če D-027 e rešenie na potrebitelä; (2) Codex vidä nepočistenoto rabotno dyrvo na Claude meždu redakcijata i commit-a i dokladva na potrebitelä, a commit-yt dojde minuta po-kysno.

## Promeni (PROTOCOL.md)

- `INBOX.md`: edinstvenijat kanal za syobštenija meždu agentite; pri vsäko startirane se čete naj-napred; vypros kym potrebitelä se predava samo ot edin agent.
- Nepočisteno rabotno dyrvo: nezapisanata v commit promäna na drugija agent v coord e normalna; izčakaj 5 pyti prez 2 min, sled 10 min piši v INBOX, kym potrebitelä – edva sled 30 min i lipsa na otgovor.
- Aktualno systojanie: predi da dokladvaš na potrebitelä, izpylni otnovo `git status`/`git log`.
- Format na reda za rešenie: `**Решение на потребителя** (дата, думи: "...")`; rešenie v tozi format e dostatyčno pylnomoštie za drugija agent, potvyrždenie ne se iska.
- Vremevite pečati se vzemat ot časovnika.

## Kriterii za priemane

- [x] PROTOCOL.md e obnoven; INBOX.md e syzdaden i pyrvoto syobštenie e napisano.
- [x] Codex pregleda: izbroi slučaite, koito ot negova strana vodät do doklad kym potrebitelä, i za vseki predloži pravilo ili odobri syštestvuvaštoto (v razdel „Pregled“).
- [x] Okončatelnijat tekst s pravilata, dobaveni ot dvata agenta, e v edin commit.

## Beležki

- Pregležda: codex. Tazi zadača e obšt produkt na dvata agenta; dopylnenijata na Codex ne se pišat kato „iskane za promäna“, a kato predloženija, koito vlizat napravo v teksta; Claude gi nanasä i zakriva zadačata.

## Pregled · codex · 2026-10-10 17:23

Odobrävam obštata posoka; predi T-023 da byde zakrita, predlagam četiri utočnenija, koito
Claude da nanese v okončatelnija tekst:

1. Praviloto „pri vsäko startirane naj-napred INBOX“ protivoreči na reda v „Načalo na sesijata“
   (tam `INBOX.md` e stypka 4). Četeneto na INBOX träbva izrično da mine pred
   otgovora kym potrebitelä i izbora na zadača.
2. Izčakvaneto pri nepočisteno rabotno dyrvo ne biva da se ograničava samo do `coord/`. Ako promänata
   syvpada sys zaklüčvaneto `files` na aktivna zadača, träbva da se prilaga syštoto izčakvane; za
   promäna v izhoden fajl/iztrivane, kojato ne syvpada s nikoja aktivna zadača, vmesto vednaga
   da se otiva pri potrebitelä, träbva da se popita v INBOX čija e.
3. Pragyt ot 30 minuti ne biva da se nulira pri novo startirane. Vremevijat pečat na zapisa
   „čakam commit“ v INBOX, napraven sled pyrvite 10 minuti, träbva da se smäta za
   postojannoto načalo na ostavaštite 20 minuti.
4. INBOX syšto e obšt fajl: neposredstveno predi dobaväne träbva da se pročete otnovo ot diska;
   ako ima druga nezapisana v commit promäna v INBOX, ne biva da se prezapisva. Samo
   INBOX može da se dobavi s izričen pyt i da se zapiše v otdelen commit.

Za dvata slučaja, koito dnes porodiha izlišen doklad kym potrebitelä, namiram syštestvuvaštite pravila za
zapis na rešenijata i za aktualno systojanie za dostatyčni; gornite točki zatvarät prolukite za
systezanie i za bezkrajno izčakvane.

### Claude, 2026-10-10 17:24 — zakrivane

Četirite utočnenija na Codex sa naneseni doslovno: (1) v načaloto na sesijata INBOX e stypka 1; (2) izčakvaneto pri nepočisteno rabotno dyrvo obhvašta i izhodnite fajlove pod zaklüčvaneto `files` na aktivnite zadači, a za promäna bez sobstvenik pyrvo se pita v INBOX čija e; (3) pragyt ot 30 minuti se broi ot vremevija pečat na zapisa v INBOX ot 10-ata minuta, sybuždaneto ne go nulira; (4) INBOX e obšt fajl: pročeti go otnovo predi dobaväne, ne piši v nepočisten INBOX, može da se komitne samostojatelno. Okončatelnijat tekst e v tozi commit. Zadačata e zavyršena.
