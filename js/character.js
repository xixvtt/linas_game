import store from './state.js';

const SCALE   = 5;                     // 64×96 → 320×480 display
const SPRITES = './assets/sprites/';

// Always-on base layers (bottom → top z-order)
const BASE = ['00_hair_back', '10_body', '20_head', '30_hair_front'];

// Clothing slots render order
const OUTFIT_ORDER = ['bottom', 'shoes', 'top', 'glasses', 'hat', 'bag'];

function addImg(container, name) {
  const img = document.createElement('img');
  img.src = `${SPRITES}${name}.png`;
  img.style.cssText = [
    'position:absolute', 'top:0', 'left:0',
    'width:100%', 'height:100%',
    'image-rendering:pixelated',
    'image-rendering:crisp-edges',
    'pointer-events:none',
  ].join(';');
  img.draggable = false;
  container.appendChild(img);
}

function renderCharacter(container, outfit) {
  container.innerHTML = '';
  container.style.cssText = [
    `width:${64 * SCALE}px`,
    `height:${96 * SCALE}px`,
    'position:relative',
    'image-rendering:pixelated',
    'image-rendering:crisp-edges',
    'margin:auto',
  ].join(';');

  BASE.forEach(name => addImg(container, name));

  OUTFIT_ORDER.forEach(slot => {
    const id = outfit[slot];
    if (id) addImg(container, id);
  });
}

export const Character = {
  init(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    renderCharacter(el, store.getState().character.outfit);
    store.subscribe('character', state => {
      renderCharacter(el, state.character.outfit);
    });
  }
};
