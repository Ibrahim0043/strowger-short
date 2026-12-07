// Deep 3D medieval courtyard, woodland gorge & animated props for 04_knight_v7.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_SKY, lookToon, type Tod} from '../../engine/look/look';
import {drawPlaque, drawWood, drawBrick} from '../../engine/look/draw';
import {cl, ease, pop, type V3} from '../../engine/core/clock';

const toon = lookToon;
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 14);
const sph = new THREE.SphereGeometry(1, 12, 9);
const cone = new THREE.CylinderGeometry(0.12, 1, 1, 14);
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
  for (let i = 0; i < 80; i++) {
    g.fillStyle = rnd() < 0.5 ? '#966d42' : '#d2ad7e';
    g.beginPath();
    g.ellipse(rnd() * 512, 36 + rnd() * 440, 8 + rnd() * 20, 4 + rnd() * 10, rnd() * 0.4, 0, Math.PI * 2);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(10, 1); return t;
}

function drawCobble(colA = '#9f9486', colB = '#7b7166') {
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
      g.fillStyle = tone < 0.33 ? colA : tone < 0.66 ? '#afa495' : '#8d8376';
      g.beginPath(); g.roundRect(x + 4, y + 4, 56, 56, 12); g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(18, 12); return t;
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
  for (let y = 240; y <= 370; y += 42) g.fillRect(72, y, 368, 10);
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
  for (const [amp, top, col] of [[0.7, 360, SK.skyline[0]], [1.0, 392, SK.skyline[1]]] as [number, number, string][]) {
    g.fillStyle = col; g.beginPath(); g.moveTo(0, 512);
    for (let x = 0; x <= 2048; x += 48) g.lineTo(x, top + Math.sin(x * 0.008 * amp) * 28 + Math.cos(x * 0.022) * 12);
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
    const stoneDarkTex = drawBrick('#8b8378', '#6a6258'); stoneDarkTex.repeat.set(2, 2);
    return {
      cobble: toon({map: drawCobble()}),
      grass: toon({color: '#629344'}),
      hill: toon({color: '#52803a'}),
      dirt: toon({map: drawDirtRoad()}),
      stone: toon({map: stoneTex}),
      stoneDark: toon({map: stoneDarkTex}),
      plaster: toon({color: '#eae0c8'}),
      roofRed: toon({color: '#a84432'}),
      roofSlate: toon({color: '#465266'}),
      wood: wd('#7a4826', 4),
      woodDark: wd('#4e2c18', 8),
      iron: toon({color: '#2b2a34'}),
      steel: toon({color: '#cfd6de'}, 1.3),
      gold: toon({color: '#e6b23a'}, 1.25),
      red: toon({color: '#c23426'}),
      waxRed: toon({color: '#b92b24'}),
      cloth: toon({color: '#8c2c24'}),
      sack: toon({color: '#c4a46c'}),
      glass: new THREE.MeshBasicMaterial({color: '#ffce6e'}),
      lanternGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.45, 1.05, 0.45)}),
      bark: wd('#563722', 11),
      pine: toon({color: '#34663c'}),
      oak: toon({color: '#4f8842'}),
      oakWarm: toon({color: '#769a42'}),
      boulder: toon({color: '#888a92'}),
      pardonsSign: plq([['PARDONS', 2.0, '#f6e7b4'], ['COINS FOR SINS', 0.9, '#e9b64a']], {
        w: 768, h: 256, bg: '#7a221c', border: '#e9b64a', rivets: true,
      }),
      tagLying: plq([['LYING', 1.5, '#f6e7b4'], ['5 COINS', 1.1, '#e9b64a']], {w: 384, h: 192, bg: '#2c201c', border: '#d8a43a'}),
      tagSteal: plq([['STEALING', 1.3, '#f6e7b4'], ['20 COINS', 1.1, '#e9b64a']], {w: 384, h: 192, bg: '#2c201c', border: '#d8a43a'}),
      tagBig: plq([['BIGGER', 1.4, '#ff8e66'], ['PAY MORE!', 1.0, '#f6e7b4']], {w: 384, h: 192, bg: '#5a1e18', border: '#e9b64a'}),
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

/** Half-timbered 3D medieval townhouse with jetty overhang, real protruding beams & pitched gable */
const TudorBuilding3D: React.FC<{
  m: KnightMats;
  p: V3;
  ry?: number;
  w?: number;
  d?: number;
  roof?: 'red' | 'slate';
}> = ({m, p, ry = 0, w = 4.6, d = 3.8, roof = 'red'}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {/* Stone ground floor + recessed wooden door */}
    <M m={m.stoneDark} p={[0, 1.3, 0]} s={[w, 2.6, d]} />
    <M m={m.woodDark} p={[0, 1.0, d / 2 + 0.04]} s={[1.05, 2.0, 0.14]} />
    {/* Protruding timber overhang upper floor (`jetty`) */}
    <M m={m.plaster} p={[0, 3.85, 0.16]} s={[w + 0.2, 2.5, d + 0.35]} />
    {/* Protruding 3D dark oak vertical & horizontal beams on facade */}
    {[-w / 2, -w / 6, w / 6, w / 2].map((bx, i) => (
      <M key={'v' + i} m={m.woodDark} p={[bx, 3.85, d / 2 + 0.35]} s={[0.14, 2.55, 0.12]} />
    ))}
    <M m={m.woodDark} p={[0, 2.65, d / 2 + 0.35]} s={[w + 0.3, 0.18, 0.16]} />
    <M m={m.woodDark} p={[0, 5.05, d / 2 + 0.35]} s={[w + 0.3, 0.18, 0.16]} />
    {/* 3D protruding bay window & flower box */}
    <M m={m.woodDark} p={[0, 3.85, d / 2 + 0.44]} s={[1.15, 1.25, 0.22]} />
    <M m={m.glass} p={[0, 3.85, d / 2 + 0.56]} s={[0.9, 1.0, 0.04]} sh={false} />
    {/* Hanging warm lantern bracket */}
    <M m={m.iron} p={[w / 3, 2.55, d / 2 + 0.32]} s={[0.08, 0.08, 0.65]} />
    <M m={m.lanternGlow} g={cyl} p={[w / 3, 2.32, d / 2 + 0.58]} s={[0.12, 0.24, 0.12]} sh={false} />
    {/* Steep 3D pitched roof */}
    <M m={roof === 'red' ? m.roofRed : m.roofSlate} p={[0, 5.7, 0.16]} s={[w + 0.6, 1.35, d * 0.68]} r={[0.52, 0, 0]} />
    <M m={roof === 'red' ? m.roofRed : m.roofSlate} p={[0, 5.7, -0.35]} s={[w + 0.6, 1.35, d * 0.68]} r={[-0.52, 0, 0]} />
  </group>
);

/** Deep 3D Medieval Plaza: recessed cathedral nave & freestanding colonnade + angled side streets + well & cart */
export const TownSquare3D: React.FC<{m: KnightMats}> = ({m}) => (
  <group>
    <M m={m.grass} g={plane} p={[20, -0.05, 0]} s={[260, 260, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
    <M m={m.cobble} p={[0, -0.02, 8.5]} s={[48, 0.04, 30]} sh={false} />

    {/* Recessed Cathedral Nave (`z = -1.6`) with real depth gap behind Colonnade (`z = 2.2`) */}
    <group position={[0, 0, -1.6]}>
      {/* Stepped stone plaza */}
      <M m={m.stone} p={[0, 0.12, 2.2]} s={[11.6, 0.24, 4.4]} rc />
      <M m={m.stoneDark} p={[0, 0.24, 1.4]} s={[10.8, 0.24, 2.8]} rc />
      {/* Recessed nave wall */}
      <M m={m.stone} p={[0, 4.2, 0]} s={[10.4, 8.4, 1.8]} />
      {/* Central pointed tall Belfry tower */}
      <M m={m.stone} p={[0, 9.2, -0.4]} s={[3.4, 4.6, 3.0]} />
      <M m={m.roofSlate} g={cone} p={[0, 13.6, -0.4]} s={[2.2, 4.4, 2.2]} />
      <M m={m.gold} p={[0, 16.0, -0.4]} s={[0.14, 0.9, 0.14]} sh={false} />
      <M m={m.gold} p={[0, 16.2, -0.4]} s={[0.55, 0.14, 0.14]} sh={false} />
      {/* Carved 3D oak cathedral doors + recessed stained-glass lancets + Rose window */}
      <M m={m.stoneDark} p={[0, 1.9, 0.96]} s={[2.4, 3.4, 0.3]} />
      <M m={m.woodDark} p={[0, 1.8, 1.06]} s={[1.9, 3.1, 0.18]} />
      {[-3.1, 3.1].map((wx, i) => (
        <group key={i} position={[wx, 3.4, 0.92]}>
          <M m={m.stoneDark} p={[0, 0, 0]} s={[1.15, 2.5, 0.24]} />
          <M m={m.glass} p={[0, 0, 0.10]} s={[0.82, 2.15, 0.06]} sh={false} />
          <M m={m.stoneDark} p={[0, 0, 0.13]} s={[0.10, 2.2, 0.08]} />
          <M m={m.stoneDark} p={[0, 0.25, 0.13]} s={[0.85, 0.10, 0.08]} />
        </group>
      ))}
      {/* 3D Rose window frame */}
      <M m={m.stoneDark} g={cyl} p={[0, 5.5, 0.95]} s={[1.15, 0.24, 1.15]} r={[Math.PI / 2, 0, 0]} />
      <M m={m.glass} g={cyl} p={[0, 5.5, 1.04]} s={[0.92, 0.12, 0.92]} r={[Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.stoneDark} p={[0, 5.5, 1.10]} s={[0.12, 1.85, 0.1]} />
      <M m={m.stoneDark} p={[0, 5.5, 1.10]} s={[1.85, 0.12, 0.1]} />
    </group>

    {/* Freestanding 3D Fluted Stone Pillars & Architrave at `z = 2.2` */}
    {[-4.2, -1.6, 1.6, 4.2].map((px, i) => (
      <group key={i} position={[px, 0, 2.2]}>
        <M m={m.stoneDark} p={[0, 0.25, 0]} s={[0.68, 0.5, 0.68]} />
        <M m={m.stone} g={cyl} p={[0, 2.25, 0]} s={[0.26, 3.6, 0.26]} />
        <M m={m.stoneDark} p={[0, 4.2, 0]} s={[0.72, 0.38, 0.72]} />
        <M m={m.iron} p={[0, 2.2, 0.28]} s={[0.08, 0.08, 0.24]} />
        <M m={m.lanternGlow} g={cyl} p={[0, 2.04, 0.36]} s={[0.09, 0.18, 0.09]} sh={false} />
      </group>
    ))}
    <M m={m.stoneDark} p={[0, 4.65, 2.2]} s={[10.4, 0.6, 0.78]} />

    {/* Angled Side Street Wings enclosing left & right in deep 3D perspective */}
    <TudorBuilding3D m={m} p={[-7.8, 0, 3.2]} ry={0.32} w={4.8} d={3.6} roof="red" />
    <TudorBuilding3D m={m} p={[-8.6, 0, 8.2]} ry={0.28} w={4.6} d={3.6} roof="slate" />
    <TudorBuilding3D m={m} p={[7.8, 0, 3.2]} ry={-0.32} w={4.8} d={3.6} roof="slate" />
    <TudorBuilding3D m={m} p={[8.6, 0, 8.2]} ry={-0.28} w={4.6} d={3.6} roof="red" />

    {/* Stone Village Well at left flank `[-4.4, 0, 8.2]` */}
    <group position={[-4.4, 0, 8.2]}>
      <M m={m.stoneDark} g={cyl} p={[0, 0.42, 0]} s={[0.58, 0.84, 0.58]} />
      <M m={m.woodDark} p={[-0.48, 1.3, 0]} s={[0.09, 1.4, 0.09]} />
      <M m={m.woodDark} p={[0.48, 1.3, 0]} s={[0.09, 1.4, 0.09]} />
      <M m={m.roofRed} p={[0, 2.02, 0.24]} s={[1.3, 0.14, 0.85]} r={[0.52, 0, 0]} />
      <M m={m.roofRed} p={[0, 2.02, -0.24]} s={[1.3, 0.14, 0.85]} r={[-0.52, 0, 0]} />
    </group>

    {/* Wooden Merchant Cart & Wine Barrels at right flank `[4.4, 0, 7.0]` */}
    <group position={[4.4, 0, 7.0]} rotation={[0, -0.35, 0]}>
      <M m={m.wood} p={[0, 0.55, 0]} s={[1.25, 0.42, 0.86]} />
      {[-0.45, 0.45].map((wx, i) => (
        <React.Fragment key={i}>
          <M m={m.woodDark} g={cyl} p={[wx, 0.34, 0.46]} s={[0.32, 0.08, 0.32]} r={[Math.PI / 2, 0, 0]} />
          <M m={m.woodDark} g={cyl} p={[wx, 0.34, -0.46]} s={[0.32, 0.08, 0.32]} r={[Math.PI / 2, 0, 0]} />
        </React.Fragment>
      ))}
      <M m={m.woodDark} g={cyl} p={[-0.25, 0.92, 0]} s={[0.24, 0.44, 0.24]} />
      <M m={m.sack} g={sph} p={[0.28, 0.88, 0.08]} s={[0.26, 0.24, 0.22]} />
    </group>

    {/* South townhouses closing far reverse horizon */}
    {[-11, -3.5, 4.0, 11.5].map((bx, i) => (
      <TudorBuilding3D key={i} m={m} p={[bx, 0, 21.8]} ry={Math.PI} w={5.2} d={3.2} roof={i % 2 ? 'slate' : 'red'} />
    ))}

    {/* Open 4-post Pardons Pavilion at `[0, 0, 4.85]` so colonnade pillars show cleanly behind */}
    <group position={[0, 0, 4.85]}>
      <M m={m.wood} p={[0, 0.46, 0]} s={[1.82, 0.92, 0.70]} />
      <M m={m.cloth} p={[0, 0.48, 0.36]} s={[1.56, 0.72, 0.02]} sh={false} />
      <M m={m.woodDark} p={[0, 0.96, 0]} s={[1.94, 0.08, 0.78]} />
      {[[-0.86, -0.30], [0.86, -0.30], [-0.86, 0.30], [0.86, 0.30]].map(([px, pz], i) => (
        <M key={i} m={m.woodDark} p={[px, 1.65, pz]} s={[0.09, 1.4, 0.09]} />
      ))}
      <M m={m.cloth} p={[0, 2.48, 0.24]} s={[2.16, 0.14, 0.82]} r={[0.38, 0, 0]} />
      <M m={m.cloth} p={[0, 2.48, -0.24]} s={[2.16, 0.14, 0.82]} r={[-0.38, 0, 0]} />
      <M m={m.pardonsSign} p={[0, 2.15, 0.44]} s={[1.72, 0.56, 0.06]} sh={false} />
    </group>
  </group>
);

/** Dynamic 3D Sins & Coins Balance Counter replacing static flat board during `prices` */
export const CoinPriceStand: React.FC<{
  m: KnightMats;
  p: V3;
  ry?: number;
  lf?: number;
  active?: boolean;
}> = ({m, p, ry = 0.28, lf = 0, active = false}) => {
  const drop1 = active ? pop(cl((lf - 4) / 14)) : 1;
  const drop2 = active ? pop(cl((lf - 38) / 16)) : 1;
  const drop3 = active ? pop(cl((lf - 82) / 22)) : 1;
  const spin = active ? lf * 0.09 : 0;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {/* Base timber bench */}
      <M m={m.woodDark} p={[0, 0.44, 0]} s={[1.65, 0.88, 0.56]} />
      <M m={m.wood} p={[0, 0.90, 0]} s={[1.76, 0.07, 0.64]} />
      {/* 3 Tiers: LYING (5), STEALING (20), BIGGER (MORE!) */}
      {[
        {x: -0.54, n: 4, tag: m.tagLying, k: drop1, yOff: 0},
        {x: 0.0, n: 9, tag: m.tagSteal, k: drop2, yOff: 0.08},
        {x: 0.54, n: 16, tag: m.tagBig, k: drop3, yOff: 0.16},
      ].map((t, i) => (
        <group key={i} position={[t.x, 0.94, 0]}>
          <M m={m.stoneDark} p={[0, 0.06 + t.yOff * 0.5, 0]} s={[0.42, 0.12 + t.yOff, 0.42]} />
          <M m={t.tag} p={[0, 0.06 + t.yOff * 0.5, 0.22]} s={[0.40, 0.20, 0.02]} sh={false} />
          {/* Growing 3D gold column + spinning topper coin */}
          <group position={[0, 0.12 + t.yOff, 0]} scale={[1, Math.max(0.05, t.k), 1]}>
            {Array.from({length: t.n}, (_, ci) => (
              <M key={ci} m={m.gold} g={cyl} p={[0, 0.02 + ci * 0.032, 0]} s={[0.105, 0.024, 0.105]} />
            ))}
            <M
              m={m.gold}
              g={cyl}
              p={[0, t.n * 0.032 + 0.10, 0]}
              s={[0.11, 0.022, 0.11]}
              r={[Math.PI / 2, spin + i, 0]}
            />
          </group>
        </group>
      ))}
    </group>
  );
};

/** Deep 3D Forest Gorge Trail at `x = 34..58, z = -14` with winding road, knolls, shrine & staggered trees */
export const ForestRoad3D: React.FC<{m: KnightMats}> = ({m}) => {
  const trees: [number, number, number, boolean][] = [
    // Front edge north trees
    [35.8, -16.6, 1.25, true], [38.2, -17.0, 1.05, false], [40.8, -16.8, 1.38, false],
    [43.4, -17.3, 1.15, true], [46.2, -16.6, 1.32, true], [48.7, -17.1, 1.12, false],
    [51.2, -16.8, 1.42, false], [53.8, -16.9, 1.25, true],
    // Mid-depth forest ridge trees
    [34.6, -19.8, 1.5, false], [37.5, -20.4, 1.45, true], [40.2, -20.0, 1.6, false],
    [43.0, -20.5, 1.5, true], [45.8, -20.0, 1.65, false], [48.8, -20.6, 1.55, true],
    [51.8, -20.2, 1.6, false], [54.6, -19.8, 1.5, true],
    // Far deep canopy + flank closures
    [36.0, -23.5, 1.8, true], [42.0, -23.8, 1.85, false], [48.0, -23.5, 1.8, true],
    [33.0, -13.5, 1.45, true], [55.4, -13.5, 1.45, false],
  ];
  return (
    <group>
      {/* Rolling forest hill mounds behind treeline */}
      <M m={m.hill} g={sph} p={[38, -0.6, -24]} s={[9, 3.6, 6]} sh={false} />
      <M m={m.hill} g={sph} p={[47, -0.4, -25]} s={[11, 4.4, 7]} sh={false} />
      <M m={m.hill} g={sph} p={[55, -0.5, -23]} s={[9, 3.8, 6]} sh={false} />
      {/* Angled winding dirt track segments */}
      <M m={m.dirt} p={[37.5, -0.01, -13.6]} s={[13, 0.04, 3.6]} r={[0, 0.08, 0]} sh={false} />
      <M m={m.dirt} p={[46.5, -0.01, -14.0]} s={[16, 0.04, 3.8]} r={[0, -0.05, 0]} sh={false} />
      {/* Wayside mossy stone shrine */}
      <group position={[44.2, 0, -16.8]}>
        <M m={m.stoneDark} p={[0, 0.65, 0]} s={[0.8, 1.3, 0.7]} />
        <M m={m.stone} p={[0, 1.55, 0]} s={[0.55, 0.9, 0.45]} />
        <M m={m.roofSlate} g={cone} p={[0, 2.25, 0]} s={[0.52, 0.65, 0.52]} />
      </group>
      {/* Trees with multi-cluster depth foliage */}
      {trees.map(([tx, tz, sc, isPine], i) => (
        <group key={i} position={[tx, 0, tz]} scale={sc}>
          <M m={m.bark} g={cyl} p={[0, 1.35, 0]} s={[0.24, 2.7, 0.24]} />
          {isPine ? (
            <>
              <M m={m.pine} g={cone} p={[0, 2.3, 0]} s={[1.15, 1.6, 1.15]} />
              <M m={m.pine} g={cone} p={[0, 3.2, 0]} s={[0.88, 1.45, 0.88]} />
              <M m={m.oak} g={cone} p={[0, 4.0, 0]} s={[0.60, 1.1, 0.60]} />
            </>
          ) : (
            <>
              <M m={i % 2 ? m.oak : m.oakWarm} g={sph} p={[0, 3.0, 0]} s={[1.15, 0.95, 1.15]} />
              <M m={m.oak} g={sph} p={[-0.55, 2.7, 0.25]} s={[0.72, 0.65, 0.72]} />
              <M m={m.oakWarm} g={sph} p={[0.55, 2.75, -0.2]} s={[0.72, 0.62, 0.72]} />
            </>
          )}
        </group>
      ))}
      <M m={m.boulder} g={sph} p={[39.2, 0.26, -15.9]} s={[0.48, 0.34, 0.42]} />
      <M m={m.boulder} g={sph} p={[49.0, 0.32, -15.8]} s={[0.56, 0.40, 0.44]} />
    </group>
  );
};

export const IronChest: React.FC<{
  m: KnightMats; p: V3; ry?: number; scale?: number; fill?: number; lidOpen?: number; poles?: boolean;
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
      <M m={m.woodDark} p={[0, 0.23, 0]} s={[0.78, 0.44, 0.50]} />
      {[-0.35, -0.12, 0.12, 0.35].map((bx, i) => (
        <M key={i} m={m.iron} p={[bx, 0.23, 0]} s={[0.055, 0.46, 0.53]} />
      ))}
      <M m={m.gold} p={[0, 0.32, 0.27]} s={[0.12, 0.14, 0.04]} sh={false} />
      {fill > 0.02 && (
        <group position={[0, 0.38 + fill * 0.08, 0]}>
          <M m={m.gold} g={sph} p={[0, 0, 0]} s={[0.33, 0.12 + fill * 0.10, 0.20]} />
          {[-0.18, -0.04, 0.12, 0.22].map((cx, i) => (
            <M key={i} m={m.gold} g={cyl} p={[cx, 0.08 + (i % 2) * 0.04, (i - 1.5) * 0.04]} s={[0.05, 0.02, 0.05]} r={[0.4, 0, 0.2]} />
          ))}
        </group>
      )}
      <group position={[0, 0.45, -0.25]} rotation={[lidAngle, 0, 0]}>
        <M m={m.woodDark} g={cyl} p={[0, 0.06, 0.25]} s={[0.25, 0.78, 0.25]} r={[0, 0, Math.PI / 2]} />
        {[-0.34, 0, 0.34].map((bx, i) => (
          <M key={i} m={m.iron} g={cyl} p={[bx, 0.06, 0.25]} s={[0.265, 0.06, 0.265]} r={[0, 0, Math.PI / 2]} />
        ))}
      </group>
    </group>
  );
};

export const CoinStack: React.FC<{m: KnightMats; p: V3; count: number; scale?: number}> = ({m, p, count, scale = 1}) => (
  <group position={p} scale={scale}>
    {Array.from({length: Math.max(1, count)}, (_, i) => (
      <M key={i} m={m.gold} g={cyl} p={[0, 0.014 + i * 0.024, 0]} s={[0.055, 0.02, 0.055]} />
    ))}
  </group>
);

export const PardonScroll: React.FC<{
  m: KnightMats; p: V3; ry?: number; rx?: number; scale?: number; stamped?: boolean;
}> = ({m, p, ry = 0, rx = 0, scale = 1, stamped = true}) => (
  <group position={p} rotation={[rx, ry, 0]} scale={scale}>
    <M m={stamped ? m.pardonStamped : m.pardonRaw} p={[0, 0, 0]} s={[0.42, 0.54, 0.015]} />
    <M m={m.gold} g={cyl} p={[0, 0.275, 0]} s={[0.025, 0.46, 0.025]} r={[0, 0, Math.PI / 2]} />
    <M m={m.gold} g={cyl} p={[0, -0.275, 0]} s={[0.025, 0.46, 0.025]} r={[0, 0, Math.PI / 2]} />
  </group>
);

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
