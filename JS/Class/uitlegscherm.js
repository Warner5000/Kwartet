// Toont de spelregels en een knop om terug te gaan naar het startscherm.
class UitlegScherm {
  constructor() {
    this.terugknop = new Button(30, 30, 180, 60,"#444444","#6f7676","Terug",12);
  }

  toon() {
    image(BackgroundUitleg, 0, 0, width, height);

    this.terugknop.teken();
  }

  muisGeklikt(x, y) {
    if (this.terugknop.muisOver()) {
      scherm = new Voorscherm();
    }
  }

  verwerkToets() {}
  verwijderLaatsteLetter() {}
}
