// Inventory strip: always shows the carried objects (starts with two).
// Click an object to select it, then click where it belongs.
import { GEO, PAL } from './config.js';

export const ITEMS = {
  lamp: { name: 'Signal lamp', desc: 'Brass hand lamp, trimmed and ready.' },
  fuse: { name: 'Fuse', desc: 'A bright spare fuse for the signal cabinet.' },
  tape: { name: 'Tape 2·4', desc: 'Telegraph tape: “DOWN 21:40 · LEVERS 2 AND 4 · THEN GREEN.”' },
  stub: { name: 'Ticket stub', desc: 'The 21:40 down, through on time. A keepsake.' },
};

const STRIP_Y = 664;
const SLOT_W = 176;
const SLOT_X0 = 150;

export function slotBox(i) {
  return { x: SLOT_X0 + i * (SLOT_W + 12), y: STRIP_Y, w: SLOT_W, h: 46 };
}

export function itemAt(s, x, y) {
  for (let i = 0; i < s.inventory.length; i++) {
    const b = slotBox(i);
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return s.inventory[i];
  }
  return null;
}

export function drawInventory(ctx, s) {
  ctx.font = '700 14px Georgia, serif'; ctx.fillStyle = PAL.gold; ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 28, STRIP_Y + 22);
  ctx.font = '600 12px Georgia, serif'; ctx.fillStyle = PAL.muted;
  ctx.fillText(s.selectedItem ? 'selected: ' + ITEMS[s.selectedItem].name : 'click to select', 28, STRIP_Y + 42);
  s.inventory.forEach((id, i) => {
    const b = slotBox(i);
    const sel = s.selectedItem === id;
    ctx.fillStyle = sel ? '#3d3423' : '#232f3d';
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.strokeStyle = sel ? PAL.gold : '#47657d'; ctx.lineWidth = sel ? 3 : 2;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    drawItemIcon(ctx, id, b.x + 28, b.y + 23);
    ctx.font = '700 17px Georgia, serif'; ctx.fillStyle = PAL.white; ctx.textAlign = 'left';
    ctx.fillText(ITEMS[id].name, b.x + 54, b.y + 30);
  });
}

function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  if (id === 'lamp') {
    ctx.fillStyle = PAL.brassDark; ctx.fillRect(cx - 11, cy - 14, 22, 28);
    ctx.fillStyle = PAL.amber; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.brass; ctx.beginPath(); ctx.arc(cx, cy - 16, 8, Math.PI, 0); ctx.stroke();
  } else if (id === 'fuse') {
    ctx.fillStyle = '#dfe6ec'; ctx.fillRect(cx - 16, cy - 6, 32, 12);
    ctx.fillStyle = PAL.brass; ctx.fillRect(cx - 20, cy - 8, 6, 16); ctx.fillRect(cx + 14, cy - 8, 6, 16);
    ctx.fillStyle = PAL.red; ctx.fillRect(cx - 3, cy - 3, 6, 6);
  } else if (id === 'tape') {
    ctx.fillStyle = PAL.cream; ctx.fillRect(cx - 18, cy - 10, 36, 20);
    ctx.fillStyle = '#33302a'; ctx.font = '700 8px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('2 · 4', cx, cy + 3);
  } else if (id === 'stub') {
    ctx.fillStyle = '#b8d4ea'; ctx.fillRect(cx - 18, cy - 11, 36, 22);
    ctx.fillStyle = '#274b63'; ctx.font = '700 9px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('21:40', cx, cy + 3);
  }
  ctx.restore();
}
