import { DEFAULTS } from './config.js';
import { Session } from './session.js';

function deepMerge(base, override) {
  if (!override) return base;
  const result = { ...base };
  for (const key of Object.keys(override)) {
    if (override[key] !== null && typeof override[key] === 'object' && !Array.isArray(override[key])) {
      result[key] = deepMerge(base[key] || {}, override[key]);
    } else {
      result[key] = override[key];
    }
  }
  return result;
}

const store = {
  _state: deepMerge(
    { sessionId: Session.getOrCreateId(), ...DEFAULTS },
    Session.load() || {}
  ),

  _listeners: {},

  getState() {
    return this._state;
  },

  subscribe(path, fn) {
    if (!this._listeners[path]) this._listeners[path] = [];
    this._listeners[path].push(fn);
    return () => {
      this._listeners[path] = this._listeners[path].filter(f => f !== fn);
    };
  },

  _notify(changedPaths) {
    const toCall = new Set();
    for (const path of changedPaths) {
      (this._listeners[path] || []).forEach(f => toCall.add(f));
    }
    (this._listeners['*'] || []).forEach(f => toCall.add(f));
    for (const fn of toCall) fn(this._state);
  },

  dispatch(action) {
    const prev = this._state;
    const changed = new Set();

    switch (action.type) {
      case 'SET_OUTFIT_ITEM': {
        this._state = {
          ...prev,
          character: {
            ...prev.character,
            outfit: { ...prev.character.outfit, [action.layer]: action.value }
          }
        };
        changed.add('character');
        break;
      }

      case 'SET_BACKGROUND': {
        this._state = {
          ...prev,
          scene: { ...prev.scene, background: action.value }
        };
        changed.add('scene');
        break;
      }

      case 'ADD_DECORATION': {
        this._state = {
          ...prev,
          scene: {
            ...prev.scene,
            decorations: [...prev.scene.decorations, action.item]
          }
        };
        changed.add('scene');
        break;
      }

      case 'LOAD_STATE': {
        this._state = deepMerge(this._state, action.state);
        changed.add('character');
        changed.add('scene');
        break;
      }

      default:
        return;
    }

    Session.save(this._state);
    this._notify(changed);
  }
};

export default store;
