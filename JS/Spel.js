function preload() {
  Background = loadImage("images/backgrounds/background-castle.png");
  SpelschermAchtergrond = loadImage("images/backgrounds/background-supermarkt.png");
  KwartetSpritesheet = loadImage("images/Spritesheet kaartjes/photo-grid-4x6.png");
}

function setup() {
  canvas = createCanvas(windowWidth, windowHeight);
  scherm = new Voorscherm();
}

function draw() {
  //checkt welke scherm actief
  scherm.toon();
}

// Stuur een muisklik door naar het scherm dat op dat moment actief is.
function mousePressed() {
  scherm.muisGeklikt(mouseX, mouseY);
}

function keyTyped() {
  scherm.verwerkToets(key);
  return false;
}

function keyPressed() {
  if (keyCode === BACKSPACE) {
    scherm.verwijderLaatsteLetter();
    return false;
  }
}

// Beheert de kaarten, beurten, spelregels en schermen van een volledige ronde.
class KwartetSpel {
  constructor(namen) {
    //maak 4 nieuwe spelers aan
    this.spelers = [
      new Speler(namen[0] || "Speler 1"),
      new Speler(namen[1] || "Speler 2"),
      new Speler(namen[2] || "Speler 3"),
      new Speler(namen[3] || "Speler 4")
    ];
    this.huidigeSpeler = 0;
    this.geselecteerdeKaart = null;
    this.gevraagdeKaart = null;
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

  //maakt een array categorieen aan, en in die array zit een array van 4 kaarten.
  maakKaarten() {

    const categorieen = [
      ["Bakkerij", ["Brood", "Croissant", "Krentenbol", "Beschuit"]],
      ["Fruit", ["Sinaasappel", "Aardbei", "Appel", "Banaan"]],
      ["Zuivel", ["Melk", "Yoghurt", "Boter", "Kaas"]],
      ["Dranken", ["Thee", "Water", "Koffie", "Sinaasappelsap"]],
      ["Groente", ["Tomaat", "Wortel", "Komkommer", "Paprika"]],
      ["Snacks", ["Koekjes", "Snoepjes", "Chocolade", "IJs"]]
    ];

    // je wilt een volledige lijst van 24 kaarten
    const kaarten = [];
    for (let rij = 0; rij < categorieen.length; rij++) {
      const categorie = categorieen[rij][0];
      //elke rij, nu elke kolom
      for (let kolom = 0; kolom < 4; kolom++) {
        kaarten.push(new KwartetKaart(categorie, categorieen[rij][1][kolom], kolom, rij));
      }
    }
    return kaarten;
    //resultaat Array van alle kaartjes.
  }

  schudKaarten() {
    this.kaarten.sort(() => Math.random() - 0.5);
  }

  // Geef iedere speler vier kaarten en bewaar de rest als trekstapel.
  kaartPot() {
    let spelerIndex = 0;

    for (let i = 0; i < 16; i++) {
      this.spelers[spelerIndex].pakKaart(this.kaarten[i]);

      spelerIndex++;

      if (spelerIndex === this.spelers.length) {
        spelerIndex = 0;
      }
    }

    for (const speler of this.spelers) {
      speler.controleerKwartetten();
    }

    return this.kaarten.slice(16);
  }

  //welk spelscherm moet getoont worden?
  toon() {
    image(SpelschermAchtergrond, 0, 0, width, height);
// als spel is afgelopen, dan eindscherm.
    if (this.spelAfgelopen) {
      this.eindScherm.toon(this.spelers);
      return;
    }
    if (this.fase === "kaartKiezen") {
      this.toonKaartKiezen();
      return;
    }
//als de fase niet spelen is, dan het wisselscherm,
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

  kaartKeuzeLayout() {
    const opties = this.kaarten.filter((kaart) =>
      kaart.categorie === this.geselecteerdeKaart.categorie &&
      !this.spelers[this.huidigeSpeler].heeftKaart(kaart)
    );
    const paneelBreedte = Math.min(560, width - 40);
    const paneelHoogte = Math.min(height - 40, 180 + opties.length * 62);
    const paneelX = (width - paneelBreedte) / 2;
    const paneelY = (height - paneelHoogte) / 2;
    const knopX = paneelX + 32;
    const knopBreedte = paneelBreedte - 64;
    const keuzes = opties.map((kaart, index) => ({
      kaart,
      x: knopX,
      y: paneelY + 92 + index * 62,
      breedte: knopBreedte,
      hoogte: 50
    }));

    return {
      opties,
      paneelX,
      paneelY,
      paneelBreedte,
      paneelHoogte,
      keuzes,
      terugY: paneelY + paneelHoogte - 44
    };
  }

  toonKaartKiezen() {
    const layout = this.kaartKeuzeLayout();
    fill("#ffffff");
    rect(
      layout.paneelX,
      layout.paneelY,
      layout.paneelBreedte,
      layout.paneelHoogte,
      20
    );
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(25);
    text(
      `Welke kaart uit ${this.geselecteerdeKaart.categorie} vraag je?`,
      layout.paneelX + 20,
      layout.paneelY + 16,
      layout.paneelBreedte - 40,
      42
    );
    textSize(16);
    text(
      "Kies een kaart die je zelf nog niet hebt.",
      layout.paneelX + 20,
      layout.paneelY + 55,
      layout.paneelBreedte - 40,
      28
    );

    for (const keuze of layout.keuzes) {
      fill("#dddddd");
      rect(keuze.x, keuze.y, keuze.breedte, keuze.hoogte, 10);
      fill(0);
      textSize(18);
      text(keuze.kaart.naam, keuze.x + 12, keuze.y, keuze.breedte - 24, keuze.hoogte);
    }

    fill("#444444");
    rect(
      layout.paneelX + 32,
      layout.terugY,
      layout.paneelBreedte - 64,
      32,
      8
    );
    fill("#ffffff");
    textSize(15);
    text(
      "Terug",
      layout.paneelX + 32,
      layout.terugY,
      layout.paneelBreedte - 64,
      32
    );
  }

  // Teken de spelerslijst, met hun handgrootte en behaalde kwartetten.
  toonSpelers() {

    const ZijschermBreedte
     = Math.min(300, Math.max(230, width * 0.22));
    const x = width - ZijschermBreedte
     - 24;
    fill("#ffffff");
    rect(x, 24, ZijschermBreedte
      , Math.min(430, height - 48), 15);

    fill(0);
    textAlign(CENTER, TOP);
    textSize(22);
    text("Spelers", x, 38, ZijschermBreedte
      , 35);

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
      rect(x + 12, y, ZijschermBreedte
         - 24, 62, 10);

      fill(0);
      textAlign(LEFT, CENTER);
      textSize(17);
      text(speler.naam, x + 24, y + 8, ZijschermBreedte
         - 150, 24);
      textSize(14);
      textAlign(RIGHT, CENTER);
      text(`${speler.kaarten.length} kaarten`, x + ZijschermBreedte
         - 120, y + 8, 96, 24);
      text(`${speler.kwartetten.length} kwartetten`, x + ZijschermBreedte
         - 120, y + 32, 96, 24);
    }

    fill(0);
    textAlign(CENTER, CENTER);
    textSize(15);
    text(`Trekstapel: ${this.pot.length}`, x + 12, 385, ZijschermBreedte
       - 24, 35);
  }

  // Teken de kaarten van de huidige speler en markeer een geselecteerde kaart.
  toonHand() {
    const speler = this.spelers[this.huidigeSpeler];
    const ZijschermBreedte
     = Math.min(300, Math.max(230, width * 0.22));
    const panelRechts = ZijschermBreedte
     + 48;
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
    text("Kies eerst een categorie en daarna een ontbrekende kaart.", 44, 78);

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
    const ZijschermBreedte
     = Math.min(300, Math.max(230, width * 0.22));
    const berichtBreedte = width - ZijschermBreedte
     - 72;
    fill(0);
    textAlign(CENTER, BOTTOM);
    textSize(17);
    text(this.bericht, 24, 50, berichtBreedte, 26);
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

    if (this.fase === "kaartKiezen") {
      const layout = this.kaartKeuzeLayout();
      const keuze = layout.keuzes.find((item) =>
        x >= item.x && x <= item.x + item.breedte &&
        y >= item.y && y <= item.y + item.hoogte
      );

      if (keuze) {
        this.gevraagdeKaart = keuze.kaart;
        this.fase = "spelen";
        this.bericht = `Kies een speler om ${keuze.kaart.naam} te vragen.`;
      } else if (
        x >= layout.paneelX + 32 &&
        x <= layout.paneelX + layout.paneelBreedte - 32 &&
        y >= layout.terugY && y <= layout.terugY + 32
      ) {
        this.geselecteerdeKaart = null;
        this.fase = "spelen";
        this.bericht = "Kies een kaart uit je hand.";
      }
      return;
    }

    const speler = this.spelers[this.huidigeSpeler];
    const ZijschermBreedte
     = Math.min(300, Math.max(230, width * 0.22));
    const handBreedte = width - ZijschermBreedte
     - 72;
    const startX = 24;
    const startY = 128;
    const marge = 10;
    const kaartBreedte = Math.min(180, (handBreedte - 48 - marge * 4) / 5);
    const kaartHoogte = kaartBreedte * 400 / 337;
    const aantalPerRij = Math.max(1, Math.floor((handBreedte - 40 + marge) / (kaartBreedte + marge)));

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
        this.gevraagdeKaart = null;
        this.geselecteerdeSpeler = null;
        this.fase = "kaartKiezen";
        return;
      }
    }

    if (!this.gevraagdeKaart) {
      return;
    }

    // Een tweede klik op een andere speler voert de kaartvraag uit.
    const spelersX = width - ZijschermBreedte
     - 24;
    for (let i = 0; i < this.spelers.length; i++) {
      if (i === this.huidigeSpeler) {
        continue;
      }

      const spelersY = 82 + i * 74;
      if (
        x >= spelersX + 12 && x <= spelersX + ZijschermBreedte
         - 12 &&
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
    const kaart = this.gevraagdeKaart;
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
      this.gevraagdeKaart = null;
      this.geselecteerdeSpeler = null;
      this.bericht = `Goed geraden! Je krijgt ${kaart.naam} van ${gevraagdeSpeler.naam}.`;
      return;
    }

    // Bij een verkeerde vraag wordt de getrokken kaart eerst getoond,
    // voordat de beurt wordt overgedragen.
    this.geselecteerdeKaart = null;
    this.gevraagdeKaart = null;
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
      this.gevraagdeKaart = null;
      this.geselecteerdeSpeler = null;
      return true;
    }
    return false;
  }

  // Dit spel gebruikt geen toetsen tijdens de speelbeurt.
  verwerkToets() { }

  // Dit spel gebruikt geen tekstinvoer tijdens de speelbeurt.
  verwijderLaatsteLetter() { }
}
