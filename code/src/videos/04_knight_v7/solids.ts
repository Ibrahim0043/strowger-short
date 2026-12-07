// Solids for logic & framing checks (04_knight_v7 - deep 3D courtyard & forest).
type Box = [number, number, number, number, number, number, string];

export const SOLIDS: Box[] = [
  // Recessed cathedral colonnade & wall (wall recessed to z = -0.8, pillars at z = 2.2)
  [-6.2, 6.2, 0, 11.0, -3.5, 0.2, 'cathedral wall'],
  [-4.55, -3.85, 0, 4.6, 1.85, 2.55, 'pillar L1'],
  [-1.95, -1.25, 0, 4.6, 1.85, 2.55, 'pillar L2'],
  [1.25, 1.95, 0, 4.6, 1.85, 2.55, 'pillar R1'],
  [3.85, 4.55, 0, 4.6, 1.85, 2.55, 'pillar R2'],
  // Protruding 3D left & right courtyard wings (z = 1.0..10.5)
  [-15.0, -5.6, 0, 7.2, 1.0, 10.5, 'west courtyard wing'],
  [5.6, 15.0, 0, 7.2, 1.0, 10.5, 'east courtyard wing'],
  // Stone well & merchant cart in courtyard flanks
  [-5.05, -3.75, 0, 2.2, 7.6, 8.8, 'stone well'],
  [3.65, 5.1, 0, 1.4, 6.45, 7.65, 'merchant cart'],
  // Open Pardons pavilion counter
  [-0.95, 0.95, 0, 1.02, 4.45, 5.25, 'pardons booth'],
  // South border townhouses behind plaza
  [-22, 22, 0, 6.5, 20.0, 24.0, 'south townhouses'],
  // Forest trunks along north edge (z <= -16.1) — road corridor z=-15.4..-11.8 stays completely unobstructed
  [35.4, 36.2, 0, 5.5, -17.0, -16.2, 'pine trunk 1'],
  [40.4, 41.2, 0, 5.5, -17.2, -16.4, 'oak trunk 1'],
  [45.8, 46.6, 0, 5.5, -17.0, -16.2, 'pine trunk 2'],
  [50.8, 51.6, 0, 5.5, -17.2, -16.4, 'oak trunk 2'],
];

export const LOGIC_SOLIDS: Box[] = [
  ...SOLIDS,
  [1.15, 2.05, 0, 0.75, 4.95, 5.65, 'town chest'],
  [-2.75, -1.05, 0, 1.25, 4.75, 5.45, 'coin scales stand'],
];

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
