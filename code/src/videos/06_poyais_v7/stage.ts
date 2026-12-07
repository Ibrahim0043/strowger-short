// Staging for 06_poyais_v7: Gregor MacGregor (shopper2), London Bankers, Families, Settlers, Paris Gentlemen.
import {TOTAL, shotAt, cl, ease} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];

  // Strolling London pedestrians in clean lanes between bank columns (z > 0.2) and benches (z < 4.5)
  const inLondon = s.name === 'hook' || s.name === 'forged' || s.name === 'bankers' || s.name === 'families';
  if (inLondon) {
    const px1 = -3.8 + (2.6 + f * 0.02) % 7.6;
    P.push({who: 'grandma', p: [px1, 0, 2.3], act: 'walk', expr: 'neutral', bg: true});
    const px2 = 3.8 - (3.8 + f * 0.018) % 7.6;
    P.push({who: 'youngman', p: [px2, 0, 3.1], act: 'walk', expr: 'happy', bg: true});
  }

  switch (s.name) {
    case 'hook':
      P.push({
        who: 'shopper2',
        p: [-0.45, 0, 7.2],
        ...seq(lf, [[0, 'walk', 'smug'], [38, 'present', 'grin'], [115, 'point', 'proud']]),
        gaze: 'cam',
      });
      break;

    case 'paradise':
      // Fantasy golden Poyais lagoon with Opera House & Gold piles behind gesturing MacGregor
      P.push({
        who: 'shopper2',
        p: [33.8, 0, 6.8],
        ...seq(lf, [[0, 'present', 'proud'], [75, 'point', 'grin'], [145, 'cheer', 'grin']]),
        gaze: 'cam',
      });
      break;

    case 'forged':
      // MacGregor at workshop print bench painting Poyais maps & fanning Poyais Dollars
      P.push({
        who: 'shopper2',
        p: [-1.25, 0, 5.7],
        ...seq(lf, [[0, 'think', 'smug'], [65, 'present', 'grin'], [140, 'eureka', 'smirk']]),
        gaze: [0.0, 1.1, 5.5],
      });
      break;

    case 'bankers':
      // MacGregor collects gold coffer & bonds from wealthy London bankers in clean crescent
      P.push({
        who: 'shopper2',
        p: [-1.25, 0, 5.7],
        ...seq(lf, [[0, 'present', 'smug'], [95, 'wink', 'grin']]),
        gaze: [0.8, 1.1, 5.0],
      });
      P.push({who: 'goldman', p: [0.3, 0, 4.7], act: 'present', expr: 'happy', gaze: [-1.25, 1.2, 5.7]});
      P.push({who: 'preacher', p: [1.1, 0, 4.65], act: 'talk', expr: 'smug', gaze: [-1.25, 1.2, 5.7]});
      P.push({who: 'magee', p: [1.9, 0, 4.85], act: 'cheer', expr: 'happy', gaze: [-1.25, 1.2, 5.7]});
      break;

    case 'families':
      // Working family sells home & savings to MacGregor for paper Poyais tickets
      P.push({
        who: 'man',
        p: [-1.15, 0, 6.9],
        ...seq(lf, [[0, 'talk', 'happy'], [80, 'present', 'grin']]),
        gaze: [1.0, 1.2, 6.8],
      });
      P.push({who: 'woman', p: [-0.35, 0, 6.95], act: 'cheer', expr: 'happy', gaze: [1.0, 1.2, 6.8]});
      P.push({who: 'kid', p: [0.3, 0, 7.15], act: 'bounce', expr: 'grin', gaze: [1.0, 1.2, 6.8]});
      P.push({
        who: 'shopper2',
        p: [1.15, 0, 6.8],
        ...seq(lf, [[0, 'present', 'smirk'], [85, 'wink', 'grin']]),
        gaze: [-0.4, 1.1, 6.9],
      });
      break;

    case 'board': {
      // Over 200 hopeful settlers march excitedly along dockside toward tall sailing ship gangplank
      const fwd = 1.6 * ease(cl(lf / 110));
      P.push({who: 'man', p: [-33.6, 0, 7.4 - fwd], act: 'walk', expr: 'happy', gaze: [-32.5, 1.4, 3.0]});
      P.push({who: 'woman', p: [-32.8, 0, 7.7 - fwd], act: 'walk', expr: 'grin', gaze: [-32.5, 1.4, 3.0]});
      P.push({who: 'youngman', p: [-31.9, 0, 7.5 - fwd], act: 'cheer', expr: 'happy', gaze: [-32.5, 1.4, 3.0]});
      P.push({who: 'kid', p: [-31.1, 0, 7.8 - fwd], act: 'bounce', expr: 'grin', gaze: [-32.5, 1.4, 3.0]});
      P.push({who: 'shopper', p: [-34.5, 0, 7.8 - fwd], act: 'walk', expr: 'happy', gaze: [-32.5, 1.4, 3.0]});
      break;
    }

    case 'anchor': {
      // Settlers step onto the Poyais shore shading eyes expecting marble palaces
      const step = 1.1 * ease(cl(lf / 110));
      P.push({who: 'man', p: [32.3, 0, 5.8 + step], act: 'lookSide', expr: 'surprised', gaze: [34.0, 2.0, -1.5]});
      P.push({who: 'woman', p: [33.1, 0, 6.0 + step], act: 'lookSide', expr: 'worried', gaze: [34.0, 2.0, -1.5]});
      P.push({who: 'youngman', p: [33.9, 0, 5.9 + step], act: 'shrug', expr: 'surprised', gaze: [34.0, 2.0, -1.5]});
      P.push({who: 'goldman', p: [34.7, 0, 6.1 + step], act: 'lookSide', expr: 'worried', gaze: [34.0, 2.0, -1.5]});
      break;
    }

    case 'jungle':
      // Instead: nothing there! Bewildered settlers swarmed by jungle mosquitos!
      P.push({
        who: 'man',
        p: [32.3, 0, 6.8],
        ...seq(lf, [[0, 'shrug', 'worried'], [75, 'slump', 'sad']]),
        gaze: 'cam',
      });
      P.push({who: 'woman', p: [33.2, 0, 7.0], act: 'slump', expr: 'sad', gaze: 'cam'});
      P.push({who: 'youngman', p: [34.1, 0, 6.85], act: 'lookSide', expr: 'worried', gaze: [32.3, 1.2, 6.8]});
      P.push({who: 'goldman', p: [35.0, 0, 7.0], act: 'tired', expr: 'tired', gaze: 'cam'});
      break;

    case 'escape':
      // Back in Paris parlor: MacGregor grins slyly beside Paris Poyais map!
      P.push({
        who: 'shopper2',
        p: [62.75, 0, 5.7],
        ...seq(lf, [[0, 'cross', 'smug'], [38, 'wink', 'grin']]),
        gaze: 'cam',
      });
      break;

    case 'again':
      // MacGregor pitches gullible Parisian buyers on the exact same fake country!
      P.push({
        who: 'shopper2',
        p: [62.75, 0, 5.7],
        ...seq(lf, [[0, 'present', 'grin'], [85, 'point', 'proud']]),
        talk: true,
        gaze: [65.2, 1.15, 4.9],
      });
      P.push({who: 'rancher', p: [64.65, 0, 4.9], act: 'talk', expr: 'happy', gaze: [62.75, 1.2, 5.7]});
      P.push({who: 'preacher', p: [65.35, 0, 4.72], act: 'think', expr: 'surprised', gaze: [62.75, 1.2, 5.7]});
      P.push({who: 'cop', p: [66.05, 0, 4.92], act: 'cheer', expr: 'grin', gaze: [62.75, 1.2, 5.7]});
      break;
  }

  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
