// Puzzle state machine for Signal Box No. 9.
// Chain: read telegraph -> pull levers 2 & 4 -> fit fuse -> light signal -> train passes.
import { CORRECT_LEVERS, LEVER_COUNT } from './config.js';

export function createState() {
  return {
    step: 0, // 0 telegraph, 1 levers, 2 fuse, 3 signal, 4 train, 5 done
    telegraphRead: false,
    tapePrinted: 0, // 0..1 print animation
    levers: new Array(LEVER_COUNT).fill(false),
    leversLocked: false,
    fuseFitted: false,
    cabinetOpen: false,
    signalGreen: false,
    trainT: -1, // -1 idle off-screen, 0..1 crossing
    trainDone: false,
    selectedItem: null,
    hover: null,
    focus: null,
    hintLevel: 0,
    mistakes: 0,
    startedAt: 0,
    finishedAt: 0,
    inventory: ['lamp', 'fuse'],
    message: 'Night shift. The down train is due at 21:40 — first, the telegraph.',
    speaker: 'ELIAS, SIGNALMAN',
    log: ['Shift started. Signal red.'],
  };
}

export function progressOf(s) {
  let n = 0;
  if (s.telegraphRead) n += 1;
  if (s.leversLocked) n += 1;
  if (s.fuseFitted) n += 1;
  if (s.signalGreen) n += 1;
  if (s.trainDone) n += 1;
  return n;
}

export function say(s, speaker, message) {
  s.speaker = speaker;
  s.message = message;
}

export function logLine(s, line) {
  s.log.push(line);
  if (s.log.length > 4) s.log.shift();
}

export function readTelegraph(s) {
  if (s.telegraphRead) {
    say(s, 'TELEGRAPH TAPE', '“DOWN 21:40 · LEVERS 2 AND 4 · THEN GREEN.” Clear as brass.');
    return 'reread';
  }
  s.telegraphRead = true;
  s.step = 1;
  s.tapePrinted = 0.01;
  if (!s.inventory.includes('tape')) s.inventory = ['lamp', 'fuse', 'tape'];
  say(s, 'TELEGRAPH', '“DOWN 21:40 · LEVERS 2 AND 4 · THEN GREEN.” Right — levers two and four.');
  logLine(s, 'Telegraph: levers 2 and 4.');
  return 'read';
}

export function pullLever(s, i) {
  if (s.leversLocked) {
    say(s, 'ELIAS', 'The frame is locked for the down train. Hands off until she passes.');
    return 'locked';
  }
  if (!s.telegraphRead) {
    say(s, 'ELIAS', 'Never pull blind. The telegraph first — it tells me the road.');
    return 'blind';
  }
  s.levers[i] = !s.levers[i];
  const pulled = s.levers.map((v, j) => (v ? j : -1)).filter((v) => v >= 0);
  const correct = pulled.length === CORRECT_LEVERS.length && CORRECT_LEVERS.every((c) => s.levers[c]);
  if (correct) {
    s.leversLocked = true;
    s.step = 2;
    say(s, 'ELIAS', 'Two and four — clunk, clunk. The road is set. Now the signal needs its fuse.');
    logLine(s, 'Levers 2+4 pulled. Road set.');
    return 'correct';
  }
  if (pulled.length > 0 && !CORRECT_LEVERS.some((c) => pulled.includes(c))) {
    s.mistakes += 1;
    say(s, 'ELIAS', 'That lever sets the goods siding. The tape said two and four — back it goes.');
    return 'wrong';
  }
  say(s, 'ELIAS', pulled.length ? 'One down. The tape named two levers — two and four.' : 'Frame at rest. Two and four, Elias.');
  return 'partial';
}

export function fitFuse(s) {
  if (s.fuseFitted) {
    say(s, 'ELIAS', 'Fuse seated, contacts bright. She will light when I ask her.');
    return 'already';
  }
  if (!s.leversLocked) {
    say(s, 'ELIAS', 'Fuse after the road is set — order keeps a signalman honest. Levers first.');
    return 'order';
  }
  if (s.selectedItem !== 'fuse') {
    s.cabinetOpen = true;
    say(s, 'ELIAS', 'Cabinet open — empty fuse holder. Select the fuse in my satchel, then click here.');
    return 'need-select';
  }
  s.fuseFitted = true;
  s.cabinetOpen = true;
  s.selectedItem = null;
  s.step = 3;
  s.inventory = s.inventory.filter((id) => id !== 'fuse');
  say(s, 'ELIAS', 'Fuse in. Now the lamp — light her green for the 21:40.');
  logLine(s, 'Fuse fitted.');
  return 'fitted';
}

export function lightSignal(s) {
  if (s.signalGreen) {
    say(s, 'ELIAS', 'Green and steady. All she needs now is the train.');
    return 'already';
  }
  if (!s.fuseFitted) {
    say(s, 'ELIAS', 'Dead lamp. No fuse, no light — the cabinet by the signal wants one.');
    return 'no-fuse';
  }
  if (!s.leversLocked) {
    say(s, 'ELIAS', 'Green over an unset road? Never. Levers two and four first.');
    return 'no-road';
  }
  s.signalGreen = true;
  s.step = 4;
  s.trainT = 0;
  say(s, 'SIGNAL', 'Green. Down the line, a whistle answers — she is coming.');
  logLine(s, 'Signal GREEN.');
  return 'lit';
}

export function finishTrain(s) {
  s.trainDone = true;
  s.step = 5;
  if (!s.inventory.includes('stub')) s.inventory.push('stub');
  say(s, 'ELIAS', 'Through on time, tail lamp winking. Tea, then the 22:15. Good road, old girl.');
  logLine(s, '21:40 through on time.');
}

export function hintFor(s) {
  s.hintLevel += 1;
  if (s.step === 0) return 'Click the telegraph (top centre). Its tape names the levers.';
  if (s.step === 1) return 'Pull levers 2 and 4 on the lever frame. Click a lever to pull or return it.';
  if (s.step === 2) return 'Click the Fuse in the inventory strip, then click the signal cabinet.';
  if (s.step === 3) return 'Click the signal lamp on the right to light her green.';
  if (s.step === 4) return 'Watch the window — the train is crossing.';
  return 'Shift complete. Press R to work the night again.';
}
