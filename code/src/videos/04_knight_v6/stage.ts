// Staging for 04_knight_v6 ("The Knight Who Bought Forgiveness", 12 beats).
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

  switch (s.name) {
    case 'hook':
      // Knight shows stamped pardon while delighted priest holds open chest
      P.push({who: 'knight', p: [-0.85, 0, 5.95], ...seq(lf, [[0, 'present', 'grin'], [55, 'point', 'proud']]), gaze: 'cam'});
      P.push({who: 'preacher', p: [0.85, 0, 5.95], act: 'cheer', expr: 'grin', gaze: [-0.85, 1.2, 5.95]});
      break;

    case 'pitch':
      // Priest pitches indulgences in front of booth while townsfolk watch
      P.push({who: 'preacher', p: [0.1, 0, 5.65], ...seq(lf, [[0, 'talk', 'grin'], [55, 'present', 'happy']]), talk: true, gaze: 'cam'});
      P.push({who: 'woman', p: [-2.15, 0, 6.25], act: 'talk', expr: 'surprised', gaze: [0.1, 1.2, 5.65]});
      P.push({who: 'man', p: [2.25, 0, 6.25], act: 'think', expr: 'surprised', gaze: [0.1, 1.2, 5.65]});
      break;

    case 'prices':
      // Price tiers escalating: lying -> stealing -> worse the sin
      P.push({who: 'preacher', p: [-0.25, 0, 5.65], ...seq(lf, [[0, 'point', 'smug'], [60, 'cheer', 'grin']]), talk: true, gaze: [-1.75, 1.25, 4.8]});
      break;

    case 'queue':
      // Line of people approaching priest & huge iron chest
      P.push({who: 'preacher', p: [0.75, 0, 5.6], act: 'cheer', expr: 'grin', gaze: [-0.5, 1.2, 5.8]});
      P.push({who: 'woman', p: [-0.6, 0, 5.85], act: 'present', expr: 'happy', gaze: [1.6, 0.7, 5.3]});
      P.push({who: 'grandma', p: [-1.55, 0, 5.95], act: 'talk', expr: 'surprised', gaze: [1.6, 0.7, 5.3]});
      P.push({who: 'youngman', p: [-2.5, 0, 5.9], act: 'idle', expr: 'worried', gaze: [1.6, 0.7, 5.3]});
      P.push({who: 'youngwoman', p: [-3.45, 0, 6.0], act: 'think', expr: 'happy', gaze: [1.6, 0.7, 5.3]});
      break;

    case 'deal': {
      // Knight steps up toward booth and negotiates future forgiveness
      const kX = -1.6 + 0.85 * ease(cl(lf / 45));
      P.push({who: 'knight', p: [kX, 0, 5.85], ...seq(lf, [[0, 'walk', 'smirk'], [45, 'talk', 'smirk'], [95, 'shrug', 'grin']]), talk: lf > 35, gaze: [0.85, 1.2, 5.85]});
      P.push({who: 'preacher', p: [0.85, 0, 5.85], ...seq(lf, [[0, 'idle', 'surprised'], [65, 'think', 'surprised']]), gaze: [kX, 1.2, 5.85]});
      break;
    }

    case 'stamp':
      // Priest hesitates -> takes extra gold -> stamps pardon paper
      P.push({who: 'preacher', p: [1.05, 0, 5.85], ...seq(lf, [[0, 'think', 'worried'], [50, 'present', 'smug'], [74, 'point', 'grin']]), gaze: [-0.22, 1.0, 4.98]});
      P.push({who: 'knight', p: [-1.25, 0, 5.85], ...seq(lf, [[0, 'idle', 'smirk'], [74, 'cheer', 'grin']]), gaze: [1.05, 1.2, 5.85]});
      break;

    case 'forest': {
      // Two men carry heavy overflowing chest along dirt forest road; priest trails gladly
      const shift = 3.4 * ease(cl(lf / 160));
      P.push({who: 'man', p: [42.25 + shift, 0, -14.0], act: 'tiredWalk', expr: 'tired', gaze: [47 + shift, 1.0, -14.0]});
      P.push({who: 'rancher', p: [39.35 + shift, 0, -14.0], act: 'tiredWalk', expr: 'tired', gaze: [47 + shift, 1.0, -14.0]});
      P.push({who: 'preacher', p: [38.0 + shift, 0, -13.95], act: 'walk', expr: 'smug', gaze: [45 + shift, 1.1, -14.0]});
      break;
    }

    case 'ambush':
      // Knight steps out ahead on the road blocking the porters & priest
      P.push({who: 'knight', p: [45.9, 0, -13.95], act: 'cross', expr: 'smug', gaze: [43.4, 1.2, -14.0]});
      P.push({who: 'man', p: [43.5, 0, -14.65], act: 'slump', expr: 'shock', gaze: [45.9, 1.2, -13.95]});
      P.push({who: 'rancher', p: [42.4, 0, -13.4], act: 'shrug', expr: 'surprised', gaze: [45.9, 1.2, -13.95]});
      P.push({who: 'preacher', p: [41.5, 0, -14.0], act: 'idle', expr: 'worried', gaze: [45.9, 1.2, -13.95]});
      break;

    case 'rob':
      // Knight takes every coin; chest stands empty
      P.push({who: 'knight', p: [45.75, 0, -13.95], act: 'pull', expr: 'grin', gaze: [44.3, 0.7, -14.0]});
      P.push({who: 'preacher', p: [43.25, 0, -14.0], act: 'slump', expr: 'shock', gaze: [45.75, 1.1, -13.95]});
      break;

    case 'scream':
      // Priest screams angrily that knight will go to hell
      P.push({who: 'preacher', p: [43.25, 0, -14.0], act: 'point', expr: 'rage', talk: true, gaze: [45.8, 1.2, -13.95]});
      P.push({who: 'knight', p: [45.8, 0, -13.95], act: 'cross', expr: 'smirk', gaze: [43.25, 1.2, -14.0]});
      break;

    case 'reveal':
      // Calm knight holds up the stamped paper
      P.push({who: 'knight', p: [45.75, 0, -13.95], act: 'present', expr: 'grin', gaze: 'cam'});
      P.push({who: 'preacher', p: [43.25, 0, -14.0], act: 'slump', expr: 'surprised', gaze: [45.3, 1.12, -13.5]});
      break;

    case 'end':
      // Punchline hold: stunned priest vs smiling knight & stamped Pardon paper
      P.push({who: 'preacher', p: [43.25, 0, -14.0], act: 'slump', expr: 'shock', gaze: [45.3, 1.12, -13.5]});
      P.push({who: 'knight', p: [45.8, 0, -13.95], act: 'proud', expr: 'proud', gaze: 'cam'});
      break;
  }

  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
