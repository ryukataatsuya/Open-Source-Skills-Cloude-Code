const scene = document.querySelector("#scene");
const prism = document.querySelector("#prism");
const pauseButton = document.querySelector("#pauseButton");
const resetButton = document.querySelector("#resetButton");
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const state = {
  rotateX: -18,
  rotateY: 32,
  targetX: -18,
  targetY: 32,
  dragging: false,
  paused: false,
  frameId: 0,
  startX: 0,
  startY: 0,
  originX: 0,
  originY: 0,
};

function render() {
  if (!state.paused) {
    state.rotateX += (state.targetX - state.rotateX) * 0.08;
    state.rotateY += (state.targetY - state.rotateY) * 0.08;

    if (!motionQuery.matches && !state.dragging) {
      state.targetY += 0.04;
    }

    prism.style.transform =
      `translate(-50%, -50%) rotateX(${state.rotateX}deg) rotateY(${state.rotateY}deg)`;
  }

  state.frameId = window.requestAnimationFrame(render);
}

function togglePause() {
  state.paused = !state.paused;
  pauseButton.textContent = state.paused ? "Lanjut" : "Jeda";
  pauseButton.setAttribute("aria-pressed", String(state.paused));
}

function resetView() {
  state.targetX = -18;
  state.targetY = 32;
}

scene.addEventListener("pointerdown", (event) => {
  state.dragging = true;
  state.startX = event.clientX;
  state.startY = event.clientY;
  state.originX = state.targetX;
  state.originY = state.targetY;
  scene.setPointerCapture(event.pointerId);
});

scene.addEventListener("pointermove", (event) => {
  if (state.dragging) {
    state.targetX = state.originX - (event.clientY - state.startY) * 0.32;
    state.targetY = state.originY + (event.clientX - state.startX) * 0.32;
  }
});

scene.addEventListener("pointerup", (event) => {
  state.dragging = false;
  scene.releasePointerCapture(event.pointerId);
});

scene.addEventListener("pointerleave", () => {
  if (!state.dragging) {
    resetView();
  }
});

window.addEventListener("keydown", (event) => {
  const step = 8;

  if (event.key === "ArrowUp") state.targetX += step;
  if (event.key === "ArrowDown") state.targetX -= step;
  if (event.key === "ArrowLeft") state.targetY -= step;
  if (event.key === "ArrowRight") state.targetY += step;
});

pauseButton.addEventListener("click", togglePause);
resetButton.addEventListener("click", resetView);

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    window.cancelAnimationFrame(state.frameId);
  } else {
    state.frameId = window.requestAnimationFrame(render);
  }
});

state.frameId = window.requestAnimationFrame(render);
