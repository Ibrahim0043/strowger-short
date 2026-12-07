// Solids for logic & framing checks (05_lustig_v7: Eiffel Champ-de-Mars, Crillon Salon, Vienna Express platform).
type Box = [number, number, number, number, number, number, string];

export const SOLIDS: Box[] = [
  // ---- Zone A: Eiffel Tower base piers (centered at [0, 0, -4.0], scale 0.78) ----
  [-2.75, -1.95, 0, 5.0, -6.75, -5.95, 'eiffel leg NW'],
  [1.95, 2.75, 0, 5.0, -6.75, -5.95, 'eiffel leg NE'],
  [-2.75, -1.95, 0, 5.0, -2.05, -1.25, 'eiffel leg SW'],
  [1.95, 2.75, 0, 5.0, -2.05, -1.25, 'eiffel leg SE'],

  // Champ-de-Mars Entry Gate piers at z = 2.0 (wide 4.8m central promenade x=-2.4..2.4 clear)
  [-3.15, -2.4, 0, 3.4, 1.6, 2.4, 'gate pier W'],
  [2.4, 3.15, 0, 3.4, 1.6, 2.4, 'gate pier E'],

  // Haussmann Paris Boulevard wings (deep 3D buildings left & right of plaza)
  [-15.0, -6.2, 0, 8.6, -2.0, 12.5, 'haussmann west block'],
  [6.2, 15.0, 0, 8.6, -2.0, 12.5, 'haussmann east block'],

  // South Champ-de-Mars parapet & townhouses behind Paris camera range (only Paris X span, deep Z=28..32)
  [-20, 20, 0, 6.5, 28.0, 32.0, 'south paris terrace'],

  // ---- Zone B: Hôtel de Crillon Salon Interior (x = 30..58, z = 0.3..33.0 — grand hall) ----
  [29.8, 58.2, 0, 10.2, 0.3, 1.0, 'crillon north window wall'],
  [29.8, 58.2, 0, 10.2, 32.4, 33.1, 'crillon south wall'],
  [29.6, 30.3, 0, 10.2, 0.3, 33.1, 'crillon west wall'],
  [57.7, 58.4, 0, 10.2, 0.3, 33.1, 'crillon east wall'],

  // ---- Zone C: Paris-Vienna Express Station (x = -41..-25, z = 1.6..12) ----
  [-41.5, -24.5, 0, 6.6, 1.4, 2.3, 'gare station arcade wall'],
];

export const LOGIC_SOLIDS: Box[] = [
  ...SOLIDS,
  // Cafe bistro tables in Zone A flanks
  [-5.1, -4.3, 0, 0.85, 6.4, 7.2, 'cafe table west'],
  [4.3, 5.1, 0, 0.85, 7.0, 7.8, 'cafe table east'],
  // Crillon mahogany table (compact 1.8m x 0.9m around [44, 5.8], y <= 0.84)
  [43.1, 44.9, 0, 0.85, 5.35, 6.25, 'crillon conference table'],
];

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
