// Solids for logic & framing checks (04_knight_v6).
type Box = [number, number, number, number, number, number, string];

export const SOLIDS: Box[] = [
  // Medieval Town Square facades & Abbey (z = 0.0..4.1)
  [-15, -5.2, 0, 6.2, 0.2, 4.1, 'cottage left'],
  [-5.0, 5.0, 0, 9.5, 0.2, 4.0, 'abbey front'],
  [5.2, 15, 0, 6.2, 0.2, 4.1, 'tavern right'],
  // Booth counter & easel in town square
  [-0.95, 0.95, 0, 1.02, 4.45, 5.25, 'pardons booth'],
  [-2.25, -1.25, 0, 1.85, 4.55, 5.05, 'price board'],
  // South border cottages behind camera (keeps far vistas clean)
  [-22, 22, 0, 5.5, 19.5, 23.0, 'south cottages'],
  // Forest trunks along north (z <= -16.2) — road corridor z=-15.5..-12.2 stays clear
  [35.5, 36.3, 0, 5.5, -17.0, -16.2, 'pine trunk 1'],
  [40.5, 41.3, 0, 5.5, -17.2, -16.4, 'oak trunk 1'],
  [45.8, 46.6, 0, 5.5, -17.0, -16.2, 'pine trunk 2'],
  [50.8, 51.6, 0, 5.5, -17.2, -16.4, 'oak trunk 2'],
];

// Chest footprints enforced for person collision logic, not framing ray occlusion
export const LOGIC_SOLIDS: Box[] = [
  ...SOLIDS,
  [1.15, 2.05, 0, 0.75, 4.95, 5.65, 'town chest'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
