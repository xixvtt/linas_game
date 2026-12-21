const SESSION_KEY = 'lina_session';
const ID_KEY      = 'lina_session_id';

export const Session = {
  load() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  save(state) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(state));
    } catch {
      // storage unavailable — silent
    }
  },

  getOrCreateId() {
    let id = localStorage.getItem(ID_KEY);
    if (!id) {
      id = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0;
        return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
      });
      localStorage.setItem(ID_KEY, id);
    }
    return id;
  }
};
