let x = 0;
let y = 0;
let size = 50;

let r = 200;
let g = 100;
let b = 230;

let interval;

function setup() {
  createCanvas(400, 400);
  background(220);

  interval = setInterval(drawBlock, 200);

  resetButton = createButton("Reset square");
  resetButton.class("reset-btn");
  resetButton.position(10, height + 10);
  resetButton.mousePressed(resetSketch);
}

function drawSquare(xPos, yPos, r, g, b) {
  fill(r, g, b);
  rect(xPos, yPos, size, size);
}

function drawBlock() {
  drawSquare(x, y, r, g, b);

  y += size;

  if (y >= height) {
    y = 0;
    x += size;
  }

  if (x >= width) {
    clearInterval(interval);
    console.log("done");
  }
}

function keyPressed() {
  r = random(255);
  g = random(255);
  b = random(255);
}

function resetSketch() {
    clearInterval(interval);
  
    x = 0;
    y = 0;
  
    background(220);
  
    interval = setInterval(drawBlock, 200);
  }