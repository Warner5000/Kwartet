class Speler {
  constructor(naam) {
    this.naam = naam;
    this.kaarten = [];
    this.kwartetten = [];
  }

  heeftKaart(kaart) {
    return this.kaarten.some((item) =>
      item.categorie === kaart.categorie && item.naam === kaart.naam
    );
  }

  geefKaart(kaart) {
    const index = this.kaarten.findIndex((item) =>
      item.categorie === kaart.categorie && item.naam === kaart.naam
    );

    if (index === -1) {
      return null;
    }
    return this.kaarten.splice(index, 1)[0];
  }

  controleerKwartetten() {
    const categorieen = [];

    for (let i = 0; i < this.kaarten.length; i++) {
      const categorie = this.kaarten[i].categorie;
      if (!categorieen.includes(categorie)) {
        categorieen.push(categorie);
      }
    }

    for (let i = 0; i < categorieen.length; i++) {
      const categorie = categorieen[i];
      const kaarten = this.kaarten.filter((kaart) => kaart.categorie === categorie);

      if (kaarten.length === 4) {
        this.kaarten = this.kaarten.filter((kaart) => kaart.categorie !== categorie);
        this.kwartetten.push(categorie);
      }
    }
  }
}
