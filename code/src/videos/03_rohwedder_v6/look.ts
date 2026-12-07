// Light story for 03_rohwedder_v6: workshop practical light + daylight street/rooms.
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'workshop'],
  [5.8, 'day'],
  [13.7, 'workshop'],
  [22.3, 'day'],
  [29.1, 'workshop'],
  [39.6, 'day'],
];

export const INTERIOR = {
  shots: ['hook', 'fail12', 'fail3', 'turn1', 'turn2'],
  centre: [12, 0] as [number, number],
  pool: [11.5, 0, -0.8] as [number, number, number],
  lamp: [11.7, 2.45, -0.4] as [number, number, number],
  lampPt: [11.7, 2.25, -0.5] as [number, number, number],
  cool: [13.2, 2.2, 1.5] as [number, number, number],
  warm: [11.6, 2.5, -0.2] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
