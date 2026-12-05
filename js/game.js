/**
 * Game state controller: case transitions, hints, verification, and star scoring.
 */
(function (global) {
  "use strict";

  const ns = (global.BonsaiGame = global.BonsaiGame || {});

  function createGameController(hud, notebook, audio, particles, config) {
    const progress = ns.Storage.loadProgress();
    audio.enabled = progress.soundEnabled;

    const state = {
      caseIndex: 0,
      distanceCm: ns.CASES[0].defaultDistanceCm,
      angleDeg: 32.0,
      eyeHeightCm: config.EYE_HEIGHT_CM,
      solvedCurrent: false,
    };

    function currentCase() {
      return ns.CASES[state.caseIndex];
    }

    function loadCase(index) {
      state.caseIndex = ns.MathUtil.clamp(index, 0, ns.CASES.length - 1);
      const c = currentCase();
      state.distanceCm = c.defaultDistanceCm;
      state.angleDeg = 30.0;
      state.eyeHeightCm = c.eyeHeightCm;
      state.solvedCurrent = false;
      hud.els.inputHeight.value = "";
      hud.setFeedback("", null);
      syncHud();
    }

    function syncHud() {
      hud.sync(state, currentCase(), progress, ns.CASES.length);
    }

    function submitGuess() {
      const val = parseFloat(hud.els.inputHeight.value);
      if (Number.isNaN(val)) {
        hud.setFeedback("Enter a numeric height in cm first.", false);
        audio.playError();
        return;
      }

      const c = currentCase();
      const result = ns.MathUtil.evaluateGuess(val, c.actualHeightCm, c.toleranceCm);
      if (!result.passed) {
        hud.setFeedback(
          `Off by ${result.error.toFixed(1)} cm. Aim the laser at the crown tip and recalculate!`,
          false
        );
        audio.playError();
        return;
      }

      const prev = progress.completed[c.id];
      if (!prev || result.stars > prev.stars) {
        progress.score += result.points - (prev ? prev.stars * 100 : 0);
        progress.completed[c.id] = { stars: result.stars, bestError: result.error };
        ns.Storage.saveProgress(progress);
      }

      state.solvedCurrent = true;
      audio.playSuccess();
      particles.spawnCelebration(
        config.BONSAI_X,
        config.GROUND_Y - c.actualHeightCm * config.PX_PER_CM
      );
      hud.setFeedback(
        `Solved! Actual height: ${c.actualHeightCm.toFixed(1)} cm (${"★".repeat(result.stars)}).`,
        true
      );
      syncHud();

      if (state.caseIndex < ns.CASES.length - 1) {
        global.setTimeout(() => {
          if (state.solvedCurrent) loadCase(state.caseIndex + 1);
        }, 1800);
      }
    }

    function showHint() {
      audio.playTick();
      hud.setFeedback(`Hint: ${currentCase().hint}`, true);
    }

    function toggleSound() {
      progress.soundEnabled = !progress.soundEnabled;
      audio.enabled = progress.soundEnabled;
      ns.Storage.saveProgress(progress);
      syncHud();
    }

    function openNotebook() {
      audio.playTick();
      notebook.openRecords(ns.CASES, progress, state.caseIndex);
    }

    function prevCase() {
      audio.playTick();
      loadCase(state.caseIndex - 1);
    }

    function nextCase() {
      audio.playTick();
      loadCase(state.caseIndex + 1);
    }

    function resetAll() {
      const fresh = ns.Storage.resetProgress();
      progress.score = fresh.score;
      progress.soundEnabled = fresh.soundEnabled;
      progress.completed = fresh.completed;
      audio.enabled = progress.soundEnabled;
      loadCase(0);
      hud.setFeedback("Progress reset. Start fresh from Case #1!", true);
    }

    return {
      state,
      progress,
      currentCase,
      loadCase,
      syncHud,
      submitGuess,
      showHint,
      toggleSound,
      openNotebook,
      prevCase,
      nextCase,
      resetAll,
    };
  }

  ns.GameController = {
    createGameController,
  };
})(window);
