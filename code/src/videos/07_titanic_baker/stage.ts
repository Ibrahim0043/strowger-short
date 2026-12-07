// Staging for 07_titanic_baker: Chief Baker Charles Joughin + galley staff & passengers.
import {TOTAL, shotAt} from '../../engine/core/clock';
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
      P.push({
        who: 'baker',
        p: [0.0, 0, 6.2],
        ...seq(lf, [[0, 'present', 'smug'], [90, 'holdUp', 'neutral'], [170, 'wink', 'smirk']]),
        propR: 'whiskey_glass',
        propL: 'bread_loaf',
        gaze: 'cam',
      });
      break;

    case 'kitchen':
      P.push({
        who: 'baker',
        p: [32.3, 0, 5.6],
        ...seq(lf, [[0, 'craft', 'happy'], [80, 'holdUp', 'proud']]),
        propR: lf >= 80 ? 'bread_loaf' : 'rolling_pin',
        gaze: lf >= 80 ? 'cam' : [34.0, 0.9, 5.2],
      });
      P.push({who: 'man', p: [35.5, 0, 5.5], act: 'craft', expr: 'happy', propR: 'rolling_pin', gaze: [34.0, 0.9, 5.2]});
      P.push({who: 'youngman', p: [34.1, 0, 4.35], act: 'present', expr: 'grin', propR: 'bread_loaf', gaze: [32.3, 1.1, 5.6]});
      break;

    case 'bunk':
      // Iceberg bumps at midnight -> sleepy Chief Baker shrugs & goes back to sleep on his bunk!
      P.push({
        who: 'baker',
        p: [-35.1, 0, 4.45],
        sit: true,
        ...seq(lf, [[0, 'lookSide', 'surprised'], [42, 'shrug', 'tired'], [82, 'slump', 'closed']]),
        gaze: [-36.2, 1.8, 1.0],
      });
      break;

    case 'loaves':
      P.push({
        who: 'baker',
        p: [67.2, 0, 5.8],
        ...seq(lf, [[0, 'present', 'happy'], [75, 'walk', 'proud']]),
        propR: 'bread_loaf',
        propL: 'bread_loaf',
        gaze: [69.3, 1.1, 5.1],
      });
      P.push({who: 'youngman', p: [68.2, 0, 5.6], act: 'holdUp', expr: 'happy', propR: 'bread_loaf', gaze: [69.3, 1.1, 5.1]});
      P.push({who: 'woman', p: [69.3, 0, 5.1], act: 'clutch', expr: 'worried', propL: 'luggage', gaze: [67.2, 1.1, 5.8]});
      P.push({who: 'kid', p: [70.1, 0, 5.2], act: 'lookSide', expr: 'surprised', gaze: [67.2, 1.1, 5.8]});
      break;

    case 'whiskey':
      P.push({
        who: 'baker',
        p: [-33.8, 0, 5.6],
        ...seq(lf, [[0, 'cross', 'neutral'], [68, 'holdUp', 'smug'], [140, 'wink', 'grin']]),
        propR: 'whiskey_glass',
        gaze: 'cam',
      });
      break;

    case 'chairs':
      P.push({
        who: 'baker',
        p: [0.0, 0, 6.2],
        ...seq(lf, [[0, 'holdUp', 'proud'], [70, 'push', 'happy']]),
        propR: 'deck_chair',
        propL: 'whiskey_glass',
        gaze: [2.0, 0.8, 3.0],
      });
      break;

    case 'railing':
      P.push({
        who: 'baker',
        p: [0.0, 0, 6.2],
        ...seq(lf, [[0, 'lookSide', 'neutral'], [80, 'proud', 'smirk']]),
        propL: 'whiskey_glass',
        gaze: 'cam',
      });
      break;

    case 'elevator':
      // Stern sinks straight down into the ocean waves behind him while Charles stays calm & dry!
      P.push({
        who: 'baker',
        p: [0.0, 0, 6.2],
        ...seq(lf, [[0, 'idle', 'neutral'], [90, 'holdUp', 'smirk']]),
        propR: 'whiskey_glass',
        gaze: 'cam',
      });
      break;

    case 'tread':
      // Calmly treading icy water, waking at dawn with slightly swollen feet!
      P.push({
        who: 'baker',
        p: [120.0, 0, 6.2],
        ...seq(lf, [[0, 'wave', 'neutral'], [110, 'shrug', 'smirk']]),
        propL: 'bread_loaf',
        gaze: 'cam',
      });
      break;

    case 'twist':
      P.push({
        who: 'baker',
        p: [148.0, 0, 6.2],
        ...seq(lf, [[0, 'proud', 'smug'], [40, 'wink', 'grin']]),
        propR: 'whiskey_glass',
        propL: 'bread_loaf',
        gaze: 'cam',
      });
      break;
  }

  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
