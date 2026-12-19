// Spider Web Effect
const canvas = document.querySelector(".spiderCanvas");
const ctx = canvas.getContext("2d");
let particles = [];
let mouse = { x: null, y: null, radius: 150 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 2;
    this.baseX = x;
    this.baseY = y;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.fill();
  }
  update() {
    let dx = mouse.x - this.x;
    let dy = mouse.y - this.y;
    let distance = Math.sqrt(dx * dx + dy * dy);
    if (distance < mouse.radius) {
      this.x -= dx / 15;
      this.y -= dy / 15;
    } else {
      if (this.x !== this.baseX) this.x -= (this.x - this.baseX) / 20;
      if (this.y !== this.baseY) this.y -= (this.y - this.baseY) / 20;
    }
    this.draw();
  }
}

function init() {
  particles = [];
  for (let i = 0; i < 120; i++) {
    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height;
    particles.push(new Particle(x, y));
  }
}

function connect() {
  for (let a = 0; a < particles.length; a++) {
    for (let b = a; b < particles.length; b++) {
      let dx = particles[a].x - particles[b].x;
      let dy = particles[a].y - particles[b].y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 100) {
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(particles[b].x, particles[b].y);
        ctx.stroke();
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
  }
  connect();
  requestAnimationFrame(animate);
}

window.addEventListener("mousemove", (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
  // Cursor trail
  let dot = document.createElement("div");
  dot.className = "cursor-dot";
  dot.style.left = e.pageX + "px";
  dot.style.top = e.pageY + "px";
  document.body.appendChild(dot);
  setTimeout(() => dot.remove(), 600);
});

// Pulsing ring on click
window.addEventListener("click", (e) => {
  let ring = document.createElement("div");
  ring.className = "ring";
  ring.style.left = e.pageX + "px";
  ring.style.top = e.pageY + "px";
  document.body.appendChild(ring);
  setTimeout(() => ring.remove(), 1000);
});

init();
animate();

// Orbit items positioning
const items = document.querySelectorAll('.item');
const radius = 120; // distance from center
const angleStep = (2 * Math.PI) / items.length;

items.forEach((item, i) => {
  const angle = i * angleStep;
  const x = radius * Math.cos(angle);
  const y = radius * Math.sin(angle);
  item.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
});