function preload() {
  Background = loadImage("images/backgrounds/background-castle.png");
}

class Voorscherm {
  constructor() {
    this.kleur = "#c6c5c4";
    this.spelers = ["", "", "", ""];
    this.actieveSpeler = -1;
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
    textAlign(CENTER, CENTER);
    textSize(40);
    text("Kwartet", 60, 105, 300, 40);

    // Kader voor spelers
    fill("#6f7676");
    rect(55, 360, 500, 500, 20);

    // Invoervakken voor de spelers
    for (let i = 0; i < this.spelers.length; i++) {
      const y = 375 + i * 125;
      const isActief = this.actieveSpeler === i;

      fill(isActief ? "#444444" : "black");
      stroke(isActief ? "#ffffff" : "#888888");
      strokeWeight(isActief ? 2 : 1);
      rect(70, y, 470, 100, 10);
      noStroke();

      textSize(20);
      textAlign(LEFT, CENTER);
      fill(this.spelers[i] ? "#ffffff" : "#aaaaaa");
      const naam = this.spelers[i] || `Speler ${i + 1}`;
      text(naam, 85, y, 440, 100);

      if (isActief && frameCount % 60 < 30) {
        const cursorX = 85 + textWidth(this.spelers[i] || "");
        stroke("#ffffff");
        line(cursorX, y + 35, cursorX, y + 65);
        noStroke();
      }
    }

    // Startknop-vlak
    fill(0);
    rect(width - 480, height - 140, 450, 105, 25);
  }

  muisGeklikt(x, y) {
    for (let i = 0; i < this.spelers.length; i++) {
      const spelerY = 375 + i * 125;
      if (x >= 70 && x <= 540 && y >= spelerY && y <= spelerY + 100) {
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
    if (textWidth(nieuweNaam) <= 440) {
      this.spelers[this.actieveSpeler] = nieuweNaam;
    }
  }

  verwijderLaatsteLetter() {
    if (this.actieveSpeler >= 0) {
      this.spelers[this.actieveSpeler] = this.spelers[this.actieveSpeler].slice(0, -1);
    }
  }
}
