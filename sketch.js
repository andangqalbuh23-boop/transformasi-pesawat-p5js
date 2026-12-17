let x = 300;  
let y = 200;   
let angle = 0; 
let s = 1;      
let mx = 1;    
let sh = 0;     
function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(240);

  
  if (keyIsDown(68)) x += 4;  
  if (keyIsDown(65)) x -= 4;  
  if (keyIsDown(87)) y -= 4;  
  if (keyIsDown(83)) y += 4;  
   push();                 
  translate(x, y);         
    rotate(angle);            
  scale(s * mx, s);        
  shearX(sh);              
  fill(100, 150, 255);      
    rect(-60, -15, 120, 30);  
  fill(255, 100, 100);              
  triangle(60, -15, 100, 0, 60, 15);  

  fill(60, 100, 200);                   
  triangle(10, -15, -30, -15, -20, -60);
   triangle(10, 15, -30, 15, -20, 60);   

  fill(255, 100, 100);                  
    triangle(-60, -15, -45, -15, -60, -35); 
  pop();                    

  
  fill(0);
  textSize(14);
  text("W A S D : gerak (tahan)", 10, 20);
  text("R : putar | + / - : besar / kecil", 10, 40);
  text("X : cermin | H : miring", 10, 60);
}

function keyPressed() {
  let k = key.toLowerCase();  

   if (k === 'r') angle += PI / 12;

  if (k === '+' || k === '=') s += 0.1;    
  if (k === '-') s = max(0.1, s - 0.1);     

    if (k === 'x') mx *= -1;                 
  if (k === 'h') sh = min(PI / 3, sh + PI / 18);  
}
