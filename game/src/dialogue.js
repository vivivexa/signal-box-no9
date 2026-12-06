// Title bar, dialogue strip, shift log and progress rendering.
import { FONT, GEO, PAL, TRAIN_TIME } from './config.js';
import { progressOf } from './state.js';

function text(ctx, s, x, y, font, fill, align = 'left') {
  ctx.font = font; ctx.fillStyle = fill; ctx.textAlign = align; ctx.fillText(s, x, y);
}

export function drawChrome(ctx, s, t) {
  // title bar
  ctx.fillStyle = 'rgba(9,14,20,.96)';
  ctx.fillRect(0, 0, 1280, GEO.titleBarH);
  ctx.fillStyle = PAL.gold; ctx.fillRect(0, GEO.titleBarH - 3, 1280, 3);
  text(ctx, 'SIGNAL BOX No. 9', 24, 34, FONT.title, PAL.white);
  text(ctx, 'a point-and-click adventure · the ' + TRAIN_TIME + ' down train', 24, 57, FONT.subtitle, PAL.gold);
  const p = progressOf(s);
  text(ctx, 'ROAD ' + p + '/5', 880, 34, FONT.hud, s.trainDone ? PAL.green : PAL.gold);
  // progress pips
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i < p ? PAL.green : '#33475c';
    ctx.beginPath(); ctx.arc(888 + i * 26, 52, 8, 0, Math.PI * 2); ctx.fill();
  }
  text(ctx, s.trainDone ? 'TRAIN THROUGH ✓' : s.signalGreen ? 'GREEN — TRAIN COMING' : 'SIGNAL AT DANGER', 1256, 34, '700 16px Georgia, serif', s.signalGreen || s.trainDone ? PAL.green : PAL.red, 'right');
  text(ctx, s.trainDone ? 'shift complete' : s.signalGreen ? 'watch the window' : 'set the road', 1256, 56, '600 13px Georgia, serif', PAL.muted, 'right');

  // dialogue strip
  ctx.fillStyle = PAL.dialogueBg;
  ctx.fillRect(0, GEO.dialogueY, 1280, 720 - GEO.dialogueY);
  ctx.fillStyle = PAL.gold; ctx.fillRect(0, GEO.dialogueY, 1280, 3);
  text(ctx, s.speaker, 28, GEO.dialogueY + 24, '700 14px Georgia, serif', PAL.gold);
  wrapText(ctx, '“' + s.message + '”', 28, GEO.dialogueY + 48, 852, 'italic 600 20px Georgia, serif', PAL.white);
  // shift log (right column of the strip)
  text(ctx, 'SHIFT LOG', 896, GEO.dialogueY + 24, '700 13px Georgia, serif', PAL.muted);
  s.log.slice(-3).forEach((line, i) => {
    text(ctx, '· ' + line, 896, GEO.dialogueY + 44 + i * 18, '600 12px Georgia, serif', '#c8d6e2');
  });
  text(ctx, 'Click a hotspot · Tab cycles · Enter uses · H hint · R restart', 1256, 712, '600 13px Georgia, serif', PAL.muted, 'right');
}

function wrapText(ctx, str, x, y, maxW, font, fill) {
  ctx.font = font; ctx.fillStyle = fill; ctx.textAlign = 'left';
  const words = str.split(' ');
  let line = '', yy = y;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, yy); line = w; yy += 24; }
    else line = test;
  }
  if (line) ctx.fillText(line, x, yy);
}
