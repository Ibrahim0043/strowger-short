// Rich 3D worlds & story props for 06_poyais_v7 (London 1821, Docks & Tall Ship, Poyais Fantasy vs Swamp Jungle, Paris Salon).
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

function cobbleTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#9b9690'; g.fillRect(0, 0, 512, 512);
  const cols = ['#a8a29b', '#8e8882', '#97918a', '#b3aca4'];
  for (let r = 0; r < 16; r++) {
    const off = (r % 2) * 16;
    for (let col = -1; col < 17; col++) {
      g.fillStyle = cols[(r * 5 + col * 3 + 32) % cols.length];
      g.fillRect(col * 32 + off + 1.5, r * 32 + 1.5, 29, 29);
    }
  }
  return tex(c, 10, 10);
}

function brickFacadeTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#a85b48'; g.fillRect(0, 0, 512, 512);
  g.fillStyle = 'rgba(72,30,22,0.16)';
  for (let y = 0; y < 512; y += 24) g.fillRect(0, y, 512, 3);
  for (const wx of [68, 196, 324, 452]) {
    for (const wy of [80, 260]) {
      g.fillStyle = '#f2ead8'; g.fillRect(wx - 34, wy - 52, 68, 106);
      g.fillStyle = '#2c3d4f'; g.fillRect(wx - 28, wy - 44, 56, 92);
      g.fillStyle = '#6c8ea8';
      g.fillRect(wx - 23, wy - 39, 20, 40); g.fillRect(wx + 3, wy - 39, 20, 40);
      g.fillRect(wx - 23, wy + 5, 20, 40); g.fillRect(wx + 3, wy + 5, 20, 40);
    }
  }
  return tex(c, 2, 2);
}

function poyaisFlagTex() {
  const c = cv(256, 160), g = c.getContext('2d')!;
  g.fillStyle = '#f8f4e8'; g.fillRect(0, 0, 256, 160);
  g.fillStyle = '#24753d'; // Historic Poyais green cross
  g.fillRect(104, 0, 48, 160);
  g.fillRect(0, 56, 256, 48);
  g.strokeStyle = '#c89b3c'; g.lineWidth = 8; g.strokeRect(4, 4, 248, 152);
  return tex(c, 1, 1);
}

function poyaisMapTex(french = false) {
  const c = cv(512, 384), g = c.getContext('2d')!;
  g.fillStyle = '#f4ebd0'; g.fillRect(0, 0, 512, 384);
  // Stylized tropical island & bay
  g.fillStyle = '#8ccbe0'; g.fillRect(28, 86, 456, 264);
  g.fillStyle = '#7bb05c';
  g.beginPath(); g.ellipse(260, 218, 165, 95, -0.1, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#3c5a2a'; g.lineWidth = 4; g.stroke();
  // Fake golden rivers & opera star
  g.strokeStyle = '#e5b93b'; g.lineWidth = 7;
  g.beginPath(); g.moveTo(150, 200); g.quadraticCurveTo(250, 175, 360, 235); g.stroke();
  g.fillStyle = '#b82c24';
  g.beginPath(); g.arc(285, 225, 11, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#1e2636'; g.textAlign = 'center';
  g.font = '900 40px Georgia, serif';
  g.fillText(french ? 'ROYAUME DE POYAIS' : 'LAND OF POYAIS', 256, 48);
  g.font = '900 24px Impact, sans-serif';
  g.fillStyle = '#a82c22';
  g.fillText(french ? 'OR • PORTS • OPERA' : 'PORTS • OPERA • GOLD', 256, 368);
  g.strokeStyle = '#8a6232'; g.lineWidth = 8; g.strokeRect(6, 6, 500, 372);
  return tex(c, 1, 1);
}

function bankSignTex(top: string, sub: string, bg: string, fg: string) {
  const c = cv(512, 220), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 512, 220);
  g.strokeStyle = '#d4a644'; g.lineWidth = 10; g.strokeRect(8, 8, 496, 204);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 54px Georgia, serif'; g.fillText(top, 256, 82);
  g.font = '900 36px Impact, sans-serif'; g.fillStyle = '#c83428'; g.fillText(sub, 256, 152);
  return tex(c, 1, 1);
}

function dollarNoteTex() {
  const c = cv(384, 220), g = c.getContext('2d')!;
  g.fillStyle = '#e6f0da'; g.fillRect(0, 0, 384, 220);
  g.strokeStyle = '#2c6838'; g.lineWidth = 10; g.strokeRect(10, 10, 364, 200);
  g.fillStyle = '#23542d'; g.textAlign = 'center';
  g.font = '900 34px Georgia, serif'; g.fillText('BANK OF POYAIS', 192, 62);
  g.font = '900 58px Impact, sans-serif'; g.fillText('10 DOLLARS', 192, 134);
  g.font = '700 22px Georgia, serif'; g.fillText('PRINCE GREGOR CAZIQUE', 192, 184);
  return tex(c, 1, 1);
}

function salonWallpaperTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#f2e8d4'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#cfa652'; g.lineWidth = 5;
  for (const x of [36, 196, 356]) {
    g.strokeRect(x, 42, 120, 260);
    g.strokeRect(x + 12, 54, 96, 236);
    g.strokeRect(x, 340, 120, 128);
  }
  return tex(c, 3, 1);
}

export function usePoyaisMats() {
  return useMemo(() => ({
    cobble: lookToon({map: cobbleTex()}),
    brick: lookToon({map: brickFacadeTex()}),
    stoneLight: lookToon({color: '#ece2cf'}),
    stoneMid: lookToon({color: '#cfc1a8'}),
    slateRoof: lookToon({color: '#384356'}),
    iron: lookToon({color: '#252a32'}),
    gold: lookToon({color: '#f0c042', emissive: '#422c06'}),
    glow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.4, 1.15, 0.7)}),
    glowBlue: new THREE.MeshBasicMaterial({color: new THREE.Color(0.75, 0.95, 1.35)}),
    wood: lookToon({color: '#784828'}),
    woodDark: lookToon({color: '#4c2c18'}),
    mahogany: lookToon({color: '#5a2818'}),
    sailCream: lookToon({color: '#f6efdb'}),
    waterHarbor: lookToon({color: '#2f6c8a'}),
    waterLagoon: lookToon({color: '#3aa8be'}),
    swampWater: lookToon({color: '#4f6236'}),
    sandGold: lookToon({color: '#ecd494'}),
    sandMud: lookToon({color: '#a89268'}),
    leafBright: lookToon({color: '#3f9642'}),
    leafJungle: lookToon({color: '#285e2a'}),
    trunk: lookToon({color: '#6e4c2e'}),
    velvetRed: lookToon({color: '#9c2228'}),
    marble: lookToon({color: '#f8f3ea'}),
    crimson: lookToon({color: '#9e2a28'}),
    cashGreen: lookToon({color: '#3a7d44'}),
    bankSign: lookToon({map: bankSignTex('LONDON EXCHANGE', 'EST. 1821', '#f6eed8', '#1f283a')}),
    sharesSign: lookToon({map: bankSignTex('POYAIS SHARES', 'FOR SALE TODAY!', '#f8eed4', '#1d2738'), side: THREE.DoubleSide}),
    houseSign: lookToon({map: bankSignTex('HOUSE & SHOP', 'SOLD FOR POYAIS!', '#f8eed4', '#1d2738'), side: THREE.DoubleSide}),
    parisShares: lookToon({map: bankSignTex('POYAIS SHARES', 'PARIS EDITION!', '#f8eed4', '#1d2738'), side: THREE.DoubleSide}),
    poyaisFlag: lookToon({map: poyaisFlagTex(), side: THREE.DoubleSide}),
    poyaisMap: lookToon({map: poyaisMapTex(false), side: THREE.DoubleSide}),
    parisMap: lookToon({map: poyaisMapTex(true), side: THREE.DoubleSide}),
    poyaisDollar: lookToon({map: dollarNoteTex(), side: THREE.DoubleSide}),
    salonWall: lookToon({map: salonWallpaperTex()}),
    parquet: lookToon({color: '#926032'}),
    carpetBlue: lookToon({color: '#223664'}),
    mosquito: lookToon({color: '#221e22'}),
    wing: new THREE.MeshBasicMaterial({color: '#4a5562', transparent: true, opacity: 0.48, side: THREE.DoubleSide}),
    guidebook: lookToon({color: '#8f2424'}),
  }), []);
}

export type PoyaisMats = ReturnType<typeof usePoyaisMats>;
type V3 = [number, number, number];

export const WorldSky: React.FC<{m: PoyaisMats; tod: Tod; shot: string}> = ({tod, shot}) => {
  const sky = LOOK_SKY[tod];
  const isCoast = shot === 'paradise' || shot === 'anchor' || shot === 'jungle';
  const col = tod === 'golden' ? '#e8a266' : isCoast ? '#76b8df' : sky.bg;
  return (
    <group>
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[220, 220]} />
        <meshBasicMaterial color={isCoast ? '#2c6882' : '#767a6e'} />
      </mesh>
      <mesh position={[0, 14, -52]}>
        <boxGeometry args={[220, 32, 2]} />
        <meshBasicMaterial color={col} />
      </mesh>
    </group>
  );
};

// Zone A: 1821 Regency London Street, Grand Exchange Bank Colonnade & Row Houses (x = -15..15)
export const London1821_3D: React.FC<{m: PoyaisMats}> = ({m}) => (
  <group>
    <mesh position={[0, 0, 6.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[28, 36]} />
      <primitive object={m.cobble} attach="material" />
    </mesh>

    {/* Grand London Bank of Exchange recessed at z = -3.0 with 4 towering Corinthian columns at z = -0.4 */}
    <mesh position={[0, 4.1, -3.0]} castShadow receiveShadow>
      <boxGeometry args={[11.6, 8.2, 1.0]} />
      <primitive object={m.stoneLight} attach="material" />
    </mesh>
    <mesh position={[0, 8.7, -2.5]} castShadow>
      <coneGeometry args={[6.4, 2.0, 4]} />
      <primitive object={m.stoneMid} attach="material" />
    </mesh>
    <mesh position={[0, 5.4, -2.45]}>
      <planeGeometry args={[5.8, 1.6]} />
      <primitive object={m.bankSign} attach="material" />
    </mesh>
    {[-4.2, -1.4, 1.4, 4.2].map((cx, i) => (
      <group key={'bcol' + i} position={[cx, 0, -0.4]}>
        <mesh position={[0, 2.6, 0]} castShadow><cylinderGeometry args={[0.36, 0.42, 5.2, 14]} /><primitive object={m.marble} attach="material" /></mesh>
        <mesh position={[0, 5.25, 0]}><boxGeometry args={[1.0, 0.3, 1.0]} /><primitive object={m.gold} attach="material" /></mesh>
      </group>
    ))}

    {/* Flanking Crimson-Brick Georgian Row Houses & Print Shops */}
    {[-10.6, 10.6].map((bx, i) => (
      <group key={'lrow' + i}>
        <mesh position={[bx, 3.8, 5.2]} castShadow receiveShadow>
          <boxGeometry args={[8.8, 7.6, 14.5]} />
          <primitive object={m.brick} attach="material" />
        </mesh>
        <mesh position={[bx, 8.2, 5.2]}>
          <boxGeometry args={[8.2, 1.3, 14.2]} />
          <primitive object={m.slateRoof} attach="material" />
        </mesh>
        <mesh position={[bx < 0 ? -5.85 : 5.85, 2.55, 6.2]} rotation={[0, 0, bx < 0 ? -0.25 : 0.25]}>
          <boxGeometry args={[1.0, 0.14, 4.6]} />
          <primitive object={m.velvetRed} attach="material" />
        </mesh>
      </group>
    ))}

    {/* London Black Iron Gaslights */}
    {[[-5.3, 3.8], [5.3, 3.8], [-5.3, 9.8], [5.3, 9.8]].map(([lx, lz], i) => (
      <group key={'lgas' + i} position={[lx, 0, lz]}>
        <mesh position={[0, 1.45, 0]} castShadow><cylinderGeometry args={[0.06, 0.13, 2.9, 10]} /><primitive object={m.iron} attach="material" /></mesh>
        <mesh position={[0, 3.05, 0]}><sphereGeometry args={[0.22, 12, 12]} /><primitive object={m.glow} attach="material" /></mesh>
      </group>
    ))}

    {/* Distant North London spires & roofs behind Bank */}
    {[-12, -5, 5, 12].map((sx, i) => (
      <mesh key={'lsky' + i} position={[sx, 3.2, -24 - (i % 2) * 3]}>
        <boxGeometry args={[6.5, 6.4 + (i % 2) * 1.4, 3.2]} />
        <primitive object={m.brick} attach="material" />
      </mesh>
    ))}

    {/* Distant south park balustrade */}
    <mesh position={[0, 2.5, 30.0]}>
      <boxGeometry args={[40, 5.0, 3.0]} />
      <primitive object={m.stoneMid} attach="material" />
    </mesh>
  </group>
);

// Tall Sailing Frigate & Timber Dockyard at x = -34 (Zone B, `board`)
export const LondonDocksAndShip3D: React.FC<{m: PoyaisMats; sway: number}> = ({m, sway}) => (
  <group>
    {/* Timber Dock Pier */}
    <mesh position={[-34, 0.02, 8.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[18, 9.5]} />
      <primitive object={m.wood} attach="material" />
    </mesh>
    {/* Deep Blue Harbor Water North of Quay */}
    <mesh position={[-34, -0.04, 1.0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[24, 9.0]} />
      <primitive object={m.waterHarbor} attach="material" />
    </mesh>
    {/* Port Warehouse Backdrop at z = -3.0 */}
    <mesh position={[-33, 3.6, -3.0]} receiveShadow>
      <boxGeometry args={[17, 7.2, 2.8]} />
      <primitive object={m.brick} attach="material" />
    </mesh>
    {/* Oak Mooring Bollards */}
    {[-37.5, -34.2, -30.5].map((bx, i) => (
      <mesh key={'bol' + i} position={[bx, 0.35, 4.4]} castShadow><cylinderGeometry args={[0.16, 0.2, 0.7, 10]} /><primitive object={m.woodDark} attach="material" /></mesh>
    ))}

    {/* 1822 Twin-Masted Tall Sailing Frigate H.M.S. Kennersley Castle at [-34, 0, 1.8] */}
    <group position={[-34, 0.15, 1.8]} rotation={[0, 0, Math.sin(sway) * 0.025]}>
      {/* Hull */}
      <mesh position={[0, 0.9, 0]} castShadow><boxGeometry args={[7.4, 1.6, 2.1]} /><primitive object={m.woodDark} attach="material" /></mesh>
      <mesh position={[3.8, 1.15, 0]} rotation={[0, 0, -0.45]}><boxGeometry args={[1.6, 1.1, 1.4]} /><primitive object={m.woodDark} attach="material" /></mesh>
      <mesh position={[0, 1.75, 0]}><boxGeometry args={[7.6, 0.15, 2.25]} /><primitive object={m.gold} attach="material" /></mesh>
      {/* Twin Timber Masts + Cross-yards + Billowing White Sails */}
      {[-1.5, 1.5].map((mx, i) => (
        <group key={'mast' + i} position={[mx, 1.8, 0]}>
          <mesh position={[0, 3.6, 0]} castShadow><cylinderGeometry args={[0.1, 0.15, 7.2, 10]} /><primitive object={m.wood} attach="material" /></mesh>
          {[2.2, 4.6].map((sy, j) => (
            <group key={'sail' + j} position={[0, sy, 0.25]}>
              <mesh><boxGeometry args={[2.3 - j * 0.4, 0.08, 0.08]} /><primitive object={m.woodDark} attach="material" /></mesh>
              <mesh position={[0, -0.85, 0.12]} rotation={[0.14, 0, 0]} castShadow>
                <boxGeometry args={[2.1 - j * 0.4, 1.65, 0.12]} />
                <primitive object={m.sailCream} attach="material" />
              </mesh>
            </group>
          ))}
        </group>
      ))}
      {/* Green Cross Flag of Poyais flying at stern mast! */}
      <mesh position={[-1.0, 8.6, 0]}><planeGeometry args={[1.35, 0.85]} /><primitive object={m.poyaisFlag} attach="material" /></mesh>
    </group>

    {/* Wooden Boarding Gangplank onto pier */}
    <mesh position={[-32.5, 0.45, 4.1]} rotation={[-0.22, 0.2, 0]} castShadow>
      <boxGeometry args={[0.95, 0.1, 3.0]} />
      <primitive object={m.wood} attach="material" />
    </mesh>
  </group>
);

// Zone C: Tropical Poyais Coast at x = 34 (Fantasy Mirage in `paradise` vs Empty Mosquito Swamp in `anchor`/`jungle`)
export const PoyaisCoast3D: React.FC<{m: PoyaisMats; mode: 'paradise' | 'anchor' | 'jungle'; lf: number}> = ({m, mode, lf}) => {
  const isMirage = mode === 'paradise';
  return (
    <group>
      {/* Beach / Ground at x = 34 */}
      <mesh position={[34, 0.01, 7.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 18]} />
        <primitive object={isMirage ? m.sandGold : m.sandMud} attach="material" />
      </mesh>
      {/* Ocean Lagoon / Swamp Tide */}
      <mesh position={[34, 0.015, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[26, 7.5]} />
        <primitive object={isMirage ? m.waterLagoon : m.swampWater} attach="material" />
      </mesh>
      {/* Western Coastal Headland Ridge blocking distant London blocks completely */}
      <mesh position={[23.2, 4.2, -3.5]} castShadow>
        <dodecahedronGeometry args={[6.2, 1]} />
        <primitive object={m.leafJungle} attach="material" />
      </mesh>
      <mesh position={[24.0, 2.2, 2.0]}>
        <dodecahedronGeometry args={[4.2, 1]} />
        <primitive object={m.sandMud} attach="material" />
      </mesh>

      {isMirage ? (
        <group>
          {/* Gleaming Fantasy Marble Opera House + Gold Treasures ("Bustling ports, opera houses, and rivers of gold") */}
          <group position={[34, 0, -2.6]}>
            <mesh position={[0, 3.0, 0]} castShadow><boxGeometry args={[9.0, 6.0, 2.2]} /><primitive object={m.marble} attach="material" /></mesh>
            <mesh position={[0, 6.8, 0]}><sphereGeometry args={[2.5, 16, 12]} /><primitive object={m.gold} attach="material" /></mesh>
            {[-3.2, -1.1, 1.1, 3.2].map((cx, i) => (
              <mesh key={'mcol' + i} position={[cx, 2.5, 1.3]} castShadow><cylinderGeometry args={[0.28, 0.34, 5.0, 12]} /><primitive object={m.marble} attach="material" /></mesh>
            ))}
            <mesh position={[0, 1.8, 1.12]}><boxGeometry args={[2.0, 3.2, 0.2]} /><primitive object={m.velvetRed} attach="material" /></mesh>
          </group>
          {/* Glowing Golden Nugget Treasure Stacks along foreground */}
          {[[31.5, 5.8], [36.4, 5.8]].map(([gx, gz], i) => (
            <group key={'tgold' + i} position={[gx, 0, gz]}>
              <mesh position={[0, 0.35, 0]} castShadow><dodecahedronGeometry args={[0.55, 0]} /><primitive object={m.gold} attach="material" /></mesh>
              <mesh position={[0.45, 0.25, 0.2]}><dodecahedronGeometry args={[0.38, 0]} /><primitive object={m.gold} attach="material" /></mesh>
            </group>
          ))}
          {/* Swaying Oasis Palms */}
          {[28.5, 39.5].map((px, i) => (
            <group key={'palm' + i} position={[px, 0, -1.4]}>
              <mesh position={[0, 2.8, 0]} rotation={[0, 0, i === 0 ? -0.14 : 0.14]}><cylinderGeometry args={[0.18, 0.28, 5.6, 10]} /><primitive object={m.trunk} attach="material" /></mesh>
              {[0, 1, 2, 3, 4].map((k) => (
                <mesh key={k} position={[Math.cos(k * 1.25) * 0.9, 5.4, Math.sin(k * 1.25) * 0.9]} rotation={[0.4, k * 1.25, 0]}>
                  <boxGeometry args={[0.45, 0.08, 1.9]} />
                  <primitive object={m.leafBright} attach="material" />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      ) : (
        <group>
          {/* EMPTY MOSQUITO SWAMP JUNGLE — ZERO buildings, dense tangled trees & puddles! */}
          {mode === 'anchor' && (
            /* Ship wooden landing rowboat right in foreground water edge */
            <group position={[29.8, 0.14, 4.8]} rotation={[0, 0.42, 0]}>
              <mesh position={[0, 0.4, 0]} castShadow><boxGeometry args={[2.6, 0.65, 1.3]} /><primitive object={m.woodDark} attach="material" /></mesh>
              <mesh position={[0, 1.75, -0.25]}><cylinderGeometry args={[0.06, 0.08, 3.2, 8]} /><primitive object={m.wood} attach="material" /></mesh>
              <mesh position={[0.2, 2.55, -0.25]}><planeGeometry args={[1.0, 0.62]} /><primitive object={m.poyaisFlag} attach="material" /></mesh>
            </group>
          )}
          {/* Layered Organic Swamp Mangroves & Hanging Vines along z = -2.4..-4.2 */}
          {[28.0, 30.2, 32.5, 34.8, 37.0, 39.4].map((tx, i) => (
            <group key={'swtree' + i} position={[tx, 0, -2.5 - (i % 2) * 1.4]}>
              <mesh position={[0, 2.2 + (i % 3) * 0.3, 0]} rotation={[0.08 * (i % 2 === 0 ? 1 : -1), 0, 0.12 * Math.sin(i)]}>
                <cylinderGeometry args={[0.2, 0.38, 4.4 + (i % 3) * 0.5, 8]} />
                <primitive object={m.woodDark} attach="material" />
              </mesh>
              <mesh position={[0, 4.2 + (i % 2) * 0.4, 0]} scale={[1.15, 0.72, 1.0]} castShadow>
                <dodecahedronGeometry args={[1.65, 1]} />
                <primitive object={i % 2 === 0 ? m.leafJungle : m.leafBright} attach="material" />
              </mesh>
              <mesh position={[0.55, 3.5, 0.4]} scale={[0.85, 0.65, 0.85]}>
                <dodecahedronGeometry args={[1.25, 1]} />
                <primitive object={m.leafJungle} attach="material" />
              </mesh>
              <mesh position={[-0.4, 2.7, 0.7]}><cylinderGeometry args={[0.025, 0.025, 2.4, 5]} /><primitive object={m.leafJungle} attach="material" /></mesh>
            </group>
          ))}
          {/* Murky Swamp Puddles on foreground sand */}
          {[[31.4, 8.8], [36.2, 8.6]].map(([px, pz], i) => (
            <mesh key={'pud' + i} position={[px, 0.025, pz]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[1.1, 14]} />
              <primitive object={m.swampWater} attach="material" />
            </mesh>
          ))}
          {/* Subtle Dark Swarming Mosquitos circling above settlers */}
          {[0, 1, 2, 3, 4, 5].map((k) => {
            const ang = lf * 0.14 + k * 1.05;
            const mx = 32.3 + (k % 3) * 1.2 + Math.cos(ang) * 0.45;
            const my = 1.48 + (k % 2) * 0.25 + Math.sin(ang * 2.2) * 0.14;
            const mz = 6.75 + Math.sin(ang) * 0.35;
            const flap = Math.sin(lf * 1.6 + k) * 0.65;
            return (
              <group key={'mosq' + k} position={[mx, my, mz]} rotation={[0, -ang, 0]}>
                <mesh><capsuleGeometry args={[0.032, 0.11, 4, 8]} /><primitive object={m.mosquito} attach="material" /></mesh>
                <mesh position={[0.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}><coneGeometry args={[0.015, 0.14, 6]} /><primitive object={m.iron} attach="material" /></mesh>
                <mesh position={[0, 0.04, 0.08]} rotation={[flap, 0, 0]}><planeGeometry args={[0.07, 0.16]} /><primitive object={m.wing} attach="material" /></mesh>
                <mesh position={[0, 0.04, -0.08]} rotation={[-flap, 0, 0]}><planeGeometry args={[0.07, 0.16]} /><primitive object={m.wing} attach="material" /></mesh>
              </group>
            );
          })}
        </group>
      )}
    </group>
  );
};

// Zone D: Enclosed 1823 Paris Luxury Parlor at x = 50..78, z = 0.6..32.8 (`escape` & `again`)
export const ParisParlor3D: React.FC<{m: PoyaisMats}> = ({m}) => (
  <group>
    <mesh position={[64, 0.01, 16.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[28.5, 32.5]} />
      <primitive object={m.parquet} attach="material" />
    </mesh>
    <mesh position={[64, 0.025, 6.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[9.4, 7.6]} />
      <primitive object={m.carpetBlue} attach="material" />
    </mesh>
    <mesh position={[64, 5.1, 0.65]} receiveShadow><boxGeometry args={[28.5, 10.2, 0.4]} /><primitive object={m.salonWall} attach="material" /></mesh>
    <mesh position={[64, 5.1, 32.75]} receiveShadow><boxGeometry args={[28.5, 10.2, 0.4]} /><primitive object={m.salonWall} attach="material" /></mesh>
    <mesh position={[49.95, 5.1, 16.7]} receiveShadow><boxGeometry args={[0.4, 10.2, 32.5]} /><primitive object={m.salonWall} attach="material" /></mesh>
    <mesh position={[78.05, 5.1, 16.7]} receiveShadow><boxGeometry args={[0.4, 10.2, 32.5]} /><primitive object={m.salonWall} attach="material" /></mesh>
    <mesh position={[64, 10.05, 16.7]}><boxGeometry args={[28.6, 0.3, 32.6]} /><primitive object={m.stoneLight} attach="material" /></mesh>

    {/* Tall Parisian Windows + Velvet Drapes */}
    {[60.6, 64.0, 67.4].map((wx, i) => (
      <group key={'pwin' + i} position={[wx, 3.2, 0.92]}>
        <mesh><boxGeometry args={[1.6, 4.2, 0.08]} /><primitive object={m.glowBlue} attach="material" /></mesh>
        <mesh position={[-0.9, 0, 0.08]}><boxGeometry args={[0.32, 4.4, 0.14]} /><primitive object={m.crimson} attach="material" /></mesh>
        <mesh position={[0.9, 0, 0.08]}><boxGeometry args={[0.32, 4.4, 0.14]} /><primitive object={m.crimson} attach="material" /></mesh>
      </group>
    ))}
    {/* Hanging Paris Crystal Chandelier */}
    <group position={[64, 5.4, 5.8]}>
      <mesh position={[0, 1.6, 0]}><cylinderGeometry args={[0.04, 0.04, 3.2, 8]} /><primitive object={m.gold} attach="material" /></mesh>
      <mesh><torusGeometry args={[0.8, 0.06, 8, 22]} /><primitive object={m.gold} attach="material" /></mesh>
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const a = (k / 6) * Math.PI * 2;
        return (
          <mesh key={'pbulb' + k} position={[Math.cos(a) * 0.8, 0.16, Math.sin(a) * 0.8]}>
            <sphereGeometry args={[0.09, 10, 10]} />
            <primitive object={m.glow} attach="material" />
          </mesh>
        );
      })}
    </group>
    {/* Gilt Console Table */}
    <group position={[64, 0, 5.8]}>
      <mesh position={[0, 0.81, 0]} castShadow><boxGeometry args={[1.6, 0.08, 0.9]} /><primitive object={m.mahogany} attach="material" /></mesh>
      <mesh position={[0, 0.85, 0]}><boxGeometry args={[1.64, 0.02, 0.94]} /><primitive object={m.gold} attach="material" /></mesh>
      {[[-0.65, -0.32], [0.65, -0.32], [-0.65, 0.32], [0.65, 0.32]].map(([lx, lz], i) => (
        <mesh key={'ptl' + i} position={[lx, 0.4, lz]}><boxGeometry args={[0.12, 0.78, 0.12]} /><primitive object={m.mahogany} attach="material" /></mesh>
      ))}
    </group>
  </group>
);

// Story Props
export const EaselBanner3D: React.FC<{m: PoyaisMats; p: V3; ry?: number; texKind: 'london' | 'house' | 'paris'; scale?: number}> = ({
  m, p, ry = 0, texKind, scale = 1,
}) => (
  <group position={p} rotation={[0, ry, 0]} scale={scale}>
    <mesh position={[0, 0.5, 0]} castShadow><cylinderGeometry args={[0.04, 0.045, 1.0, 8]} /><primitive object={m.woodDark} attach="material" /></mesh>
    <mesh position={[0, 1.02, 0]} castShadow>
      <boxGeometry args={[1.05, 0.56, 0.06]} />
      <primitive object={texKind === 'paris' ? m.parisShares : texKind === 'house' ? m.houseSign : m.sharesSign} attach="material" />
    </mesh>
  </group>
);

export const LondonPrintBench3D: React.FC<{m: PoyaisMats; p: V3; dollars: number; mapFrench?: boolean}> = ({m, p, dollars, mapFrench = false}) => (
  <group position={p}>
    <mesh position={[0, 0.8, 0]} castShadow receiveShadow><boxGeometry args={[1.7, 0.08, 0.8]} /><primitive object={m.mahogany} attach="material" /></mesh>
    {[[-0.7, -0.3], [0.7, -0.3], [-0.7, 0.3], [0.7, 0.3]].map(([lx, lz], i) => (
      <mesh key={i} position={[lx, 0.4, lz]}><boxGeometry args={[0.1, 0.78, 0.1]} /><primitive object={m.woodDark} attach="material" /></mesh>
    ))}
    {/* Standing Painted Poyais Map + Thick Guidebook + Fanning Poyais Dollar Notes */}
    <mesh position={[-0.36, 1.18, -0.15]} rotation={[-0.18, 0.12, 0]} castShadow>
      <boxGeometry args={[0.78, 0.58, 0.03]} />
      <primitive object={mapFrench ? m.parisMap : m.poyaisMap} attach="material" />
    </mesh>
    <mesh position={[0.2, 0.94, 0.14]} rotation={[0, -0.15, 0]} castShadow>
      <boxGeometry args={[0.32, 0.16, 0.42]} />
      <primitive object={m.guidebook} attach="material" />
    </mesh>
    {[0, 1, 2, 3].map((k) => {
      const vis = dollars > k * 0.25 ? 1 : 0.01;
      return (
        <mesh key={'bill' + k} position={[0.58, 0.92 + k * 0.12 * vis, 0.05]} rotation={[-0.15, -0.25 + k * 0.12, 0]} scale={[vis, vis, vis]}>
          <boxGeometry args={[0.42, 0.24, 0.015]} />
          <primitive object={m.poyaisDollar} attach="material" />
        </mesh>
      );
    })}
  </group>
);

export const GoldVaultChest3D: React.FC<{m: PoyaisMats; p: V3; fill: number}> = ({m, p, fill}) => (
  <group position={p}>
    <mesh position={[0, 0.25, 0]} castShadow><boxGeometry args={[0.92, 0.5, 0.62]} /><primitive object={m.woodDark} attach="material" /></mesh>
    <mesh position={[0, 0.52, -0.28]} rotation={[-1.2, 0, 0]}><boxGeometry args={[0.92, 0.08, 0.62]} /><primitive object={m.gold} attach="material" /></mesh>
    {[-0.26, 0, 0.26].map((cx, i) => (
      <mesh key={i} position={[cx, 0.52 + fill * 0.2, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.18 + fill * 0.35, 12]} />
        <primitive object={m.gold} attach="material" />
      </mesh>
    ))}
  </group>
);

export const FamilyCrates3D: React.FC<{m: PoyaisMats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <mesh position={[-0.3, 0.34, 0]} castShadow><boxGeometry args={[0.72, 0.68, 0.6]} /><primitive object={m.wood} attach="material" /></mesh>
    <mesh position={[0.35, 0.24, 0.1]} castShadow><boxGeometry args={[0.56, 0.48, 0.46]} /><primitive object={m.woodDark} attach="material" /></mesh>
    <mesh position={[-0.25, 0.78, 0]}><boxGeometry args={[0.45, 0.22, 0.35]} /><primitive object={m.guidebook} attach="material" /></mesh>
  </group>
);
