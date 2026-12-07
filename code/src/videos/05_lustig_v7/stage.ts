// Staging for 05_lustig_v7: Victor Lustig (shopper2), Andre Poisson (magee), 5 Paris dealers, train escape.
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

  // Strolling Parisian pedestrians along clear Champs-de-Mars lanes (z = -0.35 inside arch, z = 3.05 near curb)
  const inParis = s.name !== 'forge' && s.name !== 'whisper' && s.name !== 'bribe' && s.name !== 'train';
  if (inParis) {
    const px1 = -2.0 + (f * 0.022) % 4.0;
    P.push({who: 'woman', p: [px1, 0, -0.35], act: 'walk', expr: 'happy', bg: true});
    const px2 = 3.6 - (f * 0.018) % 7.2;
    P.push({who: 'youngwoman', p: [px2, 0, 2.95], act: 'walk', expr: 'neutral', bg: true});
  }

  switch (s.name) {
    case 'hook':
      P.push({
        who: 'shopper2',
        p: [-0.45, 0, 7.25],
        ...seq(lf, [[0, 'present', 'smug'], [60, 'point', 'grin'], [130, 'proud', 'grin']]),
        gaze: 'cam',
      });
      break;

    case 'paper':
      P.push({
        who: 'shopper2',
        p: [-0.95, 0, 7.25],
        ...seq(lf, [[0, 'think', 'neutral'], [50, 'eureka', 'smug'], [115, 'point', 'grin']]),
        gaze: [-0.25, 1.0, 7.2],
      });
      break;

    case 'forge':
      // Lustig on left desk corner [42.3, 5.65]; 6 scrap dealers grouped clearly to the right [44.3..47.3]
      P.push({
        who: 'shopper2',
        p: [42.3, 0, 5.65],
        ...seq(lf, [[0, 'present', 'smug'], [55, 'talk', 'grin'], [115, 'point', 'proud']]),
        talk: lf > 40,
        gaze: [45.2, 1.1, 4.7],
      });
      P.push({who: 'man', p: [44.8, 0, 4.8], act: 'idle', expr: 'surprised', gaze: [42.3, 1.2, 5.65]});
      P.push({who: 'rancher', p: [45.38, 0, 4.55], act: 'talk', expr: 'neutral', gaze: [42.3, 1.2, 5.65]});
      P.push({who: 'youngman', p: [45.96, 0, 4.52], act: 'lookSide', expr: 'happy', gaze: [42.3, 1.2, 5.65]});
      P.push({who: 'magee', p: [46.54, 0, 4.62], act: 'talk', expr: 'surprised', gaze: [42.3, 1.2, 5.65]});
      P.push({who: 'goldman', p: [47.12, 0, 4.82], act: 'think', expr: 'happy', gaze: [42.3, 1.2, 5.65]});
      P.push({who: 'preacher', p: [47.7, 0, 5.05], act: 'idle', expr: 'smirk', gaze: [42.3, 1.2, 5.65]});
      break;

    case 'whisper':
      // Secretive pitch around brass Eiffel Tower model with all 6 dealers cleanly right-of-frame
      P.push({
        who: 'shopper2',
        p: [42.3, 0, 5.65],
        ...seq(lf, [[0, 'talk', 'smirk'], [85, 'present', 'smug'], [145, 'wink', 'grin']]),
        talk: true,
        gaze: [45.2, 1.1, 4.7],
      });
      P.push({who: 'man', p: [44.8, 0, 4.8], act: 'talk', expr: 'surprised', gaze: [43.45, 1.1, 5.75]});
      P.push({who: 'rancher', p: [45.38, 0, 4.55], act: 'cheer', expr: 'happy', gaze: [43.45, 1.1, 5.75]});
      P.push({who: 'youngman', p: [45.96, 0, 4.52], act: 'lookSide', expr: 'surprised', gaze: [43.45, 1.1, 5.75]});
      P.push({who: 'magee', p: [46.54, 0, 4.62], act: 'think', expr: 'surprised', gaze: [43.45, 1.1, 5.75]});
      P.push({who: 'goldman', p: [47.12, 0, 4.82], act: 'idle', expr: 'shock', gaze: [43.45, 1.1, 5.75]});
      P.push({who: 'preacher', p: [47.7, 0, 5.05], act: 'think', expr: 'smug', gaze: [43.45, 1.1, 5.75]});
      break;

    case 'limo':
      // Rented limousine arrives at gates; Lustig presents Eiffel Tower to inspecting dealers
      P.push({
        who: 'shopper2',
        p: [-1.4, 0, 6.7],
        ...seq(lf, [[0, 'present', 'proud'], [70, 'point', 'grin']]),
        gaze: [0.0, 2.2, 0.2],
      });
      P.push({who: 'magee', p: [-0.2, 0, 7.1], act: 'lookSide', expr: 'surprised', gaze: [0.0, 2.5, -2.0]});
      P.push({who: 'goldman', p: [1.1, 0, 7.2], act: 'talk', expr: 'happy', gaze: [0.0, 2.5, -2.0]});
      P.push({who: 'man', p: [2.1, 0, 7.0], act: 'think', expr: 'surprised', gaze: [0.0, 2.5, -2.0]});
      break;

    case 'panic':
      // Poisson panics that he'll lose the bid while rivals chat near limo
      P.push({
        who: 'magee',
        p: [-0.95 + 0.45 * Math.sin(lf * 0.08), 0, 7.15],
        ...seq(lf, [[0, 'lookSide', 'worried'], [50, 'shrug', 'shock']]),
        gaze: [1.2, 1.2, 7.2],
      });
      P.push({who: 'rancher', p: [1.1, 0, 7.1], act: 'talk', expr: 'smug', gaze: [2.1, 1.2, 7.3]});
      P.push({who: 'man', p: [2.1, 0, 7.3], act: 'cheer', expr: 'grin', gaze: [1.1, 1.2, 7.1]});
      break;

    case 'bribe':
      // Lustig shrugs about low civil servant pay; Poisson pushes cash suitcase + bribe!
      P.push({
        who: 'shopper2',
        p: [42.75, 0, 5.2],
        ...seq(lf, [[0, 'shrug', 'sad'], [65, 'talk', 'fake'], [140, 'wink', 'grin']]),
        talk: lf > 25 && lf < 140,
        gaze: [45.15, 1.15, 6.45],
      });
      P.push({
        who: 'magee',
        p: [45.15, 0, 6.45],
        ...seq(lf, [[0, 'think', 'worried'], [75, 'present', 'happy'], [155, 'cheer', 'grin']]),
        gaze: [44.0, 1.0, 5.75],
      });
      break;

    case 'train': {
      const walkX = -32.2 + 1.2 * ease(cl(lf / 60));
      P.push({
        who: 'shopper2',
        p: [walkX, 0, 7.3],
        ...seq(lf, [[0, 'walk', 'grin'], [55, 'wave', 'proud']]),
        gaze: 'cam',
      });
      P.push({who: 'cop', p: [-28.8, 0, 6.95], act: 'wave', expr: 'neutral', bg: true, gaze: [walkX, 1.2, 7.3]});
      break;
    }

    case 'silent':
      // Embarrassed Poisson stays silent in dusk promenade
      P.push({
        who: 'magee',
        p: [-0.25, 0, 7.15],
        ...seq(lf, [[0, 'lookSide', 'worried'], [58, 'slump', 'sad']]),
        gaze: 'cam',
      });
      break;

    case 'twice':
      // Triumphant Lustig returns at sunset and sells it twice!
      P.push({
        who: 'shopper2',
        p: [-0.35, 0, 7.25],
        ...seq(lf, [[0, 'proud', 'grin'], [35, 'wink', 'smug']]),
        gaze: 'cam',
      });
      break;
  }

  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
