// Procedural textured 3D worlds, Titanic stern cutaway, Bakery galley, Bunk cabin, Lifeboat deck, & Dawn rescue for 07_titanic_baker.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';

const NOINK = 3;
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  return t;
};

function nightSkyTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#070c1e'); gr.addColorStop(0.55, '#101d42'); gr.addColorStop(0.88, '#1b3160'); gr.addColorStop(1, '#102044');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 110; i++) {
    const x = (i * 97 + 23) % 512, y = (i * 53 + 11) % 390, r = i % 7 === 0 ? 2.2 : 1.1;
    g.fillStyle = i % 5 === 0 ? '#dbe8ff' : 'rgba(255,250,235,0.85)';
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  g.fillStyle = 'rgba(180,210,255,0.22)'; g.beginPath(); g.arc(390, 115, 36, 0, 7); g.fill();
  g.fillStyle = '#eef4ff'; g.beginPath(); g.arc(390, 115, 16, 0, 7); g.fill();
  return tex(c, 1, 1);
}

function dawnSkyTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#325a94'); gr.addColorStop(0.5, '#729ece'); gr.addColorStop(0.82, '#c8dceb'); gr.addColorStop(1, '#f4d9c0');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5; i++) {
    g.fillStyle = 'rgba(255,244,232,0.55)';
    g.beginPath(); g.ellipse(75 + i * 95, 180 + (i % 2) * 50, 70, 20, 0, 0, 7); g.fill();
  }
  return tex(c, 1, 1);
}

function teakDeckTex(rx = 6, ry = 6) {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#624228'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) {
    g.fillStyle = ((y / 32) % 2 === 0) ? '#735032' : '#583b24';
    g.fillRect(0, y + 2, 512, 28);
    g.fillStyle = 'rgba(12,8,6,0.45)'; g.fillRect(0, y, 512, 2);
    for (let x = 24; x < 512; x += 128) {
      g.fillStyle = '#241810'; g.fillRect(x, y + 8, 4, 4); g.fillRect(x, y + 20, 4, 4);
    }
  }
  return tex(c, rx, ry);
}

function rivetedHullTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#1d222c'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 64) {
    g.fillStyle = (y / 64) % 2 ? '#232936' : '#181d26';
    g.fillRect(0, y, 512, 62);
    g.fillStyle = '#0d1016'; g.fillRect(0, y + 61, 512, 3);
    for (let x = 16; x < 512; x += 32) {
      g.fillStyle = 'rgba(180,200,230,0.22)'; g.beginPath(); g.arc(x, y + 10, 2.5, 0, 7); g.fill();
    }
  }
  // Glowing golden portholes
  for (const px of [96, 224, 352, 464]) {
    for (const py of [96, 288]) {
      g.fillStyle = '#b48a38'; g.beginPath(); g.arc(px, py, 22, 0, 7); g.fill();
      g.fillStyle = '#ffcf6e'; g.beginPath(); g.arc(px, py, 16, 0, 7); g.fill();
    }
  }
  return tex(c, 3, 2);
}

function deckCabinTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#e2dccf'; g.fillRect(0, 0, 512, 512);
  g.fillStyle = 'rgba(30,40,60,0.12)';
  for (let y = 0; y < 512; y += 48) g.fillRect(0, y, 512, 3);
  for (const wx of [80, 240, 400]) {
    for (const wy of [120, 340]) {
      g.fillStyle = '#5c3c22'; g.fillRect(wx - 42, wy - 56, 84, 112);
      g.fillStyle = '#ffd178'; g.fillRect(wx - 34, wy - 48, 68, 96);
      g.fillStyle = '#3c2614'; g.fillRect(wx - 34, wy - 3, 68, 6); g.fillRect(wx - 3, wy - 48, 6, 96);
    }
  }
  return tex(c, 2, 1);
}

function darkOceanTex(bg = '#0c1c34', hi = '#2c5488', lo = '#071122', rx = 6, ry = 5) {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 512, 512);
  for (let y = 16; y < 512; y += 32) {
    for (let x = ((y * 3) % 90); x < 512; x += 88) {
      g.fillStyle = hi; g.fillRect(x, y, 48, 6);
      g.fillStyle = lo; g.fillRect((x + 38) % 512, y + 14, 42, 5);
    }
  }
  return tex(c, rx, ry);
}

function brickOvenTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#7c3426'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 36) {
    g.fillStyle = 'rgba(22,10,8,0.45)'; g.fillRect(0, y, 512, 4);
    const off = ((y / 36) % 2) * 32;
    for (let x = -32; x < 512; x += 64) {
      g.fillStyle = ((x + y) % 128 === 0) ? '#6b2a1e' : '#8b3b2c';
      g.fillRect(x + off + 3, y + 4, 58, 30);
    }
  }
  return tex(c, 2, 2);
}

function signTex(top: string, sub: string, bg: string, fg: string) {
  const c = cv(512, 210), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 512, 210);
  g.strokeStyle = '#c89b3c'; g.lineWidth = 12; g.strokeRect(8, 8, 496, 194);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 38px Georgia, serif'; g.fillText(top, 256, 78);
  g.font = '900 32px Impact, sans-serif'; g.fillStyle = '#b82e24'; g.fillText(sub, 256, 146);
  return tex(c, 1, 1);
}

function cabinWallTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#4c2c1a'; g.fillRect(0, 0, 512, 512);
  for (const x of [32, 192, 352]) {
    g.fillStyle = '#5c3620'; g.fillRect(x, 36, 128, 300);
    g.strokeStyle = '#2d180c'; g.lineWidth = 6; g.strokeRect(x, 36, 128, 300);
    g.strokeStyle = '#8b5c34'; g.lineWidth = 3; g.strokeRect(x + 12, 48, 104, 276);
  }
  return tex(c, 3, 1);
}

function beamTex() {
  const c = cv(128, 256), g = c.getContext('2d')!;
  const v = g.createLinearGradient(0, 0, 0, 256);
  v.addColorStop(0, 'rgba(255,244,210,0.62)');
  v.addColorStop(0.55, 'rgba(255,232,185,0.25)');
  v.addColorStop(1, 'rgba(255,220,165,0)');
  g.fillStyle = v; g.fillRect(0, 0, 128, 256);
  g.globalCompositeOperation = 'destination-in';
  const h = g.createLinearGradient(0, 0, 128, 0);
  h.addColorStop(0, 'rgba(0,0,0,0)'); h.addColorStop(0.28, 'rgba(0,0,0,1)');
  h.addColorStop(0.72, 'rgba(0,0,0,1)'); h.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = h; g.fillRect(0, 0, 128, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function useTitanicMats() {
  return useMemo(() => {
    const bt = beamTex();
    return {
      skyNight: new THREE.MeshBasicMaterial({map: nightSkyTex()}),
      skyDawn: new THREE.MeshBasicMaterial({map: dawnSkyTex()}),
      oceanNight: lookToon({map: darkOceanTex('#0c1e38', '#305c94', '#071222', 8, 6)}, 0.5),
      oceanDawn: lookToon({map: darkOceanTex('#1b425c', '#548eb2', '#102b40', 6, 5)}, 0.4),
      teakDeck: lookToon({map: teakDeckTex(6, 6)}),
      hullIron: lookToon({map: rivetedHullTex()}, 0.6),
      cabinWhite: lookToon({map: deckCabinTex()}),
      cabinWood: lookToon({map: cabinWallTex()}),
      brickOven: lookToon({map: brickOvenTex()}),
      steelDark: lookToon({color: '#222832'}, 0.9),
      brass: lookToon({color: '#d8a63c', emissive: '#342204'}, 1.2),
      ochreFunnel: lookToon({color: '#d29346'}),
      ice: lookToon({color: '#cbe2f6', emissive: '#1e3a58'}, 0.5),
      bread: lookToon({color: '#d28638'}),
      flourSack: lookToon({color: '#ece2cf'}),
      blanketRed: lookToon({color: '#9e2826'}),
      bedSheet: lookToon({color: '#dbe2ec'}),
      woodBoat: lookToon({map: teakDeckTex(2, 2)}),
      glowWarm: new THREE.MeshBasicMaterial({color: new THREE.Color(1.45, 1.08, 0.55)}),
      glowIce: new THREE.MeshBasicMaterial({color: new THREE.Color(0.7, 0.92, 1.35)}),
      bakerySign: lookToon({map: signTex('WHITE STAR BAKERY', '13 BAKERS • R.M.S. TITANIC', '#efe4cb', '#1c2434')}),
      shipCongress: lookToon({map: signTex('S.S. CONGRESS', 'SAVED 1916', '#f2e8cf', '#1c2434'), side: THREE.DoubleSide}),
      shipOregon: lookToon({map: signTex('S.S. OREGON', 'SAVED 1941', '#f2e8cf', '#1c2434'), side: THREE.DoubleSide}),
      beamWarm: new THREE.MeshBasicMaterial({map: bt, color: '#ffc978', transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false}),
      beamCool: new THREE.MeshBasicMaterial({map: bt, color: '#7ea8ff', transparent: true, opacity: 0.24, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false}),
    };
  }, []);
}

export type TitanicMats = ReturnType<typeof useTitanicMats>;
type V3 = [number, number, number];

export const LightBeam3D: React.FC<{mat: THREE.Material; p: V3; rot?: V3; size?: [number, number]}> = ({
  mat, p, rot = [0, 0, -0.32], size = [2.6, 7.0],
}) => <mesh position={p} rotation={rot} material={mat} layers={NOINK}><planeGeometry args={size} /></mesh>;

export const WorldSky: React.FC<{m: TitanicMats; shot: string}> = ({m, shot}) => {
  const isDawn = shot === 'tread' || shot === 'twist';
  return (
    <group>
      <mesh position={[55, -0.08, 0]} rotation={[-Math.PI / 2, 0, 0]} material={isDawn ? m.oceanDawn : m.oceanNight} layers={NOINK}>
        <planeGeometry args={[420, 260]} />
      </mesh>
      <mesh position={[55, 16, -54]} material={isDawn ? m.skyDawn : m.skyNight} layers={NOINK}>
        <boxGeometry args={[420, 42, 2]} />
      </mesh>
    </group>
  );
};

// Zone 1 (x = 0): RMS Titanic Stern, Railing, & Sinking Deck (`hook`, `chairs`, `railing`, `elevator`)
export const TitanicSternZone3D: React.FC<{m: TitanicMats; tilt: number; dropY: number; floatChairs?: boolean; f: number}> = ({
  m, tilt, dropY, floatChairs = false, f,
}) => (
  <group>
    {/* Active Deck Walk Platform at y = 0 */}
    <mesh position={[0, 0.01, 6.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.teakDeck}><planeGeometry args={[18, 12]} /></mesh>
    {/* Outer Brass/Iron Stern Safety Rail behind Baker */}
    <group position={[0, 0, 3.6]}>
      <mesh position={[0, 0.92, 0]} material={m.brass}><boxGeometry args={[14, 0.08, 0.08]} /></mesh>
      <mesh position={[0, 0.48, 0]} material={m.steelDark}><boxGeometry args={[14, 0.05, 0.05]} /></mesh>
      {[-5, -2.5, 0, 2.5, 5].map((rx, i) => (
        <mesh key={'rail' + i} position={[rx, 0.48, 0]} castShadow material={m.steelDark}><cylinderGeometry args={[0.04, 0.045, 0.96, 8]} /></mesh>
      ))}
    </group>
    {/* Warm Brass Deck Lanterns */}
    {[[-3.4, 3.7], [3.4, 3.7]].map(([lx, lz], i) => (
      <group key={'dlamp' + i} position={[lx, 0, lz]}>
        <mesh position={[0, 1.35, 0]} material={m.steelDark}><cylinderGeometry args={[0.05, 0.09, 2.7, 10]} /></mesh>
        <mesh position={[0, 2.75, 0]} material={m.glowWarm}><sphereGeometry args={[0.18, 12, 12]} /></mesh>
      </group>
    ))}
    {/* Towering Tilted Titanic Stern Hull & Funnel behind rail (sinks down smoothly by dropY in `elevator`!) */}
    <group position={[0, 1.2 + dropY, -2.8]} rotation={[0, 0, tilt]}>
      <mesh position={[0, 0, 0]} castShadow material={m.hullIron}><boxGeometry args={[13.5, 5.2, 3.8]} /></mesh>
      <mesh position={[0, 3.4, 0]} castShadow material={m.cabinWhite}><boxGeometry args={[11.2, 2.0, 3.2]} /></mesh>
      {/* Aft Funnel */}
      <group position={[-2.2, 5.6, 0]}>
        <mesh position={[0, 0, 0]} material={m.ochreFunnel}><cylinderGeometry args={[0.9, 0.95, 3.6, 16]} /></mesh>
        <mesh position={[0, 1.75, 0]} material={m.steelDark}><cylinderGeometry args={[0.93, 0.93, 0.7, 16]} /></mesh>
      </group>
      {/* Twin Bronze Ship Propellers rising proudly out of the stern */}
      {[-4.8, 4.8].map((px, i) => (
        <group key={'prop' + i} position={[px, -1.6, 1.95]} rotation={[0, 0, f * 0.02 * (i ? -1 : 1)]}>
          <mesh material={m.brass}><cylinderGeometry args={[0.3, 0.3, 0.4, 10]} /></mesh>
          <mesh material={m.brass}><boxGeometry args={[1.6, 0.28, 0.08]} /></mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={m.brass}><boxGeometry args={[1.6, 0.28, 0.08]} /></mesh>
        </group>
      ))}
    </group>
    {/* Distant Moonlit Icebergs */}
    {[[-14, -18], [16, -20]].map(([ix, iz], i) => (
      <mesh key={'ice' + i} position={[ix, 2.0, iz]} material={m.ice}><coneGeometry args={[3.8, 6.2, 5]} /></mesh>
    ))}
    <LightBeam3D mat={m.beamCool} p={[-1.8, 3.5, 2.2]} rot={[0, 0, -0.32]} size={[3.0, 7.6]} />
    {floatChairs && (
      <group>
        {[[-2.4, 2.2], [1.8, 1.8], [3.6, 2.6]].map(([cx, cz], i) => (
          <mesh key={'fch' + i} position={[cx, 0.14 + Math.sin(f * 0.08 + i) * 0.06, cz]} rotation={[0.15, i * 0.8, 0.25]} material={m.teakDeck}>
            <boxGeometry args={[0.68, 0.08, 0.46]} />
          </mesh>
        ))}
      </group>
    )}
  </group>
);

// Zone 2 (x = 34): Enclosed Bakery Galley Cutaway (`kitchen`)
export const BakeryGalley3D: React.FC<{m: TitanicMats}> = ({m}) => (
  <group>
    <mesh position={[34, 0.01, 5.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.teakDeck}><planeGeometry args={[16, 16]} /></mesh>
    <mesh position={[34, 4.6, 0.4]} receiveShadow material={m.steelDark}><boxGeometry args={[16, 9.2, 0.4]} /></mesh>
    <mesh position={[26.2, 4.6, 5.5]} receiveShadow material={m.steelDark}><boxGeometry args={[0.4, 9.2, 16]} /></mesh>
    <mesh position={[41.8, 4.6, 5.5]} receiveShadow material={m.steelDark}><boxGeometry args={[0.4, 9.2, 16]} /></mesh>
    <mesh position={[34, 9.2, 5.5]} material={m.steelDark}><boxGeometry args={[16, 0.3, 16]} /></mesh>
    <mesh position={[34, 3.9, 0.68]} material={m.bakerySign}><planeGeometry args={[4.4, 1.6]} /></mesh>
    {/* Glowing Brick Hearth Bread Oven */}
    <group position={[36.4, 0, 2.6]}>
      <mesh position={[0, 1.35, 0]} castShadow material={m.brickOven}><boxGeometry args={[2.8, 2.7, 1.8]} /></mesh>
      <mesh position={[0, 3.4, 0]} material={m.steelDark}><cylinderGeometry args={[0.35, 0.42, 1.8, 12]} /></mesh>
      <mesh position={[0, 0.95, 0.91]} material={m.steelDark}><boxGeometry args={[1.55, 1.05, 0.06]} /></mesh>
      <mesh position={[0, 0.95, 0.94]} material={m.glowWarm}><boxGeometry args={[1.22, 0.76, 0.04]} /></mesh>
    </group>
    {/* Flour-Dusted Kneading Workbench & Horizontal Crusty Bread Loaves */}
    <group position={[34.0, 0, 5.2]}>
      <mesh position={[0, 0.78, 0]} castShadow material={m.teakDeck}><boxGeometry args={[2.0, 0.1, 0.9]} /></mesh>
      {[[-0.8, -0.32], [0.8, -0.32], [-0.8, 0.32], [0.8, 0.32]].map(([lx, lz], i) => (
        <mesh key={'ktl' + i} position={[lx, 0.38, lz]} material={m.teakDeck}><boxGeometry args={[0.1, 0.74, 0.1]} /></mesh>
      ))}
      {[-0.55, -0.1, 0.35, 0.72].map((bx, i) => (
        <mesh key={'loaf' + i} position={[bx, 0.9, (i % 2) * 0.16 - 0.06]} rotation={[0, i * 0.25, Math.PI / 2]} material={m.bread}><capsuleGeometry args={[0.075, 0.22, 4, 8]} /></mesh>
      ))}
    </group>
    {/* White Flour Sacks */}
    {[31.4, 32.0].map((fx, i) => (
      <mesh key={'sack' + i} position={[fx, 0.35, 3.6 + i * 0.2]} material={m.flourSack}><capsuleGeometry args={[0.24, 0.28, 6, 8]} /></mesh>
    ))}
    <LightBeam3D mat={m.beamWarm} p={[35.4, 3.0, 4.2]} rot={[0, 0, 0.25]} size={[2.8, 6.8]} />
  </group>
);

// Zone 3 (x = -34): Crew Bunk Cabin Cutaway (`bunk` & `whiskey`)
export const CabinCutaway3D: React.FC<{m: TitanicMats; tiltList: number}> = ({m, tiltList}) => (
  <group position={[-34, 0, 5.5]} rotation={[0, 0, tiltList]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.teakDeck}><planeGeometry args={[16, 16]} /></mesh>
    <mesh position={[0, 4.6, -5.0]} receiveShadow material={m.cabinWood}><boxGeometry args={[16, 9.2, 0.4]} /></mesh>
    <mesh position={[-7.8, 4.6, 0]} receiveShadow material={m.cabinWood}><boxGeometry args={[0.4, 9.2, 16]} /></mesh>
    <mesh position={[7.8, 4.6, 0]} receiveShadow material={m.cabinWood}><boxGeometry args={[0.4, 9.2, 16]} /></mesh>
    <mesh position={[0, 9.2, 0]} material={m.cabinWood}><boxGeometry args={[16, 0.3, 16]} /></mesh>
    {/* Brass Porthole framing Starry Night Sea */}
    <group position={[-2.2, 2.5, -4.72]}>
      <mesh material={m.brass}><torusGeometry args={[0.68, 0.09, 10, 24]} /></mesh>
      <mesh material={m.glowIce}><circleGeometry args={[0.62, 20]} /></mesh>
    </group>
    {/* Crew Wooden Bunk Bed */}
    <group position={[-1.4, 0, -1.9]}>
      <mesh position={[0, 0.38, 0]} castShadow material={m.teakDeck}><boxGeometry args={[2.2, 0.14, 1.05]} /></mesh>
      <mesh position={[0, 0.5, 0]} material={m.bedSheet}><boxGeometry args={[2.0, 0.16, 0.92]} /></mesh>
      <mesh position={[0.4, 0.58, 0]} material={m.blanketRed}><boxGeometry args={[1.15, 0.06, 0.94]} /></mesh>
      {[-1.0, 1.0].map((bx, i) => (
        <mesh key={'bpost' + i} position={[bx, 0.9, -0.45]} material={m.steelDark}><cylinderGeometry args={[0.04, 0.04, 1.8, 8]} /></mesh>
      ))}
    </group>
    {/* Oak Cabin Table & Whiskey Decanter */}
    <group position={[1.7, 0, -0.5]}>
      <mesh position={[0, 0.72, 0]} castShadow material={m.teakDeck}><boxGeometry args={[1.2, 0.08, 0.75]} /></mesh>
      {[[-0.45, -0.25], [0.45, -0.25], [-0.45, 0.25], [0.45, 0.25]].map(([lx, lz], i) => (
        <mesh key={'cl' + i} position={[lx, 0.35, lz]} material={m.teakDeck}><boxGeometry args={[0.08, 0.7, 0.08]} /></mesh>
      ))}
      <mesh position={[0.1, 0.92, 0]} material={m.glowWarm}><cylinderGeometry args={[0.1, 0.14, 0.32, 10]} /></mesh>
    </group>
    <LightBeam3D mat={m.beamCool} p={[-2.0, 2.2, -1.5]} rot={[0, 0, -0.3]} size={[2.2, 6.0]} />
  </group>
);

// Zone 4 (x = 68): Moonlit Boat Deck & Lifeboats (`loaves`)
export const BoatDeckLoaves3D: React.FC<{m: TitanicMats}> = ({m}) => (
  <group>
    <mesh position={[68, 0.01, 6.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.teakDeck}><planeGeometry args={[18, 12]} /></mesh>
    <mesh position={[68, 3.2, -1.6]} receiveShadow material={m.cabinWhite}><boxGeometry args={[16, 6.4, 2.2]} /></mesh>
    {/* Steel Lifeboat Davits + Wooden Lifeboat No. 10 */}
    <group position={[68.2, 0, 2.4]}>
      {[-1.5, 1.5].map((dx, i) => (
        <mesh key={'dav' + i} position={[dx, 1.4, 0]} rotation={[0.18, 0, 0]} castShadow material={m.steelDark}><cylinderGeometry args={[0.08, 0.1, 2.8, 8]} /></mesh>
      ))}
      <mesh position={[0, 1.05, 0.5]} castShadow material={m.woodBoat}><boxGeometry args={[3.6, 0.9, 1.4]} /></mesh>
      <mesh position={[0, 1.52, 0.5]} material={m.bread}><boxGeometry args={[3.7, 0.12, 1.5]} /></mesh>
    </group>
    {/* Bread Crate beside Charles */}
    <group position={[66.2, 0, 5.2]}>
      <mesh position={[0, 0.32, 0]} castShadow material={m.teakDeck}><boxGeometry args={[0.8, 0.64, 0.6]} /></mesh>
      {[-0.2, 0.05, 0.25].map((bx, i) => (
        <mesh key={'bc' + i} position={[bx, 0.7, 0]} rotation={[0, i * 0.4, Math.PI / 2]} material={m.bread}><capsuleGeometry args={[0.075, 0.22, 4, 8]} /></mesh>
      ))}
    </group>
    <LightBeam3D mat={m.beamWarm} p={[68.0, 3.5, 4.0]} rot={[0, 0, 0.22]} size={[2.8, 6.8]} />
  </group>
);

// Zone 5a (x = 120): Icy Dawn North Atlantic (`tread`)
export const OceanRescue3D: React.FC<{m: TitanicMats; f: number}> = ({m, f}) => (
  <group>
    {/* Atlantic Waterline Plane at y = 0.34 around treading Charles */}
    <mesh position={[120, 0.34, 6.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.oceanDawn}><planeGeometry args={[24, 18]} /></mesh>
    {[[118.4, 4.4], [121.6, 4.8], [119.2, 7.6]].map(([cx, cz], i) => (
      <mesh key={'fice' + i} position={[cx, 0.42 + Math.sin(f * 0.06 + i) * 0.04, cz]} rotation={[0.08, i * 0.7, 0.05]} material={m.ice}>
        <dodecahedronGeometry args={[0.45 + i * 0.08, 0]} />
      </mesh>
    ))}
    <mesh position={[121.3, 0.38, 6.4]} rotation={[0.1, 0.5, 0.08]} material={m.teakDeck}><boxGeometry args={[0.75, 0.09, 0.48]} /></mesh>
    <mesh position={[120, 2.2, -16]} material={m.ice}><coneGeometry args={[5.0, 7.5, 5]} /></mesh>
  </group>
);

// Zone 5b (x = 148): Finale Two More Sinking Ships Callback (`twist`)
export const DeuxShipsTwist3D: React.FC<{m: TitanicMats; f: number}> = ({m, f}) => (
  <group>
    <mesh position={[148, 0.01, 6.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.teakDeck}><planeGeometry args={[18, 12]} /></mesh>
    {[[146.4, 0.52, 'shipCongress'], [149.8, 0.46, 'shipOregon']].map(([sx, rot, sign], i) => (
      <group key={'twship' + i} position={[sx as number, 0.25, 1.0 + Math.sin(f * 0.05 + i) * 0.05]} rotation={[0, 0, rot as number]}>
        <mesh position={[0, 1.0, 0]} castShadow material={m.hullIron}><boxGeometry args={[2.8, 2.2, 1.4]} /></mesh>
        <mesh position={[0, 2.3, 0]} material={m.cabinWhite}><boxGeometry args={[2.4, 0.8, 1.2]} /></mesh>
        <mesh position={[0, 3.0, 0]} material={m.ochreFunnel}><cylinderGeometry args={[0.3, 0.35, 1.1, 10]} /></mesh>
        <mesh position={[0, 1.1, 0.74]} rotation={[0, 0, -(rot as number)]} material={i === 0 ? m.shipCongress : m.shipOregon}>
          <planeGeometry args={[1.6, 0.65]} />
        </mesh>
      </group>
    ))}
  </group>
);
