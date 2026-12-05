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

  function drawGardenBench(ctx, w, h, config) {
    const groundY = config.GROUND_Y;

    // Wooden garden bench top
    ctx.fillStyle = "#8a6240";
    ctx.fillRect(0, groundY, w, 20);
    ctx.fillStyle = "#6c4b2f";
    ctx.fillRect(0, groundY + 20, w, h - groundY - 20);

    // Metric ruler ticks leftward from bonsai base
    ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.font = "11px Segoe UI, sans-serif";
    ctx.textAlign = "center";

    for (let cm = 10; cm <= 90; cm += 10) {
      const rx = config.BONSAI_X - cm * config.PX_PER_CM;
      if (rx < 30) continue;
      ctx.lineWidth = cm % 20 === 0 ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(rx, groundY);
      ctx.lineTo(rx, groundY + (cm % 20 === 0 ? 12 : 7));
      ctx.stroke();
      if (cm % 20 === 0) {
        ctx.fillText(`${cm}cm`, rx, groundY + 34);
      }
    }
  }

  ns.RendererBg = {
    drawSkyAndHills,
    drawGardenBench,
  };
})(window);
