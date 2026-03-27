let imgen;
let posx=0, posy=0;
function preload()
{
  imagen=loadImage('amapolas rosas.jpg');
}

function setup() {
  createCanvas(600,400);
}
function draw(){
  background(220);
  image(imagen,posx,posy,200,200);
  if (keyIsDown (LEFT_ARROW)==true)posx-=5;
  if (keyIsDown (RIGHT_ARROW)==true)posx+=5;
  if (posx>600) posx=-200;
  if (posx<-200) posx=600;
  if (keyIsDown (DOWN_ARROW)==true)posy+=5;
  if (keyIsDown (UP_ARROW)==true)posy-=5;
  if (posy>600) posy=-200;
  if (posy<-200) posy=600;
}

function keyPressed() {
  if (key == 'a') {
    tint(0,0,225);
  }
  if (key == 'w') {
    tint(255,255,0);
  }
  if (key == 's') {
    tint(0,255,0);
  }
  if (key == 'd') {
    tint(128,0,128);
  }
}
