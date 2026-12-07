// Dramatic @RicksClips3000-style light & multi-interior preset for 06_poyais_v8.
import type {Tod, InteriorZone} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';

export const OUT_FPS = 60;
export const LOOK_PRESET = 'dramatic';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [SHOT_REAL.paradise, 'golden'],
  [SHOT_REAL.forged, 'workshop'],
  [SHOT_REAL.families, 'day'],
  [SHOT_REAL.board, 'golden'],
  [SHOT_REAL.anchor, 'day'],
  [SHOT_REAL.escape, 'workshop'],
];

export const INTERIORS: InteriorZone[] = [
  {
    shots: ['forged'],
    centre: [-62, 5.5],
    pool: [-62, 0.7, 5.5],
    lamp: [-61.1, 4.9, 6.8],
    lampPt: [-62, 2.7, 5.6],
    cool: [-65.6, 3.3, 2.5],
    warm: [-62, 3.8, 5.7],
    lampAngle: 0.62,
    lampI: 108,
    coolI: 26,
    coolColor: '#6d90eb',
    lampColor: '#ffd188',
    tint: '#ecd9c6',
  },
  {
    shots: ['bankers'],
    centre: [88, 5.4],
    pool: [88, 0.3, 5.4],
    lamp: [88.4, 5.1, 6.0],
    lampPt: [88, 2.9, 5.5],
    cool: [84.4, 3.5, 2.0],
    warm: [88, 4.1, 5.6],
    lampAngle: 0.72,
    lampI: 96,
    coolI: 32,
    coolColor: '#7696f2',
    lampColor: '#ffcf82',
    tint: '#e7d9cc',
  },
  {
    shots: ['escape', 'again'],
    centre: [64, 5.8],
    pool: [64, 0.1, 5.8],
    lamp: [64, 5.5, 5.9],
    lampPt: [64, 3.4, 5.8],
    cool: [60.2, 3.4, 2.0],
    warm: [64, 4.3, 5.9],
    lampAngle: 0.85,
    lampI: 92,
    coolI: 38,
    coolColor: '#6b90f8',
    lampColor: '#ffd48c',
    tint: '#e4d5c8',
  },
];

export const INTERIOR = INTERIORS[2];

export const MOOD = (_f: number) => 0;
