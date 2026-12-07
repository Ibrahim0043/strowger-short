// Solids for logic & framing checks (03_rohwedder_v6).
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];

const STORY_SOLIDS: Box[] = [
  // Fire room (x=-14, z=-10)
  [-19.3, -19.1, 0, 7.6, -15, -5, 'fire wall L'],
  [-8.9, -8.7, 0, 7.6, -15, -5, 'fire wall R'],
  [-19.5, -8.5, 0, 7.6, -14.1, -13.9, 'fire back'],
  [-14.5, -12.7, 0, 0.9, -12.6, -11.8, 'fire bench'],
  // Workshop walls & workbench (x=12)
  [9.9, 10.0, 0, 3.2, -1.5, 4.0, 'workshop wall L'],
  [14.0, 14.1, 0, 3.2, -1.5, 4.0, 'workshop wall R'],
  [9.95, 14.05, 0, 3.2, -1.55, -1.45, 'workshop back'],
  [10.2, 12.6, 0, 0.95, -1.48, -0.72, 'workbench'],
  // Bakery shelf room (x=11, z=-10)
  [5.75, 5.95, 0, 7.6, -15, -5, 'bakery wall L'],
  [16.05, 16.25, 0, 7.6, -15, -5, 'bakery wall R'],
  [5.5, 16.5, 0, 7.6, -14.1, -13.9, 'bakery back'],
  [9.9, 12.1, 0, 1.9, -12.75, -12.25, 'bakery shelf'],
  // Street display stand outside BAKERY
  [-7.2, -6.5, 0, 0.92, 4.84, 5.36, 'street display'],
];

export const SOLIDS: Box[] = [...townSolids(), ...STORY_SOLIDS];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
