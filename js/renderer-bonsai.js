/**
 * Procedural bonsai pot, trunk, branches, and canopy foliage renderer.
 */
(function (global) {
  "use strict";

  const ns = (global.BonsaiGame = global.BonsaiGame || {});

  function drawPot(ctx, x, groundY, potColor) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
    ctx.beginPath();
    ctx.ellipse(x, groundY + 4, 58, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = potColor;
    ctx.beginPath();
    ctx.moveTo(x - 52, groundY - 26);
    ctx.lineTo(x + 52, groundY - 26);
    ctx.lineTo(x + 42, groundY);
    ctx.lineTo(x - 42, groundY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#4d382a";
    ctx.fillRect(x - 46, groundY - 29, 92, 5);
  }

  function drawCanopyCluster(ctx, cx, cy, rx, ry, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
    ctx.beginPath();
    ctx.ellipse(cx - rx * 0.18, cy - ry * 0.25, rx * 0.6, ry * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawBonsai(ctx, bonsaiCase, config, timeSec) {
    const x = config.BONSAI_X;
    const groundY = config.GROUND_Y;
    const totalHeightPx = bonsaiCase.actualHeightCm * config.PX_PER_CM;
    const topY = groundY - totalHeightPx;
    const sway = Math.sin(timeSec * 1.4) * 2.2;

    drawPot(ctx, x, groundY, bonsaiCase.potColor);

    const potTopY = groundY - 26;
    const midY = (potTopY + topY) * 0.5;
    const leanX = bonsaiCase.trunkStyle === "windswept" ? 34 : bonsaiCase.trunkStyle === "slanting" ? -24 : 12;

    // Main trunk
    ctx.strokeStyle = "#5c402c";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, potTopY);
    ctx.quadraticCurveTo(x + leanX, midY, x + sway * 0.5, topY + 26);
    ctx.stroke();

    // Secondary branch
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(x + leanX * 0.5, midY + 10);
    ctx.quadraticCurveTo(x - 36, midY - 12, x - 48 + sway, midY - 26);
    ctx.stroke();

    // Foliage pads; highest pad aligns cleanly with topY
    drawCanopyCluster(ctx, x - 48 + sway, midY - 30, 34, 18, bonsaiCase.canopyColor);
    drawCanopyCluster(ctx, x + 36 + sway * 0.8, midY - 8, 30, 16, bonsaiCase.canopyColor);
    drawCanopyCluster(ctx, x + sway * 0.5, topY + 14, 42, 16, bonsaiCase.canopyColor);

    // Subtle apex marker dot when close
    ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
    ctx.beginPath();
    ctx.arc(x + sway * 0.5, topY, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ns.RendererBonsai = {
    drawBonsai,
  };
})(window);
