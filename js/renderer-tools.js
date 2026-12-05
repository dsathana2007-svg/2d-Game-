/**
 * Detective character and virtual hypsometer tripod renderer.
 */
(function (global) {
  "use strict";

  const ns = (global.BonsaiGame = global.BonsaiGame || {});

  function drawDetectiveAndHypsometer(ctx, state, config) {
    const bonsaiX = config.BONSAI_X;
    const groundY = config.GROUND_Y;
    const distPx = state.distanceCm * config.PX_PER_CM;
    const detX = bonsaiX - distPx;
    const eyeY = groundY - state.eyeHeightCm * config.PX_PER_CM;

    // Tripod legs
    ctx.strokeStyle = "#3c4a42";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(detX, eyeY + 4);
    ctx.lineTo(detX - 16, groundY);
    ctx.moveTo(detX, eyeY + 4);
    ctx.lineTo(detX + 16, groundY);
    ctx.stroke();

    // Detective silhouette behind tripod
    const personX = detX - 24;
    ctx.fillStyle = "#2b4536";
    ctx.fillRect(personX - 8, groundY - 46, 16, 46);
    ctx.fillStyle = "#e6b89c";
    ctx.beginPath();
    ctx.arc(personX, groundY - 56, 10, 0, Math.PI * 2);
    ctx.fill();
    // Detective cap
    ctx.fillStyle = "#7a5337";
    ctx.fillRect(personX - 12, groundY - 66, 24, 6);

    // Rotatable hypsometer scope barrel
    const rad = ns.MathUtil.degToRad(state.angleDeg);
    ctx.save();
    ctx.translate(detX, eyeY);
    ctx.rotate(-rad);
    ctx.fillStyle = "#d99b26";
    ctx.fillRect(-10, -5, 32, 10);
    ctx.fillStyle = "#1d3124";
    ctx.fillRect(18, -6, 6, 12);
    ctx.restore();

    return { detX, eyeY };
  }

  ns.RendererTools = {
    drawDetectiveAndHypsometer,
  };
})(window);
