class Voorscherm {
  constructor() {
    //(x,y,l,b,kleur,kleurOver,tekst,round)
    this.nextbutton = new Button(width - 480, height - 140, 450, 105, "#000000", "#6f7676", "Spel Starten", 15);

    //(x, y, b, l, kleur, kleurMuisOp, voortekst, round)
    this.textvak1 = new Textvak(70, 395, 460, 100, "black", "#444444", "Speler 1", 10);
    this.textvak2 = new Textvak(70, 515, 460, 100, "black", "#444444", "Speler 2", 10);
    this.textvak3 = new Textvak(70, 635, 460, 100, "black", "#444444", "Speler 3", 10);
    this.textvak4 = new Textvak(70, 755, 460, 100, "black", "#444444", "Speler 4", 10);

    this.textvak1.actief = false;
    this.textvak2.actief = false;
    this.textvak3.actief = false;
    this.textvak4.actief = false;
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

  //vak achter textvak
    fill("#6f7676");
    rect(55, 375, 490, 500, 20);

    this.textvak1.toon();
    this.textvak2.toon();
    this.textvak3.toon();
    this.textvak4.toon();

    this.nextbutton.teken();
  }

  muisGeklikt(x, y) {
    if (this.nextbutton.muisOver()) {
      scherm = new KwartetSpel();
      return;
    }

    this.textvak1.muisGeklikt(x, y);
    this.textvak2.muisGeklikt(x, y);
    this.textvak3.muisGeklikt(x, y);
    this.textvak4.muisGeklikt(x, y);
  }

  verwerkToets(toets) {
    this.textvak1.verwerkToets(toets);
    this.textvak2.verwerkToets(toets);
    this.textvak3.verwerkToets(toets);
    this.textvak4.verwerkToets(toets);
  }

  verwijderLaatsteLetter() {
    this.textvak1.verwijderLaatsteLetter();
    this.textvak2.verwijderLaatsteLetter();
    this.textvak3.verwijderLaatsteLetter();
    this.textvak4.verwijderLaatsteLetter();
  }
}