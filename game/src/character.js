// Elias the signalman — large, high-contrast painted figure.
// Red-brick coat + yellow scarf so he reads in a 2-second thumbnail.
import { PAL } from './config.js';

export function drawSignalman(ctx, cx, groundY, t, mood) {
  const bob = Math.sin(t * 1.6) * 2;
  const top = groundY - 252 + bob;
  ctx.save();
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,.35)';
  ctx.beginPath(); ctx.ellipse(cx, groundY + 8, 62, 12, 0, 0, Math.PI * 2); ctx.fill();
  // legs
  ctx.fillStyle = PAL.trousers;
  ctx.fillRect(cx - 34, groundY - 86, 26, 82);
  ctx.fillRect(cx + 10, groundY - 86, 26, 82);
  ctx.fillStyle = '#10161d';
  ctx.fillRect(cx - 40, groundY - 10, 36, 10);
  ctx.fillRect(cx + 6, groundY - 10, 36, 10);
  // coat
  const coat = ctx.createLinearGradient(cx - 55, top, cx + 55, groundY);
  coat.addColorStop(0, '#cf4a3a'); coat.addColorStop(1, '#8e2a20');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(cx - 56, groundY - 70);
  ctx.lineTo(cx - 44, top + 66);
  ctx.lineTo(cx + 44, top + 66);
  ctx.lineTo(cx + 56, groundY - 70);
  ctx.closePath(); ctx.fill();
  // coat shading + buttons
  ctx.fillStyle = 'rgba(0,0,0,.18)';
  ctx.fillRect(cx + 18, top + 70, 30, groundY - 140 - top);
  ctx.fillStyle = PAL.brass;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(cx, top + 92 + i * 26, 4, 0, Math.PI * 2); ctx.fill(); }
  // arms: right arm points toward the frame when guiding
  ctx.strokeStyle = '#a33327'; ctx.lineWidth = 20; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - 46, top + 78); ctx.lineTo(cx - 70, top + 150); ctx.stroke();
  const point = mood === 'point';
  ctx.beginPath();
  ctx.moveTo(cx + 46, top + 78);
  ctx.lineTo(point ? cx + 108 : cx + 70, point ? top + 108 : top + 150);
  ctx.stroke();
  ctx.fillStyle = PAL.skin;
  ctx.beginPath(); ctx.arc(cx - 72, top + 156, 10, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(point ? cx + 114 : cx + 72, point ? top + 106 : top + 156, 10, 0, Math.PI * 2); ctx.fill();
  // scarf
  ctx.fillStyle = PAL.scarf;
  ctx.fillRect(cx - 30, top + 52, 60, 16);
  ctx.fillRect(cx + 14, top + 64, 14, 44);
  // head
  ctx.fillStyle = PAL.skin;
  ctx.beginPath(); ctx.arc(cx, top + 30, 27, 0, Math.PI * 2); ctx.fill();
  // beard
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath(); ctx.arc(cx, top + 44, 20, 0.15 * Math.PI, 0.85 * Math.PI); ctx.fill();
  // eyes
  ctx.fillStyle = '#1c2733';
  ctx.beginPath(); ctx.arc(cx - 9, top + 28, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + 10, top + 28, 3, 0, Math.PI * 2); ctx.fill();
  // cap
  ctx.fillStyle = '#16222e';
  ctx.fillRect(cx - 30, top - 2, 60, 16);
  ctx.fillRect(cx - 38, top + 12, 76, 7);
  ctx.fillStyle = PAL.brass;
  ctx.beginPath(); ctx.arc(cx, top + 6, 5, 0, Math.PI * 2); ctx.fill();
  // hand lamp in left hand
  ctx.fillStyle = PAL.brassDark;
  ctx.fillRect(cx - 84, top + 158, 24, 30);
  ctx.fillStyle = PAL.amber;
  ctx.beginPath(); ctx.arc(cx - 72, top + 173, 7, 0, Math.PI * 2); ctx.fill();
  const glow = ctx.createRadialGradient(cx - 72, top + 173, 4, cx - 72, top + 173, 90);
  glow.addColorStop(0, 'rgba(255,179,71,.35)'); glow.addColorStop(1, 'rgba(255,179,71,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(cx - 165, top + 80, 190, 190);
  ctx.restore();
}
