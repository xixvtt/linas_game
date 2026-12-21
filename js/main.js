import { DEFAULTS } from './config.js';
import { loadSession, saveSession } from './session.js';
import { render } from './character.js';
import { buildWardrobe } from './wardrobe.js';

const CHARACTER_CONTAINER = 'character-display';
const WARDROBE_PANEL = 'wardrobe-panel';

function init() {
  const saved = loadSession();
  const outfitConfig = saved ? { ...DEFAULTS, ...saved } : { ...DEFAULTS };

  render(CHARACTER_CONTAINER, outfitConfig);
  buildWardrobe(WARDROBE_PANEL, CHARACTER_CONTAINER, outfitConfig);

  saveSession(outfitConfig);
}

init();
