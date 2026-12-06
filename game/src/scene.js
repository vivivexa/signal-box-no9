// Painted scene rendering: signal-box interior, dusk window with the line,
// timetable, telegraph, lever frame, signal and cabinet. All canvas-painted,
// no external assets, deterministic given state + time.
import { GEO, LEVER_COUNT, PAL, TRAIN_TIME } from './config.js';
import { drawSignalman } from './character.js';

function rect(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
function text(ctx, s, x, y, font, fill, align = 'left') {
  ctx.font = font; ctx.fillStyle = fill; ctx.textAlign = align; ctx.fillText(s, x, y);
}

export function leverKnobPos(i) {
  const f = GEO.leverFrame;
  return { x: f.x + 52 + i * 63, y: f.y + 74 };
}

export function drawScene(ctx, s, t) {
  // walls
  const wall = ctx.createLinearGradient(0, 66, 0, GEO.floorY);
  wall.addColorStop(0, PAL.wallTop); wall.addColorStop(1, PAL.wallBot);
  rect(ctx, 0, 66, 1280, GEO.floorY - 66, wall);
  // wall panels
  ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) ctx.strokeRect(24 + i * 140, 86, 122, 440);
  // hanging lamp
  rect(ctx, 634, 66, 4, 46, '#0a121a');
  const lg = ctx.createRadialGradient(636, 126, 6, 636, 126, 260);
  lg.addColorStop(0, 'rgba(255,190,90,.30)'); lg.addColorStop(1, 'rgba(255,190,90,0)');
  rect(ctx, 360, 66, 560, 420, lg);
  ctx.fillStyle = PAL.amber; ctx.beginPath(); ctx.arc(636, 124, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAL.brassDark; ctx.fillRect(618, 102, 36, 10);

  drawWindow(ctx, s, t);
  drawTimetable(ctx, s);
  drawTelegraph(ctx, s, t);
  drawLeverFrame(ctx, s, t);
  drawCabinet(ctx, s);
  drawSignal(ctx, s, t);

  // floor
  const fl = ctx.createLinearGradient(0, GEO.floorY, 0, GEO.dialogueY);
  fl.addColorStop(0, PAL.steel); fl.addColorStop(1, '#1a2836');
  rect(ctx, 0, GEO.floorY, 1280, GEO.dialogueY - GEO.floorY, fl);
  ctx.strokeStyle = 'rgba(255,255,255,.07)';
  for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(i * 112, GEO.floorY); ctx.lineTo(i * 112 - 30, GEO.dialogueY); ctx.stroke(); }

  ctx.save();
  ctx.translate(GEO.signalman.x, GEO.signalman.y + 82);
  ctx.scale(1.14, 1.14);
  ctx.translate(-GEO.signalman.x, -(GEO.signalman.y + 82));
  drawSignalman(ctx, GEO.signalman.x, GEO.signalman.y + 82, t, s.step === 1 ? 'point' : 'idle');
  ctx.restore();
}

function drawWindow(ctx, s, t) {
  const w = GEO.window;
  rect(ctx, w.x - 10, w.y - 10, w.w + 20, w.h + 20, PAL.panelEdge);
  const sky = ctx.createLinearGradient(0, w.y, 0, w.y + w.h);
  sky.addColorStop(0, PAL.skyTop); sky.addColorStop(0.62, '#4a76a8'); sky.addColorStop(0.85, PAL.dusk); sky.addColorStop(1, '#5a4632');
  rect(ctx, w.x, w.y, w.w, w.h, sky);
  // stars + moon
  ctx.fillStyle = 'rgba(255,255,255,.8)';
  const stars = [[40, 30], [120, 18], [210, 42], [300, 22], [390, 36], [450, 16], [80, 60], [340, 58]];
  for (const [sx, sy] of stars) ctx.fillRect(w.x + sx, w.y + sy, 3, 3);
  ctx.fillStyle = '#f6ecd2'; ctx.beginPath(); ctx.arc(w.x + w.w - 58, w.y + 44, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAL.skyTop; ctx.beginPath(); ctx.arc(w.x + w.w - 48, w.y + 38, 17, 0, Math.PI * 2); ctx.fill();
  // hills + track
  ctx.fillStyle = '#22384c';
  ctx.beginPath(); ctx.moveTo(w.x, w.y + 168);
  ctx.quadraticCurveTo(w.x + 130, w.y + 128, w.x + 260, w.y + 160);
  ctx.quadraticCurveTo(w.x + 380, w.y + 186, w.x + w.w, w.y + 152);
  ctx.lineTo(w.x + w.w, w.y + w.h); ctx.lineTo(w.x, w.y + w.h); ctx.closePath(); ctx.fill();
  const trackY = w.y + w.h - 38;
  rect(ctx, w.x, trackY + 14, w.w, 6, '#10161d');
  ctx.fillStyle = '#8fa8bc'; ctx.fillRect(w.x, trackY + 10, w.w, 3);
  ctx.fillStyle = '#31465c';
  for (let i = 0; i < 16; i++) ctx.fillRect(w.x + 8 + i * 31, trackY + 15, 16, 6);
  // distant signal on the line mirrors ours
  const dsx = w.x + w.w - 70;
  rect(ctx, dsx, trackY - 52, 5, 52, '#10161d');
  ctx.fillStyle = s.signalGreen ? PAL.green : PAL.red;
  ctx.beginPath(); ctx.arc(dsx + 2, trackY - 58, 7, 0, Math.PI * 2); ctx.fill();
  // train
  if (s.trainT >= 0) drawTrain(ctx, w, trackY, s.trainT, t);
  else if (!s.trainDone) {
    // waiting headlamp glow far down the line
    const gx = w.x + 26 + Math.sin(t * 2) * 2;
    const g = ctx.createRadialGradient(gx, trackY - 16, 2, gx, trackY - 16, 42);
    g.addColorStop(0, 'rgba(255,220,140,.85)'); g.addColorStop(1, 'rgba(255,220,140,0)');
    rect(ctx, gx - 44, trackY - 60, 88, 88, g);
    text(ctx, TRAIN_TIME + ' DOWN — WAITING', w.x + 18, w.y + 26, '700 15px Georgia, serif', '#dbe9f5');
  }
  // window frame cross
  rect(ctx, w.x + w.w / 2 - 4, w.y, 8, w.h, PAL.panelEdge);
  rect(ctx, w.x, w.y + w.h / 2 - 4, w.w, 8, PAL.panelEdge);
  ctx.strokeStyle = PAL.steelLight; ctx.lineWidth = 3; ctx.strokeRect(w.x - 10, w.y - 10, w.w + 20, w.h + 20);
}

function drawTrain(ctx, w, trackY, trainT, t) {
  const span = w.w + 340;
  const x0 = w.x - 320 + trainT * span;
  const y = trackY - 46;
  ctx.save();
  ctx.beginPath(); ctx.rect(w.x, w.y, w.w, w.h); ctx.clip();
  // locomotive
  rect(ctx, x0 + 210, y, 120, 46, '#7e211a');
  rect(ctx, x0 + 300, y - 18, 34, 22, '#5c1712');
  ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.arc(x0 + 334, y + 22, 8, 0, Math.PI * 2); ctx.fill();
  const hg = ctx.createRadialGradient(x0 + 334, y + 22, 3, x0 + 334, y + 22, 70);
  hg.addColorStop(0, 'rgba(255,233,168,.55)'); hg.addColorStop(1, 'rgba(255,233,168,0)');
  rect(ctx, x0 + 264, y - 48, 140, 140, hg);
  // steam
  ctx.fillStyle = 'rgba(240,244,248,.75)';
  for (let i = 0; i < 5; i++) {
    const px = x0 + 292 - i * 26 - (t * 30 % 20);
    ctx.beginPath(); ctx.arc(px, y - 30 - i * 7, 10 + i * 3, 0, Math.PI * 2); ctx.fill();
  }
  // coaches
  for (let c = 0; c < 2; c++) {
    const cx0 = x0 + 96 - c * 112;
    rect(ctx, cx0, y + 4, 104, 42, '#274b63');
    ctx.fillStyle = '#ffd98a';
    for (let i = 0; i < 4; i++) ctx.fillRect(cx0 + 10 + i * 24, y + 14, 16, 16);
  }
  // wheels
  ctx.fillStyle = '#10161d';
  for (const wx of [x0 + 30, x0 + 120, x0 + 230, x0 + 310]) { ctx.beginPath(); ctx.arc(wx, trackY + 4, 9, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

function drawTimetable(ctx, s) {
  const b = GEO.timetable;
  rect(ctx, b.x, b.y, b.w, b.h, PAL.paper);
  ctx.strokeStyle = PAL.brassDark; ctx.lineWidth = 4; ctx.strokeRect(b.x, b.y, b.w, b.h);
  text(ctx, 'TIMETABLE', b.x + b.w / 2, b.y + 34, '700 19px Georgia, serif', '#33302a', 'center');
  text(ctx, TRAIN_TIME + '  DOWN', b.x + b.w / 2, b.y + 68, '700 22px Georgia, serif', '#33302a', 'center');
  text(ctx, '22:15  UP', b.x + b.w / 2, b.y + 98, '600 17px Georgia, serif', '#6b6455', 'center');
  text(ctx, s.telegraphRead ? 'LEVERS 2 · 4' : '— see telegraph —', b.x + b.w / 2, b.y + 130, '700 18px Georgia, serif', s.telegraphRead ? '#a33b2e' : '#8a8271', 'center');
}

function drawTelegraph(ctx, s, t) {
  const b = GEO.telegraph;
  rect(ctx, b.x, b.y, b.w, b.h, '#10161d');
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 3; ctx.strokeRect(b.x, b.y, b.w, b.h);
  text(ctx, 'TELEGRAPH', b.x + b.w / 2, b.y + 26, '700 15px Georgia, serif', PAL.gold, 'center');
  // morse lamp blink before reading
  const blink = !s.telegraphRead && Math.sin(t * 6) > 0;
  ctx.fillStyle = blink ? PAL.green : '#1d3a2a';
  ctx.beginPath(); ctx.arc(b.x + b.w / 2, b.y + 48, 9, 0, Math.PI * 2); ctx.fill();
  text(ctx, s.telegraphRead ? '· − · − ·' : '· · ·', b.x + b.w / 2, b.y + 84, '700 24px Georgia, serif', PAL.green, 'center');
  // printed tape
  if (s.telegraphRead) {
    const tw = Math.min(1, s.tapePrinted) * 150;
    rect(ctx, b.x + b.w - 8, b.y + 30, tw, 30, PAL.cream);
    ctx.fillStyle = '#33302a'; ctx.font = '700 11px Georgia, serif'; ctx.textAlign = 'left';
    if (tw > 60) ctx.fillText('DOWN 21:40', b.x + b.w + 2, b.y + 44);
    if (tw > 110) ctx.fillText('LEVERS 2 AND 4', b.x + b.w + 2, b.y + 57);
  }
  // key
  rect(ctx, b.x + 30, b.y + b.h - 22, 60, 8, PAL.brassDark);
  ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(b.x + 36, b.y + b.h - 24, 7, 0, Math.PI * 2); ctx.fill();
}

function drawLeverFrame(ctx, s, t) {
  const f = GEO.leverFrame;
  rect(ctx, f.x, f.y, f.w, f.h, '#10161d');
  ctx.strokeStyle = PAL.steelLight; ctx.lineWidth = 3; ctx.strokeRect(f.x, f.y, f.w, f.h);
  text(ctx, 'LEVER FRAME', f.x + f.w / 2, f.y + 32, '700 19px Georgia, serif', PAL.gold, 'center');
  for (let i = 0; i < LEVER_COUNT; i++) {
    const k = leverKnobPos(i);
    const pulled = s.levers[i];
    const baseY = f.y + f.h - 36;
    const knobY = pulled ? f.y + 150 : k.y;
    const knobX = k.x + (pulled ? 16 : -10);
    ctx.strokeStyle = PAL.brass; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(k.x, baseY); ctx.lineTo(knobX, knobY); ctx.stroke();
    const isCorrectSlot = i === 1 || i === 3;
    ctx.fillStyle = pulled ? (isCorrectSlot ? PAL.green : PAL.red) : '#dfe6ec';
    ctx.beginPath(); ctx.arc(knobX, knobY, 16, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#0a121a'; ctx.lineWidth = 2; ctx.stroke();
    text(ctx, String(i + 1), k.x, baseY + 26, '700 17px Georgia, serif', PAL.cream, 'center');
    // slot labels
    const names = ['GOODS', 'DOWN', 'UP', 'DOWN', 'YARD'];
    text(ctx, names[i], k.x, f.y + 56, '600 11px Georgia, serif', isCorrectSlot && s.telegraphRead ? PAL.green : PAL.muted, 'center');
  }
  if (s.leversLocked) {
    rect(ctx, f.x + 88, f.y + f.h - 30, 180, 24, PAL.greenDark);
    text(ctx, 'ROAD SET ✓', f.x + f.w / 2, f.y + f.h - 13, '700 15px Georgia, serif', PAL.white, 'center');
  }
}

function drawCabinet(ctx, s) {
  const c = GEO.cabinet;
  rect(ctx, c.x, c.y, c.w, c.h, '#10161d');
  ctx.strokeStyle = PAL.brass; ctx.lineWidth = 3; ctx.strokeRect(c.x, c.y, c.w, c.h);
  text(ctx, 'FUSE', c.x + c.w / 2, c.y + 22, '700 14px Georgia, serif', PAL.gold, 'center');
  if (s.cabinetOpen || s.fuseFitted) {
    rect(ctx, c.x + 12, c.y + 34, c.w - 24, 46, '#1d3242');
    if (s.fuseFitted) {
      rect(ctx, c.x + 30, c.y + 46, 28, 22, PAL.amber);
      text(ctx, '✓', c.x + c.w / 2, c.y + 64, '700 18px Georgia, serif', '#33302a', 'center');
    } else {
      ctx.strokeStyle = PAL.red; ctx.setLineDash([5, 4]); ctx.strokeRect(c.x + 30, c.y + 46, 28, 22); ctx.setLineDash([]);
      text(ctx, 'EMPTY', c.x + c.w / 2, c.y + 100, '700 12px Georgia, serif', PAL.red, 'center');
    }
  } else {
    ctx.fillStyle = PAL.brass; ctx.beginPath(); ctx.arc(c.x + c.w - 14, c.y + 66, 5, 0, Math.PI * 2); ctx.fill();
    text(ctx, 'cabinet', c.x + c.w / 2, c.y + 100, '600 12px Georgia, serif', PAL.muted, 'center');
  }
}

function drawSignal(ctx, s, t) {
  const g = GEO.signal;
  rect(ctx, g.x + 48, g.y + 150, 20, 60, '#0a121a'); // post
  rect(ctx, g.x, g.y, g.w, g.h, '#10161d');
  ctx.strokeStyle = PAL.steelLight; ctx.lineWidth = 3; ctx.strokeRect(g.x, g.y, g.w, g.h);
  text(ctx, 'SIGNAL', g.x + g.w / 2, g.y - 10, '700 16px Georgia, serif', PAL.gold, 'center');
  // green lamp
  const pulse = s.signalGreen ? 0.85 + Math.sin(t * 3) * 0.15 : 0;
  if (s.signalGreen) {
    const gl = ctx.createRadialGradient(g.x + 58, g.y + 52, 6, g.x + 58, g.y + 52, 110);
    gl.addColorStop(0, `rgba(53,208,127,${0.5 * pulse})`); gl.addColorStop(1, 'rgba(53,208,127,0)');
    rect(ctx, g.x - 55, g.y - 55, 226, 226, gl);
  }
  ctx.fillStyle = s.signalGreen ? PAL.green : '#173626';
  ctx.beginPath(); ctx.arc(g.x + 58, g.y + 52, 30, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#0a121a'; ctx.lineWidth = 3; ctx.stroke();
  if (s.signalGreen) { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.arc(g.x + 48, g.y + 42, 9, 0, Math.PI * 2); ctx.fill(); }
  // red lamp
  if (!s.signalGreen) {
    const rl = ctx.createRadialGradient(g.x + 58, g.y + 132, 6, g.x + 58, g.y + 132, 80);
    rl.addColorStop(0, 'rgba(229,72,60,.4)'); rl.addColorStop(1, 'rgba(229,72,60,0)');
    rect(ctx, g.x - 25, g.y + 55, 166, 166, rl);
  }
  ctx.fillStyle = s.signalGreen ? '#3a1512' : PAL.red;
  ctx.beginPath(); ctx.arc(g.x + 58, g.y + 132, 30, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#0a121a'; ctx.stroke();
  if (!s.signalGreen) { ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(g.x + 48, g.y + 122, 9, 0, Math.PI * 2); ctx.fill(); }
  text(ctx, s.signalGreen ? 'GREEN' : 'DANGER', g.x + g.w / 2, g.y + g.h + 24, '700 15px Georgia, serif', s.signalGreen ? PAL.green : PAL.red, 'center');
}
