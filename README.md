# RYANAIR examen Javascript

## Ryanair boekingsformulier

DOM, events, formulieren, validatie en berekeningen

| Gegeven | Informatie |
|---|---|
| Vak | Programmeren |
| Duur | 4 lesuren |
| Onderwerp | Javascript |
| Indienen | GitHub-repository |
| Naam | Seppe Gevaert |
| Klas | 5ABD / 6ADB |
| Datum | 24/06/2026 |
| Repository | Link via Smartschool |

## Voor je start

Je krijgt een startproject waarin de HTML, CSS en een groot deel van de Javascript-code al voorzien zijn.

In deze versie schrijf je enkel deel 3, 4, 5, 6, 8 en 10 zelf. Deel 1, 2, 7, 9 en 11 zijn reeds voorzien in het startproject.

De functies die je moet aanvullen staan al klaar in het Javascript-bestand. Zo verwijzen de event listeners niet naar onbestaande functies.

Tijdens dit examen maak je geen gebruik van AI. Je mag wel gebruikmaken van een zoekmachine, je eigen oefeningen, de cursus en de bestanden die je van de leerkracht krijgt.

Tip: Bekijk zeker de screencast die bij dit examen hoort.

---

# Situatie

Je werkt aan een interactief boekingsformulier voor Ryanair. Een bezoeker vult gegevens in om een vlucht te boeken. Tijdens het invullen toont de pagina automatisch een overzicht. Wanneer de bezoeker het formulier verzendt, controleert Javascript of alles correct is ingevuld. Daarna verschijnt er een foutmelding of succesmelding.

## Wat schrijf je zelf en wat is reeds geschreven?

Gebruik dit overzicht tijdens het examen. Onderdelen met “zelf te schrijven” worden door jou uitgewerkt. Onderdelen met “reeds geschreven” zitten al in het startproject. Die code mag je gebruiken en koppelen, maar je hoeft ze niet opnieuw te schrijven.

| Onderdeel | Status | Wat betekent dit voor jou? |
|---|---|---|
| init-functie en DOM-selecties | Reeds geschreven | Staat klaar in het startproject. Niet opnieuw schrijven. |
| event listeners | Reeds geschreven | Staan klaar in het startproject. De juiste functies worden automatisch uitgevoerd. |
| live overzicht | Zelf te schrijven | Je vult `updateOverzicht()` aan. |
| prijsberekening | Zelf te schrijven | Je vult `berekenPrijs()` aan. |
| submit zonder herladen | Zelf te schrijven | Je vult `verwerkBoeking(event)` aan en behoudt `preventDefault()`. |
| basisvalidatie verplichte velden | Zelf te schrijven | Je controleert de verplichte velden en voorwaarden. |
| datumcontrole heen/terug | Reeds geschreven | De datumcontrole is voorzien. Niet opnieuw schrijven. |
| leeftijdscontrole | Zelf te schrijven | Je schrijft de leeftijdsberekening en controle. |
| veldfeedback met classes | Reeds geschreven | De feedbackfuncties zijn voorzien. Je roept ze op. |
| resetknop koppelen aan bestaande resetfunctie | Reeds geschreven | De resetfunctie en koppeling zijn voorzien. Alleen testen. |

---

# Leerdoelen die aan bod komen

De onderstaande leerdoelen komen aan bod in deze examenopdracht. De opdracht focust vooral op Javascript, DOM, events, formulieren, validatie, berekeningen, testen en versiebeheer.

| Code | Leerdoel | Waar komt dit aan bod? |
|---|---|---|
| WD3_07.04.01 | De leerlingen passen principes van gestructureerd programmeren toe. | Functies, event listeners, validaties, controlestructuren, prijsberekening en leeftijdsberekening. |
| WD3_07.04.04 | De leerlingen implementeren softwaremodules op een manier die herbruikbaarheid bevordert en samenwerking vereenvoudigt. | De opdracht werkt met aparte functies zoals `updateOverzicht()`, `berekenPrijs()`, `verwerkBoeking()` en `berekenLeeftijd()`. |
| WD3_07.04.05 | De leerlingen testen en debuggen eigen implementaties om fouten te identificeren en op te lossen. | De leerlingen testen na elk deel, gebruiken de testcases en controleren de console. |
| BK3_02.01 | De leerlingen analyseren de opdracht. | De leerlingen lezen de situatie, de gegeven code, de berekeningen en de verwachte resultaten. |
| BK3_02.01.01 | De leerlingen informeren zich over de opgelegde specificaties van de opdracht. | De leerlingen volgen de opgegeven foutmeldingen, prijsregels, datums, leeftijden en voorwaarden. |
| BK3_02.01.02 | De leerlingen organiseren de eigen werkzaamheden op basis van de gegeven opdracht. | De opdracht is opgebouwd in delen en stappen die in volgorde afgewerkt en getest worden. |
| BK3_02.01.03 | De leerlingen rapporteren over de eigen werkzaamheden. | De leerlingen gebruiken duidelijke commits en commit messages in GitHub. |
| BK3_02.02 | De leerlingen passen een goed versiebeheer toe met behulp van een versiebeheersysteem. | De leerlingen dienen in via GitHub en maken meerdere commits tijdens het werken. |
| BK3_02.03 | De leerlingen ontwikkelen een gebruikersinterface. | De leerlingen maken het bestaande formulier interactief en tonen live feedback, statusmeldingen en een overzicht. |
| BK3_02.04 | De leerlingen ontwikkelen een applicatie. | De leerlingen werken een interactieve boekingsapplicatie uit met Javascript. |
| BK3_02.04.02 | De leerlingen werken de applicatie uit binnen de opgelegde standaardsoftware of het IT-platform. | De leerlingen werken verder in het opgegeven startproject met de bestaande HTML, CSS en Javascript-bestand. |
| BK3_02.04.04 | De leerlingen testen de applicatie. | De leerlingen gebruiken de testcases achteraan en controleren of foutmeldingen, succesmeldingen en berekeningen kloppen. |
| BK3_02.04.05 | De leerlingen stellen de applicatie in werking. | De leerlingen zorgen dat het formulier correct werkt in de browser en dat de laatste versie naar GitHub gepusht is. |
| BK3_02.07.03 | De leerlingen gebruiken een scriptingtaal. | De leerlingen gebruiken Javascript voor DOM-selecties, events, validatie, berekeningen en live weergave. |
| BK3_02.11 | De leerlingen ontwikkelen oplossingen voor een concreet probleem of een concrete behoefte. | De leerlingen bouwen een oplossing voor een concreet boekingsformulier met duidelijke gebruikersfeedback. |

---

# Gegeven informatie voor de berekeningen

Gebruik de onderstaande gegevens voor de prijsberekening. De waarden in de kolom “Waarde in HTML” staan ook in het startproject bij de selectievelden. Deze waarden zijn geen prijzen. Je bepaalt op basis van de gekozen waarde zelf de juiste prijs, bijvoorbeeld met een object, if-structuur of switch. Je mag de prijzen niet zelf verzinnen.

## Bestemmingen en basisprijzen

De basisprijs is de prijs per reiziger voor de gekozen bestemming, zonder tariefpakket en zonder extra opties.

| Bestemming | Waarde in HTML | Basisprijs per reiziger |
|---|---|---:|
| Dublin | Dublin | €89 |
| Londen Stansted | Londen Stansted | €74 |
| Madrid | Madrid | €112 |
| Milaan Bergamo | Milaan Bergamo | €96 |
| Marrakech | Marrakech | €168 |
| Paphos | Paphos | €152 |

## Tariefpakketten en extra kost

De extra kost van het tariefpakket wordt per reiziger bij de basisprijs geteld.

| Tariefpakket | Waarde in HTML | Extra kost per reiziger |
|---|---|---:|
| Basic | basic | €0 |
| Regular | regular | €28 |
| Plus | plus | €57 |

## Extra opties

Extra opties worden per reiziger aangerekend. Tel ze alleen mee wanneer de checkbox aangevinkt is.

| Optie | Veld | Prijs per reiziger |
|---|---|---:|
| Extra ruimbagage | luggage | €32 |
| Reisverzekering | insurance | €21 |

## Formule voor de richtprijs

```txt
prijsPerReiziger = basisprijsBestemming + extraKostTariefpakket + extraBagage + reisverzekering

totaalprijs = prijsPerReiziger * aantalReizigers
```

## Voorbeeldberekening

Een bezoeker kiest Madrid, Regular, 2 reizigers, extra ruimbagage en geen reisverzekering.

```txt
prijsPerReiziger = 112 + 28 + 32 + 0 = 172

totaalprijs = 172 * 2 = 344
```

De richtprijs die in het overzicht verschijnt is dus €344,00.

## Belangrijk voor de leerlingen

- De prijs moet live aangepast worden wanneer de gebruiker een bestemming, tariefpakket, optie of aantal reizigers wijzigt.
- Als er nog geen bestemming gekozen is, toon je €0,00.
- Gebruik `Number()` of `parseInt()` om tekstwaarden om te zetten naar getallen, bijvoorbeeld bij het aantal reizigers of bij prijzen die je uit data haalt.
- Gebruik `.checked` om te controleren of een checkbox aangevinkt is.
- Gebruik `toLocaleString()` of een andere duidelijke werkwijze om de prijs als eurobedrag te tonen.

## Indienen

Je dient je examen in via je GitHub-repository. De versie die op GitHub staat op het einde van het examen, is de versie die beoordeeld wordt.

- Je maakt meerdere commits tijdens het werken.
- Je commit messages zijn duidelijk en zinvol.
- Je laatste versie is gepusht naar je GitHub-repository.

---

# Opdracht

Werk enkel de stappen met “Status: zelf te schrijven” uit. Deel 1, 2, 7, 9 en 11 zijn reeds voorzien in het startproject. Test na elk deel of je code nog werkt. Schrijf geen code opnieuw die in het startproject al volledig uitgewerkt is.

## Deel 1: voorbereiding in Javascript

### Stap 1.1: werk in de juiste file

**Status:** reeds geschreven in het startproject. Je gebruikt deze code, maar je schrijft dit onderdeel niet opnieuw.

**Wat moet je doen?**

Open het Javascript-bestand van het project.

Lees de commentaarregels zodat je weet welke functies je moet aanvullen.

Schrijf voor dit deel geen nieuwe code. De juiste file en structuur zijn reeds voorzien.

**Verwacht resultaat**

Je vindt de juiste plaats waar je code moet aanvullen.

De bestaande layout blijft behouden.

Er staan geen foutmeldingen in de console.

### Stap 1.2: init-functie gebruiken

**Status:** reeds geschreven in het startproject. Je gebruikt deze code, maar je schrijft dit onderdeel niet opnieuw.

**Wat moet je doen?**

De functie `init()` is reeds gemaakt.

`document.addEventListener("DOMContentLoaded", init);` staat reeds in het startproject.

Je past dit onderdeel niet aan.

**Verwacht resultaat**

De functie `init()` bestaat al.

De functie wordt automatisch uitgevoerd wanneer de pagina geladen is.

Er staan geen foutmeldingen in de console.

### Stap 1.3: DOM-elementen gebruiken

**Status:** reeds geschreven in het startproject. Je gebruikt deze code, maar je schrijft dit onderdeel niet opnieuw.

**Wat moet je doen?**

De DOM-selecties zijn reeds voorzien in het startproject.

Je schrijft de DOM-selecties niet opnieuw.

**Verwacht resultaat**

Alle nodige HTML-elementen zijn beschikbaar in Javascript.

Er staan geen foutmeldingen in de console.

---

## Deel 2: event listeners koppelen

### Stap 2.1: formulierkoppeling gebruiken

**Status:** reeds geschreven in het startproject. Je gebruikt deze code, maar je schrijft dit onderdeel niet opnieuw.

**Wat moet je doen?**

De submit event listener is reeds gekoppeld aan het formulier.

Bij verzenden wordt `verwerkBoeking(event)` automatisch uitgevoerd.

**Verwacht resultaat**

Het formulier reageert op de verzendknop.

De functie `verwerkBoeking(event)` wordt uitgevoerd.

### Stap 2.2: live-overzichtkoppeling gebruiken

**Status:** reeds geschreven in het startproject. Je gebruikt deze code, maar je schrijft dit onderdeel niet opnieuw.

**Wat moet je doen?**

De input- en change-events zijn reeds gekoppeld.

Bij wijzigingen wordt `updateOverzicht()` automatisch uitgevoerd.

**Verwacht resultaat**

Het overzicht verandert automatisch.

Er staan geen foutmeldingen in de console.

### Stap 2.3: plus- en minknop gebruiken

**Status:** reeds geschreven in het startproject. Je gebruikt deze code, maar je schrijft dit onderdeel niet opnieuw.

**Wat moet je doen?**

De functie en de koppeling van de plus- en minknop zijn voorzien.

Controleer alleen tijdens het testen of het aantal reizigers correct wijzigt.

**Verwacht resultaat**

De plusknop verhoogt het aantal reizigers.

De minknop verlaagt het aantal reizigers.

Het aantal reizigers blijft tussen 1 en 6.

### Stap 2.4: resetknop gebruiken

**Status:** reeds geschreven in het startproject. Je gebruikt deze code, maar je schrijft dit onderdeel niet opnieuw.

**Wat moet je doen?**

De resetfunctie is reeds geschreven.

De resetknop is reeds gekoppeld aan de bestaande resetfunctie.

Je schrijft dit onderdeel niet opnieuw.

**Verwacht resultaat**

De resetknop reageert wanneer de gebruiker erop klikt.

Foutmeldingen en succesmeldingen verdwijnen.

Het overzicht wordt opnieuw ingesteld.

---

## Deel 3: live overzicht tonen

### Stap 3.1: vul de functie updateOverzicht() aan

**Status:** zelf te schrijven.

**Wat moet je doen?**

De functie `updateOverzicht()` staat al klaar in het startproject.

Vul de functie aan zodat het overzicht correct wordt bijgewerkt.

Je hoeft de event listeners niet zelf te koppelen.

**Verwacht resultaat**

De functie bevat jouw eigen code.

Het overzicht wordt op de juiste momenten bijgewerkt.

### Stap 3.2: toon route, titel en datums

**Status:** zelf te schrijven.

**Wat moet je doen?**

Toon de gekozen vertrekluchthaven en bestemming.

Als er nog geen vertrekluchthaven of bestemming gekozen is, toon je: Kies een luchthaven en bestemming.

Toon de heendatum en terugdatum. Als een datum nog niet gekozen is, toon je: Nog niet gekozen.

Pas ook de titel van het overzicht aan. Bijvoorbeeld: Vlucht naar Madrid.

**Verwacht resultaat**

De route verschijnt correct.

Lege keuzes worden duidelijk weergegeven.

De titel van het overzicht past zich aan.

### Stap 3.3: toon aantal reizigers en richtprijs

**Status:** zelf te schrijven.

**Wat moet je doen?**

Toon het aantal reizigers in het overzicht.

Gebruik enkelvoud bij 1 reiziger en meervoud bij meerdere reizigers.

Toon de richtprijs die uit `berekenPrijs()` komt.

**Verwacht resultaat**

Het aantal reizigers klopt.

De prijs wordt live aangepast.

De tekst is duidelijk voor de gebruiker.

---

## Deel 4: prijsberekening

### Stap 4.1: vul de functie berekenPrijs() aan

**Status:** zelf te schrijven.

**Wat moet je doen?**

De functie `berekenPrijs()` staat al klaar in het startproject.

Vul de functie aan zodat ze de richtprijs van de boeking berekent.

Gebruik de tabellen bij “Gegeven informatie voor de berekeningen”.

**Verwacht resultaat**

De functie bevat jouw eigen code.

De functie geeft een prijs terug.

### Stap 4.2: gebruik bestemming, tariefpakket en opties

**Status:** zelf te schrijven.

**Wat moet je doen?**

Bepaal de basisprijs op basis van de gekozen bestemming.

Bepaal de extra kost op basis van het gekozen tariefpakket.

Tel extra ruimbagage en reisverzekering alleen mee wanneer de checkbox aangevinkt is.

Vermenigvuldig de prijs per reiziger met het aantal reizigers.

**Verwacht resultaat**

De prijs verandert wanneer de bestemming verandert.

De prijs verandert wanneer het tariefpakket verandert.

De prijs verandert wanneer extra opties aangevinkt of uitgevinkt worden.

De totaalprijs houdt rekening met het aantal reizigers.

### Stap 4.3: toon de prijs als eurobedrag

**Status:** zelf te schrijven.

**Wat moet je doen?**

Toon de prijs duidelijk in euro.

Als er nog geen bestemming gekozen is, toon je €0,00.

Gebruik `toLocaleString()` of een andere duidelijke werkwijze.

**Verwacht resultaat**

De richtprijs is duidelijk leesbaar.

Een lege bestemming geeft prijs €0,00.

---

## Deel 5: formulier verzenden

### Stap 5.1: vul de functie verwerkBoeking(event) aan

**Status:** zelf te schrijven.

**Wat moet je doen?**

De functie `verwerkBoeking(event)` staat al klaar in het startproject.

`event.preventDefault()` staat al in deze functie of moet zeker blijven staan.

Vul de functie aan zodat de validaties uitgevoerd worden.

Voorbeeldstructuur in het startproject:

```js
function verwerkBoeking(event) {
    event.preventDefault();

    // Jouw code komt hier.
}
```

**Verwacht resultaat**

De functie bevat jouw eigen verwerking.

De pagina blijft staan na het verzenden.

De controle gebeurt met Javascript.

### Stap 5.2: lees alle waarden uit

**Status:** zelf te schrijven.

**Wat moet je doen?**

Lees de waarden uit van vertrekluchthaven, bestemming, heendatum, terugdatum, aantal reizigers, tariefpakket, voornaam, achternaam, geboortedatum, e-mailadres, extra bagage, reisverzekering en voorwaarden.

Gebruik `.checked` voor checkboxen.

Gebruik `trim()` voor tekstvelden waar spaties niet mogen meetellen.

**Verwacht resultaat**

Alle waarden worden correct uitgelezen.

Checkboxen worden correct gecontroleerd.

---

## Deel 6: basisvalidatie

### Stap 6.1: controleer verplichte selecties

**Status:** zelf te schrijven.

**Wat moet je doen?**

Controleer of er een vertrekluchthaven gekozen is. Foutmelding: Kies een vertrekluchthaven.

Controleer of er een bestemming gekozen is. Foutmelding: Kies een bestemming.

Gebruik de bestaande feedbackfuncties uit het startproject.

**Verwacht resultaat**

De standaardoptie wordt niet aanvaard.

De juiste foutmelding verschijnt bij het juiste veld.

### Stap 6.2: controleer aantal reizigers

**Status:** zelf te schrijven.

**Wat moet je doen?**

Een geldig aantal reizigers is een getal van minstens 1 en maximaal 6.

Als het aantal niet geldig is, toon je: Kies minstens 1 en maximaal 6 reizigers.

Gebruik `Number()` om de waarde als getal te controleren.

**Verwacht resultaat**

Een leeg aantal wordt geweigerd.

Een aantal kleiner dan 1 wordt geweigerd.

Een aantal groter dan 6 wordt geweigerd.

Een geldig aantal wordt aanvaard.

### Stap 6.3: controleer voornaam en achternaam

**Status:** zelf te schrijven.

**Wat moet je doen?**

Een naam is geldig als de naam niet leeg is en minstens 2 letters bevat.

Een veld met enkel spaties telt niet als geldige naam.

Foutmelding voornaam: Voornaam moet minstens 2 letters bevatten.

Foutmelding achternaam: Achternaam moet minstens 2 letters bevatten.

Tip voor de aanpak:

```js
let formulierIsGeldig = true;

// Zet formulierIsGeldig op false zodra een controle fout is.
```

**Verwacht resultaat**

Een lege naam wordt geweigerd.

Een naam met 1 letter wordt geweigerd.

Spaties worden niet als geldige invoer aanvaard.

### Stap 6.4: controleer e-mailadres en voorwaarden

**Status:** zelf te schrijven.

**Wat moet je doen?**

Een e-mailadres is verplicht en moet een @ en een punt bevatten.

Foutmelding leeg e-mailadres: E-mailadres is verplicht.

Foutmelding ongeldig e-mailadres: Vul een geldig e-mailadres in.

De gebruiker moet akkoord gaan met de voorwaarden. Foutmelding: Je moet akkoord gaan met de voorwaarden.

**Verwacht resultaat**

Een leeg of ongeldig e-mailadres wordt geweigerd.

Een formulier zonder aangeduide voorwaarden wordt geweigerd.

Geldige invoer wordt aanvaard.

---

## Deel 7: datums controleren

### Stap 7.1: gebruik de bestaande datumcontrole

**Status:** reeds geschreven in het startproject. Je gebruikt deze code, maar je schrijft dit onderdeel niet opnieuw.

**Wat moet je doen?**

De controle voor heendatum en terugdatum is reeds geschreven in het startproject.

De startcode bevat de nodige functies voor de datumcontrole.

Je schrijft de datumcontrole dus niet opnieuw.

**Verwacht resultaat**

Een lege heendatum wordt geweigerd.

Een heendatum van vandaag of vroeger wordt geweigerd.

Een lege terugdatum wordt geweigerd.

Een terugdatum voor de heendatum wordt geweigerd. Een terugdatum op dezelfde dag als de heendatum is toegestaan.

---

## Deel 8: leeftijd controleren

### Stap 8.1: vul de functie berekenLeeftijd(geboortedatum) aan

**Status:** zelf te schrijven.

**Wat moet je doen?**

De functie `berekenLeeftijd(geboortedatum)` staat al klaar in het startproject.

Vul deze functie aan.

Bereken de leeftijd op basis van jaar, maand en dag.

Je mag dus niet enkel het huidige jaar min het geboortejaar doen.

**Verwacht resultaat**

De functie bevat jouw eigen code.

De leeftijd wordt correct berekend.

Er wordt rekening gehouden met de verjaardag van dit jaar.

### Stap 8.2: controleer geboortedatum en minimumleeftijd

**Status:** zelf te schrijven.

**Wat moet je doen?**

Een geboortedatum is geldig als ze ingevuld is, niet in de toekomst ligt en niet meer dan 120 jaar geleden is. Exact 120 jaar oud is geldig. Ouder dan 120 jaar is ongeldig.

De hoofdreiziger moet minstens 12 jaar oud zijn. Exact 12 jaar oud is geldig.

Gebruik de foutmeldingen: Vul je geboortedatum in. / Vul een realistische geboortedatum in. / De hoofdreiziger moet minstens 12 jaar oud zijn.

**Verwacht resultaat**

Een lege geboortedatum wordt geweigerd.

Een geboortedatum in de toekomst wordt geweigerd.

Een geboortedatum van meer dan 120 jaar geleden wordt geweigerd. Exact 120 jaar oud is geldig.

Een hoofdreiziger jonger dan 12 jaar wordt geweigerd. Exact 12 jaar oud is geldig.

---

## Deel 9: veldfeedback gebruiken

### Stap 9.1: gebruik de bestaande feedbackfuncties

**Status:** reeds geschreven in het startproject. Je gebruikt deze code, maar je schrijft dit onderdeel niet opnieuw.

**Wat moet je doen?**

De functies om foutmeldingen en succesmeldingen te tonen zijn reeds geschreven.

Gebruik deze functies bij je eigen validaties.

Bij een fout moeten de juiste classes verschijnen. Bij succes moeten oude foutmeldingen verdwijnen.

Voorbeeld van het gebruik:

```js
toonVeldFout(veld, "Foutmelding");
toonVeldSucces(veld, "Succesmelding");
```

**Verwacht resultaat**

Foutmeldingen verschijnen bij het juiste veld.

Succesmeldingen verschijnen bij geldige invoer.

De classes `error`, `success`, `error-message` en `success-message` worden correct gebruikt.

---

## Deel 10: eindmelding tonen

### Stap 10.1: toon een algemene foutmelding

**Status:** zelf te schrijven.

**Wat moet je doen?**

Wanneer het formulier verzonden wordt en er fouten zijn, toon je in `#formMessage`: Controleer de velden met een foutmelding.

Zet in `#bookingStatus`: De boeking is nog niet klaar. Verbeter eerst de foutmeldingen.

Gebruik de bestaande classes voor foutweergave.

**Verwacht resultaat**

Er verschijnt een duidelijke foutmelding als het formulier niet geldig is.

De status van de boeking wordt aangepast.

### Stap 10.2: toon een algemene succesmelding

**Status:** zelf te schrijven.

**Wat moet je doen?**

Wanneer alles correct is ingevuld, toon je een duidelijke succesmelding.

Voorbeeld: De boeking voor Robin Hennebel naar Madrid is correct ingevuld.

Zet in `#bookingStatus`: Alles is ingevuld. Je kan nu doorgaan naar betaling.

Gebruik de bestaande classes voor succesweergave.

**Verwacht resultaat**

Er verschijnt een duidelijke succesmelding als het formulier geldig is.

De status van de boeking wordt aangepast.

---

## Deel 11: resetknop controleren

### Stap 11.1: controleer de bestaande resetfunctie

**Status:** reeds geschreven in het startproject. Je gebruikt deze code, maar je schrijft dit onderdeel niet opnieuw.

**Wat moet je doen?**

De resetfunctie is reeds geschreven in het startproject en werd bij de event listeners gekoppeld.

Je schrijft dit onderdeel niet opnieuw.

Controleer tijdens het testen dat het overzicht en de meldingen opnieuw correct staan na reset.

**Verwacht resultaat**

De resetknop werkt.

Foutmeldingen en succesmeldingen verdwijnen.

Het overzicht toont opnieuw de standaardinformatie.

---

# Puntenverdeling

| Onderdeel | Punten |
|---|---:|
| Live overzicht correct bijwerken | 18 |
| Prijsberekening correct uitwerken | 20 |
| Formulier verwerken zonder herladen | 6 |
| Waarden correct uitlezen | 6 |
| Basisvalidatie verplichte velden | 22 |
| Leeftijd correct berekenen en controleren | 12 |
| Bestaande veldfeedback correct gebruiken | 5 |
| Algemene foutmelding en succesmelding tonen | 8 |
| Codekwaliteit: duidelijke namen, leesbare structuur, geen overbodige code | 5 |
| GitHub: meerdere commits tijdens het werken | 2 |
| GitHub: duidelijke commit messages en laatste versie gepusht | 2 |
| **Totaal** | **100** |

---

# Testcases

Gebruik deze testcases om je oplossing te controleren. De testcases zijn een hulpmiddel. Ze vervangen de opdracht niet.

| Nr. | Test | Invoer | Verwacht resultaat |
|---:|---|---|---|
| 1 | Lege vertrekluchthaven | Geen vertrekluchthaven kiezen | Foutmelding: Kies een vertrekluchthaven. |
| 2 | Lege bestemming | Geen bestemming kiezen | Foutmelding: Kies een bestemming. |
| 3 | Ongeldige heen-/terugdatum | Terugdatum voor de heendatum | Foutmelding bij terugdatum. |
| 4 | Aantal reizigers te laag | Aantal reizigers = 0 | Foutmelding over 1 tot 6 reizigers. |
| 5 | Aantal reizigers te hoog | Aantal reizigers = 7 | Foutmelding over 1 tot 6 reizigers. |
| 6 | Naam te kort | Voornaam A of achternaam B | Foutmelding bij het juiste naamveld. |
| 7 | Ongeldig e-mailadres | robin.example.com | Foutmelding: Vul een geldig e-mailadres in. |
| 8 | Voorwaarden niet aangevinkt | Alle velden correct, maar voorwaarden niet aangevinkt | Boeking wordt geweigerd. |
| 9 | Te jonge hoofdreiziger | Geboortedatum minder dan 12 jaar geleden | Foutmelding over minimumleeftijd. |
| 10 | Prijs zonder extra opties | Madrid, Basic, 1 reiziger | €112,00 |
| 11 | Prijs met opties | Madrid, Regular, bagage, geen verzekering, 2 reizigers | €344,00 |
| 12 | Prijs Plus met alle opties | Dublin, Plus, bagage, verzekering, 3 reizigers | (89 + 57 + 32 + 21) x 3 = €597,00 |
| 13 | Geldige boeking | Alle velden correct invullen en voorwaarden aanvinken | Succesmelding en status klaar voor betaling. |

---

# Controle voor het indienen

- [ ] Ik heb enkel de onderdelen aangepast die ik zelf moet schrijven.
- [ ] De bestaande event listeners blijven werken.
- [ ] De functies `updateOverzicht()`, `berekenPrijs()`, `verwerkBoeking()` en `berekenLeeftijd()` zijn aangevuld.
- [ ] De bestaande plus- en minknop blijven werken.
- [ ] Het live overzicht verandert automatisch.
- [ ] De bestaande datumcontrole blijft werken.
- [ ] De route, datums, reizigers en richtprijs verschijnen correct.
- [ ] De leeftijd wordt correct berekend.
- [ ] De prijsberekening gebruikt de juiste basisprijzen, tariefpakketten en opties.
- [ ] Een hoofdreiziger jonger dan 12 jaar wordt geweigerd.
- [ ] Het formulier herlaadt de pagina niet.
- [ ] De bestaande veldfeedback wordt correct gebruikt.
- [ ] Alle waarden worden correct uitgelezen.
- [ ] Foutmeldingen en succesmeldingen verschijnen correct.
- [ ] Een lege vertrekluchthaven en bestemming worden geweigerd.
- [ ] De algemene boekingsstatus wordt aangepast.
- [ ] Een fout aantal reizigers wordt geweigerd.
- [ ] De resetknop blijft werken met de bestaande resetfunctie.
- [ ] Een lege of te korte voornaam en achternaam worden geweigerd.
- [ ] De prijs wordt getoond als eurobedrag.
- [ ] Een fout e-mailadres wordt geweigerd.
- [ ] Ik heb regelmatig commits gemaakt.
- [ ] De voorwaarden moeten verplicht aangevinkt zijn.
- [ ] Mijn commit messages zijn duidelijk.
- [ ] Er staan geen foutmeldingen in de console.
- [ ] Mijn laatste versie is gepusht naar GitHub.
