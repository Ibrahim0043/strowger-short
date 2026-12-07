// Staging for 02_strowger_v1 (13 beats across 60.5 s).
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
  // Keep parked story cars out of the street-truck framing around x=-8..2
  K.push({p: [16.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-14.0, 0, 9.45], ry: Math.PI, col: '#a8443a'});

  switch (s.name) {
    case 'hook':
      // Strowger hunched / angry at workshop workbench with collar box
      P.push({
        who: 'magee',
        p: [12.3, 0, -0.35],
        ...seq(lf, [[0, 'point', 'angry'], [55, 'flex', 'rage']]),
        gaze: 'cam',
      });
      break;

    case 'silent':
      // Empty silent funeral parlor; Strowger slumps next to silent phone desk
      P.push({
        who: 'magee',
        p: [-15.1, 0, -11.7],
        ...seq(lf, [[0, 'slump', 'sad'], [90, 'shrug', 'tired']]),
        gaze: [-13.35, 1.0, -12.35],
      });
      break;

    case 'caller':
      // Downtown caller at sidewalk phone booth
      P.push({
        who: 'shopper2',
        p: [-17.5, 0, 5.75],
        ...seq(lf, [[0, 'talk', 'worried'], [70, 'shrug', 'surprised']]),
        talk: lf < 95,
        gaze: [-17.5, 1.35, 5.05],
      });
      break;

    case 'gatekeeper':
      // Switchboard operator guarding the board (x=11, z=-10)
      P.push({
        who: 'woman',
        p: [10.1, 0, -11.4],
        ...seq(lf, [[0, 'cross', 'smug'], [35, 'point', 'smirk']]),
        gaze: 'cam',
      });
      break;

    case 'betrayal':
      // Operator + rival undertaker stepping in behind her
      P.push({who: 'woman', p: [9.8, 0, -11.4], act: 'talk', expr: 'smirk', talk: true, gaze: [12.2, 1.2, -11.5]});
      P.push({who: 'preacher', p: [12.2 - 0.35 * cl(lf / 45), 0, -11.5], act: 'proud', expr: 'grin', gaze: [9.8, 1.2, -11.4]});
      break;

    case 'misdirect':
      // Operator plugs call into husband's jack while rival cheers/grins
      P.push({
        who: 'woman',
        p: [9.9, 0, -11.45],
        ...seq(lf, [[0, 'point', 'smirk'], [45, 'present', 'happy']]),
        gaze: [11.45, 1.2, -12.3],
      });
      P.push({
        who: 'preacher',
        p: [13.2, 0, -11.35],
        ...seq(lf, [[0, 'idle', 'smug'], [55, 'cheer', 'grin']]),
        gaze: 'cam',
      });
      break;

    case 'collar':
      // Strowger back in workshop poking pins into the collar box
      P.push({
        who: 'magee',
        p: [12.3, 0, -0.35],
        ...seq(lf, [[0, 'think', 'worried'], [45, 'eureka', 'happy']]),
        gaze: [11.45, 1.05, -0.92],
      });
      break;

    case 'mockery':
      // Townspeople laughing on sidewalk outside Strowger's window
      P.push({who: 'youngman', p: [-1.1, 0, 5.6], ...seq(lf, [[0, 'point', 'grin'], [45, 'shrug', 'smug']]), talk: lf > 30, gaze: [0, 1.3, 4.2]});
      P.push({who: 'shopper', p: [0.3, 0, 5.9], ...seq(lf, [[0, 'talk', 'happy'], [50, 'point', 'grin']]), talk: lf > 55, gaze: [-1.1, 1.2, 5.6]});
      P.push({who: 'rancher', p: [1.5, 0, 5.55], act: 'cross', expr: 'smirk', gaze: [0.3, 1.2, 5.9]});
      break;

    case 'worse':
      // Empty Strowger storefront (x=0) vs packed Rival storefront (x=-6.85)
      P.push({who: 'magee', p: [0.0, 0, 5.3], act: 'slump', expr: 'sad', gaze: [-6.4, 1.2, 6.2]});
      P.push({who: 'preacher', p: [-6.4, 0, 6.2], act: 'proud', expr: 'grin', gaze: 'cam'});
      P.push({who: 'grandma', p: [-5.0, 0, 5.4], act: 'talk', expr: 'happy', gaze: [-6.4, 1.2, 6.2]});
      P.push({who: 'youngman', p: [-8.7, 0, 5.5], act: 'cheer', expr: 'happy', gaze: [-6.4, 1.2, 6.2]});
      P.push({who: 'shopper', p: [-5.8, 0, 5.45], act: 'idle', expr: 'happy', gaze: [-6.4, 1.2, 6.2]});
      P.push({who: 'rancher', p: [-8.0, 0, 6.15], act: 'talk', expr: 'smug', gaze: [-6.4, 1.2, 6.2]});
      break;

    case 'turn':
      // Strowger reveals the collar-box pins in workshop
      P.push({who: 'magee', p: [12.35, 0, -0.4], act: 'present', expr: 'proud', gaze: 'cam'});
      break;

    case 'mech':
      // Strowger stands clear to the right while macro camera tracks the collar-box wiper arm
      P.push({
        who: 'magee',
        p: [12.55, 0, -0.55],
        ...seq(lf, [[0, 'point', 'happy'], [75, 'cheer', 'proud']]),
        gaze: [11.45, 1.1, -0.92],
      });
      break;

    case 'scale':
      // Automated racks rise in Exchange Room (x=11, z=-10)
      P.push({who: 'magee', p: [9.6, 0, -10.8], act: 'present', expr: 'proud', gaze: 'cam'});
      P.push({who: 'woman', p: [12.4, 0, -11.3], act: 'shrug', expr: 'surprised', gaze: [11.0, 1.1, -10.8]});
      break;

    case 'karma':
      // Operator shocked beside unplugged switchboard; collar box center-stage
      P.push({who: 'woman', p: [9.6, 0, -11.2], act: 'slump', expr: 'shock', gaze: [11.0, 1.0, -10.8]});
      P.push({who: 'magee', p: [12.5, 0, -10.9], act: 'proud', expr: 'grin', gaze: 'cam'});
      break;
  }

  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
