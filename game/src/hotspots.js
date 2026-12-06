// Hotspot definitions, hit-testing and affordance rendering.
// Three headline hotspots (telegraph, lever frame, signal) plus the
// timetable, fuse cabinet and Elias himself for hints.
import { GEO, PAL } from './config.js';
import { leverKnobPos } from './scene.js';

export const HOTSPOTS = [
  { id: 'telegraph', verb: 'Read telegraph', box: () => ({ x: GEO.telegraph.x - 6, y: GEO.telegraph.y - 6, w: GEO.telegraph.w + 12, h: GEO.telegraph.h + 12 }) },
  { id: 'levers', verb: 'Pull levers', box: () => ({ x: GEO.leverFrame.x - 6, y: GEO.leverFrame.y - 6, w: GEO.leverFrame.w + 12, h: GEO.leverFrame.h + 12 }) },
  { id: 'signal', verb: 'Light signal', box: () => ({ x: GEO.signal.x - 8, y: GEO.signal.y - 34, w: GEO.signal.w + 16, h: GEO.signal.h + 66 }) },
  { id: 'cabinet', verb: 'Fuse cabinet', box: () => ({ x: GEO.cabinet.x - 6, y: GEO.cabinet.y - 6, w: GEO.cabinet.w + 12, h: GEO.cabinet.h + 12 }) },
  { id: 'timetable', verb: 'Read timetable', box: () => ({ x: GEO.timetable.x - 6, y: GEO.timetable.y - 6, w: GEO.timetable.w + 12, h: GEO.timetable.h + 12 }) },
  { id: 'elias', verb: 'Ask Elias', box: () => ({ x: GEO.signalman.x - 78, y: GEO.signalman.y - 190, w: 156, h: 280 }) },
];

export const FOCUS_ORDER = ['telegraph', 'levers', 'cabinet', 'signal', 'timetable', 'elias'];

export function hotspotAt(x, y) {
  // Levers: whole column inside the frame is clickable, pulled or not.
  const f = GEO.leverFrame;
  if (x >= f.x + 14 && x <= f.x + f.w - 14 && y >= f.y + 40 && y <= f.y + f.h - 30) {
    const i = Math.min(4, Math.max(0, Math.floor((x - (f.x + 14)) / 63)));
    return { id: 'lever', lever: i };
  }
  for (const h of HOTSPOTS) {
    const b = h.box();
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return { id: h.id };
  }
  return null;
}

export function drawAffordances(ctx, s, t) {
  for (const h of HOTSPOTS) {
    if (!['telegraph', 'levers', 'signal', 'cabinet'].includes(h.id)) continue;
    const b = h.box();
    const active = s.hover === h.id || s.focus === h.id;
    const pulse = 0.55 + Math.sin(t * 3) * 0.2;
    ctx.save();
    ctx.strokeStyle = active ? PAL.gold : `rgba(255,215,94,${pulse})`;
    ctx.lineWidth = active ? 4 : 3;
    ctx.setLineDash([11, 7]);
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.setLineDash([]);
    // verb label
    ctx.font = '700 16px Georgia, serif';
    const tw = ctx.measureText(h.verb).width + 22;
    const lx = b.x + b.w / 2 - tw / 2;
    const ly = b.y - 30;
    ctx.fillStyle = 'rgba(8,12,18,.88)';
    ctx.fillRect(lx, ly, tw, 26);
    ctx.strokeStyle = PAL.gold; ctx.lineWidth = 1.5; ctx.strokeRect(lx, ly, tw, 26);
    ctx.fillStyle = PAL.gold; ctx.textAlign = 'center';
    ctx.fillText(h.verb, b.x + b.w / 2, ly + 18);
    ctx.restore();
  }
  // focus ring for secondary hotspots
  if (s.focus && !['telegraph', 'levers', 'signal'].includes(s.focus)) {
    const h = HOTSPOTS.find((v) => v.id === s.focus);
    if (h) {
      const b = h.box();
      ctx.strokeStyle = PAL.white; ctx.lineWidth = 3; ctx.setLineDash([6, 5]);
      ctx.strokeRect(b.x, b.y, b.w, b.h); ctx.setLineDash([]);
    }
  }
}
