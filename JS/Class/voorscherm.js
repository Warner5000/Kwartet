function preload() {
  Background = loadImage("images/backgrounds/background-castle.png");
}

class Voorscherm {
  constructor() {
    this.kleur = "#c6c5c4";

    this.speler1 = new Button(70, 335, 365, 55, "black", "#444444", "Speler 1");
    this.speler2 = new Button(70, 415, 365, 55, "black", "#444444", "Speler 2");
    this.speler3 = new Button(70, 495, 365, 55, "black", "#444444", "Speler 3");
    this.speler4 = new Button(70, 575, 365, 55, "black", "#444444", "Speler 4");
  }

  toon() {
    image(Background, 0, 0, width, height);

        // Titelvak
        fill(0);
        rect(50, 40, 300, 120, 25);

        // Kader voor spelers
        fill("#6f7676");
        rect(55, 315, 400, 335, 20);

        // Vakken Speler 1 t/m 4
        fill(0);
        rect(70, 335, 365, 55, 10);
        rect(70, 415, 365, 55, 10);
        rect(70, 495, 365, 55, 10);
        rect(70, 575, 365, 55, 10);

        // Startknop-vlak
        rect(width - 480, height - 140, 450, 105, 25);

        //buttons
        this.speler1.teken();
        this.speler2.teken();
        this.speler3.teken();
        this.speler4.teken();
  }
}