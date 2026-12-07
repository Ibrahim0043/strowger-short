// Set assembly for 04_knight_v7 (60fps + deep 3D courtyard & animated props).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, cl, ease} from '../../engine/core/clock';
import type {Stage} from './stage';
import {
  useKnightMats,
  MedievalSky,
  TownSquare3D,
  ForestRoad3D,
  CoinPriceStand,
  IronChest,
  CoinStack,
  PardonScroll,
  KnightShield,
  CoinSack,
  type KnightMats,
} from './knightProps';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '04_knight_v7/voice.wav', bed: null};
export type KnightSetData = {props: KnightMats};
export const useSetData = (): KnightSetData => ({props: useKnightMats()});

type P = {d: KnightSetData; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, tod}) => {
  const s = shotAt(f);
  const m = d.props;
  const lf = s.lf;

  const townFill =
    s.name === 'hook' || s.name === 'deal' || s.name === 'stamp' ? 1.0
    : s.name === 'pitch' ? 0.55
    : s.name === 'prices' ? 0.65
    : s.name === 'queue' ? 0.35 + 0.65 * cl(lf / 90)
    : 1.0;

  const stampedInDeal = s.name === 'stamp' ? lf >= 74 : true;
  const stampDropY = s.name === 'stamp' ? (lf < 74 ? 1.26 - 0.16 * cl((lf - 56) / 18) : 1.08 + 0.14 * cl((lf - 82) / 14)) : 1.25;

  const forestChestX = s.name === 'forest' ? 40.8 + 3.4 * ease(cl(lf / 160)) : 44.3;
  const forestChestFill = s.name === 'forest' || s.name === 'ambush' ? 1.0 : 0.0;
  const forestLid = s.name === 'forest' ? 0.15 : s.name === 'ambush' ? 0.3 : 1.0;

  return (
    <>
      <MedievalSky m={m} tod={tod} />
      <TownSquare3D m={m} />
      <ForestRoad3D m={m} />

      {/* Animated 3D Coin Scales Price Counter in plaza */}
      <CoinPriceStand m={m} p={[-1.9, 0, 5.1]} ry={0.32} lf={lf} active={s.name === 'prices'} />

      {/* Town Chest + animated coin shower in `queue` */}
      <IronChest m={m} p={[1.6, 0, 5.3]} scale={1.15} fill={townFill} lidOpen={0.95} />
      {s.name === 'queue' && [0, 1, 2].map((i) => {
        const u = ((lf * 0.045 + i * 0.33) % 1);
        return (
          <mesh key={i} position={[1.5 + (i - 1) * 0.12, 1.35 - u * 0.85, 5.3]} rotation={[lf * 0.18 + i, lf * 0.12, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.018, 12]} />
            <primitive object={m.gold} attach="material" />
          </mesh>
        );
      })}

      {/* Knight Shield in courtyard */}
      {(s.name === 'hook' || s.name === 'deal' || s.name === 'stamp') && (
        <KnightShield m={m} p={[-1.35, 0, 5.95]} ry={0.38} />
      )}

      {/* Extra fee coins + parchment + animated wax stamp in `deal` / `stamp` */}
      {(s.name === 'deal' || s.name === 'stamp') && (
        <>
          <CoinStack m={m} p={[0.38, 1.01, 5.0]} count={14} scale={1.4} />
          <PardonScroll m={m} p={[-0.22, 1.03, 4.98]} rx={-Math.PI / 2} scale={0.95} stamped={stampedInDeal} />
          {s.name === 'stamp' && lf < 105 && (
            <group position={[-0.22, stampDropY, 5.12]}>
              <mesh position={[0, -0.08, 0]} scale={[0.14, 0.04, 0.14]}>
                <cylinderGeometry args={[1, 1, 1, 14]} />
                <primitive object={m.waxRed} attach="material" />
              </mesh>
              <mesh position={[0, -0.04, 0]} scale={[0.12, 0.04, 0.12]}>
                <cylinderGeometry args={[1, 1, 1, 14]} />
                <primitive object={m.gold} attach="material" />
              </mesh>
              <mesh position={[0, 0.07, 0]} scale={[0.07, 0.18, 0.07]}>
                <cylinderGeometry args={[0.7, 1.0, 1, 12]} />
                <primitive object={m.woodDark} attach="material" />
              </mesh>
            </group>
          )}
        </>
      )}

      {/* Hook: Knight proudly shows stamped scroll */}
      {s.name === 'hook' && (
        <PardonScroll m={m} p={[-0.32, 0.80, 6.02]} ry={0.22} scale={0.95} stamped />
      )}

      {/* Forest Road Props */}
      <IronChest
        m={m}
        p={[forestChestX, 0, s.name === 'forest' || s.name === 'ambush' ? -14.0 : -14.75]}
        ry={0.05}
        scale={1.15}
        fill={forestChestFill}
        lidOpen={forestLid}
        poles={s.name === 'forest' || s.name === 'ambush'}
      />

      {(s.name === 'ambush' || s.name === 'rob' || s.name === 'scream' || s.name === 'reveal' || s.name === 'end') && (
        <KnightShield m={m} p={[46.5, 0, -13.6]} ry={-0.38} />
      )}

      {(s.name === 'rob' || s.name === 'scream' || s.name === 'reveal' || s.name === 'end') && (
        <>
          <CoinSack m={m} p={[45.35, 0, -13.55]} scale={1.35} />
          {/* Spilled gleaming coins on the trail */}
          {[[44.75, -14.1], [45.05, -13.85], [45.65, -13.35]].map(([cx, cz], i) => (
            <mesh key={i} position={[cx, 0.015, cz]} rotation={[0.1, i * 0.8, 0]}>
              <cylinderGeometry args={[0.055, 0.055, 0.018, 12]} />
              <primitive object={m.gold} attach="material" />
            </mesh>
          ))}
        </>
      )}

      {(s.name === 'reveal' || s.name === 'end') && (
        <PardonScroll m={m} p={[45.15, 1.08, -13.55]} ry={-0.18} scale={1.15} stamped />
      )}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
