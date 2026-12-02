class Voorscherm {
  constructor() {
    this.kleur = "#c6c5c4";
  }

  toon() {
    background(this.kleur);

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
  }
}