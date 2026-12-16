// Toont het kaartvraagresultaat en de overdracht naar de volgende speler.
class WisselScherm {
  toon(fase, resultaat, volgendeSpeler) {
    const paneelBreedte = Math.min(560, width - 40);
    const paneelX = (width - paneelBreedte) / 2;
    const paneelHoogte = Math.min(600, height - 40);
    const paneelY = (height - paneelHoogte) / 2;

    fill("#ffffff");
    rect(paneelX, paneelY, paneelBreedte, paneelHoogte, 20);
    fill(0);
    textAlign(CENTER, CENTER);

    if (fase === "resultaat") {
      this.toonResultaat(paneelX, paneelY, paneelBreedte, resultaat);
      this.tekenKnop("Verder");
      return;
    }

    this.toonVolgendeSpeler(paneelX, paneelY, paneelBreedte, volgendeSpeler);
    this.tekenKnop("Start mijn beurt");
  }

  // Laat zien wie de kaartvraag kreeg en welke kaart eventueel is getrokken.
  toonResultaat(paneelX, paneelY, paneelBreedte, resultaat) {
    textSize(30);
    text(
      `${resultaat.spelerNaam} had ${resultaat.kaartNaam} niet.`,
      paneelX + 30,
      paneelY + 28,
      paneelBreedte - 60,
      90
    );

    if (resultaat.heeftKaartGetrokken()) {
      resultaat.kaartGetrokken.teken(width / 2 - 95, paneelY + 135, 190, 225);
      textSize(20);
      text(
        `Je trok: ${resultaat.kaartGetrokken.naam} (${resultaat.kaartGetrokken.categorie})`,
        paneelX + 25,
        paneelY + 375,
        paneelBreedte - 50,
        48
      );
      return;
    }

    textSize(22);
    text(
      "De trekstapel is leeg; je hebt geen kaart getrokken.",
      paneelX + 30,
      paneelY + 180,
      paneelBreedte - 60,
      90
    );
  }

  // Vraagt de spelers het apparaat aan de volgende speler door te geven.
  toonVolgendeSpeler(paneelX, paneelY, paneelBreedte, volgendeSpeler) {
    textSize(32);
    text("Geef het spel door", paneelX + 30, paneelY + 105, paneelBreedte - 60, 60);
    textSize(25);
    text(
      `Geef het apparaat aan ${volgendeSpeler.naam}.`,
      paneelX + 30,
      paneelY + 190,
      paneelBreedte - 60,
      80
    );
    textSize(19);
    text(
      `${volgendeSpeler.naam}, ben je klaar om te spelen?`,
      paneelX + 30,
      paneelY + 280,
      paneelBreedte - 60,
      55
    );
  }

  // Teken de bevestigingsknop onderaan het wisselscherm.
  tekenKnop(tekstLabel) {
    const knopBreedte = 240;
    const knopHoogte = 58;
    const knopX = (width - knopBreedte) / 2;
    const knopY = height / 2 + 220;
    fill("#444444");
    rect(knopX, knopY, knopBreedte, knopHoogte, 12);
    fill("#ffffff");
    textSize(19);
    textAlign(CENTER, CENTER);
    text(tekstLabel, knopX, knopY, knopBreedte, knopHoogte);
  }

  // Geeft aan of er op de bevestigingsknop is geklikt.
  knopGeklikt(x, y) {
    const knopBreedte = 240;
    const knopHoogte = 58;
    const knopX = (width - knopBreedte) / 2;
    const knopY = height / 2 + 220;
    return (
      x >= knopX && x <= knopX + knopBreedte &&
      y >= knopY && y <= knopY + knopHoogte
    );
  }
}
