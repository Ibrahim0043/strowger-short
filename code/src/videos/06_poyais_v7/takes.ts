// Continuous 3/4 diagonal orbital camera grammar for 06_poyais_v7.
import {K, type Props, type Take, type Kick, type Whip, type Flash} from '../../engine/camera/takes_api';
import {SHOT_REAL} from './timeline';

export const PROPS: Props = {
  londonSign: [[0.98, 0.95, 7.2], [0.55, 0.55, 0.25]],
  operaHouse: [[34.0, 2.8, -1.8], [3.5, 2.4, 1.2]],
  goldPile: [[31.5, 0.4, 5.8], [0.7, 0.5, 0.5]],
  mapBench: [[0.0, 1.0, 5.5], [0.85, 0.5, 0.4]],
  dollarsStack: [[0.58, 1.05, 5.55], [0.35, 0.45, 0.25]],
  goldChest: [[0.0, 0.4, 5.4], [0.55, 0.4, 0.35]],
  houseSign: [[2.1, 0.95, 6.7], [0.55, 0.55, 0.25]],
  shipMast: [[-34.0, 3.2, 2.2], [3.2, 2.6, 1.2]],
  rowboat: [[29.8, 1.0, 4.8], [1.4, 1.2, 0.8]],
  swampJungle: [[34.0, 2.2, -1.0], [3.2, 2.0, 1.0]],
  parisMapBench: [[64.0, 1.0, 5.8], [0.85, 0.5, 0.4]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    keys: [
      K(SHOT_REAL.hook, 'shopper2', 'WS', 26, 7, 44, {settle: [0.08, 0.35]}),
      K(2.6, ['shopper2', 'prop:londonSign'], 'MS', -22, 10, 40, {arc: 16, move: 'arc'}),
      K(5.3, 'shopper2', 'MCU', 22, 12, 36, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'paradise',
    keys: [
      K(SHOT_REAL.paradise, ['shopper2', 'prop:goldPile'], 'MS', 24, 9, 44, {arc: -16, move: 'arc', settle: [0.08, 0.35]}),
      K(10.8, ['shopper2', 'prop:goldPile'], 'MS', -24, 10, 40, {arc: 16, move: 'pullpush'}),
      K(13.4, 'shopper2', 'MCU', 22, 10, 36, {push: 1.1, move: 'dolly'}),
    ],
  },
  {
    name: 'forged',
    keys: [
      K(SHOT_REAL.forged, ['shopper2', 'prop:mapBench'], 'MCU', -26, 15, 38, {arc: 18, move: 'arc', settle: [0.07, 0.35]}),
      K(21.1, ['shopper2', 'prop:mapBench', 'prop:dollarsStack'], 'MS', 24, 15, 38, {push: 1.12, move: 'pullpush'}),
    ],
  },
  {
    name: 'bankers',
    keys: [
      K(SHOT_REAL.bankers, ['shopper2', 'prop:goldChest', 'goldman', 'preacher', 'magee'], 'MS', -22, 14, 42, {arc: 16, move: 'arc', settle: [0.07, 0.35]}),
      K(28.4, 'shopper2', 'MCU', 24, 12, 36, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'families',
    keys: [
      K(SHOT_REAL.families, ['man', 'woman', 'kid', 'prop:houseSign'], 'MS', 26, 11, 42, {arc: -18, move: 'arc', settle: [0.07, 0.35]}),
      K(34.1, ['man', 'woman', 'kid', 'shopper2'], 'MS', -22, 10, 42, {push: 1.1, move: 'pullpush'}),
    ],
  },
  {
    name: 'board',
    keys: [
      K(SHOT_REAL.board, ['man', 'woman', 'youngman', 'prop:shipMast'], 'WS', 26, 8, 46, {arc: -20, move: 'arc', settle: [0.08, 0.35]}),
      K(40.4, ['man', 'woman', 'youngman', 'kid', 'shopper'], 'MS', -24, 10, 42, {push: 1.08, move: 'dolly'}),
    ],
  },
  {
    name: 'anchor',
    keys: [
      K(SHOT_REAL.anchor, ['man', 'woman', 'youngman', 'goldman'], 'MS', 26, 9, 44, {arc: -16, move: 'arc', settle: [0.08, 0.35]}),
      K(46.4, ['man', 'woman', 'youngman', 'goldman'], 'MS', -22, 10, 38, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'jungle',
    keys: [
      K(SHOT_REAL.jungle, ['man', 'woman', 'youngman', 'goldman'], 'MS', 22, 10, 42, {arc: -16, move: 'arc', settle: [0.07, 0.3]}),
      K(54.2, ['man', 'woman', 'youngman', 'goldman'], 'MS', -22, 11, 38, {push: 1.16, move: 'dolly'}),
    ],
  },
  {
    name: 'escape',
    keys: [
      K(SHOT_REAL.escape, 'shopper2', 'MCU', 24, 13, 36, {arc: -14, push: 1.1, move: 'arc', settle: [0.06, 0.3]}),
    ],
  },
  {
    name: 'again',
    keys: [
      K(SHOT_REAL.again, ['shopper2', 'prop:parisMapBench', 'rancher', 'preacher', 'cop'], 'MS', -20, 13, 38, {arc: 18, push: 1.1, move: 'arc'}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
