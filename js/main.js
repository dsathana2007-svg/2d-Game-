/**
 * Entry point: initializes subsystems, binds UI events, and runs the 60fps loop.
 */
(function (global) {
  "use strict";

  const ns = (global.BonsaiGame = global.BonsaiGame || {});

  function bootstrap() {
    const canvas = document.getElementById("game-canvas");
    const ctx = canvas.getContext("2d");
    const config = ns.CONFIG;

    const audio = new ns.SoundEngine();
    const particles = new ns.ParticleSystem();
    const hud = ns.Hud.createHudController();

    let game = null;
    const notebook = ns.Notebook.createNotebookController((idx) => {
      if (game) game.loadCase(idx);
    });

    game = ns.GameController.createGameController(hud, notebook, audio, particles, config);

    ns.Input.bindInput(canvas, game.state, config, () => game.syncHud());

    hud.els.sliderDistance.addEventListener("input", (e) => {
      game.state.distanceCm = Number(e.target.value);
      game.syncHud();
    });

    hud.els.sliderAngle.addEventListener("input", (e) => {
      game.state.angleDeg = Number(e.target.value);
      game.syncHud();
    });

    document.getElementById("btn-submit").addEventListener("click", () => game.submitGuess());
    document.getElementById("btn-hint").addEventListener("click", () => game.showHint());
    document.getElementById("btn-sound").addEventListener("click", () => game.toggleSound());
    document.getElementById("btn-notebook").addEventListener("click", () => game.openNotebook());
    document.getElementById("btn-prev").addEventListener("click", () => game.prevCase());
    document.getElementById("btn-next").addEventListener("click", () => game.nextCase());
    document.getElementById("btn-reset").addEventListener("click", () => game.resetAll());

    hud.els.inputHeight.addEventListener("keydown", (e) => {
      if (e.key === "Enter") game.submitGuess();
    });

    game.loadCase(0);

    let lastTs = performance.now();
    function frame(now) {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const timeSec = now / 1000;

      ctx.clearRect(0, 0, config.CANVAS_WIDTH, config.CANVAS_HEIGHT);
      ns.RendererBg.drawSkyAndHills(ctx, config.CANVAS_WIDTH, config.CANVAS_HEIGHT, timeSec);
      ns.RendererBg.drawGardenBench(ctx, config.CANVAS_WIDTH, config.CANVAS_HEIGHT, config);
      ns.RendererTools.drawHeightScale(ctx, config);
      ns.RendererBonsai.drawBonsai(ctx, game.currentCase(), config, timeSec);
      const origin = ns.RendererTools.drawDetectiveAndHypsometer(ctx, game.state, config);
      ns.RendererTools.drawSightlineAndTriangle(ctx, origin, game.state, config);

      particles.update(dt, config.CANVAS_WIDTH, config.CANVAS_HEIGHT);
      particles.draw(ctx);

      global.requestAnimationFrame(frame);
    }

    global.requestAnimationFrame(frame);
  }

  global.addEventListener("DOMContentLoaded", bootstrap);
})(window);
