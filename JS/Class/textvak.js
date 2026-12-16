class Textvak {
  constructor(x, y, b, l, kleur, kleurMuisOp, voortekst, round) {
    this.x = x;
    this.y = y;
    this.breedte = b;
    this.hoogte = l;
    this.kleur = kleur;
    this.kleurMuisOp = kleurMuisOp;
    this.voortekst = voortekst;
    this.round = round;
    this.tekst = "";
    this.actief = true;
  }

  toon() {
    var tekst = this.tekst || this.voortekst;
    //als muis boven het vak
    if (this.actief == true) {
      //vak
      fill(this.kleurMuisOp);
      stroke("#ffffff");
      rect(this.x, this.y, this.breedte, this.hoogte, this.round);
      noStroke();

      //tekst
      textSize(20);
      textAlign(LEFT, CENTER);
      fill("#ffffff");
      text(tekst, this.x + 15, this.y, this.breedte - 30, this.hoogte);
    }

    //Als niet boven vak
    else {
      //vak
      fill(this.kleur);
      stroke("#888888");
      rect(this.x, this.y, this.breedte, this.hoogte, this.round);
      noStroke();

      //tekst
      textSize(20);
      textAlign(LEFT, CENTER);
      fill("#aaaaaa");
      text(tekst, this.x + 15, this.y, this.breedte - 30, this.hoogte);
    }
  }
  
  muisGeklikt(x, y) {
    this.actief =
      x >= this.x && x <= this.x + this.breedte &&
      y >= this.y && y <= this.y + this.hoogte;
  }
  //als toets akoord
  verwerkToets(toets) {
    if (!this.actief || toets.length !== 1 || toets < " ") {
      return;
    }
    const nieuweTekst = this.tekst + toets;
    //past binnen vak?
    if (textWidth(nieuweTekst) <= this.breedte - 30) {
      this.tekst = nieuweTekst;
    }
  }

  verwijderLaatsteLetter() {
    if (this.actief) {
      this.tekst = this.tekst.slice(0, -1);
    }
  }
}