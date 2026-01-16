const canvas = document.getElementById("particles");
const img = document.getElementById("shield-img");
const ctx = canvas.getContext("2d");

let particles = [];

function resize() {
  canvas.width = img.clientWidth;
  canvas.height = img.clientHeight;
}
window.addEventListener("resize", resize);

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.r = Math.random() * 1.8 + 0.5;
    this.speed = Math.random() * 0.4 + 0.2;
    this.alpha = Math.random();
  }

  update() {
    this.y -= this.speed;
    this.alpha += 0.01;
    if (this.y < 0) this.reset();
  }

  draw() {
    ctx.beginPath();
    ctx.fillStyle = `rgba(255,255,255,${this.alpha})`;
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function init(count = 90) {
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Step 1: draw particles
  particles.forEach(p => {
    p.update();
    p.draw();
  });

  // Step 2: mask particles INSIDE image only
  ctx.globalCompositeOperation = "destination-in";
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // reset mode
  ctx.globalCompositeOperation = "source-over";

  requestAnimationFrame(animate);
}

img.onload = () => {
  resize();
  init();
  animate();
};
