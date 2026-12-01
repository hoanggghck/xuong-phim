// Page contract: window.READY, window.render(t), window.DUR, window.EV, window.TEXTS
import { textures } from './engine/toon.js';
const Q = new URLSearchParams(location.search);
const cv = document.getElementById('c'), g = cv.getContext('2d');
await Promise.all(['80px Slab', '80px Script', '400 40px Sans', '500 40px Sans', '600 40px Sans'].map(f => document.fonts.load(f, 'ĐỘI Năm anh em ữ')));
textures();
let durs = {}; try { durs = await (await fetch('voices/dur.json')).json(); } catch (e) {}
const film = await import('./film.js');
film.setup(durs);
window.DUR = film.DUR; window.EV = film.events(); window.SRT = film.subs(); window.TEXTS = t => film.texts(t);
window.render = async t => {
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (Q.get('test') === 'sheet') { (await import('./sheet.js')).drawSheet(g, t); return; }
  film.renderFilm(g, t, Q);
};
window.READY = true;
