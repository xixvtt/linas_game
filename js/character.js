import { WARDROBE } from './config.js';
import store from './state.js';

const P = 8; // pixels per "pixel"

function px(x, y, color) {
  return `${x * P}px ${y * P}px 0 0 ${color}`;
}

function buildShadow(pixels) {
  return pixels.map(([x, y, c]) => px(x, y, c)).join(',');
}

// ---- Lina body base pixel art ----
const BODY_PIXELS = (() => {
  const skin    = '#FFD5A8';
  const hair    = '#D4A843';
  const hilight = '#E8CC78';
  const curlT   = '#8A5020';
  const curlD   = '#5A3010';
  const eye     = '#3D2B00';
  const cheek   = '#FFB0B0';
  const neck    = '#FFD5A8';
  const p       = [];

  // hair top row 0
  for (let x = 5; x <= 14; x++) p.push([x, 0, hair]);
  // hair row 1 with center highlights
  for (let x = 4; x <= 15; x++) p.push([x, 1, (x >= 7 && x <= 12) ? hilight : hair]);
  // hair row 2 with center highlights
  for (let x = 3; x <= 16; x++) p.push([x, 2, (x >= 8 && x <= 11) ? hilight : hair]);
  // hair row 3
  for (let x = 3; x <= 16; x++) p.push([x, 3, hair]);

  // hair sides row 4 (2px wide each side)
  p.push([3, 4, hair]); p.push([4, 4, hair]);
  p.push([15, 4, hair]); p.push([16, 4, hair]);
  // hair sides rows 5-8 (1px: face occupies cols 4 and 15)
  for (let y = 5; y <= 8; y++) { p.push([3, y, hair]); p.push([16, y, hair]); }
  // hair sides row 9 (2px: face narrows to cols 5-14)
  p.push([3, 9, hair]); p.push([4, 9, hair]);
  p.push([15, 9, hair]); p.push([16, 9, hair]);

  // face rows 4-10
  for (let x = 5; x <= 14; x++) p.push([x, 4, skin]);
  for (let y = 5; y <= 8; y++)  for (let x = 4; x <= 15; x++) p.push([x, y, skin]);
  for (let x = 5; x <= 14; x++) p.push([x, 9, skin]);
  for (let x = 6; x <= 13; x++) p.push([x, 10, skin]);

  // eyes
  p.push([7, 7, eye]); p.push([12, 7, eye]);
  // cheeks
  p.push([6, 9, cheek]); p.push([13, 9, cheek]);
  // mouth: 2px vivid red
  p.push([9, 10, '#E04060']); p.push([10, 10, '#E04060']);

  // curl transition row 10 (outside face cols 6-13)
  for (let x = 3; x <= 5; x++) p.push([x, 10, curlT]);
  for (let x = 14; x <= 16; x++) p.push([x, 10, curlT]);

  // curl blobs rows 11-12 (4px wide dark brown)
  for (let y = 11; y <= 12; y++) {
    for (let x = 3; x <= 6; x++) p.push([x, y, curlD]);
    for (let x = 13; x <= 16; x++) p.push([x, y, curlD]);
  }
  // curl bottom tips row 13 (outer 2px, no shoulder overlap)
  p.push([3, 13, curlD]); p.push([4, 13, curlD]);
  p.push([15, 13, curlD]); p.push([16, 13, curlD]);

  // neck rows 11-12
  for (let x = 8; x <= 11; x++) p.push([x, 11, neck]);
  for (let x = 7; x <= 12; x++) p.push([x, 12, neck]);

  // shoulders row 13
  for (let x = 5; x <= 14; x++) p.push([x, 13, skin]);

  return p;
})();

// Clothing pixel data keyed by svgClass
const CLOTHING = {
  'top-white-tee': (() => {
    const c = '#F0F0F0', s = '#333333';
    const p = [];
    for (let y = 13; y <= 20; y++) for (let x = 4; x <= 15; x++) p.push([x, y, c]);
    for (let x = 2; x <= 4; x++)  { p.push([x, 14, c]); p.push([x, 15, c]); }
    for (let x = 15; x <= 17; x++) { p.push([x, 14, c]); p.push([x, 15, c]); }
    // smiley
    p.push([9, 16, s]); p.push([10, 16, s]);
    p.push([8, 15, s]); p.push([11, 15, s]);
    p.push([8, 17, s]); p.push([11, 17, s]);
    p.push([9, 18, s]); p.push([10, 18, s]);
    return p;
  })(),

  'top-yellow-hoodie': (() => {
    const c = '#E8A820', dark = '#B07810', pocket = '#C89010';
    const p = [];
    for (let y = 13; y <= 21; y++) for (let x = 4; x <= 15; x++) p.push([x, y, c]);
    for (let y = 14; y <= 16; y++) {
      for (let x = 2; x <= 4; x++) p.push([x, y, c]);
      for (let x = 15; x <= 17; x++) p.push([x, y, c]);
    }
    p.push([9, 13, dark]); p.push([10, 13, dark]);
    for (let x = 7; x <= 12; x++) { p.push([x, 20, pocket]); p.push([x, 21, pocket]); }
    return p;
  })(),

  'top-stripe-sweater': (() => {
    const c1 = '#4477BB', c2 = '#F0F0F0';
    const p = [];
    for (let y = 13; y <= 21; y++) {
      const c = (y % 2 === 0) ? c1 : c2;
      for (let x = 4; x <= 15; x++) p.push([x, y, c]);
    }
    for (let y = 14; y <= 16; y++) {
      const c = (y % 2 === 0) ? c1 : c2;
      for (let x = 2; x <= 4; x++) p.push([x, y, c]);
      for (let x = 15; x <= 17; x++) p.push([x, y, c]);
    }
    return p;
  })(),

  'bottom-blue-skirt': (() => {
    const c = '#5577CC', dark = '#3355AA';
    const p = [];
    for (let x = 5; x <= 14; x++) p.push([x, 21, dark]);
    for (let y = 22; y <= 26; y++) {
      const e = y - 21;
      for (let x = Math.max(2, 5 - e); x <= Math.min(17, 14 + e); x++) p.push([x, y, c]);
    }
    return p;
  })(),

  'bottom-black-pants': (() => {
    const c = '#333333', crease = '#555555';
    const p = [];
    for (let y = 21; y <= 28; y++) for (let x = 5; x <= 14; x++) p.push([x, y, c]);
    for (let y = 24; y <= 28; y++) { p.push([9, y, crease]); p.push([10, y, crease]); }
    return p;
  })(),

  'bottom-khaki-skirt': (() => {
    const c = '#C8A878', dark = '#A07850';
    const p = [];
    for (let x = 5; x <= 14; x++) p.push([x, 21, dark]);
    for (let y = 22; y <= 25; y++) {
      const e = Math.floor((y - 21) * 0.7);
      for (let x = Math.max(3, 5 - e); x <= Math.min(16, 14 + e); x++) p.push([x, y, c]);
    }
    return p;
  })(),

  'shoes-black-boots': (() => {
    const c = '#222222', sole = '#111111';
    const p = [];
    for (let x = 5; x <= 8; x++) { p.push([x, 27, c]); p.push([x, 28, c]); }
    for (let x = 4; x <= 9; x++) p.push([x, 29, sole]);
    for (let x = 11; x <= 14; x++) { p.push([x, 27, c]); p.push([x, 28, c]); }
    for (let x = 10; x <= 15; x++) p.push([x, 29, sole]);
    return p;
  })(),

  'shoes-red-sneakers': (() => {
    const c = '#CC2222', sole = '#F0F0F0', stripe = '#FFFFFF';
    const p = [];
    for (let x = 5; x <= 8; x++) p.push([x, 28, c]);
    for (let x = 4; x <= 9; x++) p.push([x, 29, sole]);
    p.push([6, 28, stripe]);
    for (let x = 11; x <= 14; x++) p.push([x, 28, c]);
    for (let x = 10; x <= 15; x++) p.push([x, 29, sole]);
    p.push([12, 28, stripe]);
    return p;
  })(),

  'shoes-brown-boots': (() => {
    const c = '#7B4A1E', sole = '#5A3010', top2 = '#9B6A3E';
    const p = [];
    for (let x = 5; x <= 8; x++) {
      p.push([x, 24, top2]); p.push([x, 25, top2]);
      p.push([x, 26, c]); p.push([x, 27, c]); p.push([x, 28, c]);
    }
    for (let x = 4; x <= 9; x++) p.push([x, 29, sole]);
    for (let x = 11; x <= 14; x++) {
      p.push([x, 24, top2]); p.push([x, 25, top2]);
      p.push([x, 26, c]); p.push([x, 27, c]); p.push([x, 28, c]);
    }
    for (let x = 10; x <= 15; x++) p.push([x, 29, sole]);
    return p;
  })(),

  'glasses-yellow': (() => {
    const frame = '#E8A020';
    const p = [];
    // left lens
    p.push([6, 6, frame]); p.push([7, 6, frame]); p.push([8, 6, frame]);
    p.push([6, 7, frame]);                          p.push([8, 7, frame]);
    p.push([6, 8, frame]); p.push([7, 8, frame]); p.push([8, 8, frame]);
    // right lens
    p.push([11, 6, frame]); p.push([12, 6, frame]); p.push([13, 6, frame]);
    p.push([11, 7, frame]);                           p.push([13, 7, frame]);
    p.push([11, 8, frame]); p.push([12, 8, frame]); p.push([13, 8, frame]);
    // bridge + arms
    p.push([9, 7, frame]); p.push([10, 7, frame]);
    p.push([5, 7, frame]); p.push([14, 7, frame]);
    return p;
  })(),

  'hat-green-beret': (() => {
    const c = '#5C8A3C', dark = '#3A6020', band = '#2D4A18';
    const p = [];
    for (let x = 2; x <= 17; x++) p.push([x, 2, c]);
    for (let x = 3; x <= 16; x++) p.push([x, 1, c]);
    for (let x = 4; x <= 15; x++) p.push([x, 0, dark]);
    p.push([13, -1, dark]); p.push([14, -1, dark]);
    p.push([15, -1, c]); p.push([16, -1, c]);
    for (let x = 3; x <= 16; x++) p.push([x, 3, band]);
    return p;
  })(),

  'bag-black': (() => {
    const c = '#222222', strap = '#444444', metal = '#888888';
    const p = [];
    for (let y = 15; y <= 22; y++) for (let x = 17; x <= 20; x++) p.push([x, y, c]);
    p.push([16, 14, strap]); p.push([16, 15, strap]);
    p.push([17, 13, strap]); p.push([18, 13, strap]);
    p.push([18, 15, metal]); p.push([19, 15, metal]);
    return p;
  })()
};

function buildPixelDiv(pixels) {
  const div = document.createElement('div');
  div.style.cssText = `
    position: absolute;
    width: ${P}px;
    height: ${P}px;
    top: 0;
    left: 0;
    box-shadow: ${buildShadow(pixels)};
  `;
  return div;
}

function findItem(categoryKey, id) {
  const { WARDROBE: W } = { WARDROBE };
  // map outfit layer name to config category key
  const items = WARDROBE[categoryKey] || [];
  return items.find(i => i.id === id) || null;
}

const LAYER_TO_CATEGORY = {
  top:     'tops',
  bottom:  'bottoms',
  shoes:   'shoes',
  hat:     'hats',
  bag:     'bags',
  glasses: 'glasses'
};

const RENDER_ORDER = ['bottom', 'top', 'shoes', 'bag', 'glasses', 'hat'];

function renderCharacter(container, outfit) {
  container.innerHTML = '';

  const wrapper = document.createElement('div');
  wrapper.style.cssText = `
    position: relative;
    width: ${20 * P}px;
    height: ${32 * P}px;
    margin: auto;
    image-rendering: pixelated;
  `;

  wrapper.appendChild(buildPixelDiv(BODY_PIXELS));

  for (const layer of RENDER_ORDER) {
    const id = outfit[layer];
    if (!id) continue;
    const category = LAYER_TO_CATEGORY[layer];
    const items = WARDROBE[category] || [];
    const item = items.find(i => i.id === id);
    if (!item || !item.svgClass) continue;
    const pixels = CLOTHING[item.svgClass];
    if (!pixels || pixels.length === 0) continue;
    wrapper.appendChild(buildPixelDiv(pixels));
  }

  container.appendChild(wrapper);
}

export const Character = {
  init(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Initial render
    renderCharacter(container, store.getState().character.outfit);

    // Subscribe to character state changes only
    store.subscribe('character', state => {
      renderCharacter(container, state.character.outfit);
    });
  }
};
