class Speler {
  constructor(naam) {
    this.naam = naam.trim() || "Speler";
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

  pakKaart(kaart) {
    this.kaarten.push(kaart);
  }

  controleerKwartetten() {
    const categorieen = [];

    for (const kaart of this.kaarten) {
      if (!categorieen.includes(kaart.categorie)) {
        categorieen.push(kaart.categorie);
      }
    }

    for (const categorie of categorieen) {
      const kaarten = this.kaarten.filter((kaart) => kaart.categorie === categorie);
      if (kaarten.length === 4) {
        this.kaarten = this.kaarten.filter((kaart) => kaart.categorie !== categorie);
        this.kwartetten.push(categorie);
      }
    }
  }
}
