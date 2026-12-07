// Custom medieval world & story props for 04_knight_v6 ("The Knight Who Bought Forgiveness").
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_SKY, lookToon, type Tod} from '../../engine/look/look';
import {drawPlaque, drawWood, drawBrick} from '../../engine/look/draw';
import {cl, ease, pop, type V3} from '../../engine/core/clock';

const toon = lookToon;
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 14);
const sph = new THREE.SphereGeometry(1, 12, 9);
const cone = new THREE.CylinderGeometry(0.15, 1, 1, 12);
const plane = new THREE.PlaneGeometry(1, 1);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({
  g = box, m, p, s, r, sh = true, rc = true,
}) => <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;

function drawDirtRoad() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#b48958'; g.fillRect(0, 0, 512, 512);
  g.fillStyle = '#c49b6c'; g.fillRect(0, 120, 512, 272);
  let s = 37;
  const rnd = () => ((s = (s * 16807 + 7) % 2147483647) / 2147483647);
  for (let i = 0; i < 65; i++) {
    g.fillStyle = rnd() < 0.5 ? '#966d42' : '#d2ad7e';
    g.beginPath();
    g.ellipse(rnd() * 512, 40 + rnd() * 430, 8 + rnd() * 20, 4 + rnd() * 10, rnd() * 0.4, 0, Math.PI * 2);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(8, 1); return t;
}

function drawCobble(colA = '#9c9284', colB = '#7b7166') {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = colB; g.fillRect(0, 0, 512, 512);
  let seed = 19;
  const rnd = () => ((seed = (seed * 16807 + 7) % 2147483647) / 2147483647);
  for (let row = 0; row < 8; row++) {
    const off = (row % 2) * 32;
    for (let col = -1; col < 8; col++) {
      const x = col * 64 + off + (rnd() - 0.5) * 6;
      const y = row * 64 + (rnd() - 0.5) * 5;
      const tone = rnd();
      g.fillStyle = tone < 0.33 ? colA : tone < 0.66 ? '#ada294' : '#8d8376';
      g.beginPath(); g.roundRect(x + 4, y + 4, 56, 56, 12); g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(16, 10); return t;
}

function drawTudor() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#e8dec6'; g.fillRect(0, 0, 512, 512);
  g.fillStyle = '#5a3824';
  g.fillRect(0, 0, 512, 34); g.fillRect(0, 238, 512, 34); g.fillRect(0, 478, 512, 34);
  g.fillRect(0, 0, 34, 512); g.fillRect(240, 0, 32, 512); g.fillRect(478, 0, 34, 512);
  g.lineWidth = 24; g.strokeStyle = '#5a3824';
  g.beginPath(); g.moveTo(16, 16); g.lineTo(256, 254); g.moveTo(496, 16); g.lineTo(256, 254); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); return t;
}

function drawPardonPaper(stamped: boolean) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f3e5c0'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = '#7a5228'; g.lineWidth = 14; g.strokeRect(18, 18, 476, 604);
  g.strokeStyle = '#a87c44'; g.lineWidth = 4; g.strokeRect(32, 32, 448, 576);
  g.fillStyle = '#241726'; g.textAlign = 'center';
  g.font = '900 58px "Archivo Black", Impact, sans-serif';
  g.fillText('PARDON', 256, 118);
  g.font = '900 34px "Archivo Black", Impact, sans-serif';
  g.fillStyle = '#7a2a22';
  g.fillText('ALL FUTURE SINS', 256, 182);
  g.fillStyle = '#4a3628';
  for (let y = 240; y <= 370; y += 42) {
    g.fillRect(72, y, 368, 10);
  }
  if (stamped) {
    g.fillStyle = '#b92b24';
    g.beginPath(); g.arc(256, 485, 72, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#6f1410'; g.lineWidth = 8; g.stroke();
    g.fillStyle = '#f6e7b4'; g.font = '900 32px "Archivo Black", Impact, sans-serif';
    g.fillText('SEALED', 256, 495);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function drawKnightShield() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#284574'; g.fillRect(0, 0, 256, 320);
  g.strokeStyle = '#cfd6de'; g.lineWidth = 22; g.strokeRect(10, 10, 236, 300);
  g.fillStyle = '#d8a43a';
  g.fillRect(110, 40, 36, 240);
  g.fillRect(42, 116, 172, 36);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function paintMedievalSky(SK: (typeof LOOK_SKY)['day']) {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 512;
  const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512);
  SK.stops.forEach(([k, col]) => gr.addColorStop(k, col));
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);
  if (SK.glow) {
    const gl = g.createLinearGradient(0, 512 * (SK.glow[0] - 0.22), 0, 512 * (SK.glow[0] + 0.06));
    gl.addColorStop(0, 'rgba(0,0,0,0)'); gl.addColorStop(0.8, SK.glow[1]); gl.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gl; g.fillRect(0, 0, 2048, 512);
  }
  let s = 13;
  const rnd = () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
  for (let i = 0; i < 20; i++) {
    const x = rnd() * 2048, y = 45 + rnd() * 190, sc = 0.6 + rnd() * 1.1;
    g.fillStyle = SK.cloud;
    for (let k = 0; k < 6; k++) {
      g.beginPath();
      g.ellipse(x + k * 34 * sc, y - Math.sin((k / 5) * Math.PI) * 18 * sc, 44 * sc, 26 * sc, 0, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = SK.cloudShade; g.fillRect(x - 40 * sc, y + 8 * sc, 240 * sc, 10 * sc);
  }
  // Distant rolling hills + soft treeline silhouette (no skyscrapers)
  for (const [amp, top, col] of [[0.7, 360, SK.skyline[0]], [1.0, 392, SK.skyline[1]]] as [number, number, string][]) {
    g.fillStyle = col; g.beginPath(); g.moveTo(0, 512);
    for (let x = 0; x <= 2048; x += 48) {
      const y = top + Math.sin(x * 0.008 * amp) * 28 + Math.cos(x * 0.022) * 12;
      g.lineTo(x, y);
    }
    g.lineTo(2048, 512); g.closePath(); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1); return t;
}

export function useKnightMats() {
  return useMemo(() => {
    const plq = (lines: [string, number, string?][], o: any = {}) =>
      toon({map: drawPlaque(lines, o), emissive: '#22140c'});
    const wd = (c: string, seed = 1) => {
      const t = drawWood(c, {planks: 5, seed}); t.repeat.set(2, 2); return toon({map: t});
    };
    const stoneTex = drawBrick('#b5aa98', '#8a7f70'); stoneTex.repeat.set(3, 3);
    const dirt = drawDirtRoad();
    return {
      cobble: toon({map: drawCobble()}),
      grass: toon({color: '#629344'}),
      dirt: toon({map: dirt}),
      stone: toon({map: stoneTex}),
      tudor: toon({map: drawTudor()}),
      roofRed: toon({color: '#a84432'}),
      roofSlate: toon({color: '#465266'}),
      wood: wd('#7a4826', 4),
      woodDark: wd('#4e2c18', 8),
      iron: toon({color: '#2b2a34'}),
      steel: toon({color: '#cfd6de'}, 1.3),
      gold: toon({color: '#e6b23a'}, 1.2),
      red: toon({color: '#c23426'}),
      waxRed: toon({color: '#b92b24'}),
      cloth: toon({color: '#8c2c24'}),
      sack: toon({color: '#c4a46c'}),
      glass: new THREE.MeshBasicMaterial({color: '#f2c879'}),
      bark: wd('#563722', 11),
      pine: toon({color: '#34663c'}),
      oak: toon({color: '#4f8842'}),
      oakWarm: toon({color: '#769a42'}),
      boulder: toon({color: '#888a92'}),
      pardonsSign: plq([['PARDONS', 2.0, '#f6e7b4'], ['COINS FOR SINS', 0.9, '#e9b64a']], {
        w: 768, h: 256, bg: '#7a221c', border: '#e9b64a', rivets: true,
      }),
      priceBoard: plq([
        ['FORGIVENESS', 0.95, '#f6e7b4'],
        ['LYING - 5 COINS', 0.78, '#e9b64a'],
        ['STEALING - 20', 0.78, '#e9b64a'],
        ['BIGGER - MORE!', 0.80, '#ff8e66'],
      ], {w: 640, h: 512, bg: '#2c201c', border: '#d8a43a'}),
      pardonRaw: toon({map: drawPardonPaper(false)}),
      pardonStamped: toon({map: drawPardonPaper(true)}),
      shield: toon({map: drawKnightShield()}, 1.1),
      skyDay: paintMedievalSky(LOOK_SKY.day),
      skyGold: paintMedievalSky(LOOK_SKY.golden),
    };
  }, []);
}
export type KnightMats = ReturnType<typeof useKnightMats>;

export const MedievalSky: React.FC<{m: KnightMats; tod: Tod}> = ({m, tod}) => {
  const skyMap = tod === 'golden' ? m.skyGold : m.skyDay;
  const capCol = tod === 'golden' ? LOOK_SKY.golden.cap : LOOK_SKY.day.cap;
  return (
    <group>
      <mesh position={[20, 52, 0]} frustumCulled={false}>
        <cylinderGeometry args={[210, 210, 150, 48, 1, true]} />
        <meshBasicMaterial map={skyMap} side={THREE.BackSide} fog={false} />
      </mesh>
      <mesh position={[20, 127, 0]} rotation={[Math.PI / 2, 0, 0]} frustumCulled={false}>
        <circleGeometry args={[210, 32]} />
        <meshBasicMaterial color={capCol} side={THREE.DoubleSide} fog={false} />
      </mesh>
    </group>
  );
};

/** Medieval Iron-Banded Chest with dynamic coin mound and lid open/closed angle */
export const IronChest: React.FC<{
  m: KnightMats;
  p: V3;
  ry?: number;
  scale?: number;
  fill?: number; // 0 = empty, 1 = overflowing
  lidOpen?: number; // 0 = shut, 1 = wide open
  poles?: boolean;
}> = ({m, p, ry = 0, scale = 1, fill = 1, lidOpen = 0.95, poles = false}) => {
  const lidAngle = -0.1 - cl(lidOpen) * 1.45;
  return (
    <group position={p} rotation={[0, ry, 0]} scale={scale}>
      {poles && (
        <>
          <M m={m.woodDark} g={cyl} p={[0, 0.24, -0.34]} s={[0.04, 2.7, 0.04]} r={[0, 0, Math.PI / 2]} />
          <M m={m.woodDark} g={cyl} p={[0, 0.24, 0.34]} s={[0.04, 2.7, 0.04]} r={[0, 0, Math.PI / 2]} />
        </>
      )}
      {/* Chest lower oak body & heavy iron bands */}
      <M m={m.woodDark} p={[0, 0.23, 0]} s={[0.78, 0.44, 0.50]} />
      {[-0.35, -0.12, 0.12, 0.35].map((bx, i) => (
        <M key={i} m={m.iron} p={[bx, 0.23, 0]} s={[0.055, 0.46, 0.53]} />
      ))}
      <M m={m.gold} p={[0, 0.32, 0.27]} s={[0.12, 0.14, 0.04]} sh={false} />

      {/* Sparkling gold coin mound inside chest */}
      {fill > 0.02 && (
        <group position={[0, 0.38 + fill * 0.08, 0]}>
          <M m={m.gold} g={sph} p={[0, 0, 0]} s={[0.33, 0.12 + fill * 0.10, 0.20]} />
          {[-0.18, -0.04, 0.12, 0.22].map((cx, i) => (
            <M key={i} m={m.gold} g={cyl} p={[cx, 0.08 + (i % 2) * 0.04, (i - 1.5) * 0.04]} s={[0.05, 0.02, 0.05]} r={[0.4, 0, 0.2]} />
          ))}
        </group>
      )}

      {/* Hinged iron-bound domed lid */}
      <group position={[0, 0.45, -0.25]} rotation={[lidAngle, 0, 0]}>
        <M m={m.woodDark} g={cyl} p={[0, 0.06, 0.25]} s={[0.25, 0.78, 0.25]} r={[0, 0, Math.PI / 2]} />
        {[-0.34, 0, 0.34].map((bx, i) => (
          <M key={i} m={m.iron} g={cyl} p={[bx, 0.06, 0.25]} s={[0.265, 0.06, 0.265]} r={[0, 0, Math.PI / 2]} />
        ))}
      </group>
    </group>
  );
};

/** Stack of shiny gold coins */
export const CoinStack: React.FC<{m: KnightMats; p: V3; count: number; scale?: number}> = ({m, p, count, scale = 1}) => (
  <group position={p} scale={scale}>
    {Array.from({length: Math.max(1, count)}, (_, i) => (
      <M key={i} m={m.gold} g={cyl} p={[0, 0.014 + i * 0.024, 0]} s={[0.055, 0.02, 0.055]} />
    ))}
  </group>
);

/** Priest's Indulgence Booth + Sins Price Board + Town Cottages + Abbey */
export const TownSquare: React.FC<{m: KnightMats}> = ({m}) => (
  <group>
    {/* Ground: lush grass outer + warm cobbled medieval square */}
    <M m={m.grass} g={plane} p={[20, -0.05, 0]} s={[260, 260, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
    <M m={m.cobble} p={[0, -0.02, 8]} s={[48, 0.04, 28]} sh={false} />

    {/* Center Stone Abbey Church */}
    <group position={[0, 0, 2.0]}>
      <M m={m.stone} p={[0, 3.2, 0]} s={[9.4, 6.4, 3.8]} />
      <M m={m.roofSlate} g={cone} p={[0, 8.2, 0]} s={[2.2, 4.2, 2.2]} />
      <M m={m.stone} p={[0, 5.2, 0.4]} s={[2.6, 3.2, 2.6]} />
      <M m={m.gold} p={[0, 10.6, 0]} s={[0.14, 0.8, 0.14]} sh={false} />
      <M m={m.gold} p={[0, 10.75, 0]} s={[0.52, 0.12, 0.12]} sh={false} />
      <M m={m.woodDark} p={[0, 1.35, 1.92]} s={[1.8, 2.7, 0.12]} />
      <M m={m.glass} p={[0, 4.2, 1.92]} s={[0.9, 1.6, 0.08]} sh={false} />
    </group>

    {/* Left Half-Timbered Cottage & Right Tavern */}
    {[
      {x: -10.2, h: 4.8, roof: m.roofRed},
      {x: 10.2, h: 5.0, roof: m.roofRed},
    ].map((c, i) => (
      <group key={i} position={[c.x, 0, 2.1]}>
        <M m={m.tudor} p={[0, c.h / 2, 0]} s={[8.6, c.h, 3.8]} />
        <M m={c.roof} p={[0, c.h + 0.9, 0]} s={[9.1, 1.8, 4.3]} r={[0.25, 0, 0]} />
        <M m={m.glass} p={[-1.8, 2.6, 1.94]} s={[0.85, 0.95, 0.06]} sh={false} />
        <M m={m.glass} p={[1.8, 2.6, 1.94]} s={[0.85, 0.95, 0.06]} sh={false} />
        <M m={m.woodDark} p={[0, 1.15, 1.93]} s={[1.2, 2.3, 0.1]} />
      </group>
    ))}

    {/* Background cottages on south edge (z=21.5) so reverse camera angles never see floating slabs */}
    {[-12, -4, 4, 12].map((bx, i) => (
      <group key={i} position={[bx, 0, 21.5]}>
        <M m={i % 2 ? m.tudor : m.stone} p={[0, 2.5, 0]} s={[7.4, 5.0, 3.0]} />
        <M m={i % 2 ? m.roofSlate : m.roofRed} p={[0, 5.7, 0]} s={[7.8, 1.4, 3.4]} />
      </group>
    ))}

    {/* Priest's Wooden Pardons Booth at [0, 0, 4.85] */}
    <group position={[0, 0, 4.85]}>
      <M m={m.wood} p={[0, 0.48, 0]} s={[1.85, 0.96, 0.72]} />
      <M m={m.cloth} p={[0, 0.50, 0.37]} s={[1.62, 0.75, 0.02]} sh={false} />
      <M m={m.woodDark} p={[0, 0.98, 0]} s={[1.95, 0.06, 0.80]} />
      <M m={m.woodDark} p={[-0.86, 1.68, -0.28]} s={[0.10, 1.4, 0.10]} />
      <M m={m.woodDark} p={[0.86, 1.68, -0.28]} s={[0.10, 1.4, 0.10]} />
      <M m={m.cloth} p={[0, 2.42, -0.02]} s={[2.08, 0.18, 0.96]} r={[0.18, 0, 0]} />
      <M m={m.pardonsSign} p={[0, 2.15, 0.42]} s={[1.72, 0.56, 0.05]} sh={false} />
    </group>

    {/* Price Board on Left Easel */}
    <group position={[-1.75, 0, 4.8]}>
      <M m={m.woodDark} p={[0, 0.88, -0.07]} s={[0.10, 1.76, 0.08]} />
      <M m={m.priceBoard} p={[0, 1.25, 0.02]} s={[0.92, 0.78, 0.05]} sh={false} />
    </group>
  </group>
);

/** Deep Forest Road at x = 34..56, z = -14 */
export const ForestRoad: React.FC<{m: KnightMats}> = ({m}) => {
  const trees: [number, number, number, boolean][] = [
    [35.9, -16.6, 1.25, true], [38.4, -17.2, 1.05, false], [40.9, -16.8, 1.35, false],
    [43.5, -17.4, 1.15, true], [46.2, -16.6, 1.30, true], [48.6, -17.3, 1.10, false],
    [51.2, -16.8, 1.40, false], [53.8, -17.0, 1.20, true],
    // Back hedge wall of lush trees further back on north & flanks so horizon stays rich forest
    [34.5, -20.0, 1.5, false], [39.5, -20.5, 1.6, true], [44.5, -20.2, 1.55, false],
    [49.5, -20.6, 1.65, true], [54.5, -19.8, 1.5, false],
    [33.2, -13.5, 1.4, true], [55.2, -13.5, 1.45, false],
  ];
  return (
    <group>
      {/* Dirt forest track */}
      <M m={m.dirt} p={[44, -0.01, -14.0]} s={[34, 0.04, 3.8]} sh={false} />
      {trees.map(([tx, tz, sc, isPine], i) => (
        <group key={i} position={[tx, 0, tz]} scale={sc}>
          <M m={m.bark} g={cyl} p={[0, 1.3, 0]} s={[0.24, 2.6, 0.24]} />
          {isPine ? (
            <>
              <M m={m.pine} g={cone} p={[0, 2.3, 0]} s={[1.15, 1.6, 1.15]} />
              <M m={m.pine} g={cone} p={[0, 3.2, 0]} s={[0.88, 1.45, 0.88]} />
              <M m={m.oak} g={cone} p={[0, 4.0, 0]} s={[0.60, 1.1, 0.60]} />
            </>
          ) : (
            <>
              <M m={i % 2 ? m.oak : m.oakWarm} g={sph} p={[0, 2.95, 0]} s={[1.15, 0.95, 1.15]} />
              <M m={m.oak} g={sph} p={[-0.55, 2.65, 0.25]} s={[0.72, 0.65, 0.72]} />
              <M m={m.oakWarm} g={sph} p={[0.55, 2.7, -0.2]} s={[0.72, 0.62, 0.72]} />
            </>
          )}
        </group>
      ))}
      {/* Boulders along path edge */}
      <M m={m.boulder} g={sph} p={[39.2, 0.25, -15.9]} s={[0.45, 0.32, 0.40]} />
      <M m={m.boulder} g={sph} p={[49.0, 0.30, -15.8]} s={[0.55, 0.38, 0.42]} />
    </group>
  );
};

/** Stamped or unstamped pardon paper + optional descending wax stamp seal */
export const PardonScroll: React.FC<{
  m: KnightMats;
  p: V3;
  ry?: number;
  rx?: number;
  scale?: number;
  stamped?: boolean;
}> = ({m, p, ry = 0, rx = 0, scale = 1, stamped = true}) => (
  <group position={p} rotation={[rx, ry, 0]} scale={scale}>
    <M m={stamped ? m.pardonStamped : m.pardonRaw} p={[0, 0, 0]} s={[0.42, 0.54, 0.015]} />
    <M m={m.gold} g={cyl} p={[0, 0.275, 0]} s={[0.025, 0.46, 0.025]} r={[0, 0, Math.PI / 2]} />
    <M m={m.gold} g={cyl} p={[0, -0.275, 0]} s={[0.025, 0.46, 0.025]} r={[0, 0, Math.PI / 2]} />
  </group>
);

/** Knight Shield + Gold Coin Sack */
export const KnightShield: React.FC<{m: KnightMats; p: V3; ry?: number; scale?: number}> = ({m, p, ry = 0, scale = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={scale}>
    <M m={m.shield} p={[0, 0.34, 0]} s={[0.44, 0.58, 0.04]} r={[-0.18, 0, 0]} />
  </group>
);

export const CoinSack: React.FC<{m: KnightMats; p: V3; scale?: number}> = ({m, p, scale = 1}) => (
  <group position={p} scale={scale}>
    <M m={m.sack} g={sph} p={[0, 0.16, 0]} s={[0.20, 0.20, 0.18]} />
    <M m={m.waxRed} g={cyl} p={[0, 0.31, 0]} s={[0.06, 0.04, 0.06]} />
    <M m={m.sack} g={cone} p={[0, 0.37, 0]} s={[0.10, 0.12, 0.10]} r={[Math.PI, 0, 0]} />
  </group>
);
