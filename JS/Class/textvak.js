class Textvak {
  constructor(x = 70, y = 375) {
    this.x = x;
    this.y = y;
    this.breedte = 470;
    this.hoogte = 100;
    this.afstand = 125;
    this.spelers = ["", "", "", ""];
    this.actieveSpeler = -1;
  }

  toon() {
    for (let i = 0; i < this.spelers.length; i++) {
      const spelerY = this.y + i * this.afstand;
      const isActief = this.actieveSpeler === i;

      fill(isActief ? "#444444" : "black");
      stroke(isActief ? "#ffffff" : "#888888");
      strokeWeight(isActief ? 2 : 1);
      rect(this.x, spelerY, this.breedte, this.hoogte, 10);
      noStroke();

      textSize(20);
      textAlign(LEFT, CENTER);
      fill(this.spelers[i] ? "#ffffff" : "#aaaaaa");
      const naam = this.spelers[i] || `Speler ${i + 1}`;
      text(naam, this.x + 15, spelerY, this.breedte - 30, this.hoogte);

      if (isActief && frameCount % 60 < 30) {
        const cursorX = this.x + 15 + textWidth(this.spelers[i] || "");
        stroke("#ffffff");
        line(cursorX, spelerY + 35, cursorX, spelerY + 65);
        noStroke();
      }
    }
  }

  muisGeklikt(x, y) {
    for (let i = 0; i < this.spelers.length; i++) {
      const spelerY = this.y + i * this.afstand;
      if (x >= this.x && x <= this.x + this.breedte &&
          y >= spelerY && y <= spelerY + this.hoogte) {
        this.actieveSpeler = i;
        return;
      }
    }
    this.actieveSpeler = -1;
  }

  verwerkToets(toets) {
    if (this.actieveSpeler < 0 || toets.length !== 1 || toets < " ") {
      return;
    }

    const nieuweNaam = this.spelers[this.actieveSpeler] + toets;
    if (textWidth(nieuweNaam) <= this.breedte - 30) {
      this.spelers[this.actieveSpeler] = nieuweNaam;
    }
  }

  verwijderLaatsteLetter() {
    if (this.actieveSpeler >= 0) {
      this.spelers[this.actieveSpeler] = this.spelers[this.actieveSpeler].slice(0, -1);
    }
  }
}