// Signal Box No. 9 — shared layout and palette constants.
// The palette deliberately avoids the brown cottage interior of the mock:
// slate-teal walls, steel floor, dusk-blue window, signal red/green, brass.
export const W = 1280;
export const H = 720;

export const PAL = {
  ink: '#0d141c',
  wallTop: '#1d3242',
  wallBot: '#14242f',
  panel: '#243a4a',
  panelEdge: '#0a121a',
  steel: '#2c3e4e',
  steelLight: '#47657d',
  brass: '#d9a84e',
  brassDark: '#9a742f',
  cream: '#f3e7c8',
  paper: '#efe3c2',
  red: '#e5483c',
  redDark: '#7e211a',
  green: '#35d07f',
  greenDark: '#14532d',
  amber: '#ffb347',
  skyTop: '#2a4a7a',
  skyBot: '#7fb0d8',
  dusk: '#e88a4e',
  coat: '#b83a2e',
  scarf: '#f2c94c',
  skin: '#f2c49b',
  trousers: '#26313d',
  white: '#ffffff',
  muted: '#9fb4c4',
  dialogueBg: '#0b1119',
  gold: '#ffd75e',
};

// Scene geometry (1280x720 stage).
export const GEO = {
  titleBarH: 66,
  dialogueY: 592,
  window: { x: 742, y: 96, w: 492, h: 252 },
  timetable: { x: 64, y: 120, w: 196, h: 150 },
  telegraph: { x: 300, y: 128, w: 210, h: 118 },
  leverFrame: { x: 392, y: 300, w: 356, h: 250 },
  signal: { x: 1096, y: 356, w: 116, h: 196 },
  cabinet: { x: 988, y: 430, w: 88, h: 122 },
  signalman: { x: 196, y: 470 },
  floorY: 552,
};

export const LEVER_COUNT = 5;
export const CORRECT_LEVERS = [1, 3]; // zero-based: levers 2 and 4
export const TRAIN_TIME = '21:40';

export const FONT = {
  title: '700 30px Georgia, "Times New Roman", serif',
  subtitle: '600 16px Georgia, serif',
  label: '700 17px Georgia, serif',
  small: '600 14px Georgia, serif',
  dialogue: 'italic 600 22px Georgia, serif',
  hud: '700 19px Georgia, serif',
};
