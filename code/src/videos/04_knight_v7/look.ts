// Light story for 04_knight_v7: 60fps true-3D daylight plaza -> golden-hour forest trail.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';

export const OUT_FPS = 60;

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [SHOT_REAL.forest, 'golden'],
];

export const INTERIOR = null;
export const MOOD = (_f: number) => 0;
