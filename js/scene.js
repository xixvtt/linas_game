import store from './state.js';

const BG_COLORS = {
  plain:   '#EDE0C8',
  bedroom: '#D4C5E8',
  street:  '#C8D8E8',
  cafe:    '#E8D4C5'
};

function renderScene(container, scene) {
  container.style.background = BG_COLORS[scene.background] || BG_COLORS.plain;
}

export const Scene = {
  init(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    renderScene(container, store.getState().scene);

    store.subscribe('scene', state => {
      renderScene(container, state.scene);
    });
  }
};
