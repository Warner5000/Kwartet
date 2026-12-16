class Voorscherm {
  constructor() {
    //(x,y,l,b,kleur,kleurOver,tekst,round)
    this.nextbutton = new Button(width - 480, height - 140, 450, 105, "#444444", "#6f7676", "Spel Starten", 15);
    this.uitlegknop = new Button(width - 480, 20, 450, 105, "#444444", "#6f7676", "Uitleg spel", 15);

    //(x, y, b, l, kleur, kleurMuisOp, voortekst, round)
    this.textvak1 = new Textvak(70, 390, 430, 75, "black", "#444444", "Speler 1", 10);
    this.textvak2 = new Textvak(70, 485, 430, 75, "black", "#444444", "Speler 2", 10);
    this.textvak3 = new Textvak(70, 580, 430, 75, "black", "#444444", "Speler 3", 10);
    this.textvak4 = new Textvak(70, 675, 430, 75, "black", "#444444", "Speler 4", 10);

    this.textvak1.actief = false;
    this.textvak2.actief = false;
    this.textvak3.actief = false;
    this.textvak4.actief = false;
    //array van de textvakken
    this.textvakken = [
      this.textvak1,
      this.textvak2,
      this.textvak3,
      this.textvak4
    ];
    this.aantalTekstVakken = this.textvakken.length;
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

    for (let i = 0; i < this.aantalTekstVakken; i++) {
      this.textvakken[i].toon();
    }

    this.nextbutton.teken();
    this.uitlegknop.teken();
  }

  muisGeklikt(x, y) {
    if (this.uitlegknop.muisOver()) {
      scherm = new UitlegScherm();
      return;
    }

    if (this.nextbutton.muisOver()) {
      const namen = [];

      for (let i = 0; i < this.aantalTekstVakken; i++) {
        const ingevoerdeNaam = this.textvakken[i].tekst.trim();
        let naam = ingevoerdeNaam;
        
        //als niks word ingevuld
        if (naam === "") {
          naam = "Speler " + (i + 1);
        }

        namen.push(naam);
      }

      //start nieuw kwartetspel
      scherm = new KwartetSpel(namen);

      return;
    }

    for (let i = 0; i < this.aantalTekstVakken; i++) {
      this.textvakken[i].muisGeklikt(x, y);
    }
  }

  verwerkToets(toets) {
    for (let i = 0; i < this.aantalTekstVakken; i++) {
      this.textvakken[i].verwerkToets(toets);
    }
  }

  verwijderLaatsteLetter() {
    for (let i = 0; i < this.aantalTekstVakken; i++) {
      this.textvakken[i].verwijderLaatsteLetter();
    }
  }
}
