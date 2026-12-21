import { WARDROBE } from './config.js';
import { render } from './character.js';
import { saveSession } from './session.js';

const LAYER_LABELS = {
  glasses: '眼镜',
  top: '上衣',
  bottom: '下装',
  shoes: '鞋子',
  hat: '帽子',
  bag: '包包'
};

const DISPLAY_LAYERS = ['top', 'bottom', 'shoes', 'hat', 'bag', 'glasses'];

export function buildWardrobe(panelId, characterContainerId, outfitConfig) {
  const panel = document.getElementById(panelId);
  if (!panel) return;
  panel.innerHTML = '';

  for (const layer of DISPLAY_LAYERS) {
    const items = WARDROBE[layer];
    if (!items) continue;

    const section = document.createElement('div');
    section.className = 'wardrobe-section';

    const heading = document.createElement('h3');
    heading.textContent = LAYER_LABELS[layer] || layer;
    section.appendChild(heading);

    const grid = document.createElement('div');
    grid.className = 'wardrobe-grid';

    for (const item of items) {
      const btn = document.createElement('button');
      btn.className = 'item-btn';
      btn.dataset.layer = layer;
      btn.dataset.id = item.id;
      btn.title = item.label;

      if (outfitConfig[layer] === item.id) btn.classList.add('active');

      const thumb = document.createElement('span');
      thumb.className = 'item-thumb';
      thumb.textContent = item.thumbnail || '□';
      btn.appendChild(thumb);

      const lbl = document.createElement('span');
      lbl.className = 'item-label';
      lbl.textContent = item.label;
      btn.appendChild(lbl);

      btn.addEventListener('click', () => {
        outfitConfig[layer] = item.id;

        // update active state for this layer
        grid.querySelectorAll('.item-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        render(characterContainerId, outfitConfig);
        saveSession({ ...outfitConfig });
      });

      grid.appendChild(btn);
    }

    section.appendChild(grid);
    panel.appendChild(section);
  }
}
