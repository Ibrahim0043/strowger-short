// Continuous 3/4 diagonal 3D camera choreography for 04_knight_v7 (03_CAMERA_GRAMMAR.md).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  heroScroll: [[-0.32, 0.80, 6.02], [0.24, 0.30, 0.14]],
  coinScales: [[-1.9, 1.15, 5.1], [0.80, 0.45, 0.30]],
  chest: [[1.6, 0.45, 5.3], [0.55, 0.45, 0.40]],
  stampPaper: [[-0.22, 1.06, 5.0], [0.36, 0.25, 0.32]],
  forestChest: [[44.3, 0.48, -14.75], [0.58, 0.46, 0.42]],
  forestPaper: [[45.15, 1.08, -13.55], [0.26, 0.32, 0.16]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: '3/4 diagonal push on knight & priest then sweeping orbit onto sealed Pardon',
    keys: [
      K(R.hook, ['knight', 'preacher'], 'MS', 30, 8, 44, {push: 1.14, arc: -12}),
      K(T('hook', 'yet.'), ['knight', 'prop:heroScroll'], 'MS', -26, 10, 42, {move: 'arc', lead: 0.25, dur: 0.75, push: 1.12}),
    ],
  },
  {
    name: 'pitch',
    why: '3D colonnade orbit + pullpush reveal across courtyard, well & cart',
    keys: [
      K(R.pitch, 'preacher', 'MS', -24, 7, 42, {push: 1.12, arc: 14}),
      K(T('pitch', 'coins.'), ['woman', 'preacher', 'prop:chest'], 'FS', 28, 9, 48, {move: 'pullpush', lead: 0.25, dur: 0.9, push: 1.08}),
    ],
  },
  {
    name: 'prices',
    why: 'continuous 3D orbit past escalating 3D gold pedestals & laughing priest',
    keys: [
      K(R.prices, 'prop:coinScales', 'MS', -18, 14, 42, {push: 1.14, arc: 16}),
      K(T('prices', 'Stealing'), ['prop:coinScales', 'preacher'], 'FS', 12, 10, 46, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.12}),
      K(T('prices', 'paid.'), ['prop:coinScales', 'preacher'], 'MS', 28, 8, 44, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.14}),
    ],
  },
  {
    name: 'queue',
    why: 'low diagonal coin-drop angle then brisk 3D dolly down waiting villagers',
    keys: [
      K(R.queue, ['preacher', 'prop:chest'], 'MS', 28, 12, 42, {push: 1.12, arc: -10}),
      K(T('queue', 'chest.'), ['woman', 'youngman', 'youngwoman', 'kid'], 'FS', -28, 8, 46, {move: 'dolly', lead: 0.25, dur: 0.95, push: 1.08}),
    ],
  },
  {
    name: 'deal',
    why: '3D diagonal follow as knight approaches then tight orbit around negotiation',
    keys: [
      K(R.deal, ['knight', 'preacher'], 'MS', 26, 7, 44, {push: 1.14, arc: -14}),
      K(T('deal', 'week.'), ['knight', 'preacher'], 'MCU', -24, 6, 40, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.12}),
    ],
  },
  {
    name: 'stamp',
    why: 'high 3/4 diagonal look at wax seal drop then crisp orbit to knight cheering',
    keys: [
      K(R.stamp, 'prop:stampPaper', 'MS', -14, 20, 38, {push: 1.12, arc: 10}),
      K(T('stamp', 'anyway.'), ['knight', 'preacher'], 'MS', 24, 8, 46, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.10}),
    ],
  },
  {
    name: 'forest',
    why: 'sweeping 3D woodland parallax orbit tracking heavy chest porters & priest',
    keys: [
      K(R.forest, ['man', 'rancher', 'preacher'], 'FS', 22, 8, 50, {push: 1.05, arc: -8}),
      K(T('forest', 'carry'), ['man', 'rancher', 'preacher'], 'FS', -20, 7, 48, {move: 'dolly', lead: 0.25, dur: 1.05, push: 1.06}),
    ],
  },
  {
    name: 'ambush',
    why: 'dynamic diagonal push-in revealing armored knight blocking the trail',
    keys: [
      K(R.ambush, ['knight', 'man', 'rancher', 'preacher'], 'FS', -28, 7, 48, {push: 1.18, arc: 14}),
    ],
  },
  {
    name: 'rob',
    why: '3/4 diagonal orbit across empty chest & knight hoisting coin sack',
    keys: [
      K(R.rob, ['preacher', 'prop:forestChest', 'knight'], 'FS', 26, 11, 46, {push: 1.16, arc: -16}),
    ],
  },
  {
    name: 'scream',
    why: 'tight spinning MCU pushing into furious screaming priest',
    keys: [
      K(R.scream, 'preacher', 'MCU', -22, 6, 38, {push: 1.20, arc: -14, crane: 6}),
    ],
  },
  {
    name: 'reveal',
    why: 'crisp counter-orbit onto knight calmly holding sealed Pardon',
    keys: [
      K(R.reveal, ['knight', 'prop:forestPaper'], 'MS', 28, 6, 40, {push: 1.16, arc: -14}),
    ],
  },
  {
    name: 'end',
    why: '3/4 reveal of stunned priest then final sweeping arc onto hero knight & scroll',
    keys: [
      K(R.end, ['preacher', 'knight', 'prop:forestPaper'], 'FS', -22, 7, 46, {push: 1.10, arc: 12}),
      K(T('end', 'to'), ['knight', 'prop:forestPaper'], 'MCU', 22, 7, 38, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.14}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
