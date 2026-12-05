/**
 * HUD DOM synchronization and live trigonometry telemetry panel.
 */
(function (global) {
  "use strict";

  const ns = (global.BonsaiGame = global.BonsaiGame || {});

  function createHudController() {
    const els = {
      hudCase: document.getElementById("hud-case"),
      hudScore: document.getElementById("hud-score"),
      hudStars: document.getElementById("hud-stars"),
      caseTitle: document.getElementById("case-title"),
      caseClue: document.getElementById("case-clue"),
      valDistance: document.getElementById("val-distance"),
      valAngle: document.getElementById("val-angle"),
      valEye: document.getElementById("val-eye"),
      formulaPreview: document.getElementById("formula-preview"),
      lblDistance: document.getElementById("lbl-distance"),
      lblAngle: document.getElementById("lbl-angle"),
      sliderDistance: document.getElementById("slider-distance"),
      sliderAngle: document.getElementById("slider-angle"),
      inputHeight: document.getElementById("input-height"),
      feedbackMsg: document.getElementById("feedback-msg"),
      btnSound: document.getElementById("btn-sound"),
    };

    function sync(state, currentCase, progress, totalCases) {
      els.hudCase.textContent = `${state.caseIndex + 1} / ${totalCases}`;
      els.hudScore.textContent = String(progress.score);
      els.hudStars.textContent = `★ ${ns.Storage.totalStars(progress)}`;
      els.caseTitle.textContent = currentCase.title;
      els.caseClue.textContent = currentCase.clue;

      els.valDistance.textContent = `${state.distanceCm.toFixed(1)} cm`;
      els.valAngle.textContent = `${state.angleDeg.toFixed(1)}°`;
      els.valEye.textContent = `${state.eyeHeightCm.toFixed(1)} cm`;

      const tanVal = Math.tan(ns.MathUtil.degToRad(state.angleDeg));
      els.formulaPreview.textContent = `tan(${state.angleDeg.toFixed(1)}°) = ${tanVal.toFixed(3)}`;

      els.lblDistance.textContent = `${state.distanceCm} cm`;
      els.lblAngle.textContent = `${state.angleDeg.toFixed(1)}°`;
      els.sliderDistance.value = String(state.distanceCm);
      els.sliderAngle.value = String(state.angleDeg);
      els.btnSound.textContent = progress.soundEnabled ? "🔊" : "🔇";
    }

    function setFeedback(text, isOk) {
      els.feedbackMsg.textContent = text;
      els.feedbackMsg.className = `feedback-msg ${isOk === true ? "ok" : isOk === false ? "err" : ""}`;
    }

    return { els, sync, setFeedback };
  }

  ns.Hud = {
    createHudController,
  };
})(window);
