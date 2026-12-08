// Every character and outfit of the series, and how tall each one stands.
import { characters, r2 } from './stage.mjs';

// ---------- cast ----------
export const BASE = {
  hoang: { build: 'round', hair: 'side', glasses: 'square', outfit: 'plaid',
           colors: { skin: '#f2c9a0', hair: '#b8864a', shirt: '#d9413a', pants: '#3f6296' } },
  van: { build: 'slim', hair: 'long', glasses: 'round', outfit: 'dress',
         colors: { skin: '#fde4d4', hair: '#2b1e19', shirt: '#f7b9c9', pants: '#e894ac' } },
  vanYoung: { build: 'slim', hair: 'long', outfit: 'dress',
              colors: { skin: '#fde4d4', hair: '#2b1e19', shirt: '#ffffff', pants: '#dfe7f5' } },
  meH: { build: 'regular', hair: 'long', outfit: 'dress',
         colors: { skin: '#f3cfae', hair: '#2b1e19', shirt: '#6fb5a0', pants: '#3f7f6c' } },
  meV: { build: 'regular', hair: 'bob', outfit: 'jacket',
         colors: { skin: '#f3cdb0', hair: '#2b1e19', shirt: '#a37fc9', pants: '#4a3d63' } },
  boH: { build: 'slim', hair: 'buzz', outfit: 'plain',
         colors: { skin: '#e9b98f', hair: '#3a3a3a', shirt: '#6b8fb5', pants: '#3a4352' } },
  chu: { build: 'round', hair: 'short', outfit: 'plain',
         colors: { skin: '#e9b98f', hair: '#2b2b2b', shirt: '#9fc5e8', pants: '#4a5a78' } },
  thim: { build: 'round', hair: 'curly', outfit: 'dress',
          colors: { skin: '#f0c39c', hair: '#2b1e19', shirt: '#e8706a', pants: '#a8443e' } },
  boy1: { build: 'regular', hair: 'spiky', outfit: 'plain', colors: { skin: '#f2c9a0', hair: '#1f1a17', shirt: '#ffffff', pants: '#2f3b52' } },
  boy2: { build: 'slim', hair: 'short', outfit: 'plain', colors: { skin: '#e9b98f', hair: '#3b2a20', shirt: '#ffffff', pants: '#2f3b52' } },
};
// Hoàng's shirt options at the mirror.
export const SHIRTS = { blue: '#4a7bd0', green: '#5aa64a', red: '#d9413a' };
export const HS = 1.6; // Hoàng's scale in wide shots; Vân is about half a head shorter
// Mẹ Hoàng is nearly as tall as Hoàng; Mẹ Vân is as short as Vân.
export const VS = r2(HS * 0.85), MHS = r2(HS * 0.95), MVS = VS;

export const castIn = (set, base, o = {}) => {
  const b = BASE[base];
  const id = `${o.idSuffix ? `${base}${o.idSuffix}` : base}_${set.name}`;
  const colors = { ...b.colors, ...(o.colors ?? {}) };
  const { colors: _c, idSuffix: _s, ...rest } = o;
  characters.push({ id, ...b, ...rest, y: set.oy + (o.y ?? 600), colors });
  return id;
};

// Episode 2
Object.assign(BASE, {
  // First-date outfits
  hoangP: { ...BASE.hoang, outfit: 'plain', colors: { ...BASE.hoang.colors, shirt: '#fff0b8' } },
  vanP: { ...BASE.van, colors: { ...BASE.van.colors, shirt: '#cdb8f0', pants: '#a98bd8' } },
  vanWork: { ...BASE.van, outfit: 'jacket', colors: { ...BASE.van.colors, shirt: '#8a93a6', pants: '#4a5266' } },
  vanKid: { build: 'slim', hair: 'sidetail', outfit: 'plain', colors: { skin: '#fde4d4', hair: '#4a3222', shirt: '#f2b25a', pants: '#8a5a36' } },
  guest1: { build: 'round', hair: 'buzz', outfit: 'hoodie', colors: { skin: '#e9b98f', hair: '#2b2b2b', shirt: '#6b8fb5', pants: '#3a4352' } },
  guest2: { build: 'regular', hair: 'bun', outfit: 'dress', colors: { skin: '#f0c39c', hair: '#6b4226', shirt: '#5aa98a', pants: '#3f7f6c' } },
  staff: { build: 'slim', hair: 'short', outfit: 'overalls', colors: { skin: '#f2c9a0', hair: '#2b1e19', shirt: '#ffffff', pants: '#2f6d3c' } },
  hiker1: { build: 'regular', hair: 'bun', outfit: 'hoodie', hat: 'headband', colors: { skin: '#f0c39c', hair: '#2b1e19', shirt: '#f2693c', pants: '#2f3b52', hat: '#ffd23f' } },
  hiker2: { build: 'round', hair: 'bob', outfit: 'hoodie', hat: 'headband', colors: { skin: '#e9b98f', hair: '#3b2a20', shirt: '#2fa3b8', pants: '#2f3b52', hat: '#e0504a' } },
  cableGirl: { build: 'regular', hair: 'curly', outfit: 'dress', colors: { skin: '#f3cdb0', hair: '#6b4226', shirt: '#8fcf8a', pants: '#5aa65a' } },
});

// Episode 2
Object.assign(BASE, {
  // A different shirt for every outing, so time reads as passing
  h9: { ...BASE.hoang, outfit: 'jacket', colors: { ...BASE.hoang.colors, shirt: '#6fa8c9' } },
  v9: { ...BASE.van, outfit: 'dress', colors: { ...BASE.van.colors, shirt: '#ffd98a', pants: '#f2b84a' } },
  h10: { ...BASE.hoang, outfit: 'plain', colors: { ...BASE.hoang.colors, shirt: '#4a5a78' } },
  v10: { ...BASE.van, outfit: 'plain', colors: { ...BASE.van.colors, shirt: '#8fd0b8', pants: '#3f6296' } },
  h11: { ...BASE.hoang, outfit: 'jacket', colors: { ...BASE.hoang.colors, shirt: '#8a9a5a' } },
  v11: { ...BASE.van, outfit: 'dress', colors: { ...BASE.van.colors, shirt: '#ffd3e2', pants: '#c98ab0' } },
  h12: { ...BASE.hoang, outfit: 'hoodie', colors: { ...BASE.hoang.colors, shirt: '#3f9a6a' } },
  v12: { ...BASE.van, outfit: 'hoodie', colors: { ...BASE.van.colors, shirt: '#f7b9c9', pants: '#6b7a9a' } },
  // The poker friends: two couples in matching colours, two guys, one girl
  pk0: { build: 'tall', hair: 'spiky', outfit: 'plain', colors: { skin: '#e9b98f', hair: '#1f1a17', shirt: '#e0645a', pants: '#2f3b52' } },
  pk1: { build: 'slim', hair: 'bob', outfit: 'dress', colors: { skin: '#f3cdb0', hair: '#6b4226', shirt: '#e88a80', pants: '#c85a52' } },
  pk2: { build: 'chubby', hair: 'buzz', outfit: 'hoodie', colors: { skin: '#e0ac80', hair: '#2b2b2b', shirt: '#f2c94c', pants: '#3a4352' } },
  pk3: { build: 'regular', hair: 'bun', outfit: 'plaid', glasses: 'oval', colors: { skin: '#f0c39c', hair: '#8a5a36', shirt: '#9b6bd6', pants: '#4a3d63' } },
  pk4: { build: 'round', hair: 'short', outfit: 'jacket', glasses: 'square', colors: { skin: '#f2c9a0', hair: '#2b1e19', shirt: '#4a7bd0', pants: '#2f3b52' } },
  pk5: { build: 'regular', hair: 'curly', outfit: 'dress', colors: { skin: '#f3cdb0', hair: '#3b2a20', shirt: '#7aa3e0', pants: '#4a6fb0' } },
  pk6: { build: 'slim', hair: 'side', outfit: 'plain', hat: 'cap', colors: { skin: '#e9b98f', hair: '#1f1a17', shirt: '#5aa64a', pants: '#3a4352', hat: '#2f6d3c' } },
  // Vân's older brother, then and now
  anhTeen: { build: 'regular', hair: 'short', outfit: 'plain', colors: { skin: '#f0c9a4', hair: '#2b1e19', shirt: '#ffffff', pants: '#3f5a86' } },
  anhNay: { build: 'tall', hair: 'side', outfit: 'jacket', colors: { skin: '#f0c9a4', hair: '#2b1e19', shirt: '#5a5348', pants: '#2b2b33' } },
  vanBe: { build: 'slim', hair: 'sidetail', outfit: 'dress', colors: { skin: '#fde4d4', hair: '#4a3222', shirt: '#ffb9a0', pants: '#f28f7a' } },
});

// Episode 3
Object.assign(BASE, {
  hD: { ...BASE.hoang, outfit: 'jacket', colors: { ...BASE.hoang.colors, shirt: '#7fb6d9' } },
  vD: { ...BASE.van, outfit: 'dress', colors: { ...BASE.van.colors, shirt: '#ffc9d8', pants: '#f2a0b8' } },
  kidK0: { build: 'regular', hair: 'spiky', outfit: 'plain', colors: { skin: '#f2c9a0', hair: '#2b1e19', shirt: '#ffd23f', pants: '#3f6296' } },
  kidK1: { build: 'slim', hair: 'sidetail', outfit: 'dress', colors: { skin: '#f3cdb0', hair: '#4a3222', shirt: '#8fd0b8', pants: '#4fa38a' } },
});

// Episode 3
Object.assign(BASE, {
  hHome: { ...BASE.hoang, outfit: 'plain', colors: { ...BASE.hoang.colors, shirt: '#8fc1a9' } },
  hM0: { ...BASE.hoang, outfit: 'plain', colors: { ...BASE.hoang.colors, shirt: '#f2e6c8' } },
  vM0: { ...BASE.van, outfit: 'dress', colors: { ...BASE.van.colors, shirt: '#ffd98a', pants: '#f2b84a' } },
  hM1: { ...BASE.hoang, outfit: 'hoodie', colors: { ...BASE.hoang.colors, shirt: '#5a8a6a' } },
  vM1: { ...BASE.van, outfit: 'plain', colors: { ...BASE.van.colors, shirt: '#9fd0e8', pants: '#5a6a9a' } },
  hM2: { ...BASE.hoang, outfit: 'jacket', colors: { ...BASE.hoang.colors, shirt: '#8a6fb0' } },
  vM2: { ...BASE.van, outfit: 'dress', colors: { ...BASE.van.colors, shirt: '#b8e0c8', pants: '#7ab898' } },
});

// Episode 4
Object.assign(BASE, {
  hHome: { ...BASE.hoang, outfit: 'plain', colors: { ...BASE.hoang.colors, shirt: '#8fc1a9' } },
  hChef: { ...BASE.hoang, outfit: 'apron', colors: { ...BASE.hoang.colors, shirt: '#8fc1a9', accent: '#f2b84a' } },
  vDin: { ...BASE.van, colors: { ...BASE.van.colors, shirt: '#b9a5e0', pants: '#8f78c4' } },
});

// Episode 4
Object.assign(BASE, {
  hHome2: { ...BASE.hoang, outfit: 'plain', colors: { ...BASE.hoang.colors, shirt: '#e8a05a' } },
  hChef2: { ...BASE.hoang, outfit: 'apron', colors: { ...BASE.hoang.colors, shirt: '#e8a05a', accent: '#d9413a' } },
  hRide: { ...BASE.hoang, outfit: 'jacket', colors: { ...BASE.hoang.colors, shirt: '#6fa3c9' } },
  vDin2: { ...BASE.van, colors: { ...BASE.van.colors, shirt: '#f7b9c9', pants: '#e894ac' } },
});

// Episode 4
Object.assign(BASE, {
  hBus: { ...BASE.hoang, outfit: 'jacket', colors: { ...BASE.hoang.colors, shirt: '#5aa68a' } },
  vBus: { ...BASE.van, colors: { ...BASE.van.colors, shirt: '#ffe08a', pants: '#e8b84a' } },
});

// Episode 4
Object.assign(BASE, {
  hPark: { ...BASE.hoang, outfit: 'plain', colors: { ...BASE.hoang.colors, shirt: '#5f93c9' } },
  vPark: { ...BASE.van, colors: { ...BASE.van.colors, shirt: '#ffb3c8', pants: '#e88aa6' } },
});

// Episode 4: the trip to District 7 and the cousins there
Object.assign(BASE, {
  hQ7: { ...BASE.hoang, outfit: 'plaid', colors: { ...BASE.hoang.colors, shirt: '#5f8fd0' } },
  vQ7: { ...BASE.van, colors: { ...BASE.van.colors, shirt: '#c9e6b8', pants: '#8fc47a' } },
  nhung: { build: 'regular', hair: 'long', outfit: 'dress', colors: { skin: '#f3cdb0', hair: '#4a2f22', shirt: '#f28f7a', pants: '#c9604f' } },
  cuong: { build: 'tall', hair: 'short', outfit: 'plain', colors: { skin: '#e0ac80', hair: '#1f1a17', shirt: '#4a7a6a', pants: '#2f3b52' } },
  beNhung: { build: 'slim', hair: 'sidetail', outfit: 'dress', colors: { skin: '#f7d6bc', hair: '#3b2a20', shirt: '#ffd23f', pants: '#f2a03a' } },
  ngoc: { build: 'slim', hair: 'bob', outfit: 'jacket', colors: { skin: '#f3cdb0', hair: '#2b1e19', shirt: '#9b7bd0', pants: '#4a3d63' } },
  hieu: { build: 'round', hair: 'bun', outfit: 'apron', colors: { skin: '#f0c39c', hair: '#3a2a22', shirt: '#6fb5c9', pants: '#3f6f86', accent: '#fff3d6' } },
});

// Episode 5: the birthday night (lime polo, soft green dress), the gold shop, and the daily loop
Object.assign(BASE, {
  hBday: { ...BASE.hoang, outfit: 'plain', colors: { ...BASE.hoang.colors, shirt: '#e3e04a', pants: '#d8c69a' } },
  vBday: { ...BASE.van, outfit: 'dress', colors: { ...BASE.van.colors, shirt: '#b5dcae', pants: '#93c48a' } },
  hShop: { ...BASE.hoang, outfit: 'jacket', colors: { ...BASE.hoang.colors, shirt: '#6a7fa8' } },
  clerk: { build: 'slim', hair: 'bun', outfit: 'plain', colors: { skin: '#f3cdb0', hair: '#2b1e19', shirt: '#c8323a', pants: '#3a2a2a' } },
  hL0: { ...BASE.hoang, outfit: 'jacket', colors: { ...BASE.hoang.colors, shirt: '#6fa3c9' } },
  vL0: { ...BASE.van, outfit: 'jacket', colors: { ...BASE.van.colors, shirt: '#8a93a6', pants: '#4a5266' } },
  hL1: { ...BASE.hoang, outfit: 'hoodie', colors: { ...BASE.hoang.colors, shirt: '#3f8fe0', pants: '#2f5f9a' } },
  vL1: { ...BASE.van, outfit: 'hoodie', colors: { ...BASE.van.colors, shirt: '#f2a0c0', pants: '#c9608a' } },
  hL2: { ...BASE.hoang, outfit: 'plain', colors: { ...BASE.hoang.colors, shirt: '#e8a05a' } },
  vL2: { ...BASE.van, outfit: 'jacket', colors: { ...BASE.van.colors, shirt: '#c98aa8', pants: '#6a4a66' } },
  hL3: { ...BASE.hoang, outfit: 'jacket', colors: { ...BASE.hoang.colors, shirt: '#8a9a5a' } },
  vL3: { ...BASE.van, outfit: 'jacket', colors: { ...BASE.van.colors, shirt: '#8fbf9a', pants: '#4a6a56' } },
});

// Episode 6: meeting Hoàng's parents (and their imagined interrogation), the helmet shop
Object.assign(BASE, {
  hMeet: { ...BASE.hoang, outfit: 'plaid', colors: { ...BASE.hoang.colors, shirt: '#4a7bd0' } },
  vMeet: { ...BASE.van, outfit: 'dress', colors: { ...BASE.van.colors, shirt: '#fff1c9', pants: '#f2d38a' } },
  meHome: { ...BASE.meH, outfit: 'apron', colors: { ...BASE.meH.colors, accent: '#fff3d6' } },
  boHome: { ...BASE.boH, outfit: 'plain', colors: { ...BASE.boH.colors, shirt: '#e8e0c8', pants: '#5a5348' } },
  boSpy: { ...BASE.boH, glasses: 'sun', outfit: 'suit', colors: { ...BASE.boH.colors, shirt: '#2b2b33', pants: '#1f1f26' } },
  meSpy: { ...BASE.meH, glasses: 'sun', outfit: 'jacket', colors: { ...BASE.meH.colors, shirt: '#2b2b33', pants: '#1f1f26' } },
  vanSpy: { ...BASE.van, outfit: 'dress', colors: { ...BASE.van.colors, shirt: '#fff1c9', pants: '#f2d38a' } },
});
Object.assign(BASE, {
  shopGirl: { build: 'slim', hair: 'sidetail', outfit: 'apron', colors: { skin: '#f3cdb0', hair: '#3b2a20', shirt: '#ffffff', pants: '#3a4352', accent: '#3fa8a8' } },
});
