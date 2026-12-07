// Staging for 06_poyais_v8: Gregor MacGregor + cast with hand-held props & expressive @RicksClips3000 actions.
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

  const inLondon = s.name === 'hook' || s.name === 'families';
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
        ...seq(lf, [[0, 'walk', 'smug'], [35, 'holdUp', 'grin'], [120, 'point', 'proud']]),
        propR: 'banknote_fan',
        propL: 'map_roll',
        gaze: 'cam',
      });
      break;

    case 'paradise':
      P.push({
        who: 'shopper2',
        p: [33.8, 0, 6.8],
        ...seq(lf, [[0, 'present', 'proud'], [70, 'holdUp', 'grin'], [145, 'cheer', 'grin']]),
        propR: 'gold_pouch',
        propL: 'map_roll',
        gaze: 'cam',
      });
      break;

    case 'forged':
      // Cutaway Print Shop: painting Poyais maps with quill -> holding up fresh printed banknotes
      P.push({
        who: 'shopper2',
        p: [-63.55, 0, 5.7],
        ...seq(lf, [[0, 'craft', 'smug'], [130, 'holdUp', 'grin']]),
        propR: lf >= 130 ? 'banknote_fan' : 'quill',
        propL: lf >= 130 ? 'map_roll' : undefined,
        gaze: lf >= 130 ? 'cam' : [-62.0, 1.1, 5.5],
      });
      break;

    case 'bankers':
      // Cutaway Bank Vault: presenting sealed bond & pouch while rich bankers inspect close up
      P.push({
        who: 'shopper2',
        p: [86.45, 0, 5.6],
        ...seq(lf, [[0, 'holdUp', 'smug'], [92, 'wink', 'grin']]),
        propR: 'deed',
        propL: 'gold_pouch',
        gaze: [89.4, 1.15, 4.9],
      });
      P.push({who: 'goldman', p: [89.3, 0, 4.9], act: 'present', expr: 'happy', propR: 'magnifying_glass', gaze: [86.45, 1.2, 5.6]});
      P.push({who: 'preacher', p: [90.15, 0, 4.75], act: 'talk', expr: 'smug', propR: 'gold_pouch', gaze: [86.45, 1.2, 5.6]});
      P.push({who: 'magee', p: [90.85, 0, 5.1], act: 'cheer', expr: 'happy', propR: 'deed', gaze: [86.45, 1.2, 5.6]});
      break;

    case 'families':
      P.push({
        who: 'man',
        p: [-1.15, 0, 6.9],
        ...seq(lf, [[0, 'clutch', 'happy'], [80, 'holdUp', 'grin']]),
        propR: 'deed',
        propL: 'luggage',
        gaze: [1.15, 1.2, 6.8],
      });
      P.push({who: 'woman', p: [-0.35, 0, 6.95], act: 'cheer', expr: 'happy', propL: 'map_roll', gaze: [1.15, 1.2, 6.8]});
      P.push({who: 'kid', p: [0.3, 0, 7.15], act: 'bounce', expr: 'grin', gaze: [1.15, 1.2, 6.8]});
      P.push({
        who: 'shopper2',
        p: [1.15, 0, 6.8],
        ...seq(lf, [[0, 'present', 'smirk'], [85, 'wink', 'grin']]),
        propR: 'deed',
        gaze: [-0.4, 1.1, 6.9],
      });
      break;

    case 'board': {
      const fwd = 1.6 * ease(cl(lf / 110));
      P.push({who: 'man', p: [-33.6, 0, 7.4 - fwd], act: 'walk', expr: 'happy', propL: 'luggage', propR: 'deed', gaze: [-32.5, 1.4, 3.0]});
      P.push({who: 'woman', p: [-32.8, 0, 7.7 - fwd], act: 'walk', expr: 'grin', propL: 'luggage', gaze: [-32.5, 1.4, 3.0]});
      P.push({who: 'youngman', p: [-31.9, 0, 7.5 - fwd], act: 'cheer', expr: 'happy', propR: 'map_roll', gaze: [-32.5, 1.4, 3.0]});
      P.push({who: 'kid', p: [-31.1, 0, 7.8 - fwd], act: 'bounce', expr: 'grin', gaze: [-32.5, 1.4, 3.0]});
      P.push({who: 'shopper', p: [-34.5, 0, 7.8 - fwd], act: 'walk', expr: 'happy', propL: 'luggage', gaze: [-32.5, 1.4, 3.0]});
      break;
    }

    case 'anchor': {
      const step = 1.1 * ease(cl(lf / 110));
      P.push({who: 'man', p: [32.15, 0, 5.8 + step], act: 'spyglass', expr: 'surprised', propR: 'spyglass', gaze: [34.0, 2.0, -1.5]});
      P.push({who: 'woman', p: [33.4, 0, 6.0 + step], act: 'lookSide', expr: 'worried', propL: 'map_roll', gaze: [34.0, 2.0, -1.5]});
      P.push({who: 'youngman', p: [34.15, 0, 5.9 + step], act: 'shrug', expr: 'surprised', gaze: [34.0, 2.0, -1.5]});
      P.push({who: 'goldman', p: [34.9, 0, 6.1 + step], act: 'lookSide', expr: 'worried', gaze: [34.0, 2.0, -1.5]});
      break;
    }

    case 'jungle':
      P.push({
        who: 'man',
        p: [32.3, 0, 6.8],
        ...seq(lf, [[0, 'swat', 'worried'], [85, 'slump', 'sad']]),
        propR: 'swatter',
        sweat: true,
        gaze: 'cam',
      });
      P.push({who: 'woman', p: [33.2, 0, 7.0], act: 'slump', expr: 'sad', sweat: true, gaze: 'cam'});
      P.push({who: 'youngman', p: [34.1, 0, 6.85], act: 'lookSide', expr: 'worried', propL: 'map_roll', gaze: [32.3, 1.2, 6.8]});
      P.push({who: 'goldman', p: [35.0, 0, 7.0], act: 'tired', expr: 'tired', sweat: true, gaze: 'cam'});
      break;

    case 'escape':
      P.push({
        who: 'shopper2',
        p: [62.55, 0, 5.7],
        ...seq(lf, [[0, 'cross', 'smug'], [35, 'wink', 'grin']]),
        propR: 'banknote_fan',
        propL: 'map_roll',
        gaze: 'cam',
      });
      break;

    case 'again':
      P.push({
        who: 'shopper2',
        p: [62.55, 0, 5.7],
        ...seq(lf, [[0, 'holdUp', 'grin'], [85, 'point', 'proud']]),
        propR: 'banknote_fan',
        talk: true,
        gaze: [65.2, 1.15, 4.9],
      });
      P.push({who: 'rancher', p: [64.65, 0, 4.9], act: 'talk', expr: 'happy', propR: 'magnifying_glass', gaze: [62.55, 1.2, 5.7]});
      P.push({who: 'preacher', p: [65.35, 0, 4.72], act: 'think', expr: 'surprised', gaze: [62.55, 1.2, 5.7]});
      P.push({who: 'cop', p: [66.05, 0, 4.92], act: 'cheer', expr: 'grin', propR: 'gold_pouch', gaze: [62.55, 1.2, 5.7]});
      break;
  }

  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
