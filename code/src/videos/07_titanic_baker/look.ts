// Dramatic night-sea, warm galley, cabin chiaroscuro & icy dawn look story for 07_titanic_baker.
import type {Tod, InteriorZone} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';

export const OUT_FPS = 60;
export const LOOK_PRESET = 'dramatic';

export const TOD: [number, Tod][] = [
  [0, 'workshop'],
  [SHOT_REAL.tread, 'day'],
  [SHOT_REAL.twist, 'day'],
];

export const INTERIORS: InteriorZone[] = [
  {
    // Night sinking decks & stern (cool starry moonlight + warm brass deck lamps)
    shots: ['hook', 'chairs', 'railing', 'elevator'],
    centre: [0, 5.5],
    pool: [0, 0.5, 5.6],
    lamp: [1.4, 5.2, 6.8],
    lampPt: [0, 3.0, 5.4],
    cool: [-4.5, 4.0, 2.2],
    warm: [0, 4.2, 5.8],
    lampAngle: 0.92,
    lampI: 85,
    coolI: 42,
    coolColor: '#5c84ea',
    lampColor: '#ffd48a',
    tint: '#d8e0f4',
  },
  {
    // Warm Titanic Bakery Galley Cutaway (glowing brick bread oven + flour table)
    shots: ['kitchen'],
    centre: [34, 5.5],
    pool: [34, 0.6, 5.5],
    lamp: [33.2, 4.8, 6.4],
    lampPt: [34, 2.8, 5.5],
    cool: [30.2, 3.4, 2.0],
    warm: [34, 4.0, 5.6],
    lampAngle: 0.85,
    lampI: 105,
    coolI: 24,
    coolColor: '#6d90ec',
    lampColor: '#ffc874',
    tint: '#f2dcc4',
  },
  {
    // Ship Crew Bunk Cabin Cutaway (`bunk` midnight hit & `whiskey` glass cabin)
    shots: ['bunk', 'whiskey'],
    centre: [-34, 5.5],
    pool: [-34, 0.5, 5.5],
    lamp: [-33.2, 4.8, 6.5],
    lampPt: [-34, 2.8, 5.6],
    cool: [-37.6, 3.6, 2.0],
    warm: [-34, 3.8, 5.7],
    lampAngle: 0.78,
    lampI: 82,
    coolI: 36,
    coolColor: '#5d82ea',
    lampColor: '#ffc978',
    tint: '#dce0ee',
  },
  {
    // Moonlit Boat Deck & Lifeboat Davits
    shots: ['loaves'],
    centre: [68, 5.5],
    pool: [68, 0.6, 5.6],
    lamp: [68.8, 5.2, 6.8],
    lampPt: [68, 3.1, 5.5],
    cool: [63.5, 3.8, 2.0],
    warm: [68, 4.2, 5.8],
    lampAngle: 0.94,
    lampI: 92,
    coolI: 38,
    coolColor: '#688eef',
    lampColor: '#ffd48c',
    tint: '#dee4f4',
  },
];

export const INTERIOR = INTERIORS[0];

export const MOOD = (_f: number) => 0;
