/**
 * Garden backdrop renderer: sky gradient, sunbeams, distant hills, and greenhouse glass.
 */
(function (global) {
  "use strict";

  const ns = (global.BonsaiGame = global.BonsaiGame || {});

  function drawSkyAndHills(ctx, w, h, timeSec) {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#cde8e5");
    sky.addColorStop(0.65, "#e8f4ea");
    sky.addColorStop(1, "#d9ebd8");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Subtle animated sun glow
    const sunX = 140 + Math.sin(timeSec * 0.25) * 8;
    const sunY = 92;
    const sunGrad = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, 110);
    sunGrad.addColorStop(0, "rgba(255, 246, 200, 0.95)");
    sunGrad.addColorStop(1, "rgba(255, 246, 200, 0)");
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 110, 0, Math.PI * 2);
    ctx.fill();

    // Distant garden hills
    ctx.fillStyle = "#b9d7c2";
    ctx.beginPath();
    ctx.moveTo(0, 390);
    ctx.quadraticCurveTo(220, 310, 470, 375);
    ctx.quadraticCurveTo(730, 315, w, 370);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Greenhouse lattice frame
    ctx.strokeStyle = "rgba(95, 130, 108, 0.16)";
    ctx.lineWidth = 2;
    for (let x = 120; x < w; x += 180) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 440);
      ctx.stroke();
    }
  }

  ns.RendererBg = {
    drawSkyAndHills,
  };
})(window);
