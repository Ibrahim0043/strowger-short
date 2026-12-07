// Light story for Almon Strowger: workshop practical light, daylight street, golden-hour finale.
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'workshop'],
  [5.4, 'day'],
  [28.8, 'workshop'],
  [34.4, 'day'],
  [43.5, 'workshop'],
  [52.0, 'golden'],
];

export const INTERIOR = {
  shots: ['hook', 'collar', 'turn', 'mech'],
  centre: [12, 0] as [number, number],
  pool: [11.6, 0, -0.8] as [number, number, number],
  lamp: [11.7, 2.45, -0.4] as [number, number, number],
  lampPt: [11.7, 2.25, -0.5] as [number, number, number],
  cool: [13.2, 2.2, 1.5] as [number, number, number],
  warm: [11.6, 2.5, -0.2] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
