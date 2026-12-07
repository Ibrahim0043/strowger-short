// Set assembly for 06_poyais_v7 (London 1821, Wharf & Sailing Frigate, Poyais Coast, Paris Parlor).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, cl, ease} from '../../engine/core/clock';
import type {Stage} from './stage';
import {
  usePoyaisMats,
  WorldSky,
  London1821_3D,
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
      <LondonDocksAndShip3D m={m} sway={f * 0.04} />
      <PoyaisCoast3D m={m} mode={coastMode} lf={lf} />
      <ParisParlor3D m={m} />

      {/* Hook: "POYAIS SHARES FOR SALE TODAY!" beside MacGregor */}
      {s.name === 'hook' && (
        <EaselBanner3D m={m} p={[0.98, 0, 7.2]} ry={-0.24} texKind="london" scale={1.05} />
      )}

      {/* Forged: Painted Map + 350-page Guidebook + emerging Poyais Dollar stacks */}
      {s.name === 'forged' && (
        <LondonPrintBench3D m={m} p={[0.0, 0, 5.5]} dollars={ease(cl((lf - 140) / 65))} />
      )}

      {/* Bankers: Overflowing Gold Sovereigns & Govt Bonds Vault */}
      {s.name === 'bankers' && (
        <GoldVaultChest3D m={m} p={[0.0, 0, 5.4]} fill={ease(cl(lf / 90))} />
      )}

      {/* Families: Packed furniture crates + "HOUSE & SHOP SOLD FOR POYAIS!" sign */}
      {s.name === 'families' && (
        <>
          <FamilyCrates3D m={m} p={[3.2, 0, 6.6]} />
          <EaselBanner3D m={m} p={[2.1, 0, 6.7]} ry={-0.2} texKind="house" scale={0.95} />
        </>
      )}

      {/* Escape & Again: Paris salon callback with same map & Poyais Dollars! */}
      {(s.name === 'escape' || s.name === 'again') && (
        <>
          <LondonPrintBench3D m={m} p={[64.0, 0, 5.8]} dollars={1} mapFrench />
          <EaselBanner3D m={m} p={[62.0, 0, 6.4]} ry={0.28} texKind="paris" scale={0.95} />
        </>
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
