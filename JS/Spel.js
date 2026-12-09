function preload() {
  Background = loadImage("images/backgrounds/background-castle.png");
  SpelschermAchtergrond = loadImage("images/backgrounds/background-supermarkt.png");
  KwartetSpritesheet = loadImage("images/Spritesheet kaartjes/photo-grid-4x6.png");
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