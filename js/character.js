import { WARDROBE, LAYER_ORDER } from './config.js';

// pixel size in px
const P = 8;

function px(x, y, color) {
  return `${x * P}px ${y * P}px 0 0 ${color}`;
}

// Build box-shadow string from pixel grid: array of [x, y, color]
function buildShadow(pixels) {
  return pixels.map(([x, y, c]) => px(x, y, c)).join(',');
}

// ---- Lina body base pixel art ----
// Origin: top-left corner of the 1x1 seed div is at (0,0)
// Character is ~20px wide x 30px tall in pixel units
const BODY_PIXELS = (() => {
  const skin = '#FFD5A8';
  const hair = '#F5C842';
  const dark  = '#3D2B00';
  const white = '#FFFFFF';
  const eye   = '#3D2B00';
  const cheek = '#FFB0B0';
  const neck  = '#FFD5A8';
  const px2   = [];

  // Hair top (rows 0-4)
  for (let x = 5; x <= 14; x++) px2.push([x, 0, hair]);
  for (let x = 4; x <= 15; x++) px2.push([x, 1, hair]);
  for (let x = 3; x <= 16; x++) px2.push([x, 2, hair]);
  for (let x = 3; x <= 16; x++) px2.push([x, 3, hair]);
  for (let x = 3; x <= 4; x++) px2.push([x, 4, hair]);
  for (let x = 15; x <= 16; x++) px2.push([x, 4, hair]);

  // Face (rows 4-10)
  for (let x = 5; x <= 14; x++) px2.push([x, 4, skin]);
  for (let x = 4; x <= 15; x++) px2.push([x, 5, skin]);
  for (let x = 4; x <= 15; x++) px2.push([x, 6, skin]);
  for (let x = 4; x <= 15; x++) px2.push([x, 7, skin]);
  for (let x = 4; x <= 15; x++) px2.push([x, 8, skin]);
  for (let x = 5; x <= 14; x++) px2.push([x, 9, skin]);
  for (let x = 6; x <= 13; x++) px2.push([x, 10, skin]);

  // Eyes row 7
  px2.push([7, 7, eye]);
  px2.push([12, 7, eye]);

  // Cheeks row 9
  px2.push([6, 9, cheek]);
  px2.push([13, 9, cheek]);

  // Mouth row 10
  px2.push([8, 10, '#CC7777']);
  px2.push([9, 10, '#CC7777']);
  px2.push([10, 10, '#CC7777']);

  // Curled hair ends (sides, rows 5-10)
  px2.push([3, 5, hair]);
  px2.push([3, 6, hair]);
  px2.push([3, 7, hair]);
  px2.push([3, 8, hair]);
  px2.push([3, 9, hair]);
  px2.push([4, 10, hair]);
  px2.push([16, 5, hair]);
  px2.push([16, 6, hair]);
  px2.push([16, 7, hair]);
  px2.push([16, 8, hair]);
  px2.push([16, 9, hair]);
  px2.push([15, 10, hair]);

  // Curl tips
  px2.push([4, 11, hair]);
  px2.push([5, 11, hair]);
  px2.push([14, 11, hair]);
  px2.push([15, 11, hair]);

  // Neck (rows 11-12)
  for (let x = 8; x <= 11; x++) px2.push([x, 11, neck]);
  for (let x = 7; x <= 12; x++) px2.push([x, 12, neck]);

  // Shoulders (row 13)
  for (let x = 5; x <= 14; x++) px2.push([x, 13, skin]);

  return px2;
})();

// Clothing layer pixel data
const CLOTHING = {
  // ---- TOPS ----
  'top-white-tee': (() => {
    const c = '#F0F0F0', outline = '#CCCCCC', smile = '#333333';
    const p = [];
    // body of tee rows 13-20
    for (let y = 13; y <= 20; y++) {
      for (let x = 4; x <= 15; x++) p.push([x, y, c]);
    }
    // sleeves
    for (let x = 2; x <= 4; x++) p.push([x, 14, c]);
    for (let x = 2; x <= 4; x++) p.push([x, 15, c]);
    for (let x = 15; x <= 17; x++) p.push([x, 14, c]);
    for (let x = 15; x <= 17; x++) p.push([x, 15, c]);
    // smiley face on tee
    p.push([9, 16, smile]);
    p.push([10, 16, smile]);
    p.push([8, 15, smile]);
    p.push([11, 15, smile]);
    p.push([8, 17, smile]);
    p.push([11, 17, smile]);
    p.push([9, 18, smile]);
    p.push([10, 18, smile]);
    return p;
  })(),

  'top-yellow-hoodie': (() => {
    const c = '#F5D020', dark = '#C8A800', pocket = '#E8BB00';
    const p = [];
    for (let y = 13; y <= 21; y++) {
      for (let x = 4; x <= 15; x++) p.push([x, y, c]);
    }
    for (let x = 2; x <= 4; x++) { p.push([x, 14, c]); p.push([x, 15, c]); p.push([x, 16, c]); }
    for (let x = 15; x <= 17; x++) { p.push([x, 14, c]); p.push([x, 15, c]); p.push([x, 16, c]); }
    // hood drawstrings
    p.push([9, 13, dark]); p.push([10, 13, dark]);
    // pocket
    for (let x = 7; x <= 12; x++) p.push([x, 20, pocket]);
    for (let x = 7; x <= 12; x++) p.push([x, 21, pocket]);
    return p;
  })(),

  'top-stripe-sweater': (() => {
    const c1 = '#D44040', c2 = '#F0F0F0';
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

  // ---- BOTTOMS ----
  'bottom-blue-skirt': (() => {
    const c = '#5577CC', dark = '#3355AA';
    const p = [];
    // waistband
    for (let x = 5; x <= 14; x++) p.push([x, 21, dark]);
    // skirt flare
    for (let y = 22; y <= 26; y++) {
      const extra = y - 21;
      for (let x = 5 - extra; x <= 14 + extra; x++) {
        if (x >= 2 && x <= 17) p.push([x, y, c]);
      }
    }
    return p;
  })(),

  'bottom-black-pants': (() => {
    const c = '#333333', crease = '#555555';
    const p = [];
    for (let y = 21; y <= 28; y++) {
      for (let x = 5; x <= 14; x++) p.push([x, y, c]);
    }
    // leg divide
    for (let y = 24; y <= 28; y++) {
      p.push([9, y, crease]);
      p.push([10, y, crease]);
    }
    return p;
  })(),

  'bottom-khaki-skirt': (() => {
    const c = '#C8A878', dark = '#A07850';
    const p = [];
    for (let x = 5; x <= 14; x++) p.push([x, 21, dark]);
    for (let y = 22; y <= 25; y++) {
      const extra = Math.floor((y - 21) * 0.7);
      for (let x = 5 - extra; x <= 14 + extra; x++) {
        if (x >= 3 && x <= 16) p.push([x, y, c]);
      }
    }
    return p;
  })(),

  // ---- SHOES ----
  'shoes-black-boots': (() => {
    const c = '#222222', sole = '#111111';
    const p = [];
    // left boot
    for (let x = 5; x <= 8; x++) p.push([x, 27, c]);
    for (let x = 5; x <= 8; x++) p.push([x, 28, c]);
    for (let x = 4; x <= 9; x++) p.push([x, 29, sole]);
    // right boot
    for (let x = 11; x <= 14; x++) p.push([x, 27, c]);
    for (let x = 11; x <= 14; x++) p.push([x, 28, c]);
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
    for (let x = 5; x <= 8; x++) { p.push([x, 24, top2]); p.push([x, 25, top2]); p.push([x, 26, c]); p.push([x, 27, c]); p.push([x, 28, c]); }
    for (let x = 4; x <= 9; x++) p.push([x, 29, sole]);
    for (let x = 11; x <= 14; x++) { p.push([x, 24, top2]); p.push([x, 25, top2]); p.push([x, 26, c]); p.push([x, 27, c]); p.push([x, 28, c]); }
    for (let x = 10; x <= 15; x++) p.push([x, 29, sole]);
    return p;
  })(),

  // ---- GLASSES ----
  'glasses-yellow': (() => {
    const frame = '#F5C842', dark = '#3D2B00';
    const p = [];
    // left lens frame
    p.push([6, 6, frame]); p.push([7, 6, frame]); p.push([8, 6, frame]);
    p.push([6, 7, frame]); p.push([8, 7, frame]);
    p.push([6, 8, frame]); p.push([7, 8, frame]); p.push([8, 8, frame]);
    // right lens frame
    p.push([11, 6, frame]); p.push([12, 6, frame]); p.push([13, 6, frame]);
    p.push([11, 7, frame]); p.push([13, 7, frame]);
    p.push([11, 8, frame]); p.push([12, 8, frame]); p.push([13, 8, frame]);
    // bridge
    p.push([9, 7, frame]); p.push([10, 7, frame]);
    // arms
    p.push([5, 7, frame]); p.push([14, 7, frame]);
    return p;
  })(),

  // ---- HATS ----
  'hat-green-beret': (() => {
    const c = '#5C8A3C', dark = '#3A6020', band = '#2D4A18';
    const p = [];
    // brim
    for (let x = 2; x <= 17; x++) p.push([x, 2, c]);
    for (let x = 3; x <= 16; x++) p.push([x, 1, c]);
    for (let x = 4; x <= 15; x++) p.push([x, 0, dark]);
    // tilt to right
    p.push([13, -1, dark]); p.push([14, -1, dark]); p.push([15, -1, c]);
    p.push([16, -1, c]);
    // band
    for (let x = 3; x <= 16; x++) p.push([x, 3, band]);
    return p;
  })(),

  // ---- BAGS ----
  'bag-black': (() => {
    const c = '#222222', strap = '#444444', metal = '#888888';
    const p = [];
    // bag body on right side
    for (let y = 15; y <= 22; y++) {
      for (let x = 17; x <= 20; x++) p.push([x, y, c]);
    }
    // strap
    p.push([16, 14, strap]); p.push([16, 15, strap]); p.push([17, 13, strap]);
    p.push([18, 13, strap]);
    // clasp
    p.push([18, 15, metal]); p.push([19, 15, metal]);
    return p;
  })()
};

function getItemByLayer(outfitConfig, layer) {
  const { WARDROBE: W } = { WARDROBE };
  // find item id for this layer
  const id = outfitConfig[layer];
  if (!id) return null;
  const layerItems = WARDROBE[layer] || [];
  return layerItems.find(i => i.id === id) || null;
}

function buildPixelDiv(pixels, label) {
  const div = document.createElement('div');
  div.style.cssText = `
    position: absolute;
    width: ${P}px;
    height: ${P}px;
    top: 0;
    left: 0;
    box-shadow: ${buildShadow(pixels)};
  `;
  div.setAttribute('aria-label', label || '');
  return div;
}

export function render(containerId, outfitConfig) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  // wrapper sized to character
  const wrapper = document.createElement('div');
  wrapper.style.cssText = `
    position: relative;
    width: ${20 * P}px;
    height: ${32 * P}px;
    margin: auto;
    image-rendering: pixelated;
  `;

  // always render body base
  wrapper.appendChild(buildPixelDiv(BODY_PIXELS, 'Lina body'));

  // render clothing layers in order
  const layerOrder = ['bottom', 'top', 'shoes', 'bag', 'glasses', 'hat'];
  for (const layer of layerOrder) {
    const id = outfitConfig[layer];
    if (!id) continue;
    const layerItems = WARDROBE[layer] || [];
    const item = layerItems.find(i => i.id === id);
    if (!item || !item.svgClass) continue;
    const pixels = CLOTHING[item.svgClass];
    if (!pixels || pixels.length === 0) continue;
    wrapper.appendChild(buildPixelDiv(pixels, item.label));
  }

  container.appendChild(wrapper);
}
