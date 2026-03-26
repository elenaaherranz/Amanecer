var sunHeight;
var horizon = 200;
var r = 50, g = 0, b = 0;

function setup() {
  createCanvas(400, 400);
  mouseY = 400;
}

function draw() {
  background(r, g, b);

  sunHeight = mouseY;

  if (sunHeight < horizon+50) {
    b=255-mouseY*255/400;
    r=150-mouseY*150/400+50;
    g=200-mouseY*200/400;
  }
  else {
    r=g=b=0; // noche
  }

  fill("yellow"); // sol
  circle(200,sunHeight, 100);

  fill("green"); // hierba
  rect(0, horizon, 400, 200);
}
