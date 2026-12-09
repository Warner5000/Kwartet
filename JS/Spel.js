// p5.js laadt de afbeeldingen voordat het spel wordt gestart.
function preload() {
  Background = loadImage("images/backgrounds/background-castle.png");
  SpelschermAchtergrond = loadImage("images/backgrounds/background-supermarkt.png");
  KwartetSpritesheet = loadImage("images/Spritesheet kaartjes/photo-grid-4x6.png");
}

// Maak het canvas en toon eerst het startscherm.
function setup() {
  canvas = createCanvas(windowWidth, windowHeight);
  scherm = new Voorscherm();
}

// p5.js roept draw steeds opnieuw aan om het huidige scherm te tekenen.
function draw() {
  scherm.toon();
}

// Stuur een muisklik door naar het scherm dat op dat moment actief is.
function mousePressed() {
  scherm.muisGeklikt(mouseX, mouseY);
}

// Geef gewone toetsaanslagen door, bijvoorbeeld voor de spelersnamen.
function keyTyped() {
  scherm.verwerkToets(key);
  return false;
}

// Verwerk Backspace apart, zodat een speler zijn naam kan aanpassen.
function keyPressed() {
  if (keyCode === BACKSPACE) {
    scherm.verwijderLaatsteLetter();
    return false;
  }
}

// Beheert de kaarten, beurten, spelregels en schermen van een volledige ronde.
class KwartetSpel {
  constructor(namen) {
    // Maak maximaal vier spelers en initialiseer de toestand van de beurt.
    this.spelers = namen.slice(0, 4).map((naam, index) => new Speler(naam || `Speler ${index + 1}`));
    this.huidigeSpeler = 0;
    this.geselecteerdeKaart = null;
    this.geselecteerdeSpeler = null;
    this.bericht = "Kies een kaart uit je hand.";
    this.fase = "spelen";
    this.kaartVraagResultaat = null;
    this.spelAfgelopen = false;
    this.wisselScherm = new WisselScherm();
    this.eindScherm = new EindScherm();

    // Maak de kaarten, schud ze en deel de startkaarten uit.
    this.kaarten = this.maakKaarten();
    this.schudKaarten();
    this.pot = this.kaartPot();
  }

  // Maak vier kaarten voor elke categorie; de rij en kolom verwijzen naar het spritesheet.
  maakKaarten() {
    const categorieen = [
      ["Bakkerij", ["Brood", "Croissant", "Beschuit", "Krentenbol"]],
      ["Fruit", ["Appel", "Aardbei", "Banaan", "Sinaasappel"]],
      ["Zuivel", ["Melk", "Kaas", "Yoghurt", "Boter"]],
      ["Dranken", ["Koffie", "thee", "Koffie (bonen)", "water"]],
      ["Groente", ["tomaat", "wortel", "komkommer", "paprika"]],
      ["Snacks", ["Chocolade", "snoepjes", "koekjes", "ijs"]]
    ];

    const kaarten = [];
    for (let rij = 0; rij < categorieen.length; rij++) {
      const categorie = categorieen[rij][0];
      for (let kolom = 0; kolom < 4; kolom++) {
        kaarten.push(new KwartetKaart(categorie, categorieen[rij][1][kolom], kolom, rij));
      }
    }
    return kaarten;
  }

  // Schud de stapel met het Fisher-Yates-algoritme.
  schudKaarten() {
    for (let i = this.kaarten.length - 1; i > 0; i--) {
      const willekeurigeIndex = Math.floor(Math.random() * (i + 1));
      [this.kaarten[i], this.kaarten[willekeurigeIndex]] =
        [this.kaarten[willekeurigeIndex], this.kaarten[i]];
    }
  }

  // Geef iedere speler vier kaarten en bewaar de rest als trekstapel.
  kaartPot() {
    for (let i = 0; i < 16; i++) {
      this.spelers[i % this.spelers.length].pakKaart(this.kaarten[i]);
    }

    for (const speler of this.spelers) {
      speler.controleerKwartetten();
    }
    return this.kaarten.slice(16);
  }

  // Kies welk spelbeeld getoond wordt: normaal spel, wisselscherm of eindscherm.
  toon() {
    image(SpelschermAchtergrond, 0, 0, width, height);

    if (this.spelAfgelopen) {
      this.eindScherm.toon(this.spelers);
      return;
    }

    if (this.fase !== "spelen") {
      this.wisselScherm.toon(
        this.fase,
        this.kaartVraagResultaat,
        this.spelers[this.huidigeSpeler]
      );
      return;
    }

    this.toonSpelers();
    this.toonHand();
    this.toonBericht();
  }

  // Teken de spelerslijst, met hun handgrootte en behaalde kwartetten.
  toonSpelers() {
    const panelBreedte = Math.min(300, Math.max(230, width * 0.22));
    const x = width - panelBreedte - 24;
    fill("#ffffff");
    rect(x, 24, panelBreedte, Math.min(430, height - 48), 15);

    fill(0);
    textAlign(CENTER, TOP);
    textSize(22);
    text("Spelers", x, 38, panelBreedte, 35);

    const rijHoogte = 74;
    for (let i = 0; i < this.spelers.length; i++) {
      const speler = this.spelers[i];
      const y = 82 + i * rijHoogte;

      if (i === this.huidigeSpeler) {
        fill("#ffc107");
      } else if (i === this.geselecteerdeSpeler) {
        fill("#8bc34a");
      } else {
        fill("#dddddd");
      }
      rect(x + 12, y, panelBreedte - 24, 62, 10);

      fill(0);
      textAlign(LEFT, CENTER);
      textSize(17);
      text(speler.naam, x + 24, y + 8, panelBreedte - 150, 24);
      textSize(14);
      textAlign(RIGHT, CENTER);
      text(`${speler.kaarten.length} kaarten`, x + panelBreedte - 120, y + 8, 96, 24);
      text(`${speler.kwartetten.length} kwartetten`, x + panelBreedte - 120, y + 32, 96, 24);
    }

    fill(0);
    textAlign(CENTER, CENTER);
    textSize(15);
    text(`Trekstapel: ${this.pot.length}`, x + 12, 385, panelBreedte - 24, 35);
  }

  // Teken de kaarten van de huidige speler en markeer een geselecteerde kaart.
  toonHand() {
    const speler = this.spelers[this.huidigeSpeler];
    const panelBreedte = Math.min(300, Math.max(230, width * 0.22));
    const panelRechts = panelBreedte + 48;
    const handBreedte = width - panelRechts - 24;
    const handHoogte = height - 48;
    const startX = 24;
    const startY = 128;
    const marge = 10;
    const kaartBreedte = Math.min(180, (handBreedte - 48 - marge * 4) / 5);
    const kaartHoogte = kaartBreedte * 400 / 337;

    fill("#ffffff");
    rect(startX, 24, handBreedte, handHoogte, 15);

    fill(0);
    textAlign(LEFT, TOP);
    textSize(24);
    text(`Hand van ${speler.naam}`, 44, 42);
    textSize(15);
    text("Klik op een kaart en daarna op een andere speler.", 44, 78);

    const aantalPerRij = Math.max(1, Math.floor((handBreedte - 40 + marge) / (kaartBreedte + marge)));
    for (let i = 0; i < speler.kaarten.length; i++) {
      const rij = Math.floor(i / aantalPerRij);
      const kolom = i % aantalPerRij;
      const x = startX + 20 + kolom * (kaartBreedte + marge);
      const y = startY + rij * (kaartHoogte + marge);

      if (y + kaartHoogte > height - 45) {
        continue;
      }

      if (speler.kaarten[i] === this.geselecteerdeKaart) {
        stroke("#ffc107");
        strokeWeight(6);
      } else {
        noStroke();
      }
      speler.kaarten[i].teken(x, y, kaartBreedte, kaartHoogte);
      noStroke();
    }
  }

  // Toon de korte instructie of terugkoppeling onder de kaarten.
  toonBericht() {
    const panelBreedte = Math.min(300, Math.max(230, width * 0.22));
    const berichtBreedte = width - panelBreedte - 72;
    fill(0);
    textAlign(CENTER, BOTTOM);
    textSize(17);
    text(this.bericht, 24, height - 38, berichtBreedte, 26);
  }

  // Verwerk klikken op kaarten, spelers en de knoppen van de tussenstappen.
  muisGeklikt(x, y) {
    if (this.spelAfgelopen) {
      if (this.eindScherm.opnieuwSpelenGeklikt(x, y)) {
        scherm = new Voorscherm();
        return;
      }
      return;
    }

    // Na het resultaat gaat de beurt naar de volgende speler, maar diens hand
    // blijft verborgen tot die speler de overdracht zelf bevestigt.
    if (this.fase === "resultaat") {
      if (this.wisselScherm.knopGeklikt(x, y)) {
        this.huidigeSpeler = (this.huidigeSpeler + 1) % this.spelers.length;
        this.fase = "pas";
      }
      return;
    }

    // Toon na de overdracht pas de hand van de volgende speler.
    if (this.fase === "pas") {
      if (this.wisselScherm.knopGeklikt(x, y)) {
        this.fase = "spelen";
        this.bericht = "Kies een kaart uit je hand.";
      }
      return;
    }

    const speler = this.spelers[this.huidigeSpeler];
    const panelBreedte = Math.min(300, Math.max(230, width * 0.22));
    const handBreedte = width - panelBreedte - 72;
    const startX = 24;
    const startY = 128;
    const marge = 10;
    const kaartBreedte = Math.min(180, (handBreedte - 24 - marge * 4) / 5);
    const kaartHoogte = kaartBreedte * 400 / 337;
    const aantalPerRij = Math.max(1, Math.floor((handBreedte - 16 + marge) / (kaartBreedte + marge)));

    // Zoek welke kaart uit de hand is aangeklikt en onthoud die keuze.
    for (let i = 0; i < speler.kaarten.length; i++) {
      const rij = Math.floor(i / aantalPerRij);
      const kolom = i % aantalPerRij;
      const kaartX = startX + 20 + kolom * (kaartBreedte + marge);
      const kaartY = startY + rij * (kaartHoogte + marge);

      if (
        x >= kaartX && x <= kaartX + kaartBreedte &&
        y >= kaartY && y <= kaartY + kaartHoogte &&
        kaartY + kaartHoogte <= height - 45
      ) {
        this.geselecteerdeKaart = speler.kaarten[i];
        this.geselecteerdeSpeler = null;
        this.bericht = `Kies een speler om ${this.geselecteerdeKaart.naam} te vragen.`;
        return;
      }
    }

    if (!this.geselecteerdeKaart) {
      return;
    }

    // Een tweede klik op een andere speler voert de kaartvraag uit.
    const spelersX = width - panelBreedte - 24;
    for (let i = 0; i < this.spelers.length; i++) {
      if (i === this.huidigeSpeler) {
        continue;
      }

      const spelersY = 82 + i * 74;
      if (
        x >= spelersX + 12 && x <= spelersX + panelBreedte - 12 &&
        y >= spelersY && y <= spelersY + 62
      ) {
        this.geselecteerdeSpeler = i;
        this.vraagKaart();
        return;
      }
    }
  }

  // Geef een gevonden kaart aan de vrager of laat die een kaart trekken.
  vraagKaart() {
    const vragendeSpeler = this.spelers[this.huidigeSpeler];
    const gevraagdeSpeler = this.spelers[this.geselecteerdeSpeler];
    const kaart = this.geselecteerdeKaart;
    this.kaartVraagResultaat = new KaartVraagResultaat(
      vragendeSpeler,
      gevraagdeSpeler,
      kaart,
      this.pot
    );

    // Bij een juiste vraag blijft dezelfde speler aan de beurt.
    if (this.kaartVraagResultaat.kaartGevonden) {
      if (this.controleerEinde()) {
        return;
      }

      this.geselecteerdeKaart = null;
      this.geselecteerdeSpeler = null;
      this.bericht = `${gevraagdeSpeler.naam} had ${kaart.naam}. Je mag opnieuw vragen.`;
      return;
    }

    // Bij een verkeerde vraag wordt de getrokken kaart eerst getoond,
    // voordat de beurt wordt overgedragen.
    this.geselecteerdeKaart = null;
    this.geselecteerdeSpeler = null;
    this.controleerEinde();
    if (!this.spelAfgelopen) {
      this.fase = "resultaat";
    }
  }

  // Beëindig het spel zodra alle kwartetten compleet zijn of er geen kaarten over zijn.
  controleerEinde() {
    const totaalKwartetten = this.spelers.reduce(
      (totaal, speler) => totaal + speler.kwartetten.length,
      0
    );

    if (totaalKwartetten === 6 || (this.pot.length === 0 &&
      this.spelers.every((speler) => speler.kaarten.length === 0))) {
      this.spelAfgelopen = true;
      this.geselecteerdeKaart = null;
      this.geselecteerdeSpeler = null;
      return true;
    }
    return false;
  }

  // Dit spel gebruikt geen toetsen tijdens de speelbeurt.
  verwerkToets() {}

  // Dit spel gebruikt geen tekstinvoer tijdens de speelbeurt.
  verwijderLaatsteLetter() {}
}
