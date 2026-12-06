// Signal Box No. 9 — entry point: canvas loop, staged shots, playtest hooks.
import { createState, finishTrain } from './state.js';
import { drawScene } from './scene.js';
import { drawAffordances } from './hotspots.js';
import { drawChrome } from './dialogue.js';
import { drawInventory } from './inventory.js';
import { attachInput } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

let s = createState();
s.startedAt = performance.now();
if (shot) stageShot(s, shot);

attachInput(canvas, s, {
  onRestart() {
    Object.assign(s, createState());
    s.startedAt = performance.now();
    bindState();
  },
  onAction() {},
});
function bindState() {
  window.__gameState = () => JSON.parse(JSON.stringify({ ...s, hover: s.hover }));
  window.__state = s;
}
bindState();

let last = performance.now();
let t = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  t += dt;
  if (s.tapePrinted > 0 && s.tapePrinted < 1) s.tapePrinted = Math.min(1, s.tapePrinted + dt * 0.7);
  if (s.trainT >= 0 && !shot) {
    s.trainT += dt * 0.16;
    if (s.trainT >= 1 && !s.trainDone) { s.trainT = 1; finishTrain(s); s.finishedAt = performance.now(); }
    if (s.trainDone && s.trainT >= 1) s.trainT = 1.2;
  }
  ctx.clearRect(0, 0, 1280, 720);
  drawScene(ctx, s, t);
  drawAffordances(ctx, s, t);
  drawChrome(ctx, s, t);
  drawInventory(ctx, s);
  if (shot) window.__ready = true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
canvas.focus();
