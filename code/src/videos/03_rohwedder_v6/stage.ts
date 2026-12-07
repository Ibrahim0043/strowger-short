// Staging for 03_rohwedder_v6 (Otto Rohwedder - Sliced Bread, 12 beats).
import {TOTAL, shotAt, cl} from '../../engine/core/clock';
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
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  K.push({p: [15.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-15.5, 0, 9.45], ry: Math.PI, col: '#a8443a'});

  switch (s.name) {
    case 'hook':
      P.push({
        who: 'shopper2',
        p: [12.35, 0, -0.35],
        ...seq(lf, [[0, 'present', 'proud'], [75, 'point', 'happy']]),
        gaze: 'cam',
      });
      break;

    case 'mock1':
      P.push({who: 'shopper2', p: [-4.2, 0, 6.0], act: 'talk', expr: 'happy', talk: true, gaze: [-5.6, 1.2, 6.1]});
      P.push({who: 'man', p: [-5.5, 0, 6.1], ...seq(lf, [[0, 'cross', 'smug'], [65, 'shrug', 'grin']]), gaze: [-4.2, 1.2, 6.0]});
      P.push({who: 'rancher', p: [-6.35, 0, 6.05], act: 'talk', expr: 'smirk', gaze: [-4.2, 1.2, 6.0]});
      break;

    case 'mock2':
      P.push({who: 'shopper2', p: [-3.95, 0, 6.0], act: 'slump', expr: 'worried', gaze: [-5.4, 1.2, 6.1]});
      P.push({who: 'man', p: [-5.35, 0, 6.1], act: 'point', expr: 'grin', talk: true, gaze: [-3.95, 1.2, 6.0]});
      P.push({who: 'rancher', p: [-6.3, 0, 6.05], act: 'cheer', expr: 'smug', talk: lf > 35, gaze: [-3.95, 1.2, 6.0]});
      break;

    case 'fail12':
      P.push({
        who: 'shopper2',
        p: [12.5, 0, -0.4],
        ...seq(lf, [[0, 'think', 'worried'], [65, 'slump', 'tired']]),
        gaze: [11.4, 1.0, -0.92],
      });
      break;

    case 'fail3':
      P.push({
        who: 'shopper2',
        p: [12.95, 0, -0.45],
        ...seq(lf, [[0, 'shrug', 'worried'], [70, 'slump', 'sad']]),
        gaze: [12.02, 1.0, -0.92],
      });
      break;

    case 'fire':
      // Shocked Rohwedder watches prototype burn in FireRoom (x=-14, z=-10)
      P.push({
        who: 'shopper2',
        p: [-15.25, 0, -11.3],
        ...seq(lf, [[0, 'slump', 'shock'], [95, 'slump', 'sad']]),
        gaze: [-13.6, 1.0, -12.2],
      });
      break;

    case 'turn1':
      P.push({
        who: 'shopper2',
        p: [12.35, 0, -0.35],
        ...seq(lf, [[0, 'think', 'worried'], [50, 'eureka', 'proud']]),
        gaze: 'cam',
      });
      break;

    case 'turn2':
      // Stands to the right while macro camera tracks the bread slicer & wax wrapper
      P.push({
        who: 'shopper2',
        p: [12.6, 0, -0.5],
        ...seq(lf, [[0, 'point', 'happy'], [85, 'cheer', 'proud']]),
        gaze: [11.45, 1.1, -0.92],
      });
      break;

    case 'line':
      // Long bakery queue outside BAKERY (x=-6.85)
      P.push({who: 'woman', p: [-5.15, 0, 5.65], act: 'cheer', expr: 'happy', gaze: [-6.85, 1.0, 5.1]});
      P.push({who: 'grandma', p: [-5.95, 0, 5.85], act: 'talk', expr: 'happy', gaze: [-6.85, 1.0, 5.1]});
      P.push({who: 'youngwoman', p: [-7.45, 0, 5.75], act: 'bounce', expr: 'happy', gaze: [-6.85, 1.0, 5.1]});
      P.push({who: 'kid', p: [-8.2, 0, 5.95], act: 'cheer', expr: 'grin', gaze: [-6.85, 1.0, 5.1]});
      P.push({who: 'youngman', p: [-8.95, 0, 5.75], act: 'talk', expr: 'happy', gaze: [-6.85, 1.0, 5.1]});
      break;

    case 'shelves':
      // Excited shopper & Rohwedder watching shelves empty inside BakeryRoom (x=11, z=-10)
      P.push({who: 'woman', p: [9.85, 0, -11.75], act: 'cheer', expr: 'happy', gaze: [11.0, 1.2, -12.5]});
      P.push({who: 'shopper2', p: [12.15, 0, -11.7], act: 'present', expr: 'proud', gaze: 'cam'});
      break;

    case 'beg':
      // Mocking bakers now begging Rohwedder outside BAKERY
      P.push({who: 'shopper2', p: [-4.2, 0, 6.0], act: 'cross', expr: 'proud', gaze: 'cam'});
      P.push({who: 'man', p: [-5.5, 0, 6.1], act: 'talk', expr: 'worried', talk: true, gaze: [-4.2, 1.2, 6.0]});
      P.push({who: 'rancher', p: [-6.35, 0, 6.05], act: 'shrug', expr: 'surprised', gaze: [-4.2, 1.2, 6.0]});
      break;

    case 'end':
      P.push({who: 'shopper2', p: [-5.5, 0, 5.55], act: 'present', expr: 'grin', gaze: 'cam'});
      P.push({who: 'man', p: [-7.9, 0, 5.75], act: 'cheer', expr: 'happy', gaze: [-6.85, 1.0, 5.1]});
      break;
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
