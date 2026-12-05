/**
 * Persistent progress storage using localStorage with safe fallback.
 */
(function (global) {
  "use strict";

  const ns = (global.BonsaiGame = global.BonsaiGame || {});
  const STORAGE_KEY = "bonsai_height_mystery_v1";

  function defaultState() {
    return {
      score: 0,
      soundEnabled: true,
      completed: {},
    };
  }

  function loadProgress() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        score: Number(parsed.score) || 0,
        soundEnabled: parsed.soundEnabled !== false,
        completed: parsed.completed && typeof parsed.completed === "object" ? parsed.completed : {},
      };
    } catch (_err) {
      return defaultState();
    }
  }

  function saveProgress(data) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_err) {
      // Ignore storage quota or private-mode restrictions.
    }
  }

  function resetProgress() {
    const fresh = defaultState();
    saveProgress(fresh);
    return fresh;
  }

  function totalStars(data) {
    return Object.values(data.completed).reduce((sum, entry) => sum + (entry.stars || 0), 0);
  }

  ns.Storage = {
    loadProgress,
    saveProgress,
    resetProgress,
    totalStars,
  };
})(window);
