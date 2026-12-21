import { WARDROBE } from './config.js';
import store from './state.js';

const SECTION_META = [
  { key: 'tops',    layer: 'top',     label: '上衣' },
  { key: 'bottoms', layer: 'bottom',  label: '下装' },
  { key: 'shoes',   layer: 'shoes',   label: '鞋子' },
  { key: 'hats',    layer: 'hat',     label: '帽子' },
  { key: 'bags',    layer: 'bag',     label: '包包' },
  { key: 'glasses', layer: 'glasses', label: '眼镜' }
];

function buildSection(meta, currentOutfit) {
  const section = document.createElement('div');
  section.className = 'wardrobe-section';

  const heading = document.createElement('h3');
  heading.textContent = meta.label;
  section.appendChild(heading);

  const grid = document.createElement('div');
  grid.className = 'wardrobe-grid';
  grid.dataset.layer = meta.layer;

  for (const item of WARDROBE[meta.key]) {
    const btn = document.createElement('button');
    btn.className = 'item-btn';
    btn.dataset.id = item.id ?? '__none__';
    btn.title = item.label;

    if (currentOutfit[meta.layer] === item.id) btn.classList.add('active');

    const thumb = document.createElement('span');
    thumb.className = 'item-thumb';
    thumb.textContent = item.thumbnail || '□';
    btn.appendChild(thumb);

    const lbl = document.createElement('span');
    lbl.className = 'item-label';
    lbl.textContent = item.label;
    btn.appendChild(lbl);

    btn.addEventListener('click', () => {
      store.dispatch({ type: 'SET_OUTFIT_ITEM', layer: meta.layer, value: item.id });
      // update active state within this grid only
      grid.querySelectorAll('.item-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });

    grid.appendChild(btn);
  }

  section.appendChild(grid);
  return section;
}

export const Wardrobe = {
  init(panelId) {
    const panel = document.getElementById(panelId);
    if (!panel) return;

    const outfit = store.getState().character.outfit;
    panel.innerHTML = '';
    for (const meta of SECTION_META) {
      panel.appendChild(buildSection(meta, outfit));
    }
  }
};
