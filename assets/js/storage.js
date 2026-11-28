window.StudyMate = window.StudyMate || {};

/**
 * Persistent browser storage powered by IndexedDB (`StudyMateDB`),
 * with LocalStorage reserved strictly for lightweight UI/testing preferences.
 */
(function () {
  const DB_NAME = 'StudyMateDB';
  const DB_VERSION = 1;

  const PREF_KEYS = {
    ACTIVE_USER: 'studymate_active_user_id',
    LAST_ROUTE: 'studymate_last_route',
    DEV_API_KEY: 'studymate_dev_gemini_key',
    DEV_MODEL: 'studymate_dev_gemini_model'
  };

  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);

      req.onupgradeneeded = (event) => {
        const db = event.target.result;

        if (!db.objectStoreNames.contains('profiles')) {
          const store = db.createObjectStore('profiles', { keyPath: 'id' });
          store.createIndex('email', 'email', { unique: true });
        }
        if (!db.objectStoreNames.contains('learningProgress')) {
          const store = db.createObjectStore('learningProgress', { keyPath: 'key' });
          store.createIndex('userId', 'userId', { unique: false });
        }
        if (!db.objectStoreNames.contains('questionHistory')) {
          const store = db.createObjectStore('questionHistory', { keyPath: 'id', autoIncrement: true });
          store.createIndex('userId', 'userId', { unique: false });
          store.createIndex('userTopic', ['userId', 'topicSlug'], { unique: false });
        }
        if (!db.objectStoreNames.contains('mistakeHistory')) {
          const store = db.createObjectStore('mistakeHistory', { keyPath: 'id', autoIncrement: true });
          store.createIndex('userId', 'userId', { unique: false });
        }
        if (!db.objectStoreNames.contains('weakTopics')) {
          const store = db.createObjectStore('weakTopics', { keyPath: 'key' });
          store.createIndex('userId', 'userId', { unique: false });
        }
        if (!db.objectStoreNames.contains('studySessions')) {
          const store = db.createObjectStore('studySessions', { keyPath: 'id', autoIncrement: true });
          store.createIndex('userId', 'userId', { unique: false });
        }
        if (!db.objectStoreNames.contains('germanVocabProgress')) {
          const store = db.createObjectStore('germanVocabProgress', { keyPath: 'key' });
          store.createIndex('userId', 'userId', { unique: false });
        }
        if (!db.objectStoreNames.contains('recommendations')) {
          db.createObjectStore('recommendations', { keyPath: 'userId' });
        }
        if (!db.objectStoreNames.contains('customQuestions')) {
          const store = db.createObjectStore('customQuestions', { keyPath: 'id' });
          store.createIndex('topicSlug', 'topicSlug', { unique: false });
        }
        if (!db.objectStoreNames.contains('aiCache')) {
          db.createObjectStore('aiCache', { keyPath: 'cacheKey' });
        }
      };

      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
    });
    return dbPromise;
  }

  function txStore(storeName, mode = 'readonly') {
    return openDB().then((db) => {
      const tx = db.transaction(storeName, mode);
      return { tx, store: tx.objectStore(storeName) };
    });
  }

  function reqToPromise(req) {
    return new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function getByKey(storeName, key) {
    const { store } = await txStore(storeName, 'readonly');
    return reqToPromise(store.get(key));
  }

  async function getAllByIndex(storeName, indexName, value) {
    const { store } = await txStore(storeName, 'readonly');
    const idx = store.index(indexName);
    return reqToPromise(idx.getAll(value));
  }

  async function getAll(storeName) {
    const { store } = await txStore(storeName, 'readonly');
    return reqToPromise(store.getAll());
  }

  async function putItem(storeName, item) {
    const { store } = await txStore(storeName, 'readwrite');
    return reqToPromise(store.put(item));
  }

  async function addItem(storeName, item) {
    const { store } = await txStore(storeName, 'readwrite');
    return reqToPromise(store.add(item));
  }

  async function hashPassword(password) {
    const text = String(password || '');
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      try {
        const bytes = new TextEncoder().encode('studymate_salt_' + text);
        const digest = await window.crypto.subtle.digest('SHA-256', bytes);
        return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
      } catch (_) {
        // Fallback below for non-secure contexts if needed
      }
    }
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'fnv_' + (h >>> 0).toString(16);
  }

  async function ensureSeededDemoProfile() {
    await openDB();
    const existing = await getByKey('profiles', 'demo-alex');
    if (!existing) {
      const hash = await hashPassword('StudyMate123!');
      await putItem('profiles', {
        id: 'demo-alex',
        name: 'Alex',
        email: 'alex@studymate.local',
        passwordHash: hash,
        dailyGoal: 15,
        preferredDifficulty: 'Medium',
        germanLevel: 'A1',
        createdAt: new Date().toISOString()
      });
    }
  }

  async function registerProfile({ name, email, password }) {
    await ensureSeededDemoProfile();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanName = String(name || '').trim();
    if (cleanName.length < 2) throw new Error('Name must be at least 2 characters.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new Error('Please enter a valid email address.');
    if (String(password || '').length < 6) throw new Error('Password must be at least 6 characters.');

    const allProfiles = await getAll('profiles');
    if (allProfiles.some((p) => p.email === cleanEmail)) {
      throw new Error('An account with this email already exists.');
    }

    const profile = {
      id: 'user-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      name: cleanName,
      email: cleanEmail,
      passwordHash: await hashPassword(password),
      dailyGoal: 15,
      preferredDifficulty: 'Medium',
      germanLevel: 'A1',
      createdAt: new Date().toISOString()
    };

    await putItem('profiles', profile);
    localStorage.setItem(PREF_KEYS.ACTIVE_USER, profile.id);
    return sanitizeProfile(profile);
  }

  async function loginProfile({ email, password }) {
    await ensureSeededDemoProfile();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const allProfiles = await getAll('profiles');
    const found = allProfiles.find((p) => p.email === cleanEmail);
    if (!found) throw new Error('Invalid email or password.');

    const hash = await hashPassword(password);
    if (found.passwordHash !== hash) throw new Error('Invalid email or password.');

    localStorage.setItem(PREF_KEYS.ACTIVE_USER, found.id);
    return sanitizeProfile(found);
  }

  async function loginDemoProfile() {
    await ensureSeededDemoProfile();
    const demo = await getByKey('profiles', 'demo-alex');
    localStorage.setItem(PREF_KEYS.ACTIVE_USER, demo.id);
    return sanitizeProfile(demo);
  }

  async function getActiveProfile() {
    await ensureSeededDemoProfile();
    const activeId = localStorage.getItem(PREF_KEYS.ACTIVE_USER);
    if (!activeId) return null;
    const found = await getByKey('profiles', activeId);
    return found ? sanitizeProfile(found) : null;
  }

  async function updateProfileSettings(userId, updates) {
    const existing = await getByKey('profiles', userId);
    if (!existing) throw new Error('Student profile not found.');

    const updated = {
      ...existing,
      name: updates.name && updates.name.trim().length >= 2 ? updates.name.trim() : existing.name,
      dailyGoal: Math.min(Math.max(parseInt(updates.dailyGoal, 10) || existing.dailyGoal, 3), 100),
      preferredDifficulty: ['Easy', 'Medium', 'Hard'].includes(updates.preferredDifficulty)
        ? updates.preferredDifficulty
        : existing.preferredDifficulty,
      germanLevel: ['A1', 'A2'].includes(updates.germanLevel) ? updates.germanLevel : existing.germanLevel
    };
    await putItem('profiles', updated);
    return sanitizeProfile(updated);
  }

  function logout() {
    localStorage.removeItem(PREF_KEYS.ACTIVE_USER);
  }

  function sanitizeProfile(p) {
    const { passwordHash, ...safe } = p;
    return safe;
  }

  // Lightweight preferences in LocalStorage
  function getApiKeyPref() {
    const lsKey = (localStorage.getItem(PREF_KEYS.DEV_API_KEY) || '').trim();
    const cfgKey = (window.StudyMateConfig?.GEMINI_API_KEY || '').trim();
    return lsKey || cfgKey || '';
  }

  function setApiKeyPref(key) {
    const cleaned = String(key || '').trim();
    if (cleaned) {
      localStorage.setItem(PREF_KEYS.DEV_API_KEY, cleaned);
    } else {
      localStorage.removeItem(PREF_KEYS.DEV_API_KEY);
    }
  }

  function getModelPref() {
    return (localStorage.getItem(PREF_KEYS.DEV_MODEL) || '').trim()
      || window.StudyMateConfig?.GEMINI_MODEL
      || 'gemini-3.8-flash';
  }

  function setModelPref(model) {
    if (model) localStorage.setItem(PREF_KEYS.DEV_MODEL, String(model).trim());
  }

  window.StudyMate.storage = {
    PREF_KEYS,
    openDB,
    getByKey,
    getAllByIndex,
    getAll,
    putItem,
    addItem,
    ensureSeededDemoProfile,
    registerProfile,
    loginProfile,
    loginDemoProfile,
    getActiveProfile,
    updateProfileSettings,
    logout,
    getApiKeyPref,
    setApiKeyPref,
    getModelPref,
    setModelPref
  };
})();
