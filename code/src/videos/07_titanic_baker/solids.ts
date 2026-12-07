// Solids for logic & framing checks (07_titanic_baker across all 6 isolated zones).
type Box = [number, number, number, number, number, number, string];

export const SOLIDS: Box[] = [
  // ---- Zone 1 (x = 0): Stern deck & hull behind rail (z <= 3.6) ----
  [-9.0, 9.0, 0, 8.5, -5.0, -0.5, 'titanic stern hull'],

  // ---- Zone 2 (x = 34): Bakery Galley Cutaway walls ----
  [26.0, 42.0, 0, 9.2, 0.2, 0.6, 'galley north wall'],
  [26.0, 26.4, 0, 9.2, 0.2, 13.5, 'galley west wall'],
  [41.6, 42.0, 0, 9.2, 0.2, 13.5, 'galley east wall'],

  // ---- Zone 3 (x = -34): Crew Bunk Cabin Cutaway walls ----
  [-42.0, -26.0, 0, 9.2, 0.3, 0.7, 'cabin north wall'],
  [-42.0, -41.6, 0, 9.2, 0.3, 13.5, 'cabin west wall'],
  [-26.4, -26.0, 0, 9.2, 0.3, 13.5, 'cabin east wall'],

  // ---- Zone 4 (x = 68): Boat Deckhouse wall ----
  [60.0, 76.0, 0, 6.4, -2.7, -0.5, 'boat deckhouse'],
];

export const LOGIC_SOLIDS: Box[] = [
  ...SOLIDS,
  [33.0, 35.0, 0, 0.85, 4.75, 5.65, 'galley kneading table'],
  [35.0, 37.8, 0, 2.7, 1.7, 3.5, 'galley brick oven'],
  [-36.5, -34.3, 0, 1.8, 3.05, 4.15, 'cabin bunk'],
  [-32.9, -31.7, 0, 0.76, 4.6, 5.4, 'cabin table'],
  [65.8, 66.6, 0, 0.7, 4.9, 5.5, 'bread crate'],
];

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
