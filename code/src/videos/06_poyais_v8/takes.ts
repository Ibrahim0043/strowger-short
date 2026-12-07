// @RicksClips3000-style punchy camera grammar for 06_poyais_v8: tight MCU/CU heroes, crane overheads, and dramatic low angles.
import {K, type Props, type Take, type Kick, type Whip, type Flash} from '../../engine/camera/takes_api';
import {SHOT_REAL} from './timeline';

export const PROPS: Props = {
  londonSign: [[0.98, 0.95, 7.2], [0.55, 0.55, 0.25]],
  goldPile: [[31.5, 0.4, 5.8], [0.7, 0.5, 0.5]],
  printBench: [[-62.0, 1.0, 5.5], [0.85, 0.5, 0.4]],
  printDollars: [[-61.42, 1.05, 5.55], [0.35, 0.45, 0.25]],
  vaultChest: [[88.0, 0.95, 5.4], [0.7, 0.45, 0.4]],
  houseSign: [[2.1, 0.95, 6.7], [0.55, 0.55, 0.25]],
  shipMast: [[-34.0, 3.2, 2.2], [3.2, 2.6, 1.2]],
  rowboat: [[29.8, 1.0, 4.8], [1.4, 1.2, 0.8]],
  parisMapBench: [[64.0, 1.0, 5.8], [0.85, 0.5, 0.4]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    keys: [
      K(SHOT_REAL.hook, 'shopper2', 'MCU', 22, 8, 38, {push: 1.08, settle: [0.08, 0.35]}),
      K(2.5, ['shopper2', 'prop:londonSign'], 'MS', -24, 10, 40, {arc: 18, move: 'arc'}),
      K(5.2, 'shopper2', 'CU', 18, 12, 34, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'paradise',
    keys: [
      K(SHOT_REAL.paradise, ['shopper2', 'prop:goldPile'], 'MS', 24, 6, 44, {arc: -16, move: 'arc', settle: [0.08, 0.35]}),
      K(10.8, 'shopper2', 'MCU', -20, 10, 36, {arc: 14, move: 'pullpush'}),
      K(13.4, 'shopper2', 'CU', 20, 9, 34, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'forged',
    keys: [
      K(SHOT_REAL.forged, ['shopper2', 'prop:printBench'], 'MCU', -24, 34, 40, {crane: -16, arc: 16, move: 'arc', settle: [0.07, 0.35]}),
      K(20.9, 'shopper2', 'MCU', 22, 12, 36, {push: 1.14, move: 'dolly'}),
    ],
  },
  {
    name: 'bankers',
    keys: [
      K(SHOT_REAL.bankers, ['shopper2', 'prop:vaultChest', 'goldman', 'preacher', 'magee'], 'MS', -22, 15, 40, {arc: 16, move: 'arc', settle: [0.07, 0.35]}),
      K(27.8, 'shopper2', 'CU', 20, 10, 34, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'families',
    keys: [
      K(SHOT_REAL.families, ['man', 'woman', 'kid', 'prop:houseSign'], 'MS', 24, 11, 42, {arc: -16, move: 'arc', settle: [0.07, 0.35]}),
      K(34.1, ['man', 'shopper2'], 'MCU', -20, 10, 36, {push: 1.12, move: 'pullpush'}),
    ],
  },
  {
    name: 'board',
    keys: [
      K(SHOT_REAL.board, ['man', 'woman', 'youngman', 'prop:shipMast'], 'MS', 26, 6, 48, {sy: 0.08, crane: 6, arc: -18, move: 'arc', settle: [0.08, 0.35]}),
      K(40.2, ['man', 'woman', 'youngman', 'kid', 'shopper'], 'MS', -22, 9, 40, {sy: 0.12, push: 1.1, move: 'dolly'}),
    ],
  },
  {
    name: 'anchor',
    keys: [
      K(SHOT_REAL.anchor, 'man', 'MCU', 20, 8, 36, {push: 1.1, settle: [0.08, 0.35]}),
      K(46.2, ['man', 'woman', 'youngman', 'goldman'], 'MS', -22, 10, 38, {arc: 16, move: 'arc'}),
    ],
  },
  {
    name: 'jungle',
    keys: [
      K(SHOT_REAL.jungle, 'man', 'MCU', 18, 9, 36, {push: 1.12, settle: [0.07, 0.3]}),
      K(54.2, ['man', 'woman', 'youngman', 'goldman'], 'MS', -20, 12, 40, {arc: -14, move: 'dolly'}),
    ],
  },
  {
    name: 'escape',
    keys: [
      K(SHOT_REAL.escape, 'shopper2', 'CU', 22, 11, 34, {arc: -14, push: 1.12, move: 'arc', settle: [0.06, 0.3]}),
    ],
  },
  {
    name: 'again',
    keys: [
      K(SHOT_REAL.again, ['shopper2', 'prop:parisMapBench', 'rancher', 'preacher', 'cop'], 'MS', -20, 14, 38, {arc: 18, push: 1.1, move: 'arc'}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
