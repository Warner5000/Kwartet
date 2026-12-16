function preload() {
  Background = loadImage("images/backgrounds/background-castle.png");
  SpelschermAchtergrond = loadImage("images/backgrounds/background-supermarkt.png");
}

class KwartetSpel {
  constructor() {
    // Maak de knop hier één keer aan
    this.nextbutton = new Button(width - 480, height - 140, 450, 105, "#000000", "#6f7676", "Ga terug", 15);
  }
  toon() {
    image(SpelschermAchtergrond, 0, 0, width, height);

    fill(0);
    rect(50, 40, 300, 120, 25);

    fill("#ffffff");
    textAlign(CENTER, CENTER);
    textSize(40);
    text("Het spel", 50, 40, 300, 120);

    this.nextbutton.teken();
  }

    muisGeklikt(x, y) {
    if (this.nextbutton.muisOver()) {
      scherm = Voorscherm.js(); 
      return;
    }
  }

  muisGeklikt() {}
  verwerkToets() {}
  verwijderLaatsteLetter() {}
}

function setup() {
  canvas = createCanvas(windowWidth, windowHeight);
  scherm = new Voorscherm();
}

function draw() {
    scherm.toon();
}

//Voorscherm functies
function mousePressed() {
  scherm.muisGeklikt(mouseX, mouseY);
}
function keyTyped() {
  scherm.verwerkToets(key);
  return false;
}
function keyPressed() {
  if (keyCode === BACKSPACE) {
    scherm.verwijderLaatsteLetter();
    return false;
  } 
}
//einde voorscherm functies