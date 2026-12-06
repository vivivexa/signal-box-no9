// Staged screenshot states (?shot=cover|mid|signal|ending) so the hand-in
// screenshots are real renders of this game's own code at known moments.
// Cover is staged one step in: the tape is read, the road is half-set.
import { fitFuse, finishTrain, lightSignal, pullLever, readTelegraph } from './state.js';

export function stageShot(s, name) {
  if (name === 'cover') {
    readTelegraph(s);
    s.tapePrinted = 1;
    pullLever(s, 1); // lever 2 pulled, lever 4 still to go
    s.hover = 'levers';
  } else if (name === 'mid') {
    readTelegraph(s);
    s.tapePrinted = 1;
    pullLever(s, 1);
    pullLever(s, 3);
    s.selectedItem = 'fuse';
    s.cabinetOpen = true;
    s.message = 'Road set. Fuse selected — into the cabinet it goes.';
    s.hover = 'cabinet';
  } else if (name === 'signal') {
    readTelegraph(s);
    s.tapePrinted = 1;
    pullLever(s, 1);
    pullLever(s, 3);
    s.selectedItem = 'fuse';
    fitFuse(s);
    lightSignal(s);
    s.trainT = 0.18;
  } else if (name === 'ending') {
    readTelegraph(s);
    s.tapePrinted = 1;
    pullLever(s, 1);
    pullLever(s, 3);
    s.selectedItem = 'fuse';
    fitFuse(s);
    lightSignal(s);
    s.trainT = 0.55;
    finishTrain(s);
    s.trainT = 0.55;
  }
  return s;
}
