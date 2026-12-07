// Continuous camera takes for 04_knight_v6 (03_CAMERA_GRAMMAR.md).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  heroScroll: [[-0.30, 0.78, 6.02], [0.24, 0.30, 0.14]],
  priceBoard: [[-1.75, 1.22, 4.82], [0.50, 0.44, 0.20]],
  chest: [[1.6, 0.45, 5.3], [0.55, 0.45, 0.40]],
  stampPaper: [[-0.22, 1.06, 5.0], [0.36, 0.25, 0.32]],
  forestChest: [[44.3, 0.48, -14.75], [0.58, 0.46, 0.42]],
  forestPaper: [[45.15, 1.08, -13.55], [0.26, 0.32, 0.16]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'paradox hook: knight holding pardon beside pleased priest',
    keys: [
      K(R.hook, ['knight', 'preacher'], 'MS', 10, 5, 44, {push: 1.08}),
      K(T('hook', 'yet.'), ['knight', 'prop:heroScroll'], 'MS', -14, 6, 42, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.06}),
    ],
  },
  {
    name: 'pitch',
    why: 'reveal pardons booth and crowded town square around priest',
    keys: [
      K(R.pitch, 'preacher', 'MS', 8, 5, 42, {push: 1.08}),
      K(T('pitch', 'coins.'), ['woman', 'preacher', 'prop:chest'], 'FS', 12, 6, 48, {move: 'pullpush', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'prices',
    why: 'escalate from price board to beaming priest',
    keys: [
      K(R.prices, 'prop:priceBoard', 'MS', -10, 6, 38, {push: 1.1}),
      K(T('prices', 'paid.'), ['prop:priceBoard', 'preacher'], 'FS', 10, 5, 48, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: 'queue',
    why: 'chest filling with coins then dolly down waiting queue',
    keys: [
      K(R.queue, ['preacher', 'prop:chest'], 'MS', 12, 7, 42, {push: 1.08}),
      K(T('queue', 'chest.'), ['woman', 'grandma', 'youngman', 'youngwoman'], 'FS', -16, 6, 46, {move: 'dolly', lead: 0.2, dur: 1.0, push: 1.05}),
    ],
  },
  {
    name: 'deal',
    why: 'knight steps forward to buy future forgiveness',
    keys: [
      K(R.deal, ['knight', 'preacher'], 'MS', 8, 5, 44, {push: 1.1}),
      K(T('deal', 'week.'), ['knight', 'preacher'], 'MCU', -10, 4, 40, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'stamp',
    why: 'red wax seal slams onto parchment after extra coins',
    keys: [
      K(R.stamp, 'prop:stampPaper', 'MS', 0, 16, 36, {push: 1.08}),
      K(T('stamp', 'anyway.'), ['knight', 'preacher'], 'MS', 10, 5, 46, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'forest',
    why: 'golden-hour forest tracking along chest porters & priest',
    keys: [
      K(R.forest, ['man', 'rancher', 'preacher'], 'FS', 22, 6, 46, {push: 1.06}),
      K(T('forest', 'carry'), ['man', 'rancher', 'preacher'], 'FS', 14, 6, 44, {move: 'dolly', lead: 0.25, dur: 1.0, push: 1.06}),
    ],
  },
  {
    name: 'ambush',
    why: 'reveal knight blocking the forest road ahead',
    keys: [
      K(R.ambush, ['knight', 'man', 'rancher', 'preacher'], 'FS', -10, 5, 48, {push: 1.12}),
    ],
  },
  {
    name: 'rob',
    why: 'empty chest wide open beside knight holding gold sack',
    keys: [
      K(R.rob, ['preacher', 'prop:forestChest', 'knight'], 'FS', 10, 7, 46, {push: 1.1}),
    ],
  },
  {
    name: 'scream',
    why: 'tight MCU on furious priest screaming hell threat',
    keys: [
      K(R.scream, 'preacher', 'MCU', -12, 4, 38, {push: 1.14}),
    ],
  },
  {
    name: 'reveal',
    why: 'calm knight holds up the red-stamped pardon paper',
    keys: [
      K(R.reveal, ['knight', 'prop:forestPaper'], 'MS', 12, 4, 40, {push: 1.12}),
    ],
  },
  {
    name: 'end',
    why: 'land tight on grinning knight and stamped Pardon scroll',
    keys: [
      K(R.end, ['preacher', 'knight', 'prop:forestPaper'], 'FS', 10, 5, 44, {push: 1.06}),
      K(T('end', 'to'), ['knight', 'prop:forestPaper'], 'MCU', 8, 5, 38, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.08}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
