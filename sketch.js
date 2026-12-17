let x = 300;    // posisi horizontal pesawat
let y = 200;    // posisi vertikal pesawat
let angle = 0;  // sudut putar (0 = belum diputar)
let s = 1;      // skala (1 = ukuran normal)
let mx = 1;     // mirror (1 = normal, -1 = terbalik)
let sh = 0;     // shear (0 = belum miring)

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(240);

  // gerak terus selama tombol ditahan
  if (keyIsDown(68)) x += 4;   // D = kanan
  if (keyIsDown(65)) x -= 4;   // A = kiri
  if (keyIsDown(87)) y -= 4;   // W = atas
  if (keyIsDown(83)) y += 4;   // S = bawah
   push();                   // mulai: transformasi hanya berlaku untuk pesawat
  translate(x, y);          // pindahkan titik (0,0) ke posisi x, y
    rotate(angle);            // putar sesuai nilai angle
  scale(s * mx, s);         // s = ukuran, mx = mirror (1 normal, -1 terbalik)
  shearX(sh);               // miringkan sesuai nilai sh
  fill(100, 150, 255);      // warna isi: biru
    rect(-60, -15, 120, 30);  // badan pesawat

  fill(255, 100, 100);                // warna hidung: merah
  triangle(60, -15, 100, 0, 60, 15);  // hidung pesawat

  fill(60, 100, 200);                    // warna sayap: biru tua
  triangle(10, -15, -30, -15, -20, -60); // sayap atas
   triangle(10, 15, -30, 15, -20, 60);    // sayap bawah

  fill(255, 100, 100);                   // warna ekor: merah
    triangle(-60, -15, -45, -15, -60, -35); // ekor
  pop();                    // selesai: transformasi tidak berlaku lagi

  // teks petunjuk (tidak ikut transformasi)
  fill(0);
  textSize(14);
  text("W A S D : gerak (tahan)", 10, 20);
  text("R : putar | + / - : besar / kecil", 10, 40);
  text("X : cermin | H : miring", 10, 60);
}

function keyPressed() {
  let k = key.toLowerCase();  // supaya huruf besar/kecil sama saja

   if (k === 'r') angle += PI / 12;  // putar 15 derajat

  if (k === '+' || k === '=') s += 0.1;     // perbesar
  if (k === '-') s = max(0.1, s - 0.1);     // perkecil, minimal 0.1

    if (k === 'x') mx *= -1;                  // cerminkan kiri-kanan

  if (k === 'h') sh = min(PI / 3, sh + PI / 18);  // miringkan 10 derajat, maksimal 60
}