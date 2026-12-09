class KwartetSpel {
  constructor(namen) {
    this.spelers = namen.map((naam) => new Speler(naam));
    this.huidigeSpeler = 0;
    this.geselecteerdeKaart = null;
    this.geselecteerdeSpeler = null;
    this.bericht = "Kies een kaart uit je hand.";
    this.spelAfgelopen = false;

    this.kaarten = this.maakKaarten();
    this.schudKaarten();
    this.deelKaarten();
  }

  maakKaarten() {
    const categorieen = [
      ["Bakkerij", ["Brood", "Croissant", "Beschuit", "Krentenbol"]],
      ["Fruit", ["Appel", "Aardbei", "Banaan", "Sinaasappel"]],
      ["Zuivel", ["Melk", "Kaas", "Yoghurt", "Boter"]],
      ["Dranken", ["Koffie", "Thee", "Sinaasappelsap", "Water"]],
      ["Groente", ["Tomaat", "Wortel", "Komkommer", "Paprika"]],
      ["Snacks", ["Chocolade", "Snoepjes", "Koekjes", "IJs"]]
    ];

    const kaarten = [];

    for (let rij = 0; rij < categorieen.length; rij++) {
      const categorie = categorieen[rij][0];
      const namen = categorieen[rij][1];

      for (let kolom = 0; kolom < 4; kolom++) {
        kaarten.push(new KwartetKaart(categorie, namen[kolom], kolom, rij));
      }
    }

    return kaarten;
  }

  schudKaarten() {
    for (let i = this.kaarten.length - 1; i > 0; i--) {
      const willekeurigeIndex = Math.floor(Math.random() * (i + 1));
      [this.kaarten[i], this.kaarten[willekeurigeIndex]] =
        [this.kaarten[willekeurigeIndex], this.kaarten[i]];
    }
  }

  deelKaarten() {
    for (let i = 0; i < this.kaarten.length; i++) {
      this.spelers[i % this.spelers.length].kaarten.push(this.kaarten[i]);
    }
  }

  toon() {
    image(SpelschermAchtergrond, 0, 0, width, height);

    if (this.spelAfgelopen) {
      this.toonEindeScherm();
      return;
    }

    this.toonSpelers();
    this.toonHand();
    this.toonBericht();
  }

  toonSpelers() {
    const x = width - 330;
    fill("#ffffff");
    rect(x, 40, 300, 420, 15);

    fill(0);
    textAlign(CENTER, TOP);
    textSize(22);
    text("Spelers", x, 55, 300, 35);

    for (let i = 0; i < this.spelers.length; i++) {
      const speler = this.spelers[i];
      const y = 100 + i * 75;

      if (i === this.huidigeSpeler) {
        fill("#ffc107");
      } else if (i === this.geselecteerdeSpeler) {
        fill("#8bc34a");
      } else {
        fill("#dddddd");
      }
      rect(x + 20, y, 260, 60, 10);

      fill(0);
      textAlign(LEFT, CENTER);
      textSize(18);
      text(speler.naam, x + 35, y, 150, 60);
      textSize(15);
      textAlign(RIGHT, CENTER);
      text(`${speler.kaarten.length} kaarten`, x + 175, y, 90, 30);
      text(`${speler.kwartetten.length} kwartetten`, x + 175, y + 30, 90, 30);
    }
  }

  toonHand() {
    const speler = this.spelers[this.huidigeSpeler];
    const kaartBreedte = 220;
    const kaartHoogte = 260;
    const marge = 15;
    const startX = 50;
    const startY = 220;
    const beschikbareBreedte = width - 400;
    const aantalPerRij = Math.max(1, Math.floor((beschikbareBreedte + marge) / (kaartBreedte + marge)));

    fill("#ffffff");
    rect(50, 40, width - 400, height - 80, 15);

    fill(0);
    textAlign(LEFT, TOP);
    textSize(24);
    text(`Hand van ${speler.naam}`, 70, 60);

    for (let i = 0; i < speler.kaarten.length; i++) {
      const rij = Math.floor(i / aantalPerRij);
      const kolom = i % aantalPerRij;
      const x = startX + kolom * (kaartBreedte + marge);
      const y = startY + rij * (kaartHoogte + marge);

      if (y + kaartHoogte > height - 50) {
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

  toonBericht() {
    fill(0);
    textAlign(CENTER, BOTTOM);
    textSize(18);
    text(this.bericht, 70, height - 35, width - 450, 25);
  }

  muisGeklikt(x, y) {
    if (this.spelAfgelopen) {
      return;
    }

    const speler = this.spelers[this.huidigeSpeler];
    const kaartBreedte = 220;
    const kaartHoogte = 260;
    const marge = 15;
    const beschikbareBreedte = width - 400;
    const aantalPerRij = Math.max(1, Math.floor((beschikbareBreedte + marge) / (kaartBreedte + marge)));

    for (let i = 0; i < speler.kaarten.length; i++) {
      const rij = Math.floor(i / aantalPerRij);
      const kolom = i % aantalPerRij;
      const kaartX = 50 + kolom * (kaartBreedte + marge);
      const kaartY = 220 + rij * (kaartHoogte + marge);

      if (
        x >= kaartX && x <= kaartX + kaartBreedte &&
        y >= kaartY && y <= kaartY + kaartHoogte &&
        kaartY + kaartHoogte <= height - 50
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

    const spelersX = width - 330;
    for (let i = 0; i < this.spelers.length; i++) {
      if (i === this.huidigeSpeler) {
        continue;
      }

      const spelersY = 100 + i * 75;
      if (
        x >= spelersX + 20 && x <= spelersX + 280 &&
        y >= spelersY && y <= spelersY + 60
      ) {
        this.geselecteerdeSpeler = i;
        this.vraagKaart();
        return;
      }
    }
  }

  vraagKaart() {
    const vragendeSpeler = this.spelers[this.huidigeSpeler];
    const gevraagdeSpeler = this.spelers[this.geselecteerdeSpeler];
    const kaart = this.geselecteerdeKaart;

    if (gevraagdeSpeler.heeftKaart(kaart)) {
      vragendeSpeler.kaarten.push(gevraagdeSpeler.geefKaart(kaart));
      this.bericht = `${gevraagdeSpeler.naam} had ${kaart.naam}. Je mag opnieuw vragen.`;
      this.geselecteerdeKaart = null;
      this.geselecteerdeSpeler = null;
      vragendeSpeler.controleerKwartetten();
      this.controleerEinde();
      return;
    }

    this.bericht = `${gevraagdeSpeler.naam} had ${kaart.naam} niet. De volgende speler is aan de beurt.`;
    this.geselecteerdeKaart = null;
    this.geselecteerdeSpeler = null;
    vragendeSpeler.controleerKwartetten();
    this.controleerEinde();

    if (!this.spelAfgelopen) {
      this.huidigeSpeler = (this.huidigeSpeler + 1) % this.spelers.length;
    }
  }

  controleerEinde() {
    const aantalKwartetten = this.spelers.reduce(
      (totaal, speler) => totaal + speler.kwartetten.length,
      0
    );

    if (aantalKwartetten === 6) {
      this.spelAfgelopen = true;
    }
  }

  toonEindeScherm() {
    let winnaar = this.spelers[0];
    for (let i = 1; i < this.spelers.length; i++) {
      if (this.spelers[i].kwartetten.length > winnaar.kwartetten.length) {
        winnaar = this.spelers[i];
      }
    }

    fill("#ffffff");
    rect(width / 2 - 260, height / 2 - 170, 520, 340, 20);
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(36);
    text("Het spel is afgelopen!", width / 2 - 220, height / 2 - 130, 440, 60);
    textSize(28);
    text(
      `${winnaar.naam} wint met ${winnaar.kwartetten.length} kwartetten!`,
      width / 2 - 220,
      height / 2 - 40,
      440,
      80
    );
  }

  verwerkToets() {}
  verwijderLaatsteLetter() {}
}
