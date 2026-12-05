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

  function drawSightlineAndTriangle(ctx, origin, state, config) {
    const bonsaiX = config.BONSAI_X;
    const groundY = config.GROUND_Y;
    const rad = ns.MathUtil.degToRad(state.angleDeg);
    const distPx = bonsaiX - origin.detX;
    const risePx = distPx * Math.tan(rad);
    const hitY = origin.eyeY - risePx;

    // Horizontal eye-level baseline
    ctx.save();
    ctx.setLineDash([6, 5]);
    ctx.strokeStyle = "rgba(29, 49, 36, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(origin.detX, origin.eyeY);
    ctx.lineTo(bonsaiX, origin.eyeY);
    ctx.stroke();

    // Vertical rise segment at bonsai axis
    ctx.strokeStyle = "rgba(46, 125, 79, 0.6)";
    ctx.beginPath();
    ctx.moveTo(bonsaiX, groundY);
    ctx.lineTo(bonsaiX, hitY);
    ctx.stroke();
    ctx.restore();

    // Laser sightline from hypsometer to bonsai vertical plane
    ctx.strokeStyle = "#e04f3e";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(origin.detX, origin.eyeY);
    ctx.lineTo(bonsaiX, hitY);
    ctx.stroke();

    // Laser dot at bonsai plane
    ctx.fillStyle = "#e04f3e";
    ctx.beginPath();
    ctx.arc(bonsaiX, hitY, 5, 0, Math.PI * 2);
    ctx.fill();

    // Elevation angle arc
    ctx.strokeStyle = "#d99b26";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(origin.detX, origin.eyeY, 44, -rad, 0);
    ctx.stroke();

    ctx.fillStyle = "#1d3124";
    ctx.font = "bold 12px Segoe UI, sans-serif";
    ctx.fillText(`θ = ${state.angleDeg.toFixed(1)}°`, origin.detX + 52, origin.eyeY - 12);
    ctx.fillText(`d = ${state.distanceCm} cm`, (origin.detX + bonsaiX) * 0.5 - 24, origin.eyeY + 16);
  }

  function drawHeightScale(ctx, config) {
    const scaleX = config.BONSAI_X + 78;
    const groundY = config.GROUND_Y;
    const maxCm = 80;
    const topY = groundY - maxCm * config.PX_PER_CM;

    ctx.save();
    ctx.strokeStyle = "rgba(29, 49, 36, 0.35)";
    ctx.fillStyle = "rgba(29, 49, 36, 0.7)";
    ctx.lineWidth = 1.5;
    ctx.font = "11px Segoe UI, sans-serif";
    ctx.textAlign = "left";

    ctx.beginPath();
    ctx.moveTo(scaleX, groundY);
    ctx.lineTo(scaleX, topY);
    ctx.stroke();

    for (let cm = 10; cm <= maxCm; cm += 10) {
      const y = groundY - cm * config.PX_PER_CM;
      ctx.beginPath();
      ctx.moveTo(scaleX - 5, y);
      ctx.lineTo(scaleX + 5, y);
      ctx.stroke();
      if (cm % 20 === 0) {
        ctx.fillText(`${cm}cm`, scaleX + 8, y + 4);
      }
    }
    ctx.restore();
  }

  ns.RendererTools = {
    drawDetectiveAndHypsometer,
    drawSightlineAndTriangle,
    drawHeightScale,
  };
})(window);
