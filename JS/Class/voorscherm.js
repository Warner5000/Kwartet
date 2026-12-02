class Voorscherm {
  constructor() {
    this.backgroundcolor = "#c6c5c4";
    this.buttoncolor = "#6f7676";
  }

  toon() {
    background(this.backgroundcolor);

        // Titelvak
        fill(0);
        rect(50, 40, 300, 120, 25);

        // Kader voor spelers
        fill(this.buttoncolor);
        rect(55, 315, 400, 335, 20);

        // Vakken Speler 1 t/m 4
        fill(0);
        rect(70, 335, 365, 55, 10);

        rect(70, 415, 365, 55, 10);

        rect(70, 495, 365, 55, 10);

        rect(70, 575, 365, 55, 10);

        // Startknop-vlak
        rect(width - 480, height - 140, 450, 105, 25);
  }
}