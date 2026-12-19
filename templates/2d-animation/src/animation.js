const canvas = document.querySelector("#scene");
const context = canvas.getContext("2d", { alpha: true });
const pauseButton = document.querySelector("#pauseButton");
const resetButton = document.querySelector("#resetButton");

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const visibilityQuery = window.matchMedia("(max-width: 720px)");

let width = 0;
let height = 0;
let pixelRatio = 1;
let particles = [];
let frameId = 0;
let paused = false;
let previousTime = 0;

const pointer = {
  x: 0,
  y: 0,
  targetX: 0,
  targetY: 0,
};

function createParticle(index) {
  const angle = (index / 110) * Math.PI * 2;
  const distance = 30 + Math.random() * 220;

  return {
    angle,
    distance,
    speed: 0.00018 + Math.random() * 0.00038,
    size: 0.5 + Math.random() * 1.7,
    alpha: 0.35 + Math.random() * 0.65,
    offset: Math.random() * Math.PI * 2,
  };
}

function resetParticles() {
  const count = visibilityQuery.matches ? 70 : 110;
  particles = Array.from({ length: count }, (_, index) => createParticle(index));
}

function resize() {
  width = window.innerWidth;
  height = window.innerHeight;
  pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  pointer.targetX = width * 0.68;
  pointer.targetY = height * 0.52;
  pointer.x = pointer.targetX;
  pointer.y = pointer.targetY;
  resetParticles();
}

function draw(time) {
  if (!paused) {
    const delta = Math.min(time - previousTime, 32);
    previousTime = time;

    pointer.x += (pointer.targetX - pointer.x) * 0.055;
    pointer.y += (pointer.targetY - pointer.y) * 0.055;

    context.clearRect(0, 0, width, height);

    const halo = context.createRadialGradient(
      pointer.x,
      pointer.y,
      0,
      pointer.x,
      pointer.y,
      260
    );
    halo.addColorStop(0, "rgba(123, 92, 255, 0.12)");
    halo.addColorStop(1, "rgba(123, 92, 255, 0)");
    context.fillStyle = halo;
    context.beginPath();
    context.arc(pointer.x, pointer.y, 260, 0, Math.PI * 2);
    context.fill();

    for (const particle of particles) {
      if (!motionQuery.matches) {
        particle.angle += particle.speed * delta;
      }

      const pulse = 1 + Math.sin(time * 0.0012 + particle.offset) * 0.12;
      const orbitRadius = particle.distance * pulse;
      const x = pointer.x + Math.cos(particle.angle) * orbitRadius;
      const y =
        pointer.y +
        Math.sin(particle.angle) * orbitRadius * (0.42 + particle.offset * 0.08);

      context.fillStyle = `rgba(214, 210, 255, ${particle.alpha})`;
      context.beginPath();
      context.arc(x, y, particle.size, 0, Math.PI * 2);
      context.fill();
    }
  }

  frameId = window.requestAnimationFrame(draw);
}

function togglePause() {
  paused = !paused;
  pauseButton.textContent = paused ? "Lanjut" : "Jeda";
  pauseButton.setAttribute("aria-pressed", String(paused));
}

canvas.addEventListener("pointermove", (event) => {
  pointer.targetX = event.clientX;
  pointer.targetY = event.clientY;
});

canvas.addEventListener("pointerleave", () => {
  pointer.targetX = width * 0.68;
  pointer.targetY = height * 0.52;
});

pauseButton.addEventListener("click", togglePause);
resetButton.addEventListener("click", () => {
  pointer.targetX = width * 0.68;
  pointer.targetY = height * 0.52;
  resetParticles();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    window.cancelAnimationFrame(frameId);
  } else {
    previousTime = performance.now();
    frameId = window.requestAnimationFrame(draw);
  }
});

window.addEventListener("resize", resize);

resize();
previousTime = performance.now();
frameId = window.requestAnimationFrame(draw);
