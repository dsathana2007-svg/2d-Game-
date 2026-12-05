/**
 * Lightweight particle system for ambient pollen and case-solved celebrations.
 */
(function (global) {
  "use strict";

  const ns = (global.BonsaiGame = global.BonsaiGame || {});

  class ParticleSystem {
    constructor() {
      this.particles = [];
    }

    spawnAmbient(w, h) {
      if (this.particles.length < 28 && Math.random() < 0.25) {
        this.particles.push({
          x: Math.random() * w,
          y: Math.random() * (h - 100),
          vx: 8 + Math.random() * 14,
          vy: -4 + Math.random() * 8,
          life: 4 + Math.random() * 4,
          maxLife: 8,
          size: 2 + Math.random() * 2,
          color: "rgba(255, 250, 205, 0.75)",
        });
      }
    }

    spawnCelebration(x, y) {
      const palette = ["#2e7d4f", "#d99b26", "#e06c75", "#56b6c2"];
      for (let i = 0; i < 36; i++) {
        const angle = (Math.PI * 2 * i) / 36;
        const speed = 60 + Math.random() * 130;
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 60,
          life: 1.4 + Math.random() * 0.6,
          maxLife: 2.0,
          size: 3 + Math.random() * 3,
          color: palette[i % palette.length],
          gravity: 180,
        });
      }
    }

    update(dt, w, h) {
      this.spawnAmbient(w, h);
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.gravity) p.vy += p.gravity * dt;
        p.life -= dt;
        if (p.life <= 0 || p.x > w + 20) {
          this.particles.splice(i, 1);
        }
      }
    }

    draw(ctx) {
      for (const p of this.particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life / p.maxLife));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  }

  ns.ParticleSystem = ParticleSystem;
})(window);
