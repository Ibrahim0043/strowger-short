// Rich procedural-textured 3D worlds, cutaways, shafts & story props for 06_poyais_v8 (@RicksClips3000 parity).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {LOOK_SKY, lookToon, type Tod} from '../../engine/look/look';

const NOINK = 3;
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rx = 1, ry = 1) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  return t;
};

// ---------------- Procedural Canvas2D Material Textures ----------------
function cobbleTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#4e4b52'; g.fillRect(0, 0, 512, 512);
  const cols = ['#6a656d', '#5d5860', '#736d74', '#545058'];
  for (let r = 0; r < 16; r++) {
    const off = (r % 2) * 16;
    for (let col = -1; col < 17; col++) {
      g.fillStyle = cols[(r * 7 + col * 5 + 64) % cols.length];
      g.fillRect(col * 32 + off + 2, r * 32 + 2, 28, 28);
      g.fillStyle = 'rgba(255,255,255,0.08)';
      g.fillRect(col * 32 + off + 3, r * 32 + 3, 24, 3);
    }
  }
  return tex(c, 12, 12);
}

function brickFacadeTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#7e3d31'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 18) {
    g.fillStyle = 'rgba(30,12,10,0.28)'; g.fillRect(0, y, 512, 2);
    const off = ((y / 18) % 2) * 20;
    for (let x = -20; x < 512; x += 40) {
      if (((x + y) * 13) % 7 === 0) { g.fillStyle = 'rgba(20,8,8,0.16)'; g.fillRect(x + off, y + 2, 38, 16); }
    }
  }
  for (const wx of [68, 196, 324, 452]) {
    for (const wy of [84, 268]) {
      g.fillStyle = '#ddd0ba'; g.fillRect(wx - 34, wy - 54, 68, 110);
      g.fillStyle = '#1b2638'; g.fillRect(wx - 28, wy - 46, 56, 94);
      const warm = ((wx + wy) % 3) === 0;
      g.fillStyle = warm ? '#d89b4c' : '#405d78';
      g.fillRect(wx - 23, wy - 40, 20, 41); g.fillRect(wx + 3, wy - 40, 20, 41);
      g.fillRect(wx - 23, wy + 5, 20, 41); g.fillRect(wx + 3, wy + 5, 20, 41);
      g.fillStyle = '#ddd0ba'; g.fillRect(wx - 38, wy + 52, 76, 10);
    }
  }
  return tex(c, 2, 2);
}

function ashlarStoneTex(base = '#9aa2ad', blockA = '#a9b1bc', blockB = '#89919d') {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 8; r++) {
    const off = (r % 2) * 64;
    for (let k = -1; k < 5; k++) {
      g.fillStyle = ((r * 3 + k) % 2 === 0) ? blockA : blockB;
      g.fillRect(k * 128 + off + 3, r * 64 + 3, 122, 58);
      g.fillStyle = 'rgba(255,255,255,0.12)';
      g.fillRect(k * 128 + off + 4, r * 64 + 4, 120, 4);
      g.fillStyle = 'rgba(18,22,34,0.22)';
      g.fillRect(k * 128 + off + 4, r * 64 + 57, 120, 4);
    }
  }
  return tex(c, 3, 3);
}

function marbleFluteTex() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#ebe4d6'; g.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 24) {
    g.fillStyle = 'rgba(90,82,76,0.15)'; g.fillRect(x, 0, 6, 256);
    g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(x + 6, 0, 6, 256);
  }
  g.strokeStyle = 'rgba(120,115,105,0.22)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(20, 30); g.lineTo(75, 110); g.lineTo(135, 190); g.stroke();
  g.beginPath(); g.moveTo(190, 20); g.lineTo(150, 140); g.stroke();
  return tex(c, 1, 2);
}

function slateShingleTex() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#2b3344'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    const off = ((y / 32) % 2) * 24;
    for (let x = -24; x < 256; x += 48) {
      g.fillStyle = ((x + y) % 96 === 0) ? '#364056' : '#2f384a';
      g.fillRect(x + off + 2, y + 2, 44, 28);
      g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x + off, y + 29, 48, 3);
    }
  }
  return tex(c, 4, 4);
}

function plankWoodTex(base = '#5d3720', plankA = '#6d4126', plankB = '#4f2e1a', rx = 4, ry = 4) {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 42) {
    g.fillStyle = ((y / 42) % 2 === 0) ? plankA : plankB;
    g.fillRect(0, y + 2, 512, 38);
    g.fillStyle = 'rgba(20,10,4,0.35)'; g.fillRect(0, y, 512, 2);
    g.fillStyle = 'rgba(255,220,180,0.08)';
    for (let s = 0; s < 3; s++) g.fillRect((s * 140 + y) % 420, y + 10 + s * 8, 90, 2);
    for (const rx0 of [18, 250, 480]) {
      g.fillStyle = '#241812';
      g.beginPath(); g.arc((rx0 + (y % 84)) % 512, y + 20, 3, 0, 7); g.fill();
    }
  }
  return tex(c, rx, ry);
}

function parquetTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#5c391c'; g.fillRect(0, 0, 512, 512);
  const tones = ['#734926', '#663f1f', '#82542e', '#583418'];
  for (let y = 0; y < 512; y += 64) {
    for (let x = 0; x < 512; x += 64) {
      g.fillStyle = tones[((x + y) / 64) % tones.length];
      g.fillRect(x + 2, y + 2, 60, 60);
      g.strokeStyle = 'rgba(30,14,4,0.35)'; g.lineWidth = 2;
      g.strokeRect(x + 1, y + 1, 62, 62);
      g.beginPath(); g.moveTo(x + 2, y + 32); g.lineTo(x + 62, y + 32); g.stroke();
    }
  }
  return tex(c, 5, 5);
}

function persianRugTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#1d2d58'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#c89b44'; g.lineWidth = 14; g.strokeRect(20, 20, 472, 472);
  g.strokeStyle = '#922a2a'; g.lineWidth = 10; g.strokeRect(44, 44, 424, 424);
  g.strokeStyle = '#dfbe70'; g.lineWidth = 4; g.strokeRect(64, 64, 384, 384);
  g.fillStyle = '#25396e'; g.fillRect(72, 72, 368, 368);
  g.fillStyle = '#962c2c';
  g.beginPath(); g.moveTo(256, 128); g.lineTo(360, 256); g.lineTo(256, 384); g.lineTo(152, 256); g.closePath(); g.fill();
  g.strokeStyle = '#dfbe70'; g.lineWidth = 6; g.stroke();
  return tex(c, 1, 1);
}

function waterTex(bg: string, hi: string, lo: string, rx = 4, ry = 3) {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 512, 512);
  for (let y = 16; y < 512; y += 36) {
    for (let x = ((y * 3) % 80); x < 512; x += 96) {
      g.fillStyle = hi; g.fillRect(x, y, 52, 6);
      g.fillStyle = lo; g.fillRect((x + 44) % 512, y + 14, 44, 5);
    }
  }
  return tex(c, rx, ry);
}

function groundSoilTex(base: string, pebbleA: string, pebbleB: string, crackCol?: string) {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 180; i++) {
    const x = (i * 97) % 512, y = (i * 53 + 19) % 512, r = 3 + (i % 6);
    g.fillStyle = i % 2 === 0 ? pebbleA : pebbleB;
    g.beginPath(); g.ellipse(x, y, r * 1.4, r, (i % 5) * 0.4, 0, 7); g.fill();
  }
  if (crackCol) {
    g.strokeStyle = crackCol; g.lineWidth = 3;
    for (let i = 0; i < 14; i++) {
      const sx = (i * 113) % 480, sy = (i * 71) % 480;
      g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + 26, sy + 18); g.lineTo(sx + 48, sy + 8); g.stroke();
    }
  }
  return tex(c, 6, 5);
}

function foliageTex(base: string, hi: string, lo: string) {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 55; i++) {
    const x = (i * 67) % 256, y = (i * 89) % 256;
    g.fillStyle = i % 3 === 0 ? lo : hi;
    g.beginPath(); g.ellipse(x, y, 22, 12, (i * 0.7) % Math.PI, 0, 7); g.fill();
    g.strokeStyle = 'rgba(12,24,10,0.35)'; g.lineWidth = 2; g.stroke();
  }
  return tex(c, 2, 2);
}

function sailCanvasTex() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#ece0c4'; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(130,104,76,0.32)'; g.lineWidth = 4;
  for (let x = 32; x < 256; x += 48) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); }
  for (let y = 42; y < 256; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  return tex(c, 1, 1);
}

function ironBarsTex() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#536c98'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#181c26';
  for (let x = 16; x < 256; x += 44) g.fillRect(x, 0, 14, 256);
  for (let y = 40; y < 256; y += 90) g.fillRect(0, y, 256, 12);
  g.strokeStyle = '#9bb8ea'; g.lineWidth = 6; g.strokeRect(4, 4, 248, 248);
  return tex(c, 1, 1);
}

function shelfWallTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#2c262a'; g.fillRect(0, 0, 512, 512);
  for (let y = 24; y < 512; y += 26) { g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(0, y, 512, 3); }
  const cols = ['#8c3228', '#34685e', '#c68d38', '#425684', '#7a4f2c'];
  for (const sy of [110, 230, 350]) {
    g.fillStyle = '#58341c'; g.fillRect(30, sy, 452, 16);
    for (let x = 44; x < 460; x += 28) {
      const h = 42 + ((x * 7 + sy) % 34);
      g.fillStyle = cols[(x + sy) % cols.length];
      g.fillRect(x, sy - h, 22, h);
      g.strokeStyle = '#161214'; g.lineWidth = 2; g.strokeRect(x, sy - h, 22, h);
    }
  }
  return tex(c, 2, 1);
}

function poyaisFlagTex() {
  const c = cv(256, 160), g = c.getContext('2d')!;
  g.fillStyle = '#f4edd8'; g.fillRect(0, 0, 256, 160);
  g.fillStyle = '#216e3a';
  g.fillRect(104, 0, 48, 160); g.fillRect(0, 56, 256, 48);
  g.strokeStyle = '#c89b3c'; g.lineWidth = 8; g.strokeRect(4, 4, 248, 152);
  return tex(c, 1, 1);
}

function poyaisMapTex(french = false) {
  const c = cv(512, 384), g = c.getContext('2d')!;
  g.fillStyle = '#efe2c0'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = '#7bbad2'; g.fillRect(28, 86, 456, 264);
  g.fillStyle = '#6ba04c';
  g.beginPath(); g.ellipse(260, 218, 165, 95, -0.1, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#334d22'; g.lineWidth = 5; g.stroke();
  g.strokeStyle = '#e5b93b'; g.lineWidth = 7;
  g.beginPath(); g.moveTo(150, 200); g.quadraticCurveTo(250, 175, 360, 235); g.stroke();
  g.fillStyle = '#b82c24'; g.beginPath(); g.arc(285, 225, 12, 0, 7); g.fill();
  g.fillStyle = '#1e2636'; g.textAlign = 'center';
  g.font = '900 40px Georgia, serif'; g.fillText(french ? 'ROYAUME DE POYAIS' : 'LAND OF POYAIS', 256, 48);
  g.font = '900 24px Impact, sans-serif'; g.fillStyle = '#a82c22';
  g.fillText(french ? 'OR • PORTS • OPERA' : 'PORTS • OPERA • GOLD', 256, 368);
  g.strokeStyle = '#755024'; g.lineWidth = 10; g.strokeRect(6, 6, 500, 372);
  return tex(c, 1, 1);
}

function bankSignTex(top: string, sub: string, bg: string, fg: string) {
  const c = cv(512, 220), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 512, 220);
  g.strokeStyle = '#c89738'; g.lineWidth = 12; g.strokeRect(8, 8, 496, 204);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 54px Georgia, serif'; g.fillText(top, 256, 82);
  g.font = '900 36px Impact, sans-serif'; g.fillStyle = '#b82e24'; g.fillText(sub, 256, 152);
  return tex(c, 1, 1);
}

function dollarNoteTex() {
  const c = cv(384, 220), g = c.getContext('2d')!;
  g.fillStyle = '#dcedcc'; g.fillRect(0, 0, 384, 220);
  g.strokeStyle = '#255a30'; g.lineWidth = 10; g.strokeRect(10, 10, 364, 200);
  g.fillStyle = '#1d4927'; g.textAlign = 'center';
  g.font = '900 34px Georgia, serif'; g.fillText('BANK OF POYAIS', 192, 62);
  g.font = '900 58px Impact, sans-serif'; g.fillText('10 DOLLARS', 192, 134);
  g.font = '700 22px Georgia, serif'; g.fillText('PRINCE GREGOR CAZIQUE', 192, 184);
  return tex(c, 1, 1);
}

function salonWallpaperTex() {
  const c = cv(512, 512), g = c.getContext('2d')!;
  g.fillStyle = '#3c4d66'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#c89b44'; g.lineWidth = 5;
  for (const x of [36, 196, 356]) {
    g.fillStyle = '#2e3c52'; g.fillRect(x, 42, 120, 260);
    g.strokeRect(x, 42, 120, 260); g.strokeRect(x + 12, 54, 96, 236);
    g.strokeRect(x, 340, 120, 128);
  }
  return tex(c, 3, 1);
}

function skyDomeTex(stops: [number, string][], cloudCol: string, shadeCol: string) {
  const c = cv(512, 512), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512);
  for (const [k, s] of stops) gr.addColorStop(k, s);
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 6; i++) {
    const cx = 60 + i * 78, cy = 190 + (i % 2) * 55;
    g.fillStyle = shadeCol; g.beginPath(); g.ellipse(cx + 8, cy + 12, 68, 22, 0, 0, 7); g.fill();
    g.fillStyle = cloudCol; g.beginPath(); g.ellipse(cx, cy, 72, 24, 0, 0, 7); g.fill();
  }
  return tex(c, 1, 1);
}

function beamTex() {
  const c = cv(128, 256), g = c.getContext('2d')!;
  const v = g.createLinearGradient(0, 0, 0, 256);
  v.addColorStop(0, 'rgba(255,244,205,0.65)');
  v.addColorStop(0.55, 'rgba(255,232,175,0.28)');
  v.addColorStop(1, 'rgba(255,220,160,0)');
  g.fillStyle = v; g.fillRect(0, 0, 128, 256);
  g.globalCompositeOperation = 'destination-in';
  const h = g.createLinearGradient(0, 0, 128, 0);
  h.addColorStop(0, 'rgba(0,0,0,0)'); h.addColorStop(0.28, 'rgba(0,0,0,1)');
  h.addColorStop(0.72, 'rgba(0,0,0,1)'); h.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = h; g.fillRect(0, 0, 128, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function usePoyaisMats() {
  return useMemo(() => {
    const bt = beamTex();
    return {
      cobble: lookToon({map: cobbleTex()}),
      brick: lookToon({map: brickFacadeTex()}),
      stoneLight: lookToon({map: ashlarStoneTex('#adb4bf', '#bbc2cd', '#9aa2ae')}),
      stoneDark: lookToon({map: ashlarStoneTex('#586070', '#677082', '#4c5464')}),
      stoneMid: lookToon({map: ashlarStoneTex('#8f95a0', '#9ea4b0', '#7e8490')}),
      slateRoof: lookToon({map: slateShingleTex()}),
      iron: lookToon({color: '#20242c'}, 1.0),
      ironBars: lookToon({map: ironBarsTex()}, 0.8),
      gold: lookToon({color: '#efbd3c', emissive: '#3e2704'}, 1.3),
      glow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.45, 1.16, 0.72)}),
      glowBlue: new THREE.MeshBasicMaterial({color: new THREE.Color(0.68, 0.92, 1.35)}),
      wood: lookToon({map: plankWoodTex('#6e4226', '#7b4c2d', '#5d361d', 3, 3)}),
      woodDark: lookToon({map: plankWoodTex('#3e2518', '#4a2c1d', '#341e13', 2, 2)}),
      mahogany: lookToon({map: plankWoodTex('#502418', '#5e2c1e', '#431d13', 2, 2)}, 0.4),
      sailCream: lookToon({map: sailCanvasTex()}),
      waterHarbor: lookToon({map: waterTex('#204864', '#4a7fa4', '#16354c', 4, 3)}, 0.5),
      waterLagoon: lookToon({map: waterTex('#2a8aa6', '#6ccae0', '#1d6c86', 4, 3)}, 0.6),
      swampWater: lookToon({map: waterTex('#344526', '#566c3c', '#25321a', 3, 3)}, 0.4),
      sandGold: lookToon({map: groundSoilTex('#d8b674', '#e8ca8e', '#c09b5c', undefined)}),
      sandMud: lookToon({map: groundSoilTex('#5d513b', '#443a29', '#706247', 'rgba(26,20,12,0.45)')}),
      leafBright: lookToon({map: foliageTex('#2e7c38', '#4aa248', '#1d5a24')}),
      leafJungle: lookToon({map: foliageTex('#1c4420', '#2e642d', '#112a14')}),
      trunk: lookToon({map: plankWoodTex('#4e3622', '#5b4028', '#402c1a', 1, 3)}),
      velvetRed: lookToon({color: '#8f1f24'}),
      marble: lookToon({map: marbleFluteTex()}),
      crimson: lookToon({color: '#8c2422'}),
      cashGreen: lookToon({color: '#347440'}),
      shelfWall: lookToon({map: shelfWallTex()}),
      bankSign: lookToon({map: bankSignTex('LONDON EXCHANGE', 'EST. 1821', '#eee4cb', '#1c2434')}),
      sharesSign: lookToon({map: bankSignTex('POYAIS SHARES', 'FOR SALE TODAY!', '#efe3c8', '#1c2434'), side: THREE.DoubleSide}),
      houseSign: lookToon({map: bankSignTex('HOUSE & SHOP', 'SOLD FOR POYAIS!', '#efe3c8', '#1c2434'), side: THREE.DoubleSide}),
      parisShares: lookToon({map: bankSignTex('POYAIS SHARES', 'PARIS EDITION!', '#efe3c8', '#1c2434'), side: THREE.DoubleSide}),
      poyaisFlag: lookToon({map: poyaisFlagTex(), side: THREE.DoubleSide}),
      poyaisMap: lookToon({map: poyaisMapTex(false), side: THREE.DoubleSide}),
      parisMap: lookToon({map: poyaisMapTex(true), side: THREE.DoubleSide}),
      poyaisDollar: lookToon({map: dollarNoteTex(), side: THREE.DoubleSide}),
      salonWall: lookToon({map: salonWallpaperTex()}),
      parquet: lookToon({map: parquetTex()}),
      carpetBlue: lookToon({map: persianRugTex()}),
      mosquito: lookToon({color: '#1b161c'}),
      mosqEye: new THREE.MeshBasicMaterial({color: '#e83c2e'}),
      wing: new THREE.MeshBasicMaterial({color: '#9db4cc', transparent: true, opacity: 0.56, side: THREE.DoubleSide}),
      guidebook: lookToon({color: '#822020'}),
      skyDay: new THREE.MeshBasicMaterial({map: skyDomeTex(LOOK_SKY.day.stops, LOOK_SKY.day.cloud, LOOK_SKY.day.cloudShade)}),
      skyGold: new THREE.MeshBasicMaterial({map: skyDomeTex(LOOK_SKY.golden.stops, LOOK_SKY.golden.cloud, LOOK_SKY.golden.cloudShade)}),
      beamWarm: new THREE.MeshBasicMaterial({map: bt, color: '#ffd994', transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false}),
      beamCool: new THREE.MeshBasicMaterial({map: bt, color: '#7ea8ff', transparent: true, opacity: 0.24, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false}),
    };
  }, []);
}

export type PoyaisMats = ReturnType<typeof usePoyaisMats>;
type V3 = [number, number, number];

export const LightBeam3D: React.FC<{mat: THREE.Material; p: V3; rot?: V3; size?: [number, number]}> = ({
  mat, p, rot = [0, 0, -0.32], size = [2.6, 7.2],
}) => (
  <mesh position={p} rotation={rot} material={mat} layers={NOINK}>
    <planeGeometry args={size} />
  </mesh>
);

export const WorldSky: React.FC<{m: PoyaisMats; tod: Tod; shot: string}> = ({m, tod, shot}) => {
  const isCoast = shot === 'paradise' || shot === 'anchor' || shot === 'jungle';
  return (
    <group>
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={NOINK}>
        <planeGeometry args={[240, 240]} />
        <meshBasicMaterial color={isCoast ? '#1e4e66' : '#3a414c'} />
      </mesh>
      <mesh position={[0, 14, -52]} material={tod === 'golden' ? m.skyGold : m.skyDay} layers={NOINK}>
        <boxGeometry args={[240, 36, 2]} />
      </mesh>
    </group>
  );
};

// Zone A1: 1821 Regency London Exchange & Brick Row Houses (x = -15..15)
export const London1821_3D: React.FC<{m: PoyaisMats}> = ({m}) => (
  <group>
    <mesh position={[0, 0, 6.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.cobble}>
      <planeGeometry args={[28, 36]} />
    </mesh>
    {/* Grand London Exchange */}
    <mesh position={[0, 4.1, -3.0]} castShadow receiveShadow material={m.stoneLight}><boxGeometry args={[11.6, 8.2, 1.0]} /></mesh>
    <mesh position={[0, 8.7, -2.5]} castShadow material={m.stoneMid}><coneGeometry args={[6.4, 2.0, 4]} /></mesh>
    <mesh position={[0, 5.4, -2.44]} material={m.bankSign}><planeGeometry args={[5.8, 1.6]} /></mesh>
    {[-4.2, -1.4, 1.4, 4.2].map((cx, i) => (
      <group key={'bcol' + i} position={[cx, 0, -0.4]}>
        <mesh position={[0, 2.6, 0]} castShadow material={m.marble}><cylinderGeometry args={[0.36, 0.42, 5.2, 14]} /></mesh>
        <mesh position={[0, 5.25, 0]} material={m.gold}><boxGeometry args={[1.0, 0.3, 1.0]} /></mesh>
      </group>
    ))}
    {/* Brick Georgian Row Houses + Hanging Shop Signs + Wall Flyers */}
    {[-10.6, 10.6].map((bx, i) => (
      <group key={'lrow' + i}>
        <mesh position={[bx, 3.8, 5.2]} castShadow receiveShadow material={m.brick}><boxGeometry args={[8.8, 7.6, 14.5]} /></mesh>
        <mesh position={[bx, 8.2, 5.2]} material={m.slateRoof}><boxGeometry args={[8.2, 1.3, 14.2]} /></mesh>
        <mesh position={[bx < 0 ? -5.85 : 5.85, 2.55, 6.2]} rotation={[0, 0, bx < 0 ? -0.25 : 0.25]} castShadow material={m.velvetRed}>
          <boxGeometry args={[1.2, 0.16, 5.2]} />
        </mesh>
        <mesh position={[bx < 0 ? -6.16 : 6.16, 1.5, 5.2]} rotation={[0, bx < 0 ? Math.PI / 2 : -Math.PI / 2, 0]} material={m.sharesSign}>
          <planeGeometry args={[1.4, 0.72]} />
        </mesh>
      </group>
    ))}
    {/* London Gaslights + Diagonal Warm Sunlight Shaft */}
    {[[-5.2, 4.2], [5.2, 4.2], [-5.2, 9.6], [5.2, 9.6]].map(([lx, lz], i) => (
      <group key={'lgas' + i} position={[lx, 0, lz]}>
        <mesh position={[0, 1.45, 0]} castShadow material={m.iron}><cylinderGeometry args={[0.06, 0.13, 2.9, 10]} /></mesh>
        <mesh position={[0, 3.05, 0]} material={m.glow}><sphereGeometry args={[0.2, 12, 12]} /></mesh>
      </group>
    ))}
    <LightBeam3D mat={m.beamWarm} p={[-1.4, 3.4, 3.8]} rot={[0, 0.2, -0.35]} size={[2.8, 7.5]} />
    {[-12, -5, 5, 12].map((sx, i) => (
      <mesh key={'lsky' + i} position={[sx, 3.2, -24 - (i % 2) * 3]} material={m.brick}><boxGeometry args={[6.5, 6.4 + (i % 2) * 1.4, 3.2]} /></mesh>
    ))}
    <mesh position={[0, 2.5, 30.0]} material={m.stoneMid}><boxGeometry args={[40, 5.0, 3.0]} /></mesh>
  </group>
);

// Zone A2: Enclosed Print Shop Cutaway at x = -62 (`forged`)
export const PrintWorkshop3D: React.FC<{m: PoyaisMats; lf: number}> = ({m, lf}) => (
  <group>
    <mesh position={[-62, 0.01, 5.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.woodDark}><planeGeometry args={[16, 18]} /></mesh>
    <mesh position={[-62, 4.6, 0.4]} receiveShadow material={m.shelfWall}><boxGeometry args={[16, 9.2, 0.4]} /></mesh>
    <mesh position={[-69.8, 4.6, 5.5]} receiveShadow material={m.stoneDark}><boxGeometry args={[0.4, 9.2, 16]} /></mesh>
    <mesh position={[-54.2, 4.6, 5.5]} receiveShadow material={m.stoneDark}><boxGeometry args={[0.4, 9.2, 16]} /></mesh>
    <mesh position={[-62, 9.2, 5.5]} material={m.woodDark}><boxGeometry args={[16, 0.3, 16]} /></mesh>
    {/* Leaded Atelier Skylight on Left + Diagonal Sunbeam onto Drafting Desk */}
    <mesh position={[-69.45, 3.6, 4.2]} rotation={[0, Math.PI / 2, 0]} material={m.ironBars}><planeGeometry args={[2.6, 3.6]} /></mesh>
    <LightBeam3D mat={m.beamWarm} p={[-61.4, 3.4, 5.6]} rot={[0, 0, -0.34]} size={[3.2, 7.6]} />
    {/* Hand-Cranked Printing Press beside desk */}
    <group position={[-60.2, 0, 4.5]}>
      <mesh position={[0, 0.55, 0]} castShadow material={m.iron}><boxGeometry args={[1.1, 1.1, 0.85]} /></mesh>
      <mesh position={[0, 1.25, 0]} rotation={[0, 0, Math.PI / 2]} castShadow material={m.wood}><cylinderGeometry args={[0.18, 0.18, 1.2, 12]} /></mesh>
      <mesh position={[0.68, 1.25, 0]} rotation={[0, 0, lf * 0.18]} material={m.gold}><torusGeometry args={[0.35, 0.045, 8, 18]} /></mesh>
    </group>
    {/* Hanging Dried Emerald Poyais Dollar Line */}
    <mesh position={[-62, 2.75, 4.2]} rotation={[0, 0, Math.PI / 2]} material={m.iron}><cylinderGeometry args={[0.012, 0.012, 5.6, 6]} /></mesh>
    {[-63.8, -62.9, -62.0, -61.1].map((bx, i) => (
      <mesh key={'hang' + i} position={[bx, 2.56, 4.2]} rotation={[0.06 * Math.sin(lf * 0.1 + i), 0, 0.04 * (i % 2 ? 1 : -1)]} material={m.poyaisDollar}>
        <planeGeometry args={[0.42, 0.25]} />
      </mesh>
    ))}
  </group>
);

// Zone A3: Enclosed Bank of Exchange Vault Cutaway at x = 88 (`bankers`)
export const BankVault3D: React.FC<{m: PoyaisMats}> = ({m}) => (
  <group>
    <mesh position={[88, 0.01, 5.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.cobble}><planeGeometry args={[18, 18]} /></mesh>
    <mesh position={[88, 4.8, 0.6]} receiveShadow material={m.stoneDark}><boxGeometry args={[18, 9.6, 0.4]} /></mesh>
    <mesh position={[79.2, 4.8, 5.5]} receiveShadow material={m.stoneDark}><boxGeometry args={[0.4, 9.6, 16]} /></mesh>
    <mesh position={[96.8, 4.8, 5.5]} receiveShadow material={m.stoneDark}><boxGeometry args={[0.4, 9.6, 16]} /></mesh>
    <mesh position={[88, 9.5, 5.5]} material={m.stoneDark}><boxGeometry args={[18, 0.3, 16]} /></mesh>
    {/* Tall Vault Iron Grill Window + Steel Vault Gate + Light Shafts */}
    <mesh position={[84.8, 3.6, 0.92]} material={m.ironBars}><planeGeometry args={[2.2, 3.8]} /></mesh>
    <mesh position={[91.4, 3.6, 0.92]} material={m.ironBars}><planeGeometry args={[2.2, 3.8]} /></mesh>
    <LightBeam3D mat={m.beamCool} p={[85.6, 3.1, 3.4]} rot={[0.1, 0, -0.25]} size={[2.2, 6.8]} />
    <LightBeam3D mat={m.beamWarm} p={[88.4, 3.2, 5.6]} rot={[0, 0, 0.16]} size={[2.5, 6.4]} />
    {/* Vault Arch Pillars */}
    {[84.5, 91.5].map((vx, i) => (
      <mesh key={'vp' + i} position={[vx, 3.2, 2.2]} castShadow material={m.stoneMid}><cylinderGeometry args={[0.35, 0.4, 6.4, 12]} /></mesh>
    ))}
  </group>
);

// Zone B: London Wharf & Tall Sailing Frigate H.M.S. Kennersley Castle at x = -34 (`board`)
export const LondonDocksAndShip3D: React.FC<{m: PoyaisMats; sway: number}> = ({m, sway}) => (
  <group>
    <mesh position={[-34, 0.02, 8.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.wood}><planeGeometry args={[18, 9.5]} /></mesh>
    <mesh position={[-34, -0.04, 1.0]} rotation={[-Math.PI / 2, 0, 0]} material={m.waterHarbor}><planeGeometry args={[26, 9.5]} /></mesh>
    <mesh position={[-33, 3.6, -3.0]} receiveShadow material={m.brick}><boxGeometry args={[17, 7.2, 2.8]} /></mesh>
    {[-37.5, -34.2, -30.5].map((bx, i) => (
      <mesh key={'bol' + i} position={[bx, 0.35, 4.4]} castShadow material={m.woodDark}><cylinderGeometry args={[0.16, 0.2, 0.7, 10]} /></mesh>
    ))}
    {/* Foreground Dock Crate Stack + Pier Lantern */}
    <group position={[-30.2, 0, 8.1]}>
      <mesh position={[0, 0.34, 0]} castShadow material={m.wood}><boxGeometry args={[0.7, 0.68, 0.7]} /></mesh>
      <mesh position={[0.15, 0.85, -0.1]} castShadow material={m.woodDark}><boxGeometry args={[0.45, 0.38, 0.45]} /></mesh>
    </group>
    {/* Frigate */}
    <group position={[-34, -0.35, 1.8]} rotation={[0, 0, Math.sin(sway) * 0.024]}>
      <mesh position={[0, 0.9, 0]} castShadow material={m.woodDark}><boxGeometry args={[7.4, 1.6, 2.1]} /></mesh>
      <mesh position={[3.8, 1.15, 0]} rotation={[0, 0, -0.45]} material={m.woodDark}><boxGeometry args={[1.6, 1.1, 1.4]} /></mesh>
      <mesh position={[0, 1.75, 0]} material={m.gold}><boxGeometry args={[7.6, 0.15, 2.25]} /></mesh>
      {[-1.5, 1.5].map((mx, i) => (
        <group key={'mast' + i} position={[mx, 1.8, 0]}>
          <mesh position={[0, 3.6, 0]} castShadow material={m.wood}><cylinderGeometry args={[0.1, 0.15, 7.2, 10]} /></mesh>
          {[2.2, 4.6].map((sy, j) => (
            <group key={'sail' + j} position={[0, sy, 0.25]}>
              <mesh material={m.woodDark}><boxGeometry args={[2.3 - j * 0.4, 0.08, 0.08]} /></mesh>
              <mesh position={[0, -0.85, 0.12]} rotation={[0.14, 0, 0]} castShadow material={m.sailCream}>
                <boxGeometry args={[2.1 - j * 0.4, 1.65, 0.12]} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
      <mesh position={[-1.0, 8.6, 0]} material={m.poyaisFlag}><planeGeometry args={[1.45, 0.9]} /></mesh>
    </group>
    <mesh position={[-32.5, 0.45, 4.1]} rotation={[-0.22, 0.2, 0]} castShadow material={m.wood}><boxGeometry args={[0.95, 0.1, 3.0]} /></mesh>
  </group>
);

// Zone C: Tropical Poyais Coast at x = 34 (`paradise` mirage vs `anchor`/`jungle` swamp)
export const PoyaisCoast3D: React.FC<{m: PoyaisMats; mode: 'paradise' | 'anchor' | 'jungle'; lf: number}> = ({m, mode, lf}) => {
  const isMirage = mode === 'paradise';
  return (
    <group>
      <mesh position={[34, 0.01, 7.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={isMirage ? m.sandGold : m.sandMud}>
        <planeGeometry args={[24, 18]} />
      </mesh>
      <mesh position={[34, 0.015, 0.5]} rotation={[-Math.PI / 2, 0, 0]} material={isMirage ? m.waterLagoon : m.swampWater}>
        <planeGeometry args={[26, 7.5]} />
      </mesh>
      <mesh position={[23.2, 4.2, -3.5]} castShadow material={m.leafJungle}><dodecahedronGeometry args={[6.2, 1]} /></mesh>
      <mesh position={[24.0, 2.2, 2.0]} material={m.sandMud}><dodecahedronGeometry args={[4.2, 1]} /></mesh>

      {isMirage ? (
        <group>
          <group position={[34, 0, -2.6]}>
            <mesh position={[0, 3.0, 0]} castShadow material={m.marble}><boxGeometry args={[9.0, 6.0, 2.2]} /></mesh>
            <mesh position={[0, 6.8, 0]} material={m.gold}><sphereGeometry args={[2.5, 16, 12]} /></mesh>
            {[-3.2, -1.1, 1.1, 3.2].map((cx, i) => (
              <mesh key={'mcol' + i} position={[cx, 2.5, 1.3]} castShadow material={m.marble}><cylinderGeometry args={[0.28, 0.34, 5.0, 12]} /></mesh>
            ))}
            <mesh position={[0, 1.8, 1.12]} material={m.velvetRed}><boxGeometry args={[2.0, 3.2, 0.2]} /></mesh>
          </group>
          {[[31.5, 5.8], [36.4, 5.8]].map(([gx, gz], i) => (
            <group key={'tgold' + i} position={[gx, 0, gz]}>
              <mesh position={[0, 0.35, 0]} castShadow material={m.gold}><dodecahedronGeometry args={[0.55, 0]} /></mesh>
              <mesh position={[0.45, 0.25, 0.2]} material={m.gold}><dodecahedronGeometry args={[0.38, 0]} /></mesh>
            </group>
          ))}
          {[28.5, 39.5].map((px, i) => (
            <group key={'palm' + i} position={[px, 0, -1.4]}>
              <mesh position={[0, 2.8, 0]} rotation={[0, 0, i === 0 ? -0.14 : 0.14]} material={m.trunk}><cylinderGeometry args={[0.18, 0.28, 5.6, 10]} /></mesh>
              {[0, 1, 2, 3, 4].map((k) => (
                <mesh key={k} position={[Math.cos(k * 1.25) * 0.9, 5.4, Math.sin(k * 1.25) * 0.9]} rotation={[0.4, k * 1.25, 0]} material={m.leafBright}>
                  <boxGeometry args={[0.45, 0.08, 1.9]} />
                </mesh>
              ))}
            </group>
          ))}
          <LightBeam3D mat={m.beamWarm} p={[34, 3.6, 2.8]} rot={[0, 0, -0.25]} size={[3.6, 7.6]} />
        </group>
      ) : (
        <group>
          {mode === 'anchor' && (
            <group position={[29.8, 0.14, 4.8]} rotation={[0, 0.42, 0]}>
              <mesh position={[0, 0.4, 0]} castShadow material={m.woodDark}><boxGeometry args={[2.6, 0.65, 1.3]} /></mesh>
              <mesh position={[0, 1.75, -0.25]} material={m.wood}><cylinderGeometry args={[0.06, 0.08, 3.2, 8]} /></mesh>
              <mesh position={[0.2, 2.55, -0.25]} material={m.poyaisFlag}><planeGeometry args={[1.0, 0.62]} /></mesh>
            </group>
          )}
          {[28.0, 30.2, 32.5, 34.8, 37.0, 39.4].map((tx, i) => (
            <group key={'swtree' + i} position={[tx, 0, -2.5 - (i % 2) * 1.4]}>
              <mesh position={[0, 2.2 + (i % 3) * 0.3, 0]} rotation={[0.08 * (i % 2 === 0 ? 1 : -1), 0, 0.12 * Math.sin(i)]} castShadow material={m.woodDark}>
                <cylinderGeometry args={[0.2, 0.38, 4.4 + (i % 3) * 0.5, 8]} />
              </mesh>
              <mesh position={[0, 4.2 + (i % 2) * 0.4, 0]} scale={[1.15, 0.72, 1.0]} castShadow material={i % 2 === 0 ? m.leafJungle : m.leafBright}>
                <dodecahedronGeometry args={[1.65, 1]} />
              </mesh>
              <mesh position={[0.55, 3.5, 0.4]} scale={[0.85, 0.65, 0.85]} material={m.leafJungle}><dodecahedronGeometry args={[1.25, 1]} /></mesh>
              <mesh position={[-0.4, 2.7, 0.7]} material={m.leafJungle}><cylinderGeometry args={[0.028, 0.028, 2.5, 5]} /></mesh>
            </group>
          ))}
          {[[31.4, 8.8], [36.2, 8.6]].map(([px, pz], i) => (
            <mesh key={'pud' + i} position={[px, 0.025, pz]} rotation={[-Math.PI / 2, 0, 0]} material={m.swampWater}><circleGeometry args={[1.15, 14]} /></mesh>
          ))}
          {/* Foreground Swamp Vines + Dusty Forest Rays in `jungle` */}
          {mode === 'jungle' && (
            <>
              <LightBeam3D mat={m.beamCool} p={[32.8, 3.4, 4.0]} rot={[0, 0, 0.24]} size={[1.8, 6.8]} />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
                const ang = lf * 0.16 + k * 0.85;
                const mx = 31.5 + (k % 4) * 0.88 + Math.cos(ang) * 0.42;
                const my = 1.48 + (k % 3) * 0.22 + Math.sin(ang * 2.4) * 0.14;
                const mz = 6.52 + Math.sin(ang) * 0.3;
                const flap = Math.sin(lf * 1.8 + k) * 0.68;
                return (
                  <group key={'mosq' + k} position={[mx, my, mz]} rotation={[0, -ang, 0]}>
                    <mesh material={m.mosquito}><capsuleGeometry args={[0.036, 0.12, 4, 8]} /></mesh>
                    <mesh position={[-0.04, 0.02, 0.02]} material={m.mosqEye}><sphereGeometry args={[0.014, 6, 6]} /></mesh>
                    <mesh position={[0.11, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={m.iron}><coneGeometry args={[0.016, 0.15, 6]} /></mesh>
                    <mesh position={[0, 0.045, 0.09]} rotation={[flap, 0, 0]} material={m.wing}><planeGeometry args={[0.08, 0.18]} /></mesh>
                    <mesh position={[0, 0.045, -0.09]} rotation={[-flap, 0, 0]} material={m.wing}><planeGeometry args={[0.08, 0.18]} /></mesh>
                  </group>
                );
              })}
            </>
          )}
        </group>
      )}
    </group>
  );
};

// Zone D: Enclosed 1823 Paris Luxury Parlor at x = 64 (`escape` & `again`)
export const ParisParlor3D: React.FC<{m: PoyaisMats}> = ({m}) => (
  <group>
    <mesh position={[64, 0.01, 16.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.parquet}><planeGeometry args={[28.5, 32.5]} /></mesh>
    <mesh position={[64, 0.025, 6.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.carpetBlue}><planeGeometry args={[9.4, 7.6]} /></mesh>
    <mesh position={[64, 5.1, 0.65]} receiveShadow material={m.salonWall}><boxGeometry args={[28.5, 10.2, 0.4]} /></mesh>
    <mesh position={[64, 5.1, 32.75]} receiveShadow material={m.salonWall}><boxGeometry args={[28.5, 10.2, 0.4]} /></mesh>
    <mesh position={[49.95, 5.1, 16.7]} receiveShadow material={m.salonWall}><boxGeometry args={[0.4, 10.2, 32.5]} /></mesh>
    <mesh position={[78.05, 5.1, 16.7]} receiveShadow material={m.salonWall}><boxGeometry args={[0.4, 10.2, 32.5]} /></mesh>
    <mesh position={[64, 10.05, 16.7]} material={m.stoneDark}><boxGeometry args={[28.6, 0.3, 32.6]} /></mesh>
    {[60.6, 64.0, 67.4].map((wx, i) => (
      <group key={'pwin' + i} position={[wx, 3.2, 0.92]}>
        <mesh material={m.glowBlue}><boxGeometry args={[1.6, 4.2, 0.08]} /></mesh>
        <mesh position={[-0.9, 0, 0.08]} material={m.crimson}><boxGeometry args={[0.32, 4.4, 0.14]} /></mesh>
        <mesh position={[0.9, 0, 0.08]} material={m.crimson}><boxGeometry args={[0.32, 4.4, 0.14]} /></mesh>
      </group>
    ))}
    <LightBeam3D mat={m.beamCool} p={[60.8, 3.2, 3.8]} rot={[0, 0, -0.3]} size={[2.2, 6.8]} />
    <LightBeam3D mat={m.beamWarm} p={[64, 3.1, 5.8]} rot={[0, 0, 0]} size={[2.8, 5.4]} />
    <group position={[64, 5.4, 5.8]}>
      <mesh position={[0, 1.6, 0]} material={m.gold}><cylinderGeometry args={[0.04, 0.04, 3.2, 8]} /></mesh>
      <mesh material={m.gold}><torusGeometry args={[0.8, 0.06, 8, 22]} /></mesh>
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const a = (k / 6) * Math.PI * 2;
        return <mesh key={'pbulb' + k} position={[Math.cos(a) * 0.8, 0.16, Math.sin(a) * 0.8]} material={m.glow}><sphereGeometry args={[0.09, 10, 10]} /></mesh>;
      })}
    </group>
    <group position={[64, 0, 5.8]}>
      <mesh position={[0, 0.81, 0]} castShadow material={m.mahogany}><boxGeometry args={[1.6, 0.08, 0.9]} /></mesh>
      <mesh position={[0, 0.85, 0]} material={m.gold}><boxGeometry args={[1.64, 0.02, 0.94]} /></mesh>
      {[[-0.65, -0.32], [0.65, -0.32], [-0.65, 0.32], [0.65, 0.32]].map(([lx, lz], i) => (
        <mesh key={'ptl' + i} position={[lx, 0.4, lz]} material={m.mahogany}><boxGeometry args={[0.12, 0.78, 0.12]} /></mesh>
      ))}
    </group>
  </group>
);

export const EaselBanner3D: React.FC<{m: PoyaisMats; p: V3; ry?: number; texKind: 'london' | 'house' | 'paris'; scale?: number}> = ({
  m, p, ry = 0, texKind, scale = 1,
}) => (
  <group position={p} rotation={[0, ry, 0]} scale={scale}>
    <mesh position={[0, 0.5, 0]} castShadow material={m.woodDark}><cylinderGeometry args={[0.04, 0.045, 1.0, 8]} /></mesh>
    <mesh position={[0, 1.02, 0]} castShadow material={texKind === 'paris' ? m.parisShares : texKind === 'house' ? m.houseSign : m.sharesSign}>
      <boxGeometry args={[1.05, 0.56, 0.06]} />
    </mesh>
  </group>
);

export const LondonPrintBench3D: React.FC<{m: PoyaisMats; p: V3; dollars: number; mapFrench?: boolean}> = ({m, p, dollars, mapFrench = false}) => (
  <group position={p}>
    <mesh position={[0, 0.8, 0]} castShadow material={m.mahogany}><boxGeometry args={[1.7, 0.08, 0.8]} /></mesh>
    {[[-0.7, -0.3], [0.7, -0.3], [-0.7, 0.3], [0.7, 0.3]].map(([lx, lz], i) => (
      <mesh key={i} position={[lx, 0.4, lz]} material={m.woodDark}><boxGeometry args={[0.1, 0.78, 0.1]} /></mesh>
    ))}
    <mesh position={[-0.36, 1.18, -0.15]} rotation={[-0.18, 0.12, 0]} material={mapFrench ? m.parisMap : m.poyaisMap}>
      <boxGeometry args={[0.78, 0.58, 0.03]} />
    </mesh>
    <mesh position={[0.2, 0.94, 0.14]} rotation={[0, -0.15, 0]} material={m.guidebook}>
      <boxGeometry args={[0.32, 0.16, 0.42]} />
    </mesh>
    {[0, 1, 2, 3].map((k) => {
      if (dollars <= k * 0.25) return null;
      const t = Math.min(1, (dollars - k * 0.25) / 0.25);
      return (
        <mesh key={'bill' + k} position={[0.58, 0.92 + k * 0.12 * t, 0.05]} rotation={[-0.15, -0.25 + k * 0.12, 0]} material={m.poyaisDollar}>
          <boxGeometry args={[0.42, 0.24, 0.015]} />
        </mesh>
      );
    })}
  </group>
);

export const GoldVaultChest3D: React.FC<{m: PoyaisMats; p: V3; fill: number}> = ({m, p, fill}) => (
  <group position={p}>
    <mesh position={[0, 0.35, 0]} castShadow material={m.mahogany}><boxGeometry args={[1.8, 0.7, 0.9]} /></mesh>
    <mesh position={[0, 0.92, 0]} material={m.woodDark}><boxGeometry args={[0.92, 0.44, 0.62]} /></mesh>
    <mesh position={[0, 1.16, -0.28]} rotation={[-1.2, 0, 0]} material={m.gold}><boxGeometry args={[0.92, 0.08, 0.62]} /></mesh>
    {[-0.26, 0, 0.26].map((cx, i) => (
      <mesh key={i} position={[cx, 1.16 + fill * 0.18, 0]} material={m.gold}>
        <cylinderGeometry args={[0.14, 0.14, 0.18 + fill * 0.32, 12]} />
      </mesh>
    ))}
    {/* Stacked Gold Bullion Bars beside Chest */}
    {[-0.65, 0.65].map((bx, i) => (
      <mesh key={'bar' + i} position={[bx, 0.78, 0.12]} rotation={[0, i ? -0.2 : 0.2, 0]} material={m.gold}>
        <boxGeometry args={[0.32, 0.14, 0.18]} />
      </mesh>
    ))}
  </group>
);

export const FamilyCrates3D: React.FC<{m: PoyaisMats; p: V3}> = ({m, p}) => (
  <group position={p}>
    <mesh position={[-0.3, 0.34, 0]} castShadow material={m.wood}><boxGeometry args={[0.72, 0.68, 0.6]} /></mesh>
    <mesh position={[0.35, 0.24, 0.1]} castShadow material={m.woodDark}><boxGeometry args={[0.56, 0.48, 0.46]} /></mesh>
    <mesh position={[-0.25, 0.78, 0]} material={m.guidebook}><boxGeometry args={[0.45, 0.22, 0.35]} /></mesh>
  </group>
);
