// Solids for logic & framing checks (02_strowger_v1) + waivers (none).
import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];

const STORY_SOLIDS: Box[] = [
  // Parlor room (x=-14, z=-10)
  [-18.1, -17.9, 0, 3.6, -14, -6, 'parlor wall L'],
  [-10.1, -9.9, 0, 3.6, -14, -6, 'parlor wall R'],
  [-18, -10, 0, 3.6, -14.1, -13.9, 'parlor back'],
  [-14.3, -12.7, 0, 0.85, -12.8, -12.0, 'parlor desk'],
  // Workshop walls & workbench (x=12)
  [9.9, 10.0, 0, 3.2, -1.5, 4.0, 'workshop wall L'],
  [14.0, 14.1, 0, 3.2, -1.5, 4.0, 'workshop wall R'],
  [9.95, 14.05, 0, 3.2, -1.55, -1.45, 'workshop back'],
  [10.2, 12.6, 0, 0.95, -1.48, -0.72, 'workbench'],
  // Phone booth on sidewalk
  [-18.0, -17.0, 0, 2.35, 4.75, 5.3, 'phone booth'],
  // Exchange room (x=11, z=-10; clear of buildings z>=-1.88 and towers x<=6 or x>=16)
  [6.75, 6.95, 0, 3.6, -14.2, -5.8, 'exchange wall L'],
  [15.05, 15.25, 0, 3.6, -14.2, -5.8, 'exchange wall R'],
  [6.8, 15.2, 0, 3.6, -14.1, -13.9, 'exchange back'],
  [10.05, 11.95, 0, 1.5, -12.85, -12.15, 'switchboard'],
  [10.62, 11.38, 0, 0.9, -11.18, -10.42, 'exchange pedestal'],
];

export const SOLIDS: Box[] = [...townSolids(), ...STORY_SOLIDS];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
