// Continuous 3/4 diagonal orbital camera grammar for 05_lustig_v7 (never flat head-on, continuous motion).
import {K, type Props, type Take, type Kick, type Whip, type Flash} from '../../engine/camera/takes_api';
import {SHOT_REAL} from './timeline';

export const PROPS: Props = {
  saleCard: [[0.92, 0.9, 7.25], [0.55, 0.55, 0.25]],
  twiceCard: [[0.92, 0.95, 7.2], [0.55, 0.55, 0.25]],
  paper: [[-0.25, 0.96, 7.2], [0.35, 0.42, 0.2]],
  towerBase: [[0.0, 2.2, 0.5], [1.4, 1.8, 0.8]],
  letters: [[43.45, 0.95, 5.75], [0.65, 0.35, 0.4]],
  eiffelModel: [[43.45, 1.15, 5.75], [0.35, 0.5, 0.35]],
  limo: [[0.4, 0.75, 4.5], [1.9, 0.7, 0.8]],
  suitcase: [[44.0, 1.0, 5.75], [0.55, 0.35, 0.4]],
  trainFront: [[-31.6, 1.35, 5.0], [2.4, 1.3, 1.1]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    keys: [
      K(SHOT_REAL.hook, 'shopper2', 'WS', 24, 7, 44, {settle: [0.08, 0.35]}),
      K(2.3, ['shopper2', 'prop:saleCard'], 'MS', -22, 10, 40, {arc: 16, move: 'arc'}),
      K(4.8, 'shopper2', 'MCU', 22, 12, 36, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'paper',
    keys: [
      K(SHOT_REAL.paper, 'shopper2', 'MS', -28, 12, 40, {settle: [0.08, 0.35]}),
      K(9.6, ['shopper2', 'prop:paper'], 'MCU', 20, 13, 38, {arc: 14, move: 'pullpush'}),
      K(12.0, ['shopper2', 'prop:towerBase'], 'WS', 26, 8, 46, {push: 1.08, move: 'dolly'}),
    ],
  },
  {
    name: 'forge',
    keys: [
      K(SHOT_REAL.forge, ['shopper2', 'prop:letters'], 'MCU', 24, 15, 36, {arc: -16, move: 'arc', settle: [0.07, 0.35]}),
      K(17.9, ['man', 'rancher', 'youngman', 'magee', 'goldman', 'preacher'], 'MS', -18, 13, 42, {push: 1.08, move: 'dolly'}),
    ],
  },
  {
    name: 'whisper',
    keys: [
      K(SHOT_REAL.whisper, ['shopper2', 'prop:eiffelModel'], 'MCU', 24, 15, 36, {arc: -16, move: 'arc', settle: [0.07, 0.35]}),
      K(24.5, ['shopper2', 'prop:eiffelModel', 'man', 'rancher', 'youngman', 'magee', 'goldman', 'preacher'], 'MS', -16, 13, 44, {push: 1.08, move: 'pullpush'}),
    ],
  },
  {
    name: 'limo',
    keys: [
      K(SHOT_REAL.limo, ['shopper2', 'prop:limo'], 'WS', 32, 11, 44, {arc: -18, move: 'arc', settle: [0.08, 0.35]}),
      K(32.0, ['shopper2', 'magee', 'goldman', 'man'], 'MS', -24, 10, 42, {push: 1.08, move: 'dolly'}),
    ],
  },
  {
    name: 'panic',
    keys: [
      K(SHOT_REAL.panic, 'magee', 'MCU', 26, 11, 36, {arc: 16, push: 1.1, move: 'arc', settle: [0.06, 0.3]}),
      K(36.6, ['magee', 'rancher', 'man'], 'MS', -24, 12, 40, {move: 'dolly'}),
    ],
  },
  {
    name: 'bribe',
    keys: [
      K(SHOT_REAL.bribe, ['shopper2', 'magee'], 'MS', 26, 15, 42, {arc: -16, move: 'arc', settle: [0.07, 0.35]}),
      K(42.2, ['shopper2', 'magee', 'prop:suitcase'], 'MS', -24, 17, 42, {push: 1.1, move: 'pullpush'}),
    ],
  },
  {
    name: 'train',
    keys: [
      K(SHOT_REAL.train, ['shopper2', 'prop:trainFront'], 'WS', 28, 10, 44, {arc: 22, push: 1.08, move: 'arc', settle: [0.07, 0.3]}),
    ],
  },
  {
    name: 'silent',
    keys: [
      K(SHOT_REAL.silent, 'magee', 'MS', -24, 10, 38, {arc: 14, move: 'arc', settle: [0.06, 0.3]}),
      K(51.7, 'magee', 'MCU', 20, 9, 34, {push: 1.12, move: 'dolly'}),
    ],
  },
  {
    name: 'twice',
    keys: [
      K(SHOT_REAL.twice, ['shopper2', 'prop:twiceCard'], 'MS', 26, 10, 42, {arc: -20, push: 1.1, move: 'arc', settle: [0.07, 0.3]}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
