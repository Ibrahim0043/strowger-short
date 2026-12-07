// Light story for 04_knight_v6: crisp medieval daylight town square -> golden-hour forest ambush.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [SHOT_REAL.forest, 'golden'],
];

export const INTERIOR = null;
export const MOOD = (_f: number) => 0;
