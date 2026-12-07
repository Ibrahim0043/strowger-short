// Set assembly for 03_rohwedder_v6 (Otto Rohwedder - Sliced Bread).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt, cl} from '../../engine/core/clock';
import type {Stage} from './stage';
import {
  useBreadMats,
  BreadLoaf,
  FailedLoaves,
  SlicerMachine,
  FireRoom,
  BakeryRoom,
  BakeryStreetDisplay,
  type BreadMats,
} from './breadProps';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '03_rohwedder_v6/voice.wav', bed: null};
export type BreadSetData = {kit: Mats; props: BreadMats};
export const useSetData = (): BreadSetData => ({kit: useMats(), props: useBreadMats()});

type P = {d: BreadSetData; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const s = shotAt(f);
  const isFail = s.name === 'fail12' || s.name === 'fail3';
  const showSlicer = s.name === 'hook' || s.name === 'turn1' || s.name === 'turn2';

  // Shelves empty in three crisp steps during `shelves` beat
  const row1 = s.name === 'shelves' ? Math.max(0, 5 - Math.floor(s.lf / 9)) : 5;
  const row2 = s.name === 'shelves' ? Math.max(0, 5 - Math.floor(Math.max(0, s.lf - 40) / 9)) : 5;
  const row3 = s.name === 'shelves' ? Math.max(0, 5 - Math.floor(Math.max(0, s.lf - 80) / 9)) : 5;

  const bladePhase = s.name === 'turn2' ? s.lf * 0.5 : 0;
  const wrapProgress = s.name === 'turn2' ? cl((s.lf - 45) / 65) : 1;

  return (
    <>
      <Set m={d.kit} f={f} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      <FireRoom m={d.props} f={f} />
      <BakeryRoom m={d.props} row1={row1} row2={row2} row3={row3} />
      <BakeryStreetDisplay m={d.props} />

      {/* Workshop workbench story props */}
      {s.name === 'hook' && (
        <mesh position={[11.35, 1.65, -1.42]} scale={[0.72, 0.36, 0.04]}>
          <boxGeometry args={[1, 1, 1]} />
          <primitive object={d.props.jewelrySold} attach="material" />
        </mesh>
      )}
      {isFail && <FailedLoaves m={d.props} />}
      {showSlicer && (
        <SlicerMachine
          m={d.props}
          p={[11.45, 0.915, -0.92]}
          scale={1.05}
          bladePhase={bladePhase}
          wrapProgress={wrapProgress}
        />
      )}
      {s.name === 'turn1' && <BreadLoaf m={d.props} p={[11.45, 1.25, -0.92]} scale={0.9} />}

      {st.cars.map((c, i) => <Car key={i} c={c} />)}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
