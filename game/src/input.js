// Pointer + keyboard input: turns clicks and keys into puzzle actions.
import { FOCUS_ORDER, hotspotAt } from './hotspots.js';
import { itemAt, ITEMS } from './inventory.js';
import { fitFuse, hintFor, lightSignal, pullLever, readTelegraph, say } from './state.js';
import { ensureAudio, sfx } from './audio.js';

export function activate(s, hit) {
  if (!hit) return null;
  if (hit.id === 'lever') {
    const r = pullLever(s, hit.lever);
    sfx(r === 'correct' ? 'lock' : r === 'wrong' ? 'wrong' : 'lever');
    return r;
  }
  switch (hit.id) {
    case 'telegraph': { const r = readTelegraph(s); sfx('telegraph'); return r; }
    case 'levers': {
      if (!s.telegraphRead) { say(s, 'ELIAS', 'The frame waits on the telegraph. Read the tape first.'); return 'blind'; }
      say(s, 'ELIAS', s.leversLocked ? 'Road set: levers two and four, locked.' : 'Click lever 2 and lever 4. The others set sidings I do not want.');
      return 'guide';
    }
    case 'cabinet': { const r = fitFuse(s); sfx(r === 'fitted' ? 'fuse' : 'click'); return r; }
    case 'signal': {
      if (s.selectedItem === 'lamp' && s.fuseFitted && !s.signalGreen) s.selectedItem = null;
      const r = lightSignal(s);
      sfx(r === 'lit' ? 'signal' : 'click');
      if (r === 'lit') { sfx('whistle'); sfx('train'); }
      return r;
    }
    case 'timetable':
      say(s, 'TIMETABLE', s.telegraphRead ? '21:40 down — levers 2 and 4, per the tape. Then 22:15 up.' : '21:40 down, 22:15 up. Which levers? The telegraph decides.');
      sfx('click'); return 'read';
    case 'elias': {
      say(s, 'ELIAS', hintFor(s));
      sfx('click'); return 'hint';
    }
    default: return null;
  }
}

export function attachInput(canvas, s, hooks) {
  function toGame(ev) {
    const r = canvas.getBoundingClientRect();
    return { x: (ev.clientX - r.left) * (1280 / r.width), y: (ev.clientY - r.top) * (720 / r.height) };
  }
  canvas.addEventListener('pointermove', (ev) => {
    const p = toGame(ev);
    const item = itemAt(s, p.x, p.y);
    const hit = hotspotAt(p.x, p.y);
    s.hover = item ? 'item:' + item : hit ? (hit.id === 'lever' ? 'levers' : hit.id) : null;
    canvas.style.cursor = (item || hit) ? 'pointer' : 'default';
  });
  canvas.addEventListener('pointerdown', (ev) => {
    ensureAudio();
    canvas.focus();
    const p = toGame(ev);
    const item = itemAt(s, p.x, p.y);
    if (item) {
      s.selectedItem = s.selectedItem === item ? null : item;
      say(s, ITEMS[item].name.toUpperCase(), ITEMS[item].desc + (s.selectedItem ? ' Selected — now click where it belongs.' : ''));
      sfx('click');
      hooks.onAction?.('select:' + item);
      return;
    }
    const hit = hotspotAt(p.x, p.y);
    const r = activate(s, hit);
    if (r) hooks.onAction?.(r);
  });
  canvas.addEventListener('keydown', (ev) => {
    ensureAudio();
    const k = ev.key;
    if (k === 'Tab') {
      ev.preventDefault();
      const i = FOCUS_ORDER.indexOf(s.focus);
      s.focus = FOCUS_ORDER[(i + (ev.shiftKey ? FOCUS_ORDER.length - 1 : 1)) % FOCUS_ORDER.length];
      s.hover = s.focus;
    } else if (k === 'Enter' || k === ' ') {
      ev.preventDefault();
      const r = activate(s, { id: s.focus || 'telegraph' });
      if (r) hooks.onAction?.(r);
    } else if (k >= '1' && k <= '5') {
      const r = activate(s, { id: 'lever', lever: Number(k) - 1 });
      if (r) hooks.onAction?.(r);
    } else if (k === 'h' || k === 'H') {
      say(s, 'ELIAS', hintFor(s));
    } else if (k === 'r' || k === 'R') {
      hooks.onRestart?.();
    }
  });
}
