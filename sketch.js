let angle, aSpeed, red, green, blue, d;
let bball1, bball2;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  angleMode(DEGREES);
  angle = 0;
  aSpeed = 5;

  posX = random(width);
  posY = random(height);

  //Creating the Objects - Needs to be the name of class
  bball1 = new doubleball(posX, posY);
  bball2 = new doubleball(width/2, height/2);
}

function draw() {
background(random(10,200), random(10,20), random(10, 200), 10);

d = sinMap(10,50);
red = random(10,200);
blue = random(10,200);
green = random(10,200);

bball1.display(red,green,blue,d);
bball1.update(4);
bball1.keepinc();

d = sinMap(10,80);
red = sinMap(20,40);
green = sinMap(100,200);
blue = sinMap(100,200);

bball2.display(red,blue,green,d);
bball2.update(10);
bball2.keepinc();

angle += aSpeed;
}

function sinMap(start2,stop2){

  let myMap;
  
  myMap = map(sin(angle), -1, 1, start2, stop2);

  return myMap;
}