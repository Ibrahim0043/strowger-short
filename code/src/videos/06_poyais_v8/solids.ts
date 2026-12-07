// Solids for logic & framing checks (06_poyais_v8 across all 6 isolated zones).
type Box = [number, number, number, number, number, number, string];

export const SOLIDS: Box[] = [
  // ---- Zone A1: 1821 Regency London Street (x = -15..15, z = -4..32) ----
  [-5.8, 5.8, 0, 8.2, -3.5, -2.5, 'london bank facade'],
  [-4.6, -3.8, 0, 5.2, -0.8, 0.0, 'bank column W1'],
  [-1.8, -1.0, 0, 5.2, -0.8, 0.0, 'bank column W2'],
  [1.0, 1.8, 0, 5.2, -0.8, 0.0, 'bank column E1'],
  [3.8, 4.6, 0, 5.2, -0.8, 0.0, 'bank column E2'],
  [-15.0, -6.2, 0, 8.6, -2.0, 12.5, 'london west townhouses'],
  [6.2, 15.0, 0, 8.6, -2.0, 12.5, 'london east townhouses'],
  [-20.0, 20.0, 0, 5.0, 28.0, 32.0, 'london south balustrade'],

  // ---- Zone A2: Enclosed Print Shop Cutaway (x = -70..-54, z = 0.2..14) ----
  [-70.0, -54.0, 0, 9.2, 0.2, 0.6, 'printshop north wall'],
  [-70.0, -69.6, 0, 9.2, 0.2, 13.5, 'printshop west wall'],
  [-54.4, -54.0, 0, 9.2, 0.2, 13.5, 'printshop east wall'],

  // ---- Zone A3: Enclosed Bank Vault Cutaway (x = 79..97, z = 0.4..14) ----
  [79.0, 97.0, 0, 9.6, 0.4, 0.8, 'vault north wall'],
  [79.0, 79.4, 0, 9.6, 0.4, 13.5, 'vault west wall'],
  [96.6, 97.0, 0, 9.6, 0.4, 13.5, 'vault east wall'],

  // ---- Zone B: London Timber Wharf & Docks (x = -41..-25, z = -4.5..-1.5) ----
  [-42.0, -24.0, 0, 7.2, -4.5, -1.5, 'dock warehouse wall'],

  // ---- Zone C: Poyais Coast Backdrop (x = 26..42, z = -6.0..-2.8) ----
  [26.0, 42.0, 0, 7.8, -6.0, -2.8, 'poyais north backdrop'],

  // ---- Zone D: 1823 Paris Investor Parlor Interior (x = 50..78, z = 0.3..33.0) ----
  [49.8, 78.2, 0, 10.2, 0.3, 1.0, 'paris north wall'],
  [49.8, 78.2, 0, 10.2, 32.4, 33.1, 'paris south wall'],
  [49.6, 50.3, 0, 10.2, 0.3, 33.1, 'paris west wall'],
  [77.7, 78.4, 0, 10.2, 0.3, 33.1, 'paris east wall'],
];

export const LOGIC_SOLIDS: Box[] = [
  ...SOLIDS,
  [-62.9, -61.1, 0, 0.85, 5.1, 5.9, 'printshop desk'],
  [-60.8, -59.6, 0, 1.4, 4.0, 5.0, 'printing press'],
  [87.05, 88.95, 0, 1.25, 4.9, 5.9, 'vault bullion table'],
  [2.5, 4.1, 0, 0.9, 6.2, 7.0, 'family crates'],
  [63.2, 64.8, 0, 0.85, 5.35, 6.25, 'paris parlor table'],
];

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
