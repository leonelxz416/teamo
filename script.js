const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

let language = "es"; 
let color = "#ff0000"; 

const langSelect = document.getElementById("language");
const colorPicker = document.getElementById("colorPicker");

langSelect.addEventListener("change", (e) => {
  language = e.target.value;
});

colorPicker.addEventListener("input", (e) => {
  color = e.target.value;
});

function getMessage() {
  return language === "es" ? "Te Amo" : "I Love You";
}

class Particle {
  constructor(x, y, speedY = 1, speedX = 0, size = 24) {
    this.x = x;
    this.y = y;
    this.speedY = speedY;
    this.speedX = speedX;
    this.size = size;
    this.alpha = 1;
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.alpha -= 0.003; 
  }

  draw() {
    ctx.font = `${this.size}px Arial`;
    ctx.fillStyle = color;
    ctx.globalAlpha = this.alpha;
    ctx.fillText(getMessage(), this.x, this.y);
    ctx.globalAlpha = 1;
  }
}

function createFalling() {
  const x = Math.random() * canvas.width;
  const y = -20;
  const speedY = 1 + Math.random() * 2;
  const size = 20 + Math.random() * 10;
  particles.push(new Particle(x, y, speedY, 0, size));
}

function createExplosion(x, y) {
  for (let i = 0; i < 20; i++) {
    const angle = Math.random() * 2 * Math.PI;
    const speed = 2 + Math.random() * 3;
    const speedX = Math.cos(angle) * speed;
    const speedY = Math.sin(angle) * speed;
    particles.push(new Particle(x, y, speedY, speedX, 20));
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);


  if (Math.random() < 0.1) createFalling();

  particles.forEach((p, i) => {
    p.update();
    p.draw();
    if (p.alpha <= 0) particles.splice(i, 1);
  });

  requestAnimationFrame(animate);
}

canvas.addEventListener("click", (e) => {
  createExplosion(e.clientX, e.clientY);
});

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

animate();
