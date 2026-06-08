import React from 'react';
import { FruitKind } from '../types';

interface FruitVisual {
  kind: FruitKind;
  name: string;
  freshSvg: React.ReactNode;
  rottenSvg: React.ReactNode;
}

const PX = 4; // each pixel block size

function pixel(x: number, y: number, color: string) {
  return React.createElement('rect', {
    key: `${x}-${y}`,
    x: x * PX,
    y: y * PX,
    width: PX,
    height: PX,
    fill: color,
  });
}

function makeSvg(pixels: React.ReactNode[], w: number, h: number) {
  return React.createElement(
    'svg',
    {
      viewBox: `0 0 ${w * PX} ${h * PX}`,
      width: '100%',
      height: '100%',
      xmlns: 'http://www.w3.org/2000/svg',
      style: { imageRendering: 'pixelated' as const },
    },
    pixels
  );
}

// ==================== APPLE ====================
const appleFreshPixels = () => {
  const px: React.ReactNode[] = [];
  const body = [
    [0,0,0,0,0,1,0,0],
    [0,0,0,0,1,1,0,0],
    [0,0,2,2,2,2,2,0],
    [0,2,2,3,2,2,2,2],
    [0,2,2,3,2,2,2,2],
    [0,2,2,2,2,2,2,2],
    [0,2,2,2,2,2,2,2],
    [0,0,2,2,2,2,2,0],
    [0,0,0,2,2,2,0,0],
  ];
  const colors: Record<number, string> = { 1: '#2d5a1e', 2: '#e53935', 3: '#ef9a9a' };
  body.forEach((row, y) => row.forEach((c, x) => { if (c) px.push(pixel(x, y, colors[c])); }));
  return makeSvg(px, 8, 9);
};

const appleRottenPixels = () => {
  const px: React.ReactNode[] = [];
  const body = [
    [0,0,0,0,0,1,0,0],
    [0,0,0,0,1,1,0,0],
    [0,0,2,2,2,2,2,0],
    [0,2,4,2,2,4,2,2],
    [0,2,2,2,4,2,2,2],
    [0,2,4,2,2,2,4,2],
    [0,2,2,2,4,2,2,2],
    [0,0,2,4,2,2,2,0],
    [0,0,0,2,2,2,0,0],
  ];
  const colors: Record<number, string> = { 1: '#3e2723', 2: '#8d4925', 4: '#4e342e' };
  body.forEach((row, y) => row.forEach((c, x) => { if (c) px.push(pixel(x, y, colors[c])); }));
  return makeSvg(px, 8, 9);
};

// ==================== BANANA ====================
const bananaFreshPixels = () => {
  const px: React.ReactNode[] = [];
  const body = [
    [0,0,0,0,0,0,1,0],
    [0,0,0,0,0,1,0,0],
    [0,0,0,0,2,2,0,0],
    [0,0,0,2,2,3,0,0],
    [0,0,2,2,3,0,0,0],
    [0,2,2,3,0,0,0,0],
    [0,2,2,0,0,0,0,0],
    [0,0,1,0,0,0,0,0],
  ];
  const colors: Record<number, string> = { 1: '#5d4037', 2: '#fdd835', 3: '#fff176' };
  body.forEach((row, y) => row.forEach((c, x) => { if (c) px.push(pixel(x, y, colors[c])); }));
  return makeSvg(px, 8, 8);
};

const bananaRottenPixels = () => {
  const px: React.ReactNode[] = [];
  const body = [
    [0,0,0,0,0,0,1,0],
    [0,0,0,0,0,1,0,0],
    [0,0,0,0,2,2,0,0],
    [0,0,0,2,4,2,0,0],
    [0,0,2,4,2,0,0,0],
    [0,2,2,4,0,0,0,0],
    [0,4,2,0,0,0,0,0],
    [0,0,1,0,0,0,0,0],
  ];
  const colors: Record<number, string> = { 1: '#3e2723', 2: '#a68b00', 4: '#4e342e' };
  body.forEach((row, y) => row.forEach((c, x) => { if (c) px.push(pixel(x, y, colors[c])); }));
  return makeSvg(px, 8, 8);
};

// ==================== MANGO ====================
const mangoFreshPixels = () => {
  const px: React.ReactNode[] = [];
  const body = [
    [0,0,0,0,1,0,0,0],
    [0,0,0,1,1,0,0,0],
    [0,0,2,2,2,2,0,0],
    [0,2,3,2,2,2,2,0],
    [0,2,2,2,2,2,2,0],
    [0,2,2,2,2,2,2,0],
    [0,0,2,2,2,2,0,0],
    [0,0,0,2,2,0,0,0],
  ];
  const colors: Record<number, string> = { 1: '#2e7d32', 2: '#ff9800', 3: '#ffe082' };
  body.forEach((row, y) => row.forEach((c, x) => { if (c) px.push(pixel(x, y, colors[c])); }));
  return makeSvg(px, 8, 8);
};

const mangoRottenPixels = () => {
  const px: React.ReactNode[] = [];
  const body = [
    [0,0,0,0,1,0,0,0],
    [0,0,0,1,1,0,0,0],
    [0,0,2,4,2,2,0,0],
    [0,2,2,2,4,2,2,0],
    [0,4,2,2,2,4,2,0],
    [0,2,2,4,2,2,2,0],
    [0,0,2,2,2,4,0,0],
    [0,0,0,2,2,0,0,0],
  ];
  const colors: Record<number, string> = { 1: '#33691e', 2: '#a05d00', 4: '#4e342e' };
  body.forEach((row, y) => row.forEach((c, x) => { if (c) px.push(pixel(x, y, colors[c])); }));
  return makeSvg(px, 8, 8);
};

// ==================== ORANGE ====================
const orangeFreshPixels = () => {
  const px: React.ReactNode[] = [];
  const body = [
    [0,0,0,1,1,0,0,0],
    [0,0,0,0,1,0,0,0],
    [0,0,2,2,2,2,0,0],
    [0,2,3,2,2,2,2,0],
    [0,2,2,2,2,2,2,0],
    [0,2,2,2,2,2,2,0],
    [0,0,2,2,2,2,0,0],
    [0,0,0,2,2,0,0,0],
  ];
  const colors: Record<number, string> = { 1: '#2e7d32', 2: '#f57c00', 3: '#ffcc80' };
  body.forEach((row, y) => row.forEach((c, x) => { if (c) px.push(pixel(x, y, colors[c])); }));
  return makeSvg(px, 8, 8);
};

const orangeRottenPixels = () => {
  const px: React.ReactNode[] = [];
  const body = [
    [0,0,0,1,1,0,0,0],
    [0,0,0,0,1,0,0,0],
    [0,0,2,4,2,2,0,0],
    [0,2,2,2,4,2,4,0],
    [0,4,2,2,2,2,2,0],
    [0,2,2,4,2,4,2,0],
    [0,0,4,2,2,2,0,0],
    [0,0,0,2,2,0,0,0],
  ];
  const colors: Record<number, string> = { 1: '#33691e', 2: '#a04d00', 4: '#4e342e' };
  body.forEach((row, y) => row.forEach((c, x) => { if (c) px.push(pixel(x, y, colors[c])); }));
  return makeSvg(px, 8, 8);
};

// ==================== PEAR ====================
const pearFreshPixels = () => {
  const px: React.ReactNode[] = [];
  const body = [
    [0,0,0,1,0,0,0,0],
    [0,0,0,1,0,0,0,0],
    [0,0,0,2,2,0,0,0],
    [0,0,2,3,2,2,0,0],
    [0,0,2,2,2,2,0,0],
    [0,2,2,2,2,2,2,0],
    [0,2,2,2,2,2,2,0],
    [0,0,2,2,2,2,0,0],
  ];
  const colors: Record<number, string> = { 1: '#33691e', 2: '#8bc34a', 3: '#c5e1a5' };
  body.forEach((row, y) => row.forEach((c, x) => { if (c) px.push(pixel(x, y, colors[c])); }));
  return makeSvg(px, 8, 8);
};

const pearRottenPixels = () => {
  const px: React.ReactNode[] = [];
  const body = [
    [0,0,0,1,0,0,0,0],
    [0,0,0,1,0,0,0,0],
    [0,0,0,2,2,0,0,0],
    [0,0,2,4,2,4,0,0],
    [0,0,4,2,2,2,0,0],
    [0,2,2,4,2,2,4,0],
    [0,4,2,2,4,2,2,0],
    [0,0,2,2,2,2,0,0],
  ];
  const colors: Record<number, string> = { 1: '#33691e', 2: '#5a7a22', 4: '#3e2723' };
  body.forEach((row, y) => row.forEach((c, x) => { if (c) px.push(pixel(x, y, colors[c])); }));
  return makeSvg(px, 8, 8);
};

// ==================== STRAWBERRY ====================
const strawberryFreshPixels = () => {
  const px: React.ReactNode[] = [];
  const body = [
    [0,0,1,1,1,1,0,0],
    [0,0,0,1,1,0,0,0],
    [0,0,2,2,2,2,0,0],
    [0,2,3,2,3,2,2,0],
    [0,2,2,2,2,3,2,0],
    [0,0,2,3,2,2,0,0],
    [0,0,0,2,2,0,0,0],
    [0,0,0,0,2,0,0,0],
  ];
  const colors: Record<number, string> = { 1: '#2e7d32', 2: '#d32f2f', 3: '#ffeb3b' };
  body.forEach((row, y) => row.forEach((c, x) => { if (c) px.push(pixel(x, y, colors[c])); }));
  return makeSvg(px, 8, 8);
};

const strawberryRottenPixels = () => {
  const px: React.ReactNode[] = [];
  const body = [
    [0,0,1,1,1,1,0,0],
    [0,0,0,1,1,0,0,0],
    [0,0,2,4,2,2,0,0],
    [0,2,2,2,4,2,4,0],
    [0,4,2,2,2,2,2,0],
    [0,0,4,2,2,4,0,0],
    [0,0,0,4,2,0,0,0],
    [0,0,0,0,2,0,0,0],
  ];
  const colors: Record<number, string> = { 1: '#33691e', 2: '#7b1a1a', 4: '#3e2723' };
  body.forEach((row, y) => row.forEach((c, x) => { if (c) px.push(pixel(x, y, colors[c])); }));
  return makeSvg(px, 8, 8);
};

export const FRUITS: FruitVisual[] = [
  { kind: 'apple', name: 'Apple', freshSvg: appleFreshPixels(), rottenSvg: appleRottenPixels() },
  { kind: 'banana', name: 'Banana', freshSvg: bananaFreshPixels(), rottenSvg: bananaRottenPixels() },
  { kind: 'mango', name: 'Mango', freshSvg: mangoFreshPixels(), rottenSvg: mangoRottenPixels() },
  { kind: 'orange', name: 'Orange', freshSvg: orangeFreshPixels(), rottenSvg: orangeRottenPixels() },
  { kind: 'pear', name: 'Pear', freshSvg: pearFreshPixels(), rottenSvg: pearRottenPixels() },
  { kind: 'strawberry', name: 'Strawberry', freshSvg: strawberryFreshPixels(), rottenSvg: strawberryRottenPixels() },
];

export function getRandomFruit(): { kind: FruitKind; state: 'fresh' | 'rotten' } {
  const kinds: FruitKind[] = ['apple', 'banana', 'mango', 'orange', 'pear', 'strawberry'];
  const kind = kinds[Math.floor(Math.random() * kinds.length)];
  const state = Math.random() < 0.5 ? 'fresh' : 'rotten';
  return { kind, state };
}

export function getFruitSvg(kind: FruitKind, state: 'fresh' | 'rotten'): React.ReactNode {
  const fruit = FRUITS.find(f => f.kind === kind);
  if (!fruit) return null;
  return state === 'fresh' ? fruit.freshSvg : fruit.rottenSvg;
}
