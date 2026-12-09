class KwartetKaart {
  constructor(categorie, naam, kolom, rij) {
    this.categorie = categorie;
    this.naam = naam;
    this.kolom = kolom;
    this.rij = rij;
  }

  teken(x, y, breedte, hoogte) {
    const bronBreedte = KwartetSpritesheet.width / 4;
    const bronHoogte = KwartetSpritesheet.height / 6;
    const bronX = this.kolom * bronBreedte;
    const bronY = this.rij * bronHoogte;

    push();
    image(
      KwartetSpritesheet,
      x,
      y,
      breedte,
      hoogte,
      bronX,
      bronY,
      bronBreedte,
      bronHoogte
    );
    pop();
  }
}
