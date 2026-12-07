// Continuous camera takes for 02_strowger_v1 following 03_CAMERA_GRAMMAR.md.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  collarBox: [[11.45, 1.06, -0.92], [0.30, 0.24, 0.30]],
  parlorPhone: [[-13.35, 1.02, -12.35], [0.35, 0.35, 0.35]],
  parlorCal: [[-11.75, 1.78, -13.85], [0.32, 0.36, 0.15]],
  switchboard: [[11.0, 1.15, -12.35], [0.85, 0.42, 0.28]],
  finBox: [[11.0, 1.04, -10.8], [0.34, 0.28, 0.34]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'push-in on Strowger, whip pull-back to reveal collar box, push-in to eyes on operator',
    keys: [
      K(R.hook, 'magee', 'MS', 14, 5, 44, {push: 1.08}),
      K(T('hook', 'cardboard'), ['magee', 'prop:collarBox'], 'MS', -18, 12, 58, {move: 'arc', lead: 0.25, dur: 0.7, push: 1.06}),
      K(T('hook', 'operator.'), 'magee', 'MCU', 8, 3, 42, {move: 'arc', lead: 0.25, dur: 0.65, push: 1.08}),
    ],
  },
  {
    name: 'silent',
    why: 'hard cut to silent parlor: drift from Strowger to silent phone to calendar',
    keys: [
      K(R.silent, ['magee', 'prop:parlorPhone'], 'FS', -12, 8, 42, {push: 1.05}),
      K(T('silent', 'silent.'), 'prop:parlorPhone', 'MCU', -18, 14, 38, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.06}),
      K(T('silent', 'month.'), 'prop:parlorCal', 'MCU', 8, 4, 36, {move: 'pan', lead: 0.25, dur: 0.85, push: 1.08}),
    ],
  },
  {
    name: 'caller',
    why: 'caller on sidewalk phone booth with push-in',
    keys: [
      K(R.caller, 'shopper2', 'FS', 22, 6, 42, {push: 1.06}),
      K(T('caller', 'switchboard'), 'arms:shopper2', 'MS', -16, 4, 40, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.08}),
    ],
  },
  {
    name: 'gatekeeper',
    why: 'push-in onto operator guarding switchboard',
    keys: [
      K(R.gatekeeper, ['woman', 'prop:switchboard'], 'FS', 12, 6, 40, {push: 1.08}),
      K(T('gatekeeper', 'door.'), 'woman', 'MCU', -10, 3, 38, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.06}),
    ],
  },
  {
    name: 'betrayal',
    why: 'arc around operator to reveal rival stepping behind her',
    keys: [
      K(R.betrayal, 'woman', 'MS', -16, 5, 40, {push: 1.05}),
      K(T('betrayal', 'rival.'), ['woman', 'preacher'], 'FS', 18, 6, 42, {move: 'pullpush', lead: 0.25, dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'misdirect',
    why: 'tilt onto switchboard jack swap with operator then rival reaction',
    keys: [
      K(R.misdirect, ['woman', 'prop:switchboard'], 'FS', 14, 10, 44, {push: 1.08}),
      K(T('misdirect', "husband's"), ['woman', 'preacher'], 'FS', -12, 6, 44, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'collar',
    why: 'back in workshop: Strowger poking pins into collar box',
    keys: [
      K(R.collar, 'magee', 'MS', -16, 5, 44, {push: 1.06}),
      K(T('collar', 'pins'), ['magee', 'prop:collarBox'], 'FS', 18, 12, 50, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.08}),
    ],
  },
  {
    name: 'mockery',
    why: 'crowd laughing on sidewalk outside storefront',
    keys: [
      K(R.mockery, ['youngman', 'shopper', 'rancher'], 'FS', -18, 6, 42, {push: 1.06}),
      K(T('mockery', 'phone'), 'youngman', 'MS', 14, 4, 40, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'worse',
    why: 'truck left from empty Strowger shop to packed Rival shop',
    keys: [
      K(R.worse, 'magee', 'FS', 16, 6, 42, {push: 1.05}),
      K(T('worse', 'rival\'s'), ['preacher', 'grandma', 'youngman', 'shopper', 'rancher'], 'FS', 12, 8, 48, {move: 'dolly', lead: 0.3, dur: 1.2, push: 1.06}),
    ],
  },
  {
    name: 'turn',
    why: 'push-in onto the collar-box prototype in workshop',
    keys: [
      K(R.turn, ['magee', 'prop:collarBox'], 'MS', -14, 10, 58, {push: 1.08}),
      K(T('turn', 'line.'), 'prop:collarBox', 'MS', 20, 18, 42, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.1}),
    ],
  },
  {
    name: 'mech',
    why: 'track lifting/spinning wiper arm from left side then Strowger proud',
    keys: [
      K(R.mech, 'prop:collarBox', 'MS', -24, 16, 42, {push: 1.1}),
      K(T('mech', 'operator.'), ['magee', 'prop:collarBox'], 'FS', 14, 8, 50, {move: 'pullpush', lead: 0.2, dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'scale',
    why: 'pull back to reveal rotary switch racks across exchange room',
    keys: [
      K(R.scale, 'prop:finBox', 'MS', 14, 10, 40, {push: 1.05}),
      K(T('scale', 'world.'), ['magee', 'woman', 'prop:finBox'], 'FS', -10, 8, 44, {move: 'pullpush', lead: 0.2, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'karma',
    why: 'operator shocked then land on spiteful collar box center-frame',
    keys: [
      K(R.karma, 'woman', 'MCU', 12, 4, 38, {push: 1.06}),
      K(T('karma', 'spiteful'), 'prop:finBox', 'MS', -16, 12, 38, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.08}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
