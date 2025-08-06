function setup() {
  createCanvas(400, 400);
}

function draw() {
  background("#FF9800"); // Cor de fundo
  fill("#FFC107"); // Cor do rosto
  circle(200, 200, 300); // Rosto

  // Cabelo
  fill("#6D4C41");
  arc(200, 140, 300, 200, PI, TWO_PI); // Arco do cabelo

  // Olhos
  fill("white");
  circle(150, 150, 60); // Olho esquerdo
  circle(250, 150, 60); // Olho direito

  // Pupilas (olhos seguem o mouse)
  let olhoX = map(mouseX, 0, 400, 130, 170);
  let olhoY = map(mouseY, 0, 400, 130, 170);
  fill("#000");
  circle(olhoX, olhoY, 10); // Pupila esquerda
  circle(olhoX + 100, olhoY, 10); // Pupila direita

  // Nariz
  fill("#FF7043");
  triangle(200, 180, 170, 220, 220, 220);

  // Sobrancelhas
  strokeWeight(4);
  stroke(0);
  line(123, 115, 178, 113); // Sobrancelha esquerda
  line(225, 116, 279, 106); // Sobrancelha direita

  // Sorriso
  noFill();
  strokeWeight(5);
  stroke("#000");
  arc(200, 250, 120, 60, 0, PI); // Boca sorrindo

  if (mouseIsPressed) {
    console.log(mouseX, mouseY);
  }
}


  
