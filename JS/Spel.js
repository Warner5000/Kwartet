function preload() {
  Background = loadImage("images/backgrounds/background-castle.png");
}

function setup() {
  canvas = createCanvas(windowWidth, windowHeight);
  scherm = new Voorscherm();
}

function draw() {
    scherm.toon();
}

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
