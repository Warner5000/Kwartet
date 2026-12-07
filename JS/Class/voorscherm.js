class Voorscherm {
  constructor() {
    this.nextbutton = new Button(width - 480, height - 140, 450, 105, "#ffffff", "#6f7676", "Spel Starten", 15);
    this.textvak = new Textvak(70, 375);
    this.kleur = "#c6c5c4";
  }

  toon() {
    image(Background, 0, 0, width, height);

    // Titelvak
    fill(0);
    rect(50, 40, 300, 120, 25);
    fill("#ffffff");
    textAlign(CENTER, CENTER);
    textSize(40);
    text("Supermarkt", 60, 60, 300, 40);
    text("Kwartet", 60, 105, 300, 40);

    // Kader voor spelers
    fill("#6f7676");
    rect(55, 375, 500, 400, 20);

    this.textvak.toon();
    this.nextbutton.teken();
  }

  muisGeklikt(x, y) {
    this.textvak.muisGeklikt(x, y);
  }

  verwerkToets(toets) {
    this.textvak.verwerkToets(toets);
  }

  verwijderLaatsteLetter() {
    this.textvak.verwijderLaatsteLetter();
  }
}
