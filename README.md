quartet
# Mokerdikke Kwartet

Een lokaal kwartetspel voor vier spelers.

## Starten

Open `index.html` via een lokale webserver. Vul vier namen in en klik op **Spel Starten**.

## Spelregels

- Het spel heeft 24 kaarten verdeeld over 6 kwartetten.
- Iedere speler begint met 4 kaarten.
- De overige 8 kaarten liggen op de trekstapel.
- Kies een kaart uit je hand om een categorie te kiezen. Kies daarna een kaart uit die categorie die je zelf nog niet hebt, en vraag die aan een andere speler.
- Heeft die speler de kaart, dan ontvang je hem en mag je opnieuw vragen.
- Heeft die speler de kaart niet, dan zie je eerst welke kaart je van de trekstapel pakt. Daarna geef je het apparaat door aan de volgende speler, die zelf kan aangeven wanneer die klaar is.
- Heb je alle 4 kaarten van een categorie, dan worden ze automatisch als kwartet weggehaald en krijgt de speler 1 punt.
- Het spel eindigt wanneer alle 6 kwartetten compleet zijn, of wanneer de trekstapel leeg is en geen speler meer kaarten heeft.
- De speler met de meeste kwartetten wint.

## Klassen

- `KwartetSpel` beheert de spelstatus, beurten en regels.
- `KaartVraagResultaat` voert een kaartvraag uit en bewaart of de kaart bij een andere speler is gevonden of van de trekstapel is getrokken.
- `WisselScherm` toont de getrokken kaart en de overdracht naar de volgende speler.
- `EindScherm` toont de winnaar en de eindstand.
- `Speler` en `KwartetKaart` houden speler- en kaartgegevens bij.