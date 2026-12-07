// Light story for 05_lustig_v7: 60fps true-3D 1925 Paris daylight -> Crillon interior -> golden sunset.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';

export const OUT_FPS = 60;

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [SHOT_REAL.silent, 'golden'],
];

export const INTERIOR = {
  shots: ['forge', 'whisper', 'bribe'],
  centre: [44, 6] as [number, number],
  pool: [44, 0, 5.8] as [number, number, number],
  lamp: [44, 5.2, 6.0] as [number, number, number],
  lampPt: [44, 3.6, 5.8] as [number, number, number],
  cool: [40.5, 3.0, 2.2] as [number, number, number],
  warm: [44, 4.2, 6.0] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
