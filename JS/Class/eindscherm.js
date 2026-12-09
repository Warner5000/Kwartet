// Toont de eindstand en controleert de knop om terug te gaan naar het startscherm.
class EindScherm {
  toon(spelers) {
    const winnaar = this.bepaalWinnaar(spelers);

    fill("#ffffff");
    rect(width / 2 - 260, height / 2 - 200, 520, 400, 20);
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(36);
    text("Het spel is afgelopen!", width / 2 - 220, height / 2 - 160, 440, 60);
    textSize(28);
    text(
      `${winnaar.naam} wint met ${winnaar.kwartetten.length} kwartetten!`,
      width / 2 - 220,
      height / 2 - 70,
      440,
      80
    );

    textSize(18);
    textAlign(CENTER, TOP);
    for (let i = 0; i < spelers.length; i++) {
      text(
        `${spelers[i].naam}: ${spelers[i].kwartetten.length} kwartetten`,
        width / 2 - 220,
        height / 2 + i * 24 - 5,
        440,
        22
      );
    }

    fill("#444444");
    rect(width / 2 - 110, height / 2 + 120, 220, 55, 12);
    fill("#ffffff");
    textSize(18);
    text("Naar startscherm", width / 2 - 110, height / 2 + 120, 220, 55);
  }

  // Bepaal welke speler de meeste kwartetten heeft.
  bepaalWinnaar(spelers) {
    return spelers.reduce((winnaar, speler) =>
      speler.kwartetten.length > winnaar.kwartetten.length ? speler : winnaar
    );
  }

  // Controleer of de knop om terug te gaan naar het startscherm is geraakt.
  opnieuwSpelenGeklikt(x, y) {
    return (
      x >= width / 2 - 110 && x <= width / 2 + 110 &&
      y >= height / 2 + 120 && y <= height / 2 + 175
    );
  }
}
