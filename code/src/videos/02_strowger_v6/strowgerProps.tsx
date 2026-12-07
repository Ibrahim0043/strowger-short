// Custom story props & rooms for "The Spite Switchboard" (Almon Strowger), matching kit toon + ink style.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {drawPlaque, drawWood} from '../../engine/look/draw';
import {cl, ease, pop, type V3} from '../../engine/core/clock';

const toon = lookToon;
const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(1, 1, 1, 18);
const sph = new THREE.SphereGeometry(1, 14, 10);
const plane = new THREE.PlaneGeometry(1, 1);

const M: React.FC<{g?: THREE.BufferGeometry; m: THREE.Material; p: V3; s: V3; r?: V3; sh?: boolean; rc?: boolean}> = ({
  g = box, m, p, s, r, sh = true, rc = true,
}) => <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow={sh} receiveShadow={rc} />;

function drawWeekCal(label: string, num: string, accent = '#b2391f') {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 320;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, 256, 320);
  g.fillStyle = accent; g.fillRect(0, 0, 256, 86);
  g.lineWidth = 10; g.strokeStyle = '#241726'; g.strokeRect(5, 5, 246, 310);
  g.fillStyle = '#fff'; g.font = '900 38px "Archivo Black", Impact, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(label, 128, 46);
  g.fillStyle = '#241726'; g.font = '900 165px "Archivo Black", Impact, sans-serif';
  g.fillText(num, 128, 206);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function useStrowgerMats() {
  return useMemo(() => {
    const plq = (lines: [string, number, string?][], o: any = {}) =>
      toon({map: drawPlaque(lines, o), emissive: '#22140c'});
    const wd = (c: string, seed = 1) => {
      const t = drawWood(c, {planks: 5, seed});
      t.repeat.set(3, 3);
      return toon({map: t});
    };
    return {
      strowgerSign: plq([['STROWGER', 2.2, '#f6e7b4'], ['FUNERAL HOME', 0.95, '#e9b64a']], {
        w: 1024, h: 288, bg: '#243a38', border: '#e9b64a', inner: '#f6e7b4', rivets: true,
      }),
      rivalSign: plq([['RIVAL & SONS', 2.0, '#f6e7b4'], ['FUNERALS · OPEN', 0.95, '#f2b234']], {
        w: 1024, h: 288, bg: '#7a2a22', border: '#f2b234', inner: '#f6e7b4', rivets: true,
      }),
      exchangeSign: plq([['CENTRAL EXCHANGE', 1.8, '#f6e7b4'], ['MANUAL SWITCHBOARD', 0.8, '#e9b64a']], {
        w: 1024, h: 256, bg: '#27493f', border: '#e9b64a',
      }),
      lblStrowger: plq([['STROWGER', 1.3, '#f6e7b4']], {w: 512, h: 160, bg: '#241726', border: '#c8432a'}),
      lblHusband: plq([['HUSBAND', 1.3, '#241726']], {w: 512, h: 160, bg: '#f2b234', border: '#241726'}),
      collarLbl: plq([['COLLAR BOX', 1.2, '#241726']], {w: 512, h: 160, bg: '#f4ead6', border: '#7a3b22'}),
      cal: [
        toon({map: drawWeekCal('WEEK', '1', '#b2391f')}),
        toon({map: drawWeekCal('WEEK', '2', '#b2391f')}),
        toon({map: drawWeekCal('MONTH', '1', '#241726')}),
      ],
      woodDark: wd('#5a3420', 4),
      woodFloor: wd('#8d5f36', 9),
      wallCream: toon({color: '#e8d8b8'}),
      wallTeal: toon({color: '#2f5f64'}),
      trim: toon({color: '#f4ead6'}),
      iron: toon({color: '#26222c'}),
      brass: toon({color: '#d8a43a'}, 1.2),
      chrome: toon({color: '#cfd6de'}, 1.4),
      cardboard: toon({color: '#ebd8b2'}),
      cardboardRim: toon({color: '#b88a54'}),
      red: toon({color: '#c8432a'}),
      amberGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.45, 0.55)}),
      amberDim: toon({color: '#6b5a42'}),
      spark: new THREE.MeshBasicMaterial({color: new THREE.Color(2.2, 1.9, 0.8)}),
      wire: toon({color: '#241726'}),
      boothWood: toon({color: '#7a3b22'}),
      glass: new THREE.MeshBasicMaterial({color: '#a8cbe0', transparent: true, opacity: 0.35, depthWrite: false}),
    };
  }, []);
}
export type StrowgerMats = ReturnType<typeof useStrowgerMats>;

/** Street storefront sign overrides + parlor window curtains covering grocery shelves */
export const StreetSigns: React.FC<{m: StrowgerMats}> = ({m}) => (
  <>
    <M m={m.strowgerSign} p={[0, 3.7, 4.26]} s={[3.68, 0.94, 0.06]} />
    <M m={m.rivalSign} p={[-6.85, 3.35, 4.24]} s={[3.6, 0.85, 0.06]} />
    {/* Cover grocery interior & "FRESH FRUITS" windows behind Strowger Funeral Home */}
    <M m={m.wallTeal} p={[-2.4, 1.55, 4.215]} s={[2.02, 1.62, 0.04]} sh={false} />
    <M m={m.wallTeal} p={[2.4, 1.55, 4.215]} s={[2.02, 1.62, 0.04]} sh={false} />
    <M m={m.woodDark} p={[0, 1.32, 4.05]} s={[2.38, 2.64, 0.08]} />
    <M m={m.strowgerSign} p={[0, 1.55, 4.11]} s={[1.5, 0.42, 0.03]} sh={false} />
  </>
);

/** Vintage telephone unit (desk or wall mounted) */
export const VintagePhone: React.FC<{m: StrowgerMats; p: V3; ry?: number; scale?: number}> = ({
  m, p, ry = 0, scale = 1,
}) => (
  <group position={p} rotation={[0, ry, 0]} scale={scale}>
    <M m={m.iron} g={cyl} p={[0, 0.03, 0]} s={[0.1, 0.06, 0.1]} />
    <M m={m.brass} g={cyl} p={[0, 0.15, 0]} s={[0.025, 0.22, 0.025]} />
    <M m={m.iron} g={cyl} p={[0, 0.24, 0.05]} s={[0.045, 0.09, 0.045]} r={[Math.PI / 2, 0, 0]} />
    <M m={m.brass} g={cyl} p={[0, 0.24, 0.1]} s={[0.06, 0.02, 0.06]} r={[Math.PI / 2, 0, 0]} />
    {/* receiver on cradle */}
    <M m={m.iron} g={cyl} p={[0, 0.28, -0.02]} s={[0.02, 0.24, 0.02]} r={[0, 0, Math.PI / 2]} />
    <M m={m.iron} g={cyl} p={[-0.12, 0.28, -0.02]} s={[0.045, 0.05, 0.045]} r={[0, 0, Math.PI / 2]} />
    <M m={m.iron} g={cyl} p={[0.12, 0.28, -0.02]} s={[0.045, 0.05, 0.045]} r={[0, 0, Math.PI / 2]} />
  </group>
);

/** Silent Funeral Parlor Room at x=-14, z=-10 (used in `silent` beat) */
export const ParlorRoom: React.FC<{m: StrowgerMats; calStep: number}> = ({m, calStep}) => {
  const idx = Math.min(2, Math.max(0, Math.floor(calStep)));
  return (
    <group position={[-14, 0, -10]}>
      <pointLight position={[0, 2.7, -1.2]} intensity={5.0} distance={9} decay={1.5} color={'#ffdfb0'} />
      <M m={m.woodFloor} g={plane} p={[0, 0, 0]} s={[8, 8, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.wallCream} p={[0, 2.1, -4]} s={[8, 4.2, 0.12]} />
      <M m={m.wallTeal} p={[0, 0.55, -3.93]} s={[8, 1.1, 0.04]} sh={false} />
      <M m={m.wallCream} p={[-4, 2.1, 0]} s={[0.12, 4.2, 8]} />
      <M m={m.wallCream} p={[4, 2.1, 0]} s={[0.12, 4.2, 8]} sh={false} />
      {/* Partial right-side transom beam for soft ground shadow */}
      <M m={m.woodDark} p={[4, 3.4, 0]} s={[0.25, 1.4, 8]} />
      <M m={m.strowgerSign} p={[0.3, 2.35, -3.9]} s={[2.3, 0.62, 0.04]} sh={false} />
      {/* Silent Desk */}
      <group position={[0.5, 0, -2.4]}>
        <M m={m.woodDark} p={[0, 0.76, 0]} s={[1.55, 0.07, 0.78]} />
        {[[-0.68, -0.3], [0.68, -0.3], [-0.68, 0.3], [0.68, 0.3]].map(([lx, lz], i) => (
          <M key={i} m={m.woodDark} p={[lx, 0.38, lz]} s={[0.09, 0.76, 0.09]} />
        ))}
        <VintagePhone m={m} p={[0.15, 0.795, 0.05]} scale={1.25} />
      </group>
      {/* Wall Calendar (WEEK 1 / WEEK 2 / MONTH 1) */}
      <group position={[2.25, 1.78, -3.88]}>
        <M m={m.woodDark} p={[0, 0, -0.02]} s={[0.56, 0.7, 0.04]} />
        <M m={m.cal[idx]} p={[0, 0, 0.01]} s={[0.48, 0.6, 0.02]} sh={false} />
      </group>
    </group>
  );
};

/** 1930s Sidewalk Phone Kiosk at [-17.5, 0, 5.05] */
export const PhoneBooth: React.FC<{m: StrowgerMats}> = ({m}) => (
  <group position={[-17.5, 0, 5.05]}>
    <M m={m.boothWood} p={[0, 1.15, -0.2]} s={[0.92, 2.3, 0.1]} />
    <M m={m.boothWood} p={[-0.42, 1.15, 0.05]} s={[0.08, 2.3, 0.5]} sh={false} />
    <M m={m.boothWood} p={[0.42, 1.15, 0.05]} s={[0.08, 2.3, 0.5]} sh={false} />
    <M m={m.boothWood} p={[0, 2.32, 0.05]} s={[0.98, 0.14, 0.6]} />
    <M m={m.glass} p={[-0.42, 1.35, 0.1]} s={[0.02, 1.2, 0.35]} sh={false} />
    <M m={m.glass} p={[0.42, 1.35, 0.1]} s={[0.02, 1.2, 0.35]} sh={false} />
    {/* Wall bell box */}
    <M m={m.woodDark} p={[0, 1.35, -0.11]} s={[0.28, 0.38, 0.1]} />
    <M m={m.brass} g={cyl} p={[-0.07, 1.48, -0.05]} s={[0.045, 0.03, 0.045]} r={[Math.PI / 2, 0, 0]} />
    <M m={m.brass} g={cyl} p={[0.07, 1.48, -0.05]} s={[0.045, 0.03, 0.045]} r={[Math.PI / 2, 0, 0]} />
    <M m={m.brass} g={cyl} p={[0, 1.28, -0.02]} s={[0.05, 0.1, 0.05]} r={[Math.PI / 2, 0, 0]} />
  </group>
);

/** Switchboard Exchange Room at x=11, z=-10 (clear of all downtown buildings & towers) */
export const ExchangeRoom: React.FC<{
  m: StrowgerMats;
  plugToHusband: number; // 0 = Strowger jack, 1 = Husband jack, -1 = unplugged
  showRacks: number;     // 0..1 automated rotary racks reveal
  rackSpin: number;
}> = ({m, plugToHusband, showRacks, rackSpin}) => {
  const unplugged = plugToHusband < -0.5;
  const px = unplugged ? -0.35 : -0.45 + 0.9 * cl(plugToHusband);
  const py = unplugged ? 0.88 : 1.12;
  const pz = unplugged ? 0.25 : 0.28;
  return (
    <group position={[11, 0, -10]}>
      <pointLight position={[0, 2.8, -1.2]} intensity={5.5} distance={9} decay={1.5} color={'#ffe4bc'} />
      <M m={m.woodFloor} g={plane} p={[0, 0, 0]} s={[8.4, 8.4, 1]} r={[-Math.PI / 2, 0, 0]} sh={false} />
      <M m={m.wallCream} p={[0, 2.2, -4]} s={[8.4, 4.4, 0.12]} />
      <M m={m.wallTeal} p={[0, 0.55, -3.93]} s={[8.4, 1.1, 0.04]} sh={false} />
      <M m={m.wallCream} p={[-4.2, 2.2, 0]} s={[0.12, 4.4, 8.4]} />
      <M m={m.wallCream} p={[4.2, 2.2, 0]} s={[0.12, 4.4, 8.4]} sh={false} />
      {/* Partial upper header on +x wall for foreground/bottom-of-frame shadow */}
      <M m={m.woodDark} p={[4.2, 3.6, 0]} s={[0.25, 1.5, 8.4]} />
      <M m={m.exchangeSign} p={[0, 2.65, -3.9]} s={[2.6, 0.65, 0.04]} sh={false} />

      {/* Manual Switchboard Console */}
      <group position={[0, 0, -2.5]}>
        <M m={m.woodDark} p={[0, 0.45, 0]} s={[1.8, 0.9, 0.62]} />
        <M m={m.woodDark} p={[0, 1.15, -0.08]} s={[1.72, 0.72, 0.46]} />
        <M m={m.iron} p={[0, 1.16, 0.16]} s={[1.52, 0.56, 0.04]} sh={false} />
        {/* Jack grid */}
        {Array.from({length: 15}, (_, i) => {
          const jx = -0.52 + (i % 5) * 0.26;
          const jy = 1.0 + Math.floor(i / 5) * 0.14;
          const lit = !unplugged && ((plugToHusband < 0.5 && i === 5) || (plugToHusband >= 0.5 && i === 9));
          return (
            <group key={i} position={[jx, jy, 0.19]}>
              <M m={m.brass} g={cyl} p={[0, 0, 0]} s={[0.028, 0.02, 0.028]} r={[Math.PI / 2, 0, 0]} sh={false} />
              <M m={lit ? m.amberGlow : m.amberDim} g={sph} p={[0, 0.04, 0]} s={[0.022, 0.022, 0.022]} sh={false} />
            </group>
          );
        })}
        {/* Labels STROWGER vs HUSBAND */}
        <M m={m.lblStrowger} p={[-0.45, 1.32, 0.2]} s={[0.5, 0.16, 0.02]} sh={false} />
        <M m={m.lblHusband} p={[0.45, 1.32, 0.2]} s={[0.5, 0.16, 0.02]} sh={false} />
        {/* Brass plug + cord */}
        <M m={m.brass} g={cyl} p={[px, py, pz]} s={[0.032, 0.16, 0.032]} r={[Math.PI / 2, 0, 0]} />
        <M m={m.red} g={cyl} p={[px * 0.5, py - 0.16, pz + 0.08]} s={[0.016, 0.36, 0.016]} r={[0.35, 0, -px * 0.6]} />
      </group>

      {/* Automated Rotary Switch Racks (appear in finale) */}
      {showRacks > 0.02 && (
        <group scale={[1, pop(showRacks), 1]}>
          {[-2.8, -1.7, 1.7, 2.8].map((rx, idx) => (
            <group key={idx} position={[rx, 0, -2.9]}>
              <M m={m.iron} p={[0, 1.25, 0]} s={[0.78, 2.5, 0.45]} />
              <M m={m.brass} p={[0, 2.55, 0]} s={[0.84, 0.1, 0.5]} />
              {[0.65, 1.25, 1.85].map((ry, k) => (
                <group key={k} position={[0, ry, 0.24]}>
                  <M m={m.chrome} g={cyl} p={[0, 0, 0]} s={[0.18, 0.28, 0.18]} r={[0, rackSpin * (k % 2 ? 1 : -1.2) + idx, 0]} />
                  <M m={m.amberGlow} g={sph} p={[0.24, 0.12, 0]} s={[0.035, 0.035, 0.035]} sh={false} />
                </group>
              ))}
            </group>
          ))}
        </group>
      )}

      {/* Finale Pedestal (only visible once rotary racks appear) */}
      {showRacks > 0.02 && <M m={m.woodDark} p={[0, 0.42, -0.8]} s={[0.68, 0.84, 0.68]} />}
    </group>
  );
};

/** Hero Prop: Strowger's Round Collar Box + Rows of Straight Pins + Lifting/Rotating Wiper Arm */
export const CollarBoxSwitch: React.FC<{
  m: StrowgerMats;
  p: V3;
  scale?: number;
  pinProgress?: number; // 0..1 how many pins are poked in
  litPin?: number;      // -1 = none, >=0 = pin index lit up
  armLift?: number;     // 0..1 vertical step height
  armSpin?: number;     // radians rotation
  spark?: number;       // 0..1 electric spark glow
}> = ({m, p, scale = 1, pinProgress = 1, litPin = -1, armLift = 0.4, armSpin = 0, spark = 0}) => {
  const N = 12;
  const shown = Math.round(N * 2 * cl(pinProgress));
  return (
    <group position={p} scale={scale}>
      {/* Round cardboard collar box */}
      <M m={m.cardboard} g={cyl} p={[0, 0.09, 0]} s={[0.24, 0.18, 0.24]} />
      <M m={m.cardboardRim} g={cyl} p={[0, 0.17, 0]} s={[0.252, 0.035, 0.252]} />
      <M m={m.cardboardRim} g={cyl} p={[0, 0.015, 0]} s={[0.25, 0.03, 0.25]} />
      <M m={m.collarLbl} p={[0, 0.09, 0.245]} s={[0.2, 0.07, 0.01]} sh={false} />

      {/* Circular rows of straight pins */}
      {Array.from({length: shown}, (_, idx) => {
        const tier = Math.floor(idx / N);
        const angle = ((idx % N) / N) * Math.PI * 2;
        const y = 0.065 + tier * 0.065;
        const r = 0.24;
        const isLit = litPin >= 0 && (idx % N) === (litPin % N);
        return (
          <group key={idx} position={[Math.sin(angle) * r, y, Math.cos(angle) * r]} rotation={[0, angle, 0]}>
            <M m={m.chrome} g={cyl} p={[0, 0, 0.035]} s={[0.006, 0.07, 0.006]} r={[Math.PI / 2, 0, 0]} sh={false} />
            <M m={isLit ? m.amberGlow : m.red} g={sph} p={[0, 0, 0.072]} s={[0.014, 0.014, 0.014]} sh={false} />
          </group>
        );
      })}

      {/* Central lifting & rotating brass wiper shaft + arm */}
      <M m={m.brass} g={cyl} p={[0, 0.24, 0]} s={[0.02, 0.34, 0.02]} />
      <group position={[0, 0.19 + 0.14 * cl(armLift), 0]} rotation={[0, armSpin, 0]}>
        <M m={m.iron} g={cyl} p={[0, 0, 0]} s={[0.038, 0.04, 0.038]} />
        <M m={m.brass} p={[0, 0, 0.12]} s={[0.016, 0.016, 0.24]} />
        <M m={m.brass} p={[0, -0.04, 0.23]} s={[0.014, 0.08, 0.014]} />
        {spark > 0.05 && (
          <M m={m.spark} g={sph} p={[0, -0.07, 0.23]} s={[0.032 * ease(spark), 0.032 * ease(spark), 0.032 * ease(spark)]} sh={false} />
        )}
      </group>
    </group>
  );
};
