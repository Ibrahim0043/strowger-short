// Set assembly for 05_lustig_v7 (60fps true-3D Paris, Eiffel Tower, Crillon Salon, 1925 Limo, Vienna Train).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, cl, ease} from '../../engine/core/clock';
import type {Stage} from './stage';
import {
  useLustigMats,
  ParisSky,
  EiffelTower3D,
  ParisChampDeMars3D,
  CrillonSalon3D,
  ViennaExpress3D,
  VintageLimo3D,
  PaperProp,
  ForgedLetter3D,
  EiffelModelProp,
  CashSuitcase3D,
  BannerCard3D,
  type LustigMats,
} from './lustigProps';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '05_lustig_v7/voice.wav', bed: '05_lustig_v7/sfx_bed.wav'};
export type LustigSetData = {props: LustigMats};
export const useSetData = (): LustigSetData => ({props: useLustigMats()});

type P = {d: LustigSetData; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, tod}) => {
  const s = shotAt(f);
  const m = d.props;
  const lf = s.lf;

  const limoX = s.name === 'limo' ? 3.8 - 3.6 * ease(cl(lf / 95)) : 0.2;
  const trainX = s.name === 'train' ? -35.0 + 3.4 * ease(cl(lf / 80)) : -33.2;
  const paintSwing = s.name === 'paper' || s.name === 'hook' ? lf * 0.14 : 0;

  return (
    <>
      <ParisSky m={m} tod={tod} />
      <ParisChampDeMars3D m={m} />
      <EiffelTower3D m={m} p={[0, 0, -4.0]} scale={0.78} paintSwing={paintSwing} />
      <CrillonSalon3D m={m} />
      <ViennaExpress3D m={m} trainX={trainX} steamT={lf * 0.04} />

      {/* Hook: "EIFFEL TOWER — 7,000 TONS" For-Sale sign beside Lustig */}
      {s.name === 'hook' && (
        <BannerCard3D m={m} p={[0.92, 0, 7.25]} ry={-0.25} kind="sale" scale={1.05} />
      )}

      {/* Paper: Lustig reads unfolding LE PETIT PARISIEN headline */}
      {s.name === 'paper' && (
        <PaperProp m={m} p={[-0.25, 0.96, 7.2]} ry={0.18} unfold={0.45 + 0.55 * ease(cl(lf / 18))} />
      )}

      {/* Forge: Ministry letters fan & drop with red wax seal on Crillon table */}
      {s.name === 'forge' && (
        <>
          <ForgedLetter3D
            m={m}
            p={[43.45, 0.92 + 0.08 * Math.sin(lf * 0.08), 5.75]}
            ry={-0.18 + 0.08 * Math.sin(lf * 0.05)}
            stamped={lf > 24}
            scale={1.15}
          />
          <ForgedLetter3D m={m} p={[43.1, 0.89, 5.5]} ry={0.25} stamped={lf > 40} scale={0.95} />
          <ForgedLetter3D m={m} p={[43.95, 0.89, 5.9]} ry={-0.32} stamped={lf > 58} scale={0.95} />
        </>
      )}

      {/* Whisper: Brass scale model of the Eiffel Tower turning gently on mahogany table */}
      {s.name === 'whisper' && (
        <EiffelModelProp m={m} p={[43.45, 0.86, 5.75]} spin={lf * 0.03} />
      )}

      {/* Limo & Panic: Sleek 1925 black rented limousine at Champs-de-Mars gates */}
      {(s.name === 'limo' || s.name === 'panic') && (
        <VintageLimo3D m={m} p={[limoX, 0, 4.5]} ry={Math.PI} />
      )}

      {/* Bribe: Cash suitcase opens & giant gold bribe slides across table */}
      {s.name === 'bribe' && (
        <CashSuitcase3D
          m={m}
          p={[44.0, 0.86, 5.75]}
          ry={-0.28}
          open={ease(cl((lf - 18) / 28))}
          bribe={ease(cl((lf - 135) / 36))}
        />
      )}

      {/* Train: Closed cash suitcase right beside Lustig at Vienna Express platform */}
      {s.name === 'train' && (
        <CashSuitcase3D m={m} p={[-31.2, 0.02, 7.65]} ry={0.2} open={0} bribe={0} />
      )}

      {/* Silent: Tilted "7,000 TONS" card beside embarrassed Poisson */}
      {s.name === 'silent' && (
        <BannerCard3D m={m} p={[1.05, 0, 7.15]} ry={-0.2} kind="sale" scale={0.95} />
      )}

      {/* Twice: Gleaming "EIFFEL TOWER — SOLD TWICE!" victory banner */}
      {s.name === 'twice' && (
        <BannerCard3D m={m} p={[0.92, 0, 7.2]} ry={-0.22} kind="twice" scale={1.1} />
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
