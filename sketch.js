let img
const density = 'Ñ@#W$9876543210?!abc;:+=-,._ '

async function setup() {
  createCanvas(400, 400);
  try {
    img = await loadImage("imresizer-resize-Cat_November_2010-1a.jpg");
    img.resize(40, 40)
    console.log("Loaded:", img.width, img.height);
  } catch (err) {
    console.error("Failed to load:", err);
  }
}


function draw() {
  background(255);
  let w = width / img.width;
  let h = height / img.height;

  img.loadPixels();
  textFont('monospace');
  textSize(w);
  textAlign(CENTER, CENTER);
  noStroke();
  fill(0);

  const len = density.length;

  for (let i = 0; i < img.width; i++) {
    for (let j = 0; j < img.height; j++) {
      const pixelIndex = (i + j * img.width) * 4;
      const r = img.pixels[pixelIndex + 0];
      const g = img.pixels[pixelIndex + 1];
      const b = img.pixels[pixelIndex + 2];
      const avg = (r + g + b) / 3;

      const charIndex = floor(map(avg, 0, 255, 0, len - 1));
      text(density.charAt(charIndex), i * w + w * 0.5, j * h + h * 0.5);
    }
  }

  noLoop();
}

  
