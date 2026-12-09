class Voorscherm {
  constructor() {
    this.nextbutton = new Button(width - 480, height - 140, 450, 105, "#ffffff", "#6f7676", "Spel Starten", 15);

    this.textvakken = [];

    for (let i = 0; i < 4; i++) {
      const textvak = new Textvak(70, 390 + i * 95, 430, 75, "black", "#444444", `Speler ${i + 1}`, 10);
      textvak.actief = false;
      this.textvakken.push(textvak);
    }
  }

  toon() {
    image(Background, 0, 0, width, height);

    fill(0);
    rect(50, 40, 300, 120, 25);
    fill("#ffffff");
    textAlign(CENTER, CENTER);
    textSize(40);
    text("Supermarkt", 60, 60, 300, 40);
    text("Kwartet", 60, 105, 300, 40);

    fill("#6f7676");
    rect(55, 375, 500, 400, 20);

    for (let i = 0; i < this.textvakken.length; i++) {
      this.textvakken[i].toon();
    }

    this.nextbutton.teken();
  }

  muisGeklikt(x, y) {
    if (this.nextbutton.muisOver()) {
      const namen = this.textvakken.map((textvak, i) =>
        textvak.tekst.trim() || `Speler ${i + 1}`
      );
      scherm = new KwartetSpel(namen);
      return;
    }

    for (let i = 0; i < this.textvakken.length; i++) {
      this.textvakken[i].muisGeklikt(x, y);
    }
  }

  verwerkToets(toets) {
    for (let i = 0; i < this.textvakken.length; i++) {
      this.textvakken[i].verwerkToets(toets);
    }
  }

  verwijderLaatsteLetter() {
    for (let i = 0; i < this.textvakken.length; i++) {
      this.textvakken[i].verwijderLaatsteLetter();
    }
  }
}
