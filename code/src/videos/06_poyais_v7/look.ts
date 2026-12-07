// Light story for 06_poyais_v7: 1821 London -> golden fantasy Poyais mirage -> London -> mosquito swamp coast -> Paris parlor.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';

export const OUT_FPS = 60;

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [SHOT_REAL.paradise, 'golden'],
  [SHOT_REAL.forged, 'day'],
  [SHOT_REAL.anchor, 'golden'],
  [SHOT_REAL.jungle, 'day'],
];

export const INTERIOR = {
  shots: ['escape', 'again'],
  centre: [64, 6] as [number, number],
  pool: [64, 0, 5.8] as [number, number, number],
  lamp: [64, 5.4, 6.0] as [number, number, number],
  lampPt: [64, 3.6, 5.8] as [number, number, number],
  cool: [60.5, 3.2, 2.2] as [number, number, number],
  warm: [64, 4.4, 6.0] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
