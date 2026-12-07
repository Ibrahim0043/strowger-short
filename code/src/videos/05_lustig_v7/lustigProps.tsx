// Rich 3D world & story props for 05_lustig_v7 (1925 Paris, Eiffel Tower, Crillon Salon, 1925 Limo, Vienna Steam Train).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_SKY, lookToon, type Tod} from '../../engine/look/look';

const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  return t;
};

function stonePlazaTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#cfc2ad'; g.fillRect(0, 0, 512, 512);
  const cols = ['#d6cab5', '#c5b7a0', '#beb098', '#ddd2bf'];
  for (let row = 0; row < 16; row++) {
    const off = (row % 2) * 16;
    for (let col = -1; col < 17; col++) {
      g.fillStyle = cols[(row * 7 + col * 5 + 32) % cols.length];
      g.fillRect(col * 32 + off + 1.5, row * 32 + 1.5, 29, 29);
    }
  }
  g.strokeStyle = 'rgba(46,35,28,0.22)'; g.lineWidth = 2;
  for (let row = 0; row < 16; row++) {
    g.beginPath(); g.moveTo(0, row * 32); g.lineTo(512, row * 32); g.stroke();
  }
  return tex(c, 10, 10);
}

function haussmannTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#eadec8'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(84,68,52,0.18)'; g.lineWidth = 2;
  for (let y = 0; y < 512; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  // Tall arched French windows with wrought-iron balconies
  for (const wx of [64, 192, 320, 448]) {
    for (const wy of [80, 260]) {
      g.fillStyle = '#33465c';
      g.beginPath();
      g.roundRect(wx - 28, wy - 44, 56, 98, 6);
      g.fill();
      g.fillStyle = '#6d8ca8';
      g.fillRect(wx - 22, wy - 38, 19, 86);
      g.fillRect(wx + 3, wy - 38, 19, 86);
      g.strokeStyle = '#242028'; g.lineWidth = 4;
      g.strokeRect(wx - 32, wy + 22, 64, 34);
    }
  }
  return tex(c, 2, 2);
}

function parquetTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#9a6838'; g.fillRect(0, 0, 512, 512);
  const tones = ['#a4703e', '#8e5d30', '#ad7a46', '#7e5026'];
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 8; x++) {
      g.fillStyle = tones[(x * 3 + y * 5) % tones.length];
      g.fillRect(x * 64 + ((y % 2) * 32), y * 32, 62, 30);
    }
  }
  return tex(c, 4, 4);
}

function boiserieTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#f2e8d4'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#cfa652'; g.lineWidth = 5;
  for (const x of [36, 196, 356]) {
    g.strokeRect(x, 42, 120, 260);
    g.strokeRect(x + 12, 54, 96, 236);
    g.strokeRect(x, 340, 120, 128);
  }
  g.fillStyle = '#d4bd98'; g.fillRect(0, 320, 512, 12);
  return tex(c, 3, 1);
}

function newspaperTex() {
  const c = cv(512, 640), g = c.getContext('2d')!;
  g.fillStyle = '#f2e8d2'; g.fillRect(0, 0, 512, 640);
  g.fillStyle = '#1e1918'; g.textAlign = 'center';
  g.font = '900 42px Georgia, serif';
  g.fillText('LE PETIT PARISIEN', 256, 56);
  g.fillRect(24, 72, 464, 5);
  g.font = '900 54px Impact, sans-serif';
  g.fillStyle = '#a82b1e';
  g.fillText('EIFFEL TOWER', 256, 136);
  g.fillText('COSTS MILLIONS!', 256, 196);
  // Mini Eiffel diagram
  g.strokeStyle = '#2a2220'; g.lineWidth = 5;
  g.beginPath();
  g.moveTo(256, 224); g.lineTo(192, 420);
  g.moveTo(256, 224); g.lineTo(320, 420);
  g.moveTo(214, 340); g.lineTo(298, 340);
  g.moveTo(234, 286); g.lineTo(278, 286);
  g.stroke();
  g.fillStyle = '#8b816f';
  for (let r = 0; r < 6; r++) {
    g.fillRect(30, 456 + r * 24, 210, 10);
    g.fillRect(272, 456 + r * 24, 210, 10);
  }
  g.strokeStyle = '#1e1918'; g.lineWidth = 8; g.strokeRect(4, 4, 504, 632);
  return tex(c, 1, 1);
}

function docBannerTex(top: string, sub: string, bg: string, fg: string) {
  const c = cv(512, 320), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 512, 320);
  g.strokeStyle = '#c89b3c'; g.lineWidth = 10; g.strokeRect(10, 10, 492, 300);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 66px Impact, sans-serif';
  g.fillText(top, 256, 118);
  g.font = '900 44px Georgia, serif';
  g.fillStyle = '#a82c22';
  g.fillText(sub, 256, 206);
  return tex(c, 1, 1);
}

function trainBoardTex() {
  const c = cv(512, 128), g = c.getContext('2d')!;
  g.fillStyle = '#1a2748'; g.fillRect(0, 0, 512, 128);
  g.strokeStyle = '#e4b84b'; g.lineWidth = 6; g.strokeRect(5, 5, 502, 118);
  g.fillStyle = '#f8e08e'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 46px Georgia, serif';
  g.fillText('PARIS  ->  VIENNA', 256, 66);
  return tex(c, 1, 1);
}

function noiseBump(seed = 42) {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256);
  let s = seed;
  const rnd = () => ((s = (s * 16807 + 7) % 2147483647) / 2147483647);
  for (let i = 0; i < 160; i++) {
    const v = Math.floor(110 + rnd() * 36);
    g.fillStyle = `rgb(${v},${v},${v})`;
    g.fillRect(rnd() * 240, rnd() * 240, 8 + rnd() * 14, 8 + rnd() * 14);
  }
  return tex(c, 8, 8);
}

export function useLustigMats() {
  return useMemo(() => {
    const gNoise = noiseBump(42);
    return {
      plaza: lookToon({map: stonePlazaTex()}),
      grass: lookToon({color: '#6b9452', bumpMap: gNoise, bumpScale: 0.03}),
      haussmann: lookToon({map: haussmannTex()}),
      stoneLight: lookToon({color: '#e8decb', bumpMap: gNoise, bumpScale: 0.02}),
      stoneMid: lookToon({color: '#cabda7', bumpMap: gNoise, bumpScale: 0.02}),
      slateRoof: lookToon({color: '#39465a'}),
      iron: lookToon({color: '#2e343d'}),
      eiffelIron: lookToon({color: '#5a4e46'}), // classic 1925 yellow-brown/bronze-iron Eiffel paint
      eiffelDark: lookToon({color: '#3c3430'}),
      gold: lookToon({color: '#e8b944', emissive: '#382406'}),
      brass: lookToon({color: '#c99334'}),
      awningRed: lookToon({color: '#b83c2e'}),
      awningCream: lookToon({color: '#f2e8d4'}),
      glass: new THREE.MeshBasicMaterial({color: '#9fc8eb', transparent: true, opacity: 0.35}),
      glow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.4, 1.15, 0.72)}),
      glowBlue: new THREE.MeshBasicMaterial({color: new THREE.Color(0.75, 0.95, 1.35)}),
      // Interior Crillon
      parquet: lookToon({map: parquetTex()}),
      boiserie: lookToon({map: boiserieTex()}),
      carpetRed: lookToon({color: '#8c282a'}),
      carpetTrim: lookToon({color: '#d8ab4c'}),
      mahogany: lookToon({color: '#5a2d1b'}),
      velvet: lookToon({color: '#6f1d28'}),
      ceiling: lookToon({color: '#f6efe0'}),
      // Props & vehicles
      paper: lookToon({map: newspaperTex(), side: THREE.DoubleSide}),
      forgedSeal: lookToon({map: docBannerTex('MINISTRY SEAL', 'CONFIDENTIAL', '#f7f0dc', '#1e273c'), side: THREE.DoubleSide}),
      soldTwice: lookToon({map: docBannerTex('EIFFEL TOWER', 'SOLD TWICE!', '#f8eed4', '#1e273c'), side: THREE.DoubleSide}),
      forSale: lookToon({map: docBannerTex('EIFFEL TOWER', '7,000 TONS', '#f8eed4', '#1e273c'), side: THREE.DoubleSide}),
      waxRed: lookToon({color: '#b82525'}),
      paintYellow: lookToon({color: '#e8b642'}),
      limoBlack: lookToon({color: '#20222a'}),
      chrome: lookToon({color: '#dde2ea', emissive: '#22262e'}),
      tire: lookToon({color: '#1b191d'}),
      leather: lookToon({color: '#6e3f23'}),
      cashGreen: lookToon({color: '#468a4d'}),
      billBand: lookToon({color: '#f4e7c8'}),
      // Train
      locoGreen: lookToon({color: '#234c3a'}),
      wagonBlue: lookToon({color: '#1e2e52'}),
      trainBoard: lookToon({map: trainBoardTex()}),
      steel: lookToon({color: '#737c88'}),
      railTie: lookToon({color: '#523c2a'}),
      steam: new THREE.MeshBasicMaterial({color: '#f5f2eb', transparent: true, opacity: 0.78}),
      tricolorB: lookToon({color: '#23499e'}),
      tricolorW: lookToon({color: '#f4f2ec'}),
      tricolorR: lookToon({color: '#c8322e'}),
    };
  }, []);
}

export type LustigMats = ReturnType<typeof useLustigMats>;
type V3 = [number, number, number];

export const ParisSky: React.FC<{m: LustigMats; tod: Tod}> = ({tod}) => {
  const sky = LOOK_SKY[tod];
  const horizonCol = tod === 'golden' ? '#e59d65' : '#96c2e6';
  return (
    <group>
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[180, 180]} />
        <meshBasicMaterial color={tod === 'golden' ? '#7a5d42' : '#9aa88a'} />
      </mesh>
      <mesh position={[0, 14, -52]}>
        <boxGeometry args={[160, 32, 2]} />
        <meshBasicMaterial color={horizonCol || sky.bg} />
      </mesh>
    </group>
  );
};

// Detailed 3D Lattice Eiffel Tower centered at [0, 0, -4.5] rising to 27.5m
export const EiffelTower3D: React.FC<{m: LustigMats; p?: V3; scale?: number; spin?: number; paintSwing?: number}> = ({
  m, p = [0, 0, -4.5], scale = 1, spin = 0, paintSwing = 0,
}) => {
  const legs: [number, number, number][] = [
    [-1, -1, 1],
    [1, -1, 1],
    [-1, 1, 1],
    [1, 1, 1],
  ];
  return (
    <group position={p} scale={scale} rotation={[0, spin, 0]}>
      {/* Four swept masonry pedestals */}
      {legs.map(([sx, sz], i) => (
        <mesh key={'ped' + i} position={[sx * 3.0, 0.55, sz * 3.0]} castShadow receiveShadow>
          <boxGeometry args={[1.15, 1.1, 1.15]} />
          <primitive object={m.stoneMid} attach="material" />
        </mesh>
      ))}

      {/* Lower curved corner legs (base to 1st deck y=6.2) */}
      {legs.map(([sx, sz], i) => {
        const x0 = sx * 3.0, z0 = sz * 3.0;
        const x1 = sx * 1.9, z1 = sz * 1.9;
        return (
          <group key={'leg1' + i}>
            <mesh position={[(x0 + x1) / 2, 3.35, (z0 + z1) / 2]} rotation={[-sz * 0.16, 0, sx * 0.16]} castShadow>
              <boxGeometry args={[0.72, 5.9, 0.72]} />
              <primitive object={m.eiffelIron} attach="material" />
            </mesh>
            {/* Lattice cross strut */}
            <mesh position={[sx * 2.4, 3.3, sz * 2.4]} rotation={[sz * 0.35, 0, -sx * 0.35]}>
              <boxGeometry args={[0.16, 5.4, 0.16]} />
              <primitive object={m.eiffelDark} attach="material" />
            </mesh>
          </group>
        );
      })}

      {/* 4 Great Decorative Iron Arches spanning base */}
      {[
        [0, 3.4, 2.25, 0],
        [0, 3.4, -2.25, 0],
        [2.25, 3.4, 0, Math.PI / 2],
        [-2.25, 3.4, 0, Math.PI / 2],
      ].map(([ax, ay, az, ry], i) => (
        <group key={'arch' + i} position={[ax, ay, az]} rotation={[0, ry, 0]}>
          <mesh rotation={[0, 0, Math.PI]} castShadow>
            <torusGeometry args={[2.0, 0.18, 6, 16, Math.PI]} />
            <primitive object={m.eiffelIron} attach="material" />
          </mesh>
        </group>
      ))}

      {/* First Platform Gallery (y = 6.2) */}
      <mesh position={[0, 6.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.5, 0.52, 4.5]} />
        <primitive object={m.eiffelIron} attach="material" />
      </mesh>
      <mesh position={[0, 6.56, 0]}>
        <boxGeometry args={[4.7, 0.22, 4.7]} />
        <primitive object={m.eiffelDark} attach="material" />
      </mesh>

      {/* Mid tapered legs (y = 6.4 -> 12.8) */}
      {legs.map(([sx, sz], i) => (
        <mesh key={'leg2' + i} position={[sx * 1.45, 9.6, sz * 1.45]} rotation={[-sz * 0.12, 0, sx * 0.12]} castShadow>
          <boxGeometry args={[0.48, 6.6, 0.48]} />
          <primitive object={m.eiffelIron} attach="material" />
        </mesh>
      ))}
      {/* Horizontal mid bracing */}
      {[8.4, 10.6].map((by, i) => (
        <mesh key={'midb' + i} position={[0, by, 0]}>
          <boxGeometry args={[3.1 - i * 0.35, 0.18, 3.1 - i * 0.35]} />
          <primitive object={m.eiffelDark} attach="material" />
        </mesh>
      ))}

      {/* Second Platform Gallery (y = 12.8) */}
      <mesh position={[0, 12.8, 0]} castShadow>
        <boxGeometry args={[2.7, 0.45, 2.7]} />
        <primitive object={m.eiffelIron} attach="material" />
      </mesh>

      {/* Upper Spire Lattice (y = 13.0 -> 24.5) */}
      {legs.map(([sx, sz], i) => (
        <mesh key={'leg3' + i} position={[sx * 0.62, 18.6, sz * 0.62]} rotation={[-sz * 0.075, 0, sx * 0.075]} castShadow>
          <boxGeometry args={[0.26, 11.6, 0.26]} />
          <primitive object={m.eiffelIron} attach="material" />
        </mesh>
      ))}
      {[15.4, 18.2, 21.0].map((sy, i) => (
        <mesh key={'upb' + i} position={[0, sy, 0]}>
          <boxGeometry args={[1.65 - i * 0.3, 0.14, 1.65 - i * 0.3]} />
          <primitive object={m.eiffelDark} attach="material" />
        </mesh>
      ))}

      {/* Top Crown Lantern + Needle + French Flag */}
      <mesh position={[0, 24.5, 0]} castShadow>
        <boxGeometry args={[1.05, 0.65, 1.05]} />
        <primitive object={m.eiffelIron} attach="material" />
      </mesh>
      <mesh position={[0, 25.1, 0]}>
        <cylinderGeometry args={[0.32, 0.45, 0.65, 8]} />
        <primitive object={m.gold} attach="material" />
      </mesh>
      <mesh position={[0, 26.6, 0]}>
        <cylinderGeometry args={[0.04, 0.1, 2.6, 8]} />
        <primitive object={m.eiffelDark} attach="material" />
      </mesh>
      {/* Tricolor French Flag at peak */}
      <group position={[0.42, 27.6, 0]}>
        <mesh position={[-0.26, 0, 0]}><boxGeometry args={[0.26, 0.42, 0.04]} /><primitive object={m.tricolorB} attach="material" /></mesh>
        <mesh position={[0, 0, 0]}><boxGeometry args={[0.26, 0.42, 0.04]} /><primitive object={m.tricolorW} attach="material" /></mesh>
        <mesh position={[0.26, 0, 0]}><boxGeometry args={[0.26, 0.42, 0.04]} /><primitive object={m.tricolorR} attach="material" /></mesh>
      </group>

      {/* Painter scaffold + swinging bucket on lower southwest face during paper/hook */}
      {paintSwing !== 0 && (
        <group position={[-1.4, 4.1, 2.4]} rotation={[0, 0, Math.sin(paintSwing) * 0.08]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[1.6, 0.09, 0.34]} />
            <primitive object={m.railTie} attach="material" />
          </mesh>
          <mesh position={[-0.65, 1.0, 0]}><cylinderGeometry args={[0.015, 0.015, 2.0, 6]} /><primitive object={m.eiffelDark} attach="material" /></mesh>
          <mesh position={[0.65, 1.0, 0]}><cylinderGeometry args={[0.015, 0.015, 2.0, 6]} /><primitive object={m.eiffelDark} attach="material" /></mesh>
          <mesh position={[0.35, 0.22, 0]}><cylinderGeometry args={[0.16, 0.13, 0.28, 12]} /><primitive object={m.paintYellow} attach="material" /></mesh>
        </group>
      )}
    </group>
  );
};

// Deep 3D Champs-de-Mars Plaza, Entry Gates, Haussmann Wings, Lamp Posts, Bistro Tables
export const ParisChampDeMars3D: React.FC<{m: LustigMats}> = ({m}) => (
  <group>
    {/* Cobblestone promenade floor */}
    <mesh position={[0, 0, 6.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[28, 34]} />
      <primitive object={m.plaza} attach="material" />
    </mesh>
    {/* Flanking manicured green lawns */}
    {[-8.5, 8.5].map((lx, i) => (
      <mesh key={'lawn' + i} position={[lx, 0.02, -4.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[7, 16]} />
        <primitive object={m.grass} attach="material" />
      </mesh>
    ))}

    {/* Entry Gate Piers at z=2.0 */}
    {[-2.75, 2.75].map((gx, i) => (
      <group key={'gate' + i} position={[gx, 0, 2.0]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.72, 3.1, 0.72]} />
          <primitive object={m.stoneLight} attach="material" />
        </mesh>
        <mesh position={[0, 3.2, 0]}>
          <boxGeometry args={[0.88, 0.2, 0.88]} />
          <primitive object={m.stoneMid} attach="material" />
        </mesh>
        <mesh position={[0, 3.52, 0]}>
          <sphereGeometry args={[0.2, 12, 12]} />
          <primitive object={m.glow} attach="material" />
        </mesh>
      </group>
    ))}
    {/* Open ornate wrought-iron gate grille flanking piers */}
    {[-3.25, 3.25].map((gx, i) => (
      <group key={'gleaf' + i} position={[gx, 0, 2.55]} rotation={[0, i === 0 ? -0.35 : 0.35, 0]}>
        <mesh position={[0, 0.25, 0]}><boxGeometry args={[1.1, 0.16, 0.08]} /><primitive object={m.iron} attach="material" /></mesh>
        <mesh position={[0, 1.95, 0]}><boxGeometry args={[1.1, 0.1, 0.08]} /><primitive object={m.iron} attach="material" /></mesh>
        {[-0.4, -0.15, 0.1, 0.35].map((bx, k) => (
          <mesh key={k} position={[bx, 1.15, 0]}><boxGeometry args={[0.06, 1.75, 0.06]} /><primitive object={m.iron} attach="material" /></mesh>
        ))}
      </group>
    ))}

    {/* Deep 3D Haussmann Buildings flanking West (x = -10.6) & East (x = +10.6) */}
    {[-10.6, 10.6].map((bx, i) => {
      const innerX = bx < 0 ? -6.2 : 6.2;
      return (
        <group key={'haus' + i}>
          <mesh position={[bx, 3.6, 5.2]} castShadow receiveShadow>
            <boxGeometry args={[8.8, 7.2, 14.5]} />
            <primitive object={m.haussmann} attach="material" />
          </mesh>
          {/* Slate mansard roof */}
          <mesh position={[bx, 7.9, 5.2]} castShadow>
            <boxGeometry args={[8.2, 1.4, 14.2]} />
            <primitive object={m.slateRoof} attach="material" />
          </mesh>
          {/* Limestone cornices */}
          <mesh position={[innerX, 7.15, 5.2]}>
            <boxGeometry args={[0.35, 0.28, 14.6]} />
            <primitive object={m.stoneLight} attach="material" />
          </mesh>
          {/* Red-striped Bistro Cafe Awning protruding into promenade */}
          <mesh position={[bx < 0 ? -5.65 : 5.65, 2.75, 7.0]} rotation={[0, 0, bx < 0 ? -0.28 : 0.28]} castShadow>
            <boxGeometry args={[1.35, 0.14, 5.2]} />
            <primitive object={m.awningRed} attach="material" />
          </mesh>
        </group>
      );
    })}

    {/* Ornate Paris Green Cast-Iron Street Lamps */}
    {[[-5.1, 4.2], [5.1, 4.2], [-5.1, 10.2], [5.1, 10.2]].map(([lx, lz], i) => (
      <group key={'lamp' + i} position={[lx, 0, lz]}>
        <mesh position={[0, 1.5, 0]} castShadow><cylinderGeometry args={[0.07, 0.14, 3.0, 10]} /><primitive object={m.iron} attach="material" /></mesh>
        <mesh position={[0, 3.15, 0]}><sphereGeometry args={[0.24, 12, 12]} /><primitive object={m.glow} attach="material" /></mesh>
      </group>
    ))}

    {/* Sidewalk Cafe Bistro Tables */}
    {[[-4.7, 6.8], [4.7, 7.4]].map(([tx, tz], i) => (
      <group key={'bistro' + i} position={[tx, 0, tz]}>
        <mesh position={[0, 0.78, 0]} castShadow><cylinderGeometry args={[0.42, 0.42, 0.05, 16]} /><primitive object={m.stoneLight} attach="material" /></mesh>
        <mesh position={[0, 0.39, 0]}><cylinderGeometry args={[0.05, 0.14, 0.78, 10]} /><primitive object={m.iron} attach="material" /></mesh>
      </group>
    ))}

    {/* Distant south Paris terrace / trees behind camera */}
    <mesh position={[0, 3.0, 30.0]}>
      <boxGeometry args={[40, 6.0, 3.0]} />
      <primitive object={m.stoneMid} attach="material" />
    </mesh>

    {/* Distant North Paris Skyline Rooftops behind Eiffel Tower (kills flat pale horizon) */}
    {[-22, -13, -5, 4, 13, 22].map((sx, i) => (
      <group key={'skyb' + i} position={[sx, 0, -28 - (i % 2) * 3]}>
        <mesh position={[0, 2.4 + (i % 3) * 0.6, 0]}>
          <boxGeometry args={[7.5, 4.8 + (i % 3) * 1.2, 4.0]} />
          <primitive object={m.haussmann} attach="material" />
        </mesh>
        <mesh position={[0, 5.2 + (i % 3) * 0.6, 0]}>
          <boxGeometry args={[7.0, 1.1, 3.8]} />
          <primitive object={m.slateRoof} attach="material" />
        </mesh>
      </group>
    ))}
  </group>
);

// Zone B: Enclosed 10m Grand Hôtel de Crillon Salon at x=30..58, z=0.6..32.8
export const CrillonSalon3D: React.FC<{m: LustigMats}> = ({m}) => (
  <group>
    {/* Parquet oak floor + grand crimson rug */}
    <mesh position={[44, 0.01, 16.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[28.5, 32.5]} />
      <primitive object={m.parquet} attach="material" />
    </mesh>
    <mesh position={[44, 0.025, 6.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[9.6, 7.8]} />
      <primitive object={m.carpetRed} attach="material" />
    </mesh>
    <mesh position={[44, 0.02, 6.2]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[9.9, 8.1]} />
      <primitive object={m.carpetTrim} attach="material" />
    </mesh>

    {/* Full 10m tall walls + coffered ceiling (zero sky gaps at any camera pull) */}
    <mesh position={[44, 5.1, 0.65]} receiveShadow>
      <boxGeometry args={[28.5, 10.2, 0.4]} />
      <primitive object={m.boiserie} attach="material" />
    </mesh>
    <mesh position={[44, 5.1, 32.75]} receiveShadow>
      <boxGeometry args={[28.5, 10.2, 0.4]} />
      <primitive object={m.boiserie} attach="material" />
    </mesh>
    <mesh position={[29.95, 5.1, 16.7]} receiveShadow>
      <boxGeometry args={[0.4, 10.2, 32.5]} />
      <primitive object={m.boiserie} attach="material" />
    </mesh>
    <mesh position={[58.05, 5.1, 16.7]} receiveShadow>
      <boxGeometry args={[0.4, 10.2, 32.5]} />
      <primitive object={m.boiserie} attach="material" />
    </mesh>
    <mesh position={[44, 10.05, 16.7]}>
      <boxGeometry args={[28.6, 0.3, 32.6]} />
      <primitive object={m.ceiling} attach="material" />
    </mesh>

    {/* 3 Tall French Windows with glowing sheer daylight & velvet drapes on north wall */}
    {[40.8, 44.0, 47.2].map((wx, i) => (
      <group key={'fwin' + i} position={[wx, 3.2, 0.92]}>
        <mesh><boxGeometry args={[1.6, 4.2, 0.08]} /><primitive object={m.glowBlue} attach="material" /></mesh>
        <mesh position={[-0.9, 0, 0.08]}><boxGeometry args={[0.32, 4.4, 0.14]} /><primitive object={m.velvet} attach="material" /></mesh>
        <mesh position={[0.9, 0, 0.08]}><boxGeometry args={[0.32, 4.4, 0.14]} /><primitive object={m.velvet} attach="material" /></mesh>
        <mesh position={[0, 2.25, 0.06]}><boxGeometry args={[2.1, 0.25, 0.16]} /><primitive object={m.gold} attach="material" /></mesh>
      </group>
    ))}

    {/* Fluted Corinthian Pilasters along walls */}
    {[39.2, 42.4, 45.6, 48.8].map((px, i) => (
      <group key={'pil' + i} position={[px, 3.6, 1.0]}>
        <mesh><boxGeometry args={[0.42, 7.2, 0.28]} /><primitive object={m.stoneLight} attach="material" /></mesh>
        <mesh position={[0, 3.6, 0.05]}><boxGeometry args={[0.56, 0.35, 0.38]} /><primitive object={m.gold} attach="material" /></mesh>
      </group>
    ))}

    {/* Hanging Crystal Chandelier at [44, 5.5, 5.8] */}
    <group position={[44, 5.5, 5.8]}>
      <mesh position={[0, 1.5, 0]}><cylinderGeometry args={[0.04, 0.04, 3.0, 8]} /><primitive object={m.gold} attach="material" /></mesh>
      <mesh><torusGeometry args={[0.85, 0.06, 8, 24]} /><primitive object={m.gold} attach="material" /></mesh>
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const a = (k / 6) * Math.PI * 2;
        return (
          <mesh key={'bulb' + k} position={[Math.cos(a) * 0.85, 0.16, Math.sin(a) * 0.85]}>
            <sphereGeometry args={[0.1, 10, 10]} />
            <primitive object={m.glow} attach="material" />
          </mesh>
        );
      })}
    </group>

    {/* Grand Mahogany Conference Table (compact 1.8m x 0.9m, height 0.84m) */}
    <group position={[44, 0, 5.8]}>
      <mesh position={[0, 0.81, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.08, 0.9]} />
        <primitive object={m.mahogany} attach="material" />
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[1.84, 0.02, 0.94]} />
        <primitive object={m.gold} attach="material" />
      </mesh>
      {[[-0.72, -0.32], [0.72, -0.32], [-0.72, 0.32], [0.72, 0.32]].map(([lx, lz], i) => (
        <mesh key={'tleg' + i} position={[lx, 0.4, lz]} castShadow>
          <boxGeometry args={[0.12, 0.78, 0.12]} />
          <primitive object={m.mahogany} attach="material" />
        </mesh>
      ))}
    </group>
  </group>
);

// Zone C: 1925 Gare de l'Est / Vienna Express Platform & Steam Locomotive (centered around x = -33, z = 5.5)
export const ViennaExpress3D: React.FC<{m: LustigMats; trainX: number; steamT: number}> = ({m, trainX, steamT}) => (
  <group>
    {/* Stone Platform & Gravel Trackbed */}
    <mesh position={[-33, 0.02, 9.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[22, 6.2]} />
      <primitive object={m.plaza} attach="material" />
    </mesh>
    <mesh position={[-33, -0.02, 4.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[24, 5.0]} />
      <primitive object={m.stoneMid} attach="material" />
    </mesh>

    {/* Arched Station Arcade Wall + Glass Clerestory Bays & Iron Canopy at z = 1.9 */}
    <mesh position={[-33, 3.2, 1.8]} receiveShadow>
      <boxGeometry args={[17, 6.4, 0.6]} />
      <primitive object={m.stoneMid} attach="material" />
    </mesh>
    {[-38, -34.5, -31, -27.5].map((ax, i) => (
      <group key={'stpil' + i} position={[ax, 0, 2.2]}>
        <mesh position={[0, 2.8, 0]}><boxGeometry args={[0.52, 5.6, 0.35]} /><primitive object={m.iron} attach="material" /></mesh>
        <mesh position={[1.75, 2.9, -0.05]}><planeGeometry args={[2.5, 3.6]} /><primitive object={m.glowBlue} attach="material" /></mesh>
        <mesh position={[1.75, 5.4, 1.2]} rotation={[0.18, 0, 0]}><boxGeometry args={[3.5, 0.14, 2.8]} /><primitive object={m.slateRoof} attach="material" /></mesh>
      </group>
    ))}
    {/* Vintage Station Clock + Luggage Trunk on Platform */}
    <group position={[-33, 4.4, 2.3]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.55, 0.55, 0.18, 16]} /><primitive object={m.gold} attach="material" /></mesh>
      <mesh position={[0, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.45, 0.45, 0.04, 16]} /><primitive object={m.awningCream} attach="material" /></mesh>
    </group>
    <group position={[-29.6, 0.32, 7.6]}>
      <mesh castShadow><boxGeometry args={[0.9, 0.64, 0.55]} /><primitive object={m.leather} attach="material" /></mesh>
      <mesh position={[-0.25, 0, 0]}><boxGeometry args={[0.08, 0.66, 0.57]} /><primitive object={m.brass} attach="material" /></mesh>
      <mesh position={[0.25, 0, 0]}><boxGeometry args={[0.08, 0.66, 0.57]} /><primitive object={m.brass} attach="material" /></mesh>
    </group>

    {/* Steel Rails + Timber Ties along z = 5.0 */}
    {Array.from({length: 20}, (_, i) => -42 + i * 0.95).map((tx, i) => (
      <mesh key={'tie' + i} position={[tx, 0.03, 5.0]}>
        <boxGeometry args={[0.22, 0.06, 1.55]} />
        <primitive object={m.railTie} attach="material" />
      </mesh>
    ))}
    {[4.45, 5.55].map((rz, i) => (
      <mesh key={'rail' + i} position={[-33, 0.08, rz]}>
        <boxGeometry args={[20, 0.06, 0.09]} />
        <primitive object={m.steel} attach="material" />
      </mesh>
    ))}

    {/* Moving 1925 Steam Express Locomotive + Wagon-Lits Coach */}
    <group position={[trainX, 0.1, 5.0]}>
      {/* Locomotive Chassis + Boiler */}
      <mesh position={[1.4, 0.52, 0]} castShadow><boxGeometry args={[3.4, 0.32, 1.48]} /><primitive object={m.iron} attach="material" /></mesh>
      <mesh position={[1.7, 1.28, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.56, 0.56, 2.5, 16]} /><primitive object={m.locoGreen} attach="material" /></mesh>
      {/* Brass Bands & Steam Dome */}
      <mesh position={[1.5, 1.88, 0]}><cylinderGeometry args={[0.22, 0.25, 0.35, 12]} /><primitive object={m.brass} attach="material" /></mesh>
      {/* Smokestack */}
      <mesh position={[2.65, 2.02, 0]}><cylinderGeometry args={[0.18, 0.14, 0.6, 12]} /><primitive object={m.iron} attach="material" /></mesh>
      {/* Golden Headlamp */}
      <mesh position={[3.02, 1.32, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.16, 0.16, 0.14, 12]} /><primitive object={m.glow} attach="material" /></mesh>
      {/* Engineer Cab */}
      <mesh position={[0.1, 1.45, 0]} castShadow><boxGeometry args={[1.1, 1.55, 1.52]} /><primitive object={m.locoGreen} attach="material" /></mesh>
      <mesh position={[0.1, 2.26, 0]}><boxGeometry args={[1.25, 0.12, 1.65]} /><primitive object={m.iron} attach="material" /></mesh>
      {/* Rolling Crimson Wheels */}
      {[0.3, 1.35, 2.35].map((wx, i) =>
        [-0.76, 0.76].map((wz, j) => (
          <mesh key={'w' + i + j} position={[wx, 0.38, wz]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 0.1, 14]} />
            <primitive object={m.waxRed} attach="material" />
          </mesh>
        )),
      )}

      {/* Midnight Blue Wagon-Lits Passenger Coach behind Locomotive */}
      <mesh position={[-2.9, 1.35, 0]} castShadow><boxGeometry args={[4.4, 1.7, 1.55]} /><primitive object={m.wagonBlue} attach="material" /></mesh>
      <mesh position={[-2.9, 2.24, 0]}><boxGeometry args={[4.5, 0.16, 1.66]} /><primitive object={m.slateRoof} attach="material" /></mesh>
      <mesh position={[-2.9, 0.72, 0.8]}><planeGeometry args={[2.5, 0.48]} /><primitive object={m.trainBoard} attach="material" /></mesh>
      {[-4.3, -3.4, -2.5, -1.6].map((wx, i) => (
        <mesh key={'cw' + i} position={[wx, 1.45, 0.79]}>
          <planeGeometry args={[0.58, 0.62]} />
          <primitive object={m.glow} attach="material" />
        </mesh>
      ))}

      {/* Billowing Steam Puffs */}
      {[0, 1, 2, 3].map((k) => {
        const u = (steamT * 0.85 + k * 0.25) % 1;
        return (
          <mesh key={'stm' + k} position={[2.65 - u * 2.8, 2.4 + u * 2.2, (k % 2 === 0 ? 0.15 : -0.15)]} scale={0.32 + u * 0.68}>
            <dodecahedronGeometry args={[0.45, 1]} />
            <primitive object={m.steam} attach="material" />
          </mesh>
        );
      })}
    </group>
  </group>
);

// Sleek 1925 Black Rented Limousine
export const VintageLimo3D: React.FC<{m: LustigMats; p: V3; ry?: number}> = ({m, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {/* Long black coachwork body */}
    <mesh position={[0, 0.62, 0]} castShadow receiveShadow><boxGeometry args={[3.8, 0.56, 1.42]} /><primitive object={m.limoBlack} attach="material" /></mesh>
    {/* Rear enclosed passenger cabin */}
    <mesh position={[-0.45, 1.15, 0]} castShadow><boxGeometry args={[2.1, 0.65, 1.32]} /><primitive object={m.limoBlack} attach="material" /></mesh>
    {/* Chrome radiator grille + headlamps */}
    <mesh position={[1.88, 0.66, 0]}><boxGeometry args={[0.08, 0.54, 0.75]} /><primitive object={m.chrome} attach="material" /></mesh>
    {[-0.48, 0.48].map((hz, i) => (
      <mesh key={'hl' + i} position={[1.92, 0.68, hz]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.12, 0.1, 12]} /><primitive object={m.glow} attach="material" />
      </mesh>
    ))}
    {/* Windows */}
    {[-0.95, 0.05].map((wx, i) => (
      <mesh key={'lw' + i} position={[wx, 1.18, 0.67]}>
        <planeGeometry args={[0.78, 0.42]} /><primitive object={m.glass} attach="material" />
      </mesh>
    ))}
    {/* Wheels */}
    {[-1.25, 1.28].map((wx, i) =>
      [-0.72, 0.72].map((wz, j) => (
        <group key={'lw' + i + j} position={[wx, 0.34, wz]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh><cylinderGeometry args={[0.34, 0.34, 0.14, 16]} /><primitive object={m.tire} attach="material" /></mesh>
          <mesh><cylinderGeometry args={[0.19, 0.19, 0.16, 12]} /><primitive object={m.chrome} attach="material" /></mesh>
        </group>
      )),
    )}
  </group>
);

// Animated Story Props: Newspaper, Sealed Ministry Letter, Brass Eiffel Model, Cash Suitcase, Extra Bribe Stack, Info Plaque
export const PaperProp: React.FC<{m: LustigMats; p: V3; ry?: number; unfold?: number}> = ({m, p, ry = 0, unfold = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={[unfold, unfold, unfold]}>
    <mesh castShadow rotation={[-0.25, 0, 0]}>
      <boxGeometry args={[0.58, 0.72, 0.025]} />
      <primitive object={m.paper} attach="material" />
    </mesh>
  </group>
);

export const ForgedLetter3D: React.FC<{m: LustigMats; p: V3; ry?: number; stamped?: boolean; scale?: number}> = ({m, p, ry = 0, stamped = true, scale = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={scale}>
    <mesh castShadow>
      <boxGeometry args={[0.62, 0.42, 0.02]} />
      <primitive object={m.forgedSeal} attach="material" />
    </mesh>
    {stamped && (
      <mesh position={[0.18, -0.1, 0.022]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.02, 12]} />
        <primitive object={m.waxRed} attach="material" />
      </mesh>
    )}
  </group>
);

export const EiffelModelProp: React.FC<{m: LustigMats; p: V3; spin?: number}> = ({m, p, spin = 0}) => (
  <group position={p} rotation={[0, spin, 0]}>
    <mesh position={[0, 0.04, 0]} castShadow><boxGeometry args={[0.48, 0.08, 0.48]} /><primitive object={m.mahogany} attach="material" /></mesh>
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz], i) => (
      <mesh key={i} position={[sx * 0.1, 0.32, sz * 0.1]} rotation={[-sz * 0.18, 0, sx * 0.18]}>
        <boxGeometry args={[0.04, 0.5, 0.04]} /><primitive object={m.brass} attach="material" />
      </mesh>
    ))}
    <mesh position={[0, 0.56, 0]}><boxGeometry args={[0.16, 0.04, 0.16]} /><primitive object={m.brass} attach="material" /></mesh>
    <mesh position={[0, 0.78, 0]}><cylinderGeometry args={[0.018, 0.075, 0.44, 8]} /><primitive object={m.gold} attach="material" /></mesh>
  </group>
);

export const CashSuitcase3D: React.FC<{m: LustigMats; p: V3; ry?: number; open?: number; bribe?: number}> = ({m, p, ry = 0, open = 1, bribe = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh position={[0, 0.09, 0]} castShadow><boxGeometry args={[0.64, 0.18, 0.42]} /><primitive object={m.leather} attach="material" /></mesh>
    <mesh position={[0, 0.19, -0.2]} rotation={[-open * 1.45, 0, 0]}>
      <boxGeometry args={[0.64, 0.05, 0.42]} /><primitive object={m.leather} attach="material" />
    </mesh>
    {/* Stuffed French Franc cash bundles */}
    {[-0.18, 0, 0.18].map((bx, i) => (
      <group key={'cash' + i} position={[bx, 0.21, 0]}>
        <mesh><boxGeometry args={[0.14, 0.12, 0.28]} /><primitive object={m.cashGreen} attach="material" /></mesh>
        <mesh><boxGeometry args={[0.145, 0.125, 0.06]} /><primitive object={m.billBand} attach="material" /></mesh>
      </group>
    ))}
    {/* Extra Gold Bribe Envelope + Stack sliding forward */}
    {bribe > 0.05 && (
      <group position={[0.48, 0.08, 0.12]} scale={bribe}>
        <mesh position={[0, 0.05, 0]} castShadow><boxGeometry args={[0.24, 0.1, 0.24]} /><primitive object={m.cashGreen} attach="material" /></mesh>
        <mesh position={[0, 0.12, 0]}><cylinderGeometry args={[0.09, 0.09, 0.05, 14]} /><primitive object={m.gold} attach="material" /></mesh>
      </group>
    )}
  </group>
);

export const BannerCard3D: React.FC<{m: LustigMats; p: V3; ry?: number; kind: 'sale' | 'twice'; scale?: number}> = ({m, p, ry = 0, kind, scale = 1}) => (
  <group position={p} rotation={[0, ry, 0]} scale={scale}>
    <mesh position={[0, 0.45, 0]} castShadow><cylinderGeometry args={[0.03, 0.035, 0.9, 8]} /><primitive object={m.iron} attach="material" /></mesh>
    <mesh position={[0, 0.96, 0]} castShadow>
      <boxGeometry args={[0.88, 0.56, 0.05]} />
      <primitive object={kind === 'twice' ? m.soldTwice : m.forSale} attach="material" />
    </mesh>
  </group>
);
