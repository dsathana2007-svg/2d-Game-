/**
 * Interactive pointer, slider, and keyboard input controller for aiming and positioning.
 */
(function (global) {
  "use strict";

  const ns = (global.BonsaiGame = global.BonsaiGame || {});

  function bindInput(canvas, state, config, onChange) {
    let dragging = false;

    function aimFromPointer(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = config.CANVAS_WIDTH / rect.width;
      const scaleY = config.CANVAS_HEIGHT / rect.height;
      const px = (clientX - rect.left) * scaleX;
      const py = (clientY - rect.top) * scaleY;

      const detX = config.BONSAI_X - state.distanceCm * config.PX_PER_CM;
      const eyeY = config.GROUND_Y - state.eyeHeightCm * config.PX_PER_CM;
      const dx = Math.max(10, px - detX);
      const dy = Math.max(1, eyeY - py);
      const deg = ns.MathUtil.radToDeg(Math.atan2(dy, dx));
      state.angleDeg = Math.round(ns.MathUtil.clamp(deg, config.MIN_ANGLE_DEG, config.MAX_ANGLE_DEG) * 2) / 2;
      onChange();
    }

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      canvas.setPointerCapture(e.pointerId);
      aimFromPointer(e.clientX, e.clientY);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (dragging) aimFromPointer(e.clientX, e.clientY);
    });

    canvas.addEventListener("pointerup", () => {
      dragging = false;
    });

    global.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) {
        return;
      }
      let changed = true;
      if (e.key === "ArrowUp") state.angleDeg += 0.5;
      else if (e.key === "ArrowDown") state.angleDeg -= 0.5;
      else if (e.key === "ArrowLeft") state.distanceCm += 1;
      else if (e.key === "ArrowRight") state.distanceCm -= 1;
      else changed = false;

      if (changed) {
        e.preventDefault();
        state.angleDeg = ns.MathUtil.clamp(state.angleDeg, config.MIN_ANGLE_DEG, config.MAX_ANGLE_DEG);
        state.distanceCm = ns.MathUtil.clamp(state.distanceCm, config.MIN_DISTANCE_CM, config.MAX_DISTANCE_CM);
        onChange();
      }
    });
  }

  ns.Input = {
    bindInput,
  };
})(window);
