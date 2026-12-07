// Custom story props & rooms for "Otto Rohwedder - Sliced Bread" (03_rohwedder_v6).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {drawPlaque, drawWood} from '../../engine/look/draw';
import {cl, ease, pop, type V3} from '../../engine/core/clock';

const toon = lookToon;
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 16);
const sph = new THREE.SphereGeometry(1, 14, 10);
const plane = new THREE.PlaneGeometry(1, 1);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({
  g = box, m, p, s, r, sh = true, rc = true,
}) => <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;

function drawBlueprint() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 384;
  const g = c.getContext('2d')!;
  g.fillStyle = '#244e82'; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 2;
  for (let x = 0; x < 512; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 384); g.stroke(); }
  for (let y = 0; y < 384; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  g.strokeStyle = '#f4f8ff'; g.lineWidth = 5;
  g.strokeRect(110, 70, 292, 180);
  for (let x = 145; x <= 365; x += 22) { g.beginPath(); g.moveTo(x, 90); g.lineTo(x, 230); g.stroke(); }
  g.beginPath(); g.arc(410, 110, 34, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#f4f8ff'; g.font = '900 28px "Archivo Black", Impact, sans-serif';
  g.textAlign = 'center'; g.fillText('BREAD SLICER · PAT. 1928', 256, 326);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function useBreadMats() {
  return useMemo(() => {
    const plq = (lines: [string, number, string?][], o: any = {}) =>
      toon({map: drawPlaque(lines, o), emissive: '#22140c'});
    const wd = (c: string, seed = 1) => {
      const t = drawWood(c, {planks: 5, seed});
      t.repeat.set(3, 3);
      return toon({map: t});
    };
    return {
      jewelrySold: plq([['JEWELRY SHOP', 1.4, '#f6e7b4'], ['SOLD!', 2.0, '#e9b64a']], {
        w: 512, h: 256, bg: '#27493f', border: '#e9b64a',
      }),
      kleenSign: plq([['KLEEN MAID', 2.0, '#f6e7b4'], ['SLICED BREAD · 10¢', 1.0, '#e9b64a']], {
        w: 1024, h: 288, bg: '#b2391f', border: '#f6e7b4', rivets: true,
      }),
      wrapLabel: plq([['KLEEN MAID', 1.4, '#b2391f'], ['SLICED', 1.2, '#241726']], {
        w: 512, h: 256, bg: '#fbf3e0', border: '#241726',
      }),
      blueprint: toon({map: drawBlueprint()}),
      woodDark: wd('#5a3420', 3),
      woodFloor: wd('#8d5f36', 7),
      wallCream: toon({color: '#e8d8b8'}),
      wallTeal: toon({color: '#2f5f64'}),
      wallBrick: toon({color: '#6b4236'}),
      iron: toon({color: '#2a2632'}),
      steel: toon({color: '#cfd6de'}, 1.3),
      brass: toon({color: '#d8a43a'}, 1.2),
      red: toon({color: '#c8432a'}),
      crust: toon({color: '#c47b34'}),
      crumb: toon({color: '#f2d99c'}),
      stale: toon({color: '#7a8a68'}),
      wax: toon({color: '#eadcbe'}),
      charred: toon({color: '#241e22'}),
      flameOuter: new THREE.MeshBasicMaterial({color: new THREE.Color(1.4, 0.45, 0.12)}),
      flameInner: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.3, 0.35)}),
      smoke: toon({color: '#4a4652'}),
    };
  }, []);
}
export type BreadMats = ReturnType<typeof useBreadMats>;

/** Golden bread loaf (optionally sliced into crisp segments or wrapped in wax paper) */
export const BreadLoaf: React.FC<{
  m: BreadMats;
  p: V3;
  ry?: number;
  scale?: number;
  wrapped?: boolean;
  sliced?: boolean;
}> = ({m, p, ry = 0, scale = 1, wrapped = false, sliced = false}) => (
  <group position={p} rotation={[0, ry, 0]} scale={scale}>
    {wrapped ? (
      <>
        <M m={m.wax} p={[0, 0.065, 0]} s={[0.30, 0.13, 0.14]} />
        <M m={m.wax} g={cyl} p={[0, 0.12, 0]} s={[0.07, 0.30, 0.07]} r={[0, 0, Math.PI / 2]} />
        <M m={m.wrapLabel} p={[0, 0.075, 0.073]} s={[0.18, 0.08, 0.01]} sh={false} />
        {/* Twisted wax ends */}
        <M m={m.wax} g={cyl} p={[-0.17, 0.07, 0]} s={[0.035, 0.05, 0.055]} r={[0, 0, Math.PI / 2]} />
        <M m={m.wax} g={cyl} p={[0.17, 0.07, 0]} s={[0.035, 0.05, 0.055]} r={[0, 0, Math.PI / 2]} />
      </>
    ) : sliced ? (
      <>
        {Array.from({length: 8}, (_, i) => (
          <group key={i} position={[-0.12 + i * 0.034, 0.065, 0]}>
            <M m={m.crust} p={[0, 0, 0]} s={[0.026, 0.125, 0.13]} />
            <M m={m.crumb} p={[0, 0, 0]} s={[0.028, 0.105, 0.11]} sh={false} />
          </group>
        ))}
      </>
    ) : (
      <>
        <M m={m.crust} p={[0, 0.06, 0]} s={[0.29, 0.11, 0.13]} />
        <M m={m.crust} g={cyl} p={[0, 0.11, 0]} s={[0.065, 0.29, 0.065]} r={[0, 0, Math.PI / 2]} />
      </>
    )}
  </group>
);

/** Three failed prototypes on the workshop bench (`fail12` + `fail3`) */
export const FailedLoaves: React.FC<{m: BreadMats}> = ({m}) => (
  <>
    {/* 1. Shredded loaf & crumbs */}
    <group position={[10.95, 0.915, -0.92]} scale={1.22}>
      <M m={m.crust} p={[-0.06, 0.035, 0.02]} s={[0.10, 0.07, 0.09]} r={[0.2, 0.4, 0.1]} />
      <M m={m.crumb} p={[0.05, 0.03, -0.02]} s={[0.11, 0.06, 0.08]} r={[-0.1, -0.5, 0.2]} />
      {[[-0.12, -0.06], [0.02, 0.07], [0.11, 0.04], [-0.04, 0.06]].map(([cx, cz], i) => (
        <M key={i} m={m.crumb} g={sph} p={[cx, 0.015, cz]} s={[0.025, 0.018, 0.025]} sh={false} />
      ))}
    </group>

    {/* 2. Stale hard green-grey loaf */}
    <group position={[11.48, 0.915, -0.92]} scale={1.18}>
      <M m={m.stale} p={[0, 0.06, 0]} s={[0.28, 0.11, 0.13]} />
      <M m={m.stale} g={cyl} p={[0, 0.108, 0]} s={[0.064, 0.28, 0.064]} r={[0, 0, Math.PI / 2]} />
      <M m={m.charred} p={[-0.04, 0.07, 0.068]} s={[0.015, 0.08, 0.008]} r={[0, 0, 0.25]} sh={false} />
      <M m={m.charred} p={[0.05, 0.06, 0.068]} s={[0.015, 0.09, 0.008]} r={[0, 0, -0.2]} sh={false} />
    </group>

    {/* 3. Hatpin-stitched loaf ("like a stitched-up pillow") */}
    <group position={[12.02, 0.915, -0.92]}>
      <BreadLoaf m={m} p={[0, 0, 0]} sliced />
      {/* Giant hatpins poking through the sides and top */}
      {[-0.08, 0.0, 0.08].map((px, i) => (
        <group key={i} position={[px, 0.085, 0]}>
          <M m={m.steel} g={cyl} p={[0, 0, 0]} s={[0.006, 0.28, 0.006]} r={[Math.PI / 2, 0, 0]} />
          <M m={m.red} g={sph} p={[0, 0, 0.145]} s={[0.018, 0.018, 0.018]} sh={false} />
          <M m={m.steel} g={cyl} p={[0.015, 0.05, 0.02]} s={[0.005, 0.16, 0.005]} r={[0.1, 0, 0.2]} />
          <M m={m.brass} g={sph} p={[-0.002, 0.13, 0.028]} s={[0.016, 0.016, 0.016]} sh={false} />
        </group>
      ))}
    </group>
  </>
);

/** Hero Prop: Rohwedder's Bread-Slicing & Wax-Wrapping Machine */
export const SlicerMachine: React.FC<{
  m: BreadMats;
  p: V3;
  scale?: number;
  bladePhase?: number;  // oscillating vertical stroke
  wrapProgress?: number; // 0..1 wrapped loaf slides out
}> = ({m, p, scale = 1, bladePhase = 0, wrapProgress = 1}) => {
  const drop = Math.sin(bladePhase) * 0.04;
  return (
    <group position={p} scale={scale}>
      {/* Base & wooden feed tray */}
      <M m={m.iron} p={[0, 0.035, 0]} s={[0.72, 0.07, 0.34]} />
      <M m={m.woodDark} p={[-0.18, 0.08, 0]} s={[0.32, 0.03, 0.24]} />
      {/* Steel blade gantry */}
      <M m={m.iron} p={[-0.02, 0.22, -0.13]} s={[0.05, 0.36, 0.04]} />
      <M m={m.iron} p={[-0.02, 0.22, 0.13]} s={[0.05, 0.36, 0.04]} />
      <M m={m.iron} p={[-0.02, 0.40, 0]} s={[0.07, 0.045, 0.30]} />
      {/* 9 vertical slicing blades */}
      {Array.from({length: 9}, (_, i) => (
        <M
          key={i}
          m={m.steel}
          p={[-0.02, 0.22 + (i % 2 ? drop : -drop), -0.09 + i * 0.0225]}
          s={[0.016, 0.22, 0.005]}
        />
      ))}
      {/* Wax-paper roll on top-right */}
      <M m={m.brass} p={[0.18, 0.25, -0.13]} s={[0.035, 0.30, 0.03]} />
      <M m={m.brass} p={[0.18, 0.25, 0.13]} s={[0.035, 0.30, 0.03]} />
      <M m={m.wax} g={cyl} p={[0.18, 0.33, 0]} s={[0.07, 0.28, 0.07]} r={[Math.PI / 2, 0, 0]} />
      {/* Loaf inside cutter + wrapped loaf emerging */}
      <BreadLoaf m={m} p={[-0.16, 0.095, 0]} scale={0.78} sliced />
      <BreadLoaf m={m} p={[0.12 + 0.16 * cl(wrapProgress), 0.075, 0]} scale={0.82} wrapped />
    </group>
  );
};

/** Factory Fire Room at x=-14, z=-10 (`fire` beat) */
export const FireRoom: React.FC<{m: BreadMats; f: number}> = ({m, f}) => {
  const pulse = 1 + 0.18 * Math.sin(f * 0.55);
  return (
    <group position={[-14, 0, -10]}>
      <pointLight position={[0, 2.2, -1.6]} intensity={9} distance={9} decay={1.4} color={'#ff9442'} />
      <M m={m.woodFloor} g={plane} p={[0, 0, 0]} s={[11, 10, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.wallBrick} p={[0, 3.8, -4]} s={[11, 7.6, 0.12]} />
      <M m={m.wallBrick} p={[-5.2, 3.8, 0]} s={[0.12, 7.6, 10]} />
      <M m={m.wallBrick} p={[5.2, 3.8, 0]} s={[0.12, 7.6, 10]} sh={false} />
      <M m={m.woodDark} p={[0, 7.6, 0]} s={[11, 0.2, 10]} sh={false} />
      <M m={m.woodDark} p={[5.2, 3.6, 0]} s={[0.25, 1.5, 10]} />

      {/* Burning prototype workbench */}
      <group position={[0.4, 0, -2.2]}>
        <M m={m.charred} p={[0, 0.76, 0]} s={[1.7, 0.08, 0.8]} />
        {[[-0.75, -0.3], [0.75, -0.3], [-0.75, 0.3], [0.75, 0.3]].map(([lx, lz], i) => (
          <M key={i} m={m.charred} p={[lx, 0.38, lz]} s={[0.09, 0.76, 0.09]} />
        ))}
        {/* Charred machine frame + blueprint */}
        <M m={m.blueprint} p={[-0.45, 0.81, 0.05]} s={[0.52, 0.015, 0.38]} r={[0, 0.18, 0]} sh={false} />
        <M m={m.charred} p={[0.25, 0.94, -0.05]} s={[0.62, 0.28, 0.32]} />

        {/* Toon flames & smoke puffs */}
        {[[-0.4, 0.0], [0.0, 0.06], [0.35, -0.05], [0.55, 0.08]].map(([fx, fz], i) => {
          const h = (0.45 + (i % 2) * 0.18) * (1 + 0.18 * Math.sin(f * 0.45 + i * 1.4));
          return (
            <group key={i} position={[fx, 0.85, fz]}>
              <M m={m.flameOuter} g={sph} p={[0, h * 0.5, 0]} s={[0.18 * pulse, h, 0.16]} sh={false} />
              <M m={m.flameInner} g={sph} p={[0, h * 0.38, 0.04]} s={[0.11, h * 0.65, 0.11]} sh={false} />
            </group>
          );
        })}
        {[0, 1, 2, 3].map((i) => {
          const u = ((f * 0.025 + i * 0.25) % 1);
          return (
            <M
              key={'sm' + i}
              m={m.smoke}
              g={sph}
              p={[-0.25 + i * 0.22 + Math.sin(f * 0.12 + i) * 0.08, 1.45 + u * 1.3, -0.05]}
              s={[0.24 * (1 - u * 0.4), 0.20 * (1 - u * 0.4), 0.20]}
              sh={false}
            />
          );
        })}
      </group>
    </group>
  );
};

/** Missouri Bakery Shelf Room at x=11, z=-10 (`shelves` beat) */
export const BakeryRoom: React.FC<{
  m: BreadMats;
  row1: number; // 0..5 loaves remaining
  row2: number;
  row3: number;
}> = ({m, row1, row2, row3}) => {
  const rows = [
    {y: 1.48, count: row1},
    {y: 0.96, count: row2},
    {y: 0.44, count: row3},
  ];
  return (
    <group position={[11, 0, -10]}>
      <pointLight position={[0, 2.8, -1.2]} intensity={6.0} distance={9} decay={1.5} color={'#ffe4bc'} />
      <M m={m.woodFloor} g={plane} p={[0, 0, 0]} s={[11, 10, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.wallCream} p={[0, 3.8, -4]} s={[11, 7.6, 0.12]} />
      <M m={m.wallTeal} p={[0, 0.55, -3.93]} s={[11, 1.1, 0.04]} sh={false} />
      <M m={m.wallCream} p={[-5.2, 3.8, 0]} s={[0.12, 7.6, 10]} />
      <M m={m.wallCream} p={[5.2, 3.8, 0]} s={[0.12, 7.6, 10]} sh={false} />
      <M m={m.woodDark} p={[0, 7.6, 0]} s={[11, 0.2, 10]} sh={false} />
      <M m={m.woodDark} p={[5.2, 3.6, 0]} s={[0.25, 1.5, 10]} />
      <M m={m.kleenSign} p={[0, 2.55, -3.9]} s={[2.5, 0.68, 0.04]} sh={false} />

      {/* 3-Tier Bakery Shelf Rack */}
      <group position={[0, 0, -2.5]}>
        <M m={m.woodDark} p={[-1.05, 0.95, 0]} s={[0.08, 1.9, 0.46]} />
        <M m={m.woodDark} p={[1.05, 0.95, 0]} s={[0.08, 1.9, 0.46]} />
        <M m={m.woodDark} p={[0, 0.95, -0.21]} s={[2.18, 1.9, 0.04]} />
        {[0.4, 0.92, 1.44, 1.88].map((sy, i) => (
          <M key={i} m={m.woodDark} p={[0, sy, 0]} s={[2.12, 0.05, 0.44]} />
        ))}
        {rows.map((r, ri) =>
          Array.from({length: Math.max(0, Math.min(5, r.count))}, (_, k) => (
            <BreadLoaf
              key={`${ri}_${k}`}
              m={m}
              p={[-0.76 + k * 0.38, r.y, 0.02]}
              scale={0.95}
              wrapped
            />
          ))
        )}
      </group>
    </group>
  );
};

/** Hero display outside BAKERY on the street (`end` beat) */
export const BakeryStreetDisplay: React.FC<{m: BreadMats}> = ({m}) => (
  <group position={[-6.85, 0, 5.1]}>
    <M m={m.kleenSign} p={[0.45, 3.22, -0.86]} s={[2.45, 0.64, 0.06]} />
    {/* Small display pedestal with hero wrapped loaf */}
    <M m={m.woodDark} p={[0, 0.44, 0]} s={[0.62, 0.88, 0.48]} />
    <BreadLoaf m={m} p={[0, 0.88, 0]} scale={1.35} wrapped />
  </group>
);
