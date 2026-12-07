// Set assembly for 07_titanic_baker: Tilting Stern, Bakery Galley, Crew Cabin, Lifeboat Deck, Dawn Sea, Finale.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, cl, ease} from '../../engine/core/clock';
import type {Stage} from './stage';
import {
  useTitanicMats,
  WorldSky,
  TitanicSternZone3D,
  BakeryGalley3D,
  CabinCutaway3D,
  BoatDeckLoaves3D,
  OceanRescue3D,
  DeuxShipsTwist3D,
  type TitanicMats,
} from './titanicProps';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '07_titanic_baker/voice.wav', bed: null};
export type TitanicSetData = {props: TitanicMats};
export const useSetData = (): TitanicSetData => ({props: useTitanicMats()});

type P = {d: TitanicSetData; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f}) => {
  const s = shotAt(f);
  const m = d.props;
  const lf = s.lf;

  const sternTilt = s.name === 'chairs' ? 0.24 : s.name === 'railing' ? 0.52 + 0.14 * ease(cl(lf / 90)) : s.name === 'elevator' ? 0.66 : 0.42;
  const dropY = s.name === 'elevator' ? -7.2 * ease(cl((lf - 30) / 145)) : 0;
  const cabinTilt = s.name === 'bunk' ? Math.sin(lf * 1.4) * Math.max(0, 1 - lf / 35) * 0.035 : s.name === 'whiskey' ? -0.075 : 0;

  return (
    <>
      <WorldSky m={m} shot={s.name} />
      <TitanicSternZone3D m={m} tilt={sternTilt} dropY={dropY} floatChairs={s.name === 'chairs'} f={f} />
      <BakeryGalley3D m={m} />
      <CabinCutaway3D m={m} tiltList={cabinTilt} />
      <BoatDeckLoaves3D m={m} />
      <OceanRescue3D m={m} f={f} />
      <DeuxShipsTwist3D m={m} f={f} />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
