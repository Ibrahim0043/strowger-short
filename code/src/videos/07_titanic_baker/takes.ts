// @RicksClips3000-style punchy camera grammar for 07_titanic_baker.
import {K, type Props, type Take, type Kick, type Whip, type Flash} from '../../engine/camera/takes_api';
import {SHOT_REAL} from './timeline';

export const PROPS: Props = {
  sternHull: [[0, 2.5, -0.3], [3.5, 2.2, 0.2]],
  galleyTable: [[34.0, 0.85, 5.2], [1.0, 0.5, 0.5]],
  cabinBunk: [[-35.4, 0.6, 3.9], [1.0, 0.6, 0.5]],
  cabinTable: [[-32.3, 0.8, 5.0], [0.6, 0.5, 0.4]],
  lifeboat: [[68.2, 1.2, 2.8], [1.8, 0.8, 0.8]],
  floatChair: [[121.3, 0.4, 6.4], [0.5, 0.3, 0.4]],
  twoShips: [[148.0, 1.6, 1.0], [2.8, 1.6, 1.0]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    keys: [
      K(SHOT_REAL.hook, 'arms:baker', 'MCU', 22, 6, 40, {push: 1.08, settle: [0.08, 0.35]}),
      K(3.2, ['baker', 'prop:sternHull'], 'MS', -24, 4, 46, {arc: 18, move: 'arc'}),
      K(6.2, 'baker', 'CU', 20, 10, 34, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'kitchen',
    keys: [
      K(SHOT_REAL.kitchen, ['baker', 'prop:galleyTable', 'man', 'youngman'], 'MS', -22, 26, 40, {crane: -10, arc: 16, move: 'arc', settle: [0.07, 0.35]}),
      K(11.6, 'baker', 'MCU', 20, 10, 36, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'bunk',
    keys: [
      K(SHOT_REAL.bunk, ['baker', 'prop:cabinBunk'], 'MS', 24, 14, 40, {arc: -16, move: 'arc', settle: [0.08, 0.35]}),
      K(17.4, 'baker', 'CU', -18, 12, 34, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'loaves',
    keys: [
      K(SHOT_REAL.loaves, ['baker', 'youngman', 'woman', 'kid'], 'MS', 24, 10, 42, {arc: -18, move: 'arc', settle: [0.07, 0.35]}),
      K(22.8, ['baker', 'youngman', 'woman', 'kid'], 'MS', -20, 9, 38, {push: 1.1, move: 'dolly'}),
    ],
  },
  {
    name: 'whiskey',
    keys: [
      K(SHOT_REAL.whiskey, 'arms:baker', 'MCU', 20, 10, 38, {arc: 14, move: 'arc', settle: [0.07, 0.35]}),
      K(29.8, 'arms:baker', 'MCU', -22, 12, 36, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'chairs',
    keys: [
      K(SHOT_REAL.chairs, 'baker', 'MCU', -22, 8, 38, {arc: 16, push: 1.1, move: 'arc', settle: [0.07, 0.35]}),
      K(36.2, ['baker', 'prop:sternHull'], 'MS', 24, 6, 44, {arc: -16, move: 'pullpush'}),
    ],
  },
  {
    name: 'railing',
    keys: [
      K(SHOT_REAL.railing, ['baker', 'prop:sternHull'], 'MS', 24, 3, 46, {crane: 6, arc: -18, move: 'arc', settle: [0.08, 0.35]}),
      K(42.2, 'baker', 'MCU', -20, 8, 36, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'elevator',
    keys: [
      K(SHOT_REAL.elevator, ['baker', 'prop:sternHull'], 'MS', 20, 6, 42, {arc: 14, move: 'arc', settle: [0.07, 0.35]}),
      K(47.8, 'baker', 'CU', -18, 10, 34, {push: 1.14, move: 'dolly'}),
    ],
  },
  {
    name: 'tread',
    keys: [
      K(SHOT_REAL.tread, 'baker', 'MCU', 22, 12, 38, {arc: -14, push: 1.08, move: 'arc', settle: [0.07, 0.3]}),
      K(55.4, 'baker', 'CU', -20, 12, 34, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'twist',
    keys: [
      K(SHOT_REAL.twist, ['baker', 'prop:twoShips'], 'MS', 20, 9, 40, {arc: -16, push: 1.1, move: 'arc', settle: [0.06, 0.3]}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
