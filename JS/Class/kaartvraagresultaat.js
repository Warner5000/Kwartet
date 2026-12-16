// Voert één kaartvraag uit en bewaart wat de uitkomst was.
class KaartVraagResultaat {
  constructor(vrager, gevraagdeSpeler, kaart, trekstapel) {
    this.spelerNaam = gevraagdeSpeler.naam;
    this.kaartNaam = kaart.naam;
    this.kaartGevonden = gevraagdeSpeler.heeftKaart(kaart);
    this.kaartGetrokken = null;

    if (this.kaartGevonden) {
      vrager.pakKaart(gevraagdeSpeler.geefKaart(kaart));
    } else if (trekstapel.length > 0) {
      this.kaartGetrokken = trekstapel.pop();
      vrager.pakKaart(this.kaartGetrokken);
    }

    vrager.controleerKwartetten();
  }

  // Geeft aan of de vrager een kaart van de trekstapel heeft gepakt.
  heeftKaartGetrokken() {
    return this.kaartGetrokken !== null;
  }
}
