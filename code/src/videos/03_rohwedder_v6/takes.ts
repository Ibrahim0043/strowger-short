// Continuous camera takes for 03_rohwedder_v6 (03_CAMERA_GRAMMAR.md).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  slicer: [[11.45, 1.08, -0.92], [0.38, 0.24, 0.22]],
  fail12: [[11.2, 1.0, -0.92], [0.46, 0.20, 0.20]],
  hatpinLoaf: [[12.02, 1.0, -0.92], [0.24, 0.18, 0.20]],
  fireDesk: [[-13.6, 1.15, -12.2], [0.75, 0.45, 0.40]],
  bakeryShelves: [[11.0, 1.1, -12.5], [0.95, 0.72, 0.25]],
  heroLoaf: [[-6.85, 0.96, 5.1], [0.32, 0.22, 0.26]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'push-in on Rohwedder then arc to workbench + slicer prototype',
    keys: [
      K(R.hook, 'shopper2', 'MS', 14, 5, 44, {push: 1.08}),
      K(T('hook', 'bread.'), ['shopper2', 'prop:slicer'], 'MS', -18, 10, 56, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'mock1',
    why: 'cut to bakery street: Rohwedder pitching to mocking bakers',
    keys: [
      K(R.mock1, ['shopper2', 'man', 'rancher'], 'FS', 4, 6, 52, {push: 1.06}),
      K(T('mock1', 'face.'), ['man', 'rancher'], 'FS', 10, 6, 44, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.07}),
    ],
  },
  {
    name: 'mock2',
    why: 'push-in on the laughing bakers',
    keys: [
      K(R.mock2, ['man', 'rancher'], 'MS', 14, 1, 39, {push: 1.1}),
    ],
  },
  {
    name: 'fail12',
    why: 'bench pan across shredded and stale prototypes',
    keys: [
      K(R.fail12, 'prop:fail12', 'MS', -14, 9, 36, {push: 1.08}),
      K(T('fail12', 'noon.'), ['shopper2', 'prop:fail12'], 'MS', 14, 9, 56, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'fail3',
    why: 'push-in onto hatpin-stitched loaf then tilt to worried Rohwedder',
    keys: [
      K(R.fail3, 'prop:hatpinLoaf', 'MS', -24, 18, 36, {push: 1.1}),
      K(T('fail3', 'pillow.'), ['shopper2', 'prop:hatpinLoaf'], 'MS', 14, 10, 56, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'fire',
    why: 'flames engulfing prototype, pull back to shocked Rohwedder',
    keys: [
      K(R.fire, 'prop:fireDesk', 'MS', -14, 10, 42, {push: 1.08}),
      K(T('fire', 'overnight.'), ['shopper2', 'prop:fireDesk'], 'FS', 14, 7, 46, {move: 'pullpush', lead: 0.25, dur: 0.95, push: 1.06}),
    ],
  },
  {
    name: 'turn1',
    why: 'eureka beat in workshop',
    keys: [
      K(R.turn1, 'shopper2', 'MS', -14, 5, 44, {push: 1.08}),
      K(T('turn1', 'did.'), 'shopper2', 'MCU', 12, 3, 40, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.08}),
    ],
  },
  {
    name: 'turn2',
    why: 'macro orbit on bread slicer + wax wrapper then Rohwedder proud',
    keys: [
      K(R.turn2, 'prop:slicer', 'MS', -24, 16, 40, {push: 1.1}),
      K(T('turn2', 'immediately.'), ['shopper2', 'prop:slicer'], 'MS', 14, 10, 56, {move: 'pullpush', lead: 0.2, dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'line',
    why: 'truck along crowded Missouri bakery sidewalk queue',
    keys: [
      K(R.line, ['woman', 'grandma'], 'FS', 22, 6, 44, {push: 1.05}),
      K(T('line', 'sidewalk.'), ['youngwoman', 'kid', 'youngman'], 'FS', -14, 6, 44, {move: 'dolly', lead: 0.2, dur: 1.0, push: 1.05}),
    ],
  },
  {
    name: 'shelves',
    why: 'push-in on 3 bakery shelves emptying out',
    keys: [
      K(R.shelves, ['woman', 'shopper2', 'prop:bakeryShelves'], 'FS', 8, 5, 48, {push: 1.08}),
      K(T('shelves', 'lunch.'), ['woman', 'shopper2', 'prop:bakeryShelves'], 'FS', -8, 5, 45, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.1}),
    ],
  },
  {
    name: 'beg',
    why: 'mocking bakers crowding around proud Rohwedder',
    keys: [
      K(R.beg, ['shopper2', 'man', 'rancher'], 'FS', 4, 6, 52, {push: 1.08}),
    ],
  },
  {
    name: 'end',
    why: 'land on wrapped Kleen Maid sliced loaf hero display',
    keys: [
      K(R.end, ['shopper2', 'prop:heroLoaf'], 'FS', 20, 8, 44, {push: 1.06}),
      K(T('end', 'bread.'), 'prop:heroLoaf', 'MS', 14, 14, 38, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.08}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
