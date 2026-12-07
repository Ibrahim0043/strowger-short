// Set assembly for 02_strowger_v1: reuses grocery/workshop + downtown town + custom Strowger story props.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt, cl} from '../../engine/core/clock';
import type {Stage} from './stage';
import {
  useStrowgerMats,
  StreetSigns,
  ParlorRoom,
  PhoneBooth,
  ExchangeRoom,
  CollarBoxSwitch,
  type StrowgerMats,
} from './strowgerProps';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};

export type StrowgerSetData = {kit: Mats; props: StrowgerMats};
export const useSetData = (): StrowgerSetData => ({kit: useMats(), props: useStrowgerMats()});

type P = {d: StrowgerSetData; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const s = shotAt(f);
  // Animated prop parameters per beat
  const calStep = s.name === 'silent' ? Math.min(2, Math.floor((s.lf / Math.max(1, s.len)) * 3)) : 0;
  const plugToHusband =
    s.name === 'karma' ? -1 :
    s.name === 'misdirect' ? cl((s.lf - 25) / 35) :
    s.name === 'betrayal' ? 0 : 0;
  const showRacks = s.name === 'scale' ? cl(s.lf / 35) : s.name === 'karma' ? 1 : 0;
  const rackSpin = f * 0.14;

  const pinProgress = s.name === 'collar' ? cl(s.lf / 55) : 1;
  const litPin = s.name === 'turn' ? Math.floor(s.lf / 8) % 12 : s.name === 'mech' ? 5 : -1;
  const armLift = s.name === 'mech' ? cl(s.lf / 35) : s.name === 'scale' || s.name === 'karma' ? 0.65 : 0.25;
  const armSpin = s.name === 'mech' ? cl((s.lf - 35) / 40) * Math.PI * 1.15 : s.name === 'scale' || s.name === 'karma' ? f * 0.08 : 0.2;
  const spark = s.name === 'mech' && s.lf > 70 ? 0.6 + 0.4 * Math.sin(f * 0.9) : s.name === 'karma' ? 0.5 + 0.5 * Math.sin(f * 0.7) : 0;

  return (
    <>
      <Set m={d.kit} f={f} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      <StreetSigns m={d.props} />
      <ParlorRoom m={d.props} calStep={calStep} />
      <PhoneBooth m={d.props} />
      <ExchangeRoom m={d.props} plugToHusband={plugToHusband} showRacks={showRacks} rackSpin={rackSpin} />

      {/* Workshop hero Collar-Box Switch on the workbench */}
      <CollarBoxSwitch
        m={d.props}
        p={[11.45, 0.915, -0.92]}
        scale={1.05}
        pinProgress={pinProgress}
        litPin={litPin}
        armLift={armLift}
        armSpin={armSpin}
        spark={spark}
      />

      {/* Exchange finale Collar-Box Switch on pedestal */}
      {(s.name === 'scale' || s.name === 'karma') && (
        <CollarBoxSwitch
          m={d.props}
          p={[11.0, 0.84, -10.8]}
          scale={1.15}
          pinProgress={1}
          litPin={Math.floor(f / 6) % 12}
          armLift={0.6}
          armSpin={f * 0.09}
          spark={0.5 + 0.5 * Math.sin(f * 0.8)}
        />
      )}

      {st.cars.map((c, i) => <Car key={i} c={c} />)}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
