'use strict';

/*
    Ryanair examen Javascript
    Startbestand

    Deel 1, 2, 7, 9 en 11 zijn reeds voorzien.
    Deel 3, 4, 5, 6, 8 en 10 worden door jou aangevuld.

    De functies die je moet aanvullen, staan al klaar:
    - updateOverzicht()
    - berekenPrijs()
    - verwerkBoeking(event)
    - berekenLeeftijd(geboortedatum)

    Belangrijk:
    - Verwijder de bestaande event listeners niet.
    - Verwijder event.preventDefault() niet uit verwerkBoeking(event).
    - Schrijf geen code opnieuw die al voorzien is.
*/

// ============================================================================
// Deel 1: voorbereiding in Javascript
// Status: reeds geschreven in het startproject
// ============================================================================

document.addEventListener('DOMContentLoaded', init);

let bookingForm;
let resetButton;
let menuButton;
let mainMenu;

let departureAirport;
let destination;
let departureDate;
let returnDate;
let travellers;
let decreaseTravellersButton;
let increaseTravellersButton;
let farePackage;
let firstName;
let lastName;
let birthDate;
let email;
let luggage;
let insurance;
let terms;

let summaryTitle;
let summaryRoute;
let summaryDepartureDate;
let summaryReturnDate;
let summaryTravellers;
let summaryPrice;
let formMessage;
let statusBox;
let bookingStatus;

function init() {
    selecteerDomElementen();
    koppelEventListeners();
    stelDatumGrenzenIn();
    updateOverzicht();
}

function selecteerDomElementen() {
    bookingForm = document.querySelector('#bookingForm');
    resetButton = document.querySelector('#resetButton');
    menuButton = document.querySelector('#menuButton');
    mainMenu = document.querySelector('#mainMenu');

    departureAirport = document.querySelector('#departureAirport');
    destination = document.querySelector('#destination');
    departureDate = document.querySelector('#departureDate');
    returnDate = document.querySelector('#returnDate');

    travellers = document.querySelector('#travellers');

    decreaseTravellersButton = document.querySelector('#decreaseTravellers');
    increaseTravellersButton = document.querySelector('#increaseTravellers');

    farePackage = document.querySelector('#farePackage');

    firstName = document.querySelector('#firstName');
    lastName = document.querySelector('#lastName');
    birthDate = document.querySelector('#birthDate');
    email = document.querySelector('#email');
    luggage = document.querySelector('#luggage');
    insurance = document.querySelector('#insurance');
    terms = document.querySelector('#terms');

    summaryTitle = document.querySelector('#summaryTitle');
    summaryRoute = document.querySelector('#summaryRoute');
    summaryDepartureDate = document.querySelector('#summaryDepartureDate');
    summaryReturnDate = document.querySelector('#summaryReturnDate');
    summaryTravellers = document.querySelector('#summaryTravellers');
    summaryPrice = document.querySelector('#summaryPrice');

    formMessage = document.querySelector('#formMessage');
    statusBox = document.querySelector('#statusBox');
    bookingStatus = document.querySelector('#bookingStatus');
}

// ============================================================================
// Deel 2: event listeners koppelen
// Status: reeds geschreven in het startproject
// ============================================================================

function koppelEventListeners() {
    bookingForm.addEventListener('submit', verwerkBoeking);
    bookingForm.addEventListener('input', updateOverzicht);
    bookingForm.addEventListener('change', updateOverzicht);

    resetButton.addEventListener('click', resetFormulier);

    menuButton.addEventListener('click', toggleMenu);

    decreaseTravellersButton.addEventListener('click', verlaagAantalReizigers);
    increaseTravellersButton.addEventListener('click', verhoogAantalReizigers);
}

function toggleMenu() {
    const menuIsOpen = mainMenu.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(menuIsOpen));
}

function verlaagAantalReizigers() {
    const huidigAantal = Number(travellers.value);

    if (huidigAantal > 1) {
        travellers.value = huidigAantal - 1;
    }

    updateOverzicht();
}

function verhoogAantalReizigers() {
    const huidigAantal = Number(travellers.value);

    if (huidigAantal < 6) {
        travellers.value = huidigAantal + 1;
    }

    updateOverzicht();
}

// ============================================================================
// Deel 3: live overzicht tonen
// Status: zelf te schrijven
// ============================================================================

function updateOverzicht() {
    /*
        TODO

        Vul deze functie aan.

        Wat moet deze functie doen?
        1. Haal de gekozen vertrekluchthaven op.
        2. Haal de gekozen bestemming op.
        3. Haal de heendatum en terugdatum op.
        4. Haal het aantal reizigers op.
        5. Toon de route in het overzicht.
           - Als vertrek of bestemming leeg is: Kies een luchthaven en bestemming.
           - Als beide ingevuld zijn: vertrek → bestemming
        6. Pas de titel van het overzicht aan.
           - Bijvoorbeeld: Vlucht naar Madrid
        7. Toon de heendatum.
           - Als er geen datum gekozen is: Nog niet gekozen
           - Als er wel een datum gekozen is: toon de datum op een duidelijke manier.
        8. Toon de terugdatum.
           - Als er geen datum gekozen is: Nog niet gekozen
           - Als er wel een datum gekozen is: toon de datum op een duidelijke manier.
        9. Toon het aantal reizigers.
           - Bij 1 reiziger gebruik je enkelvoud.
           - Bij meerdere reizigers gebruik je meervoud.
        10. Toon de richtprijs.
            - De richtprijs komt uit de prijsberekening.
            - Toon de prijs als een duidelijk eurobedrag.
    */
}

// ============================================================================
// Deel 4: prijsberekening
// Status: zelf te schrijven
// ============================================================================

function berekenPrijs() {
    /*
        TODO

        Vul deze functie aan volgens de opgave.

        Bestemmingen en basisprijzen per reiziger:
        - Dublin: 89
        - Londen Stansted: 74
        - Madrid: 112
        - Milaan Bergamo: 96
        - Marrakech: 168
        - Paphos: 152

        Tariefpakketten en extra kost per reiziger:
        - basic: 0
        - regular: 28
        - plus: 57

        Extra opties per reiziger:
        - extra bagage: 32
        - reisverzekering: 21

        Formule:
        prijs per reiziger = basisprijs bestemming + extra kost tariefpakket + extra bagage + reisverzekering
        totaalprijs = prijs per reiziger x aantal reizigers

        Belangrijk:
        - Als er nog geen bestemming gekozen is, is de prijs 0 euro.
        - Extra bagage telt alleen mee wanneer de gebruiker die optie kiest.
        - Reisverzekering telt alleen mee wanneer de gebruiker die optie kiest.
        - Het aantal reizigers moet meetellen in de totaalprijs.
        - Deze functie geeft de totaalprijs terug.
    */

    return 0;
}

// ============================================================================
// Deel 5, 6, 8 en 10: formulier verzenden, validatie, leeftijd en eindmelding
// Status: zelf te schrijven
// ============================================================================

function verwerkBoeking(event) {
    event.preventDefault();

    /*
        TODO

        Vul deze functie aan.

        Wat moet deze functie doen?

        1. Haal alle ingevulde waarden uit het formulier:
           - vertrekluchthaven
           - bestemming
           - heendatum
           - terugdatum
           - aantal reizigers
           - tariefpakket
           - voornaam
           - achternaam
           - geboortedatum
           - e-mailadres
           - extra bagage
           - reisverzekering
           - voorwaarden

        2. Controleer of het formulier geldig is.
           Zodra één controle fout is, is het formulier niet geldig.

        3. Controleer de verplichte selecties:
           - Er moet een vertrekluchthaven gekozen zijn.
           - Er moet een bestemming gekozen zijn.

        4. Controleer het aantal reizigers:
           - Het aantal reizigers moet minstens 1 zijn.
           - Het aantal reizigers mag maximaal 6 zijn.

        5. Controleer de naamvelden:
           - De voornaam is verplicht.
           - De voornaam moet minstens 2 letters bevatten.
           - De achternaam is verplicht.
           - De achternaam moet minstens 2 letters bevatten.
           - Invoer die alleen uit spaties bestaat, telt niet als geldig.

        6. Controleer het e-mailadres:
           - Het e-mailadres is verplicht.
           - Het e-mailadres moet een geldig basisformaat hebben.

        7. Controleer de voorwaarden:
           - De gebruiker moet akkoord gaan met de voorwaarden.

        8. Controleer de datums:
           - Gebruik de bestaande datumcontrole uit het startproject.
           - Je schrijft de datumcontrole zelf niet opnieuw.

        9. Controleer de geboortedatum:
           - De geboortedatum is verplicht.
           - De geboortedatum mag niet in de toekomst liggen.
           - De geboortedatum mag niet ouder zijn dan 120 jaar.
           - Exact 120 jaar oud is geldig.
           - De hoofdreiziger moet minstens 12 jaar oud zijn.
           - Exact 12 jaar oud is geldig.

        10. Toon veldfeedback:
            - Bij een fout verschijnt een foutmelding bij het juiste veld.
            - Bij geldige invoer verdwijnt de foutmelding of verschijnt succesfeedback.
            - Gebruik hiervoor de bestaande feedbackfuncties uit het startproject.

        11. Toon een algemene foutmelding wanneer het formulier niet geldig is:
            - Controleer de velden met een foutmelding.
            - De boeking is nog niet klaar. Verbeter eerst de foutmeldingen.

        12. Toon een algemene succesmelding wanneer het formulier geldig is:
            - Bijvoorbeeld: De boeking voor Robin Hennebel naar Madrid is correct ingevuld.
            - Alles is ingevuld. Je kan nu doorgaan naar betaling.
    */
}

function berekenLeeftijd(geboortedatum) {
    /*
        TODO

        Vul deze functie aan.

        Wat moet deze functie doen?
        1. Bepaal de geboortedatum.
        2. Bepaal de datum van vandaag.
        3. Bereken de leeftijd in jaren.
        4. Controleer of de verjaardag dit jaar al voorbij is.
        5. Als de verjaardag dit jaar nog niet voorbij is, moet de leeftijd aangepast worden.
        6. Geef de correcte leeftijd terug.

        Belangrijk:
        Je mag dus niet enkel het huidige jaar min het geboortejaar doen.
        Er moet rekening gehouden worden met dag, maand en jaar.
    */

    return 0;
}

// ============================================================================
// Deel 7: datums controleren
// Status: reeds geschreven in het startproject
// ============================================================================

function controleerDatums() {
    let datumsZijnGeldig = true;

    if (!controleerHeendatum()) {
        datumsZijnGeldig = false;
    }

    if (!controleerTerugdatum()) {
        datumsZijnGeldig = false;
    }

    return datumsZijnGeldig;
}

function controleerHeendatum() {
    if (!departureDate.value) {
        toonVeldFout(departureDate, 'Kies een heendatum.');
        return false;
    }

    const gekozenDatum = new Date(departureDate.value);
    const vandaag = new Date();
    vandaag.setHours(0, 0, 0, 0);

    if (gekozenDatum <= vandaag) {
        toonVeldFout(departureDate, 'De heendatum moet in de toekomst liggen.');
        return false;
    }

    toonVeldSucces(departureDate, 'Datum gekozen.');
    return true;
}

function controleerTerugdatum() {
    if (!returnDate.value) {
        toonVeldFout(returnDate, 'Kies een terugdatum.');
        return false;
    }

    if (!departureDate.value) {
        toonVeldFout(returnDate, 'Kies eerst een heendatum.');
        return false;
    }

    const heen = new Date(departureDate.value);
    const terug = new Date(returnDate.value);

    if (terug < heen) {
        toonVeldFout(returnDate, 'De terugdatum mag niet voor de heendatum liggen.');
        return false;
    }

    toonVeldSucces(returnDate, 'Datum gekozen.');
    return true;
}

function stelDatumGrenzenIn() {
    const vandaag = new Date();
    const morgen = new Date(vandaag.getFullYear(), vandaag.getMonth(), vandaag.getDate() + 1);
    const morgenAlsInputWaarde = zetDatumOmNaarInputWaarde(morgen);

    departureDate.setAttribute('min', morgenAlsInputWaarde);
    returnDate.setAttribute('min', morgenAlsInputWaarde);
}

// ============================================================================
// Deel 9: veldfeedback gebruiken
// Status: reeds geschreven in het startproject
// ============================================================================

function toonVeldFout(veld, boodschap) {
    const wrapper = veld.closest('.form-group');
    const message = document.querySelector(`#${veld.id}Message`);

    wrapper.classList.remove('has-success', 'success');
    wrapper.classList.add('has-error', 'error');

    if (message) {
        message.textContent = boodschap;
        message.classList.remove('success-message');
        message.classList.add('error-message');
    }
}

function toonVeldSucces(veld, boodschap) {
    const wrapper = veld.closest('.form-group');
    const message = document.querySelector(`#${veld.id}Message`);

    wrapper.classList.remove('has-error', 'error');
    wrapper.classList.add('has-success', 'success');

    if (message) {
        message.textContent = boodschap;
        message.classList.remove('error-message');
        message.classList.add('success-message');
    }
}

function wisVeldFeedback(veld) {
    const wrapper = veld.closest('.form-group');
    const message = document.querySelector(`#${veld.id}Message`);

    wrapper.classList.remove('has-error', 'has-success', 'error', 'success');

    if (message) {
        message.textContent = '';
        message.classList.remove('error-message', 'success-message');
    }
}

function wisAlleVeldfeedback() {
    const velden = bookingForm.querySelectorAll('input, select');

    velden.forEach((veld) => {
        wisVeldFeedback(veld);
    });

    const termsMessage = document.querySelector('#termsMessage');

    if (termsMessage) {
        termsMessage.textContent = '';
        termsMessage.classList.remove('error-message', 'success-message');
    }
}

// ============================================================================
// Deel 11: resetknop controleren
// Status: reeds geschreven in het startproject
// ============================================================================

function resetFormulier() {
    setTimeout(() => {
        wisAlleVeldfeedback();
        wisAlgemeneMeldingen();
        updateOverzicht();
    }, 0);
}

function wisAlgemeneMeldingen() {
    formMessage.textContent = '';
    formMessage.classList.remove('error-message', 'success-message');

    statusBox.classList.remove('has-error', 'is-ready');

    bookingStatus.textContent = 'Vul het formulier in om je boeking te controleren.';
}

// ============================================================================
// Hulpfuncties
// Status: reeds geschreven in het startproject
// ============================================================================

function formatteerDatum(datumWaarde) {
    const datum = new Date(datumWaarde);

    return datum.toLocaleDateString('nl-BE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

function formatteerPrijs(prijs) {
    return prijs.toLocaleString('nl-BE', {
        style: 'currency',
        currency: 'EUR'
    });
}

function zetDatumOmNaarInputWaarde(datum) {
    const jaar = datum.getFullYear();
    const maand = String(datum.getMonth() + 1).padStart(2, '0');
    const dag = String(datum.getDate()).padStart(2, '0');

    return `${jaar}-${maand}-${dag}`;
}