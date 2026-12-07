// Set assembly for 06_poyais_v8: Regency London, Print Shop Cutaway, Bank Vault Cutaway, Docks & Frigate, Poyais Coast, Paris Salon.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, cl, ease} from '../../engine/core/clock';
import type {Stage} from './stage';
import {
  usePoyaisMats,
  WorldSky,
  London1821_3D,
  PrintWorkshop3D,
  BankVault3D,
  LondonDocksAndShip3D,
  PoyaisCoast3D,
  ParisParlor3D,
  EaselBanner3D,
  LondonPrintBench3D,
  GoldVaultChest3D,
  FamilyCrates3D,
  type PoyaisMats,
} from './poyaisProps';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '06_poyais_v7/voice.wav', bed: null};
export type PoyaisSetData = {props: PoyaisMats};
export const useSetData = (): PoyaisSetData => ({props: usePoyaisMats()});

type P = {d: PoyaisSetData; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, tod}) => {
  const s = shotAt(f);
  const m = d.props;
  const lf = s.lf;

  const coastMode: 'paradise' | 'anchor' | 'jungle' =
    s.name === 'paradise' ? 'paradise' : s.name === 'anchor' ? 'anchor' : 'jungle';

  return (
    <>
      <WorldSky m={m} tod={tod} shot={s.name} />
      <London1821_3D m={m} />
      <PrintWorkshop3D m={m} lf={lf} />
      <BankVault3D m={m} />
      <LondonDocksAndShip3D m={m} sway={f * 0.04} />
      <PoyaisCoast3D m={m} mode={coastMode} lf={lf} />
      <ParisParlor3D m={m} />

      {/* Hook: "POYAIS SHARES FOR SALE TODAY!" beside MacGregor */}
      {s.name === 'hook' && (
        <EaselBanner3D m={m} p={[0.98, 0, 7.2]} ry={-0.24} texKind="london" scale={1.05} />
      )}

      {/* Forged Cutaway: Print Shop bench at x = -62 with painted Map + Guidebook + emerging Poyais Dollar stacks */}
      {s.name === 'forged' && (
        <LondonPrintBench3D m={m} p={[-62.0, 0, 5.5]} dollars={ease(cl((lf - 130) / 60))} />
      )}

      {/* Bankers Cutaway: Vault bullion & coin table at x = 88 */}
      {s.name === 'bankers' && (
        <GoldVaultChest3D m={m} p={[88.0, 0, 5.4]} fill={ease(cl(lf / 90))} />
      )}

      {/* Families: Packed furniture crates + "HOUSE & SHOP SOLD FOR POYAIS!" sign */}
      {s.name === 'families' && (
        <>
          <FamilyCrates3D m={m} p={[3.2, 0, 6.6]} />
          <EaselBanner3D m={m} p={[2.1, 0, 6.7]} ry={-0.2} texKind="house" scale={0.95} />
        </>
      )}

      {/* Escape & Again: Paris salon callback with same map & Poyais Dollars */}
      {(s.name === 'escape' || s.name === 'again') && (
        <>
          <LondonPrintBench3D m={m} p={[64.0, 0, 5.8]} dollars={1} mapFrench />
          <EaselBanner3D m={m} p={[61.3, 0, 5.1]} ry={0.28} texKind="paris" scale={0.95} />
        </>
      )}
    </>
  );
};

// Foreground depth framing silhouettes (swamp hanging canopy vines in `jungle`)
export const SetAfter: React.FC<P> = ({d, f, cam}) => {
  const s = shotAt(f);
  if (s.name !== 'jungle') return null;
  const m = d.props;
  return (
    <group>
      {[[-0.95, 2.25], [0.95, 2.3]].map(([ox, oy], i) => (
        <mesh
          key={'fgvine' + i}
          position={[cam.x + ox, oy, cam.z - 2.2]}
          rotation={[0, 0, 0.08 * Math.sin(f * 0.05 + i) * (i ? -1 : 1)]}
          material={m.leafJungle}
        >
          <cylinderGeometry args={[0.015, 0.025, 1.2, 6]} />
        </mesh>
      ))}
    </group>
  );
};
