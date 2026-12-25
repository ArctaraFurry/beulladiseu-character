const toggle = document.querySelector("#soundToggle");
toggle.addEventListener("click", () => {
  const active = document.body.classList.toggle("game-mode");
  toggle.setAttribute("aria-pressed", String(active));
  toggle.querySelector("b").textContent = active ? "ON" : "OFF";
});

const canvas = document.querySelector("#snow");
const ctx = canvas.getContext("2d");
let width = 0;
let height = 0;
let flakes = [];

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  flakes = Array.from({ length: Math.min(55, Math.floor(width / 24)) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.8 + .4,
    v: Math.random() * .35 + .12
  }));
}

function draw() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255,255,255,.72)";
  for (const flake of flakes) {
    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    ctx.fill();
    flake.y += flake.v;
    flake.x += Math.sin(flake.y * .01) * .08;
    if (flake.y > height) {
      flake.y = -3;
      flake.x = Math.random() * width;
    }
  }
  requestAnimationFrame(draw);
}

window.addEventListener("resize", resize);
resize();
draw();
