/**
 * Core mathematical constants and trigonometry helpers for the hypsometer.
 */
(function (global) {
  "use strict";

  const ns = (global.BonsaiGame = global.BonsaiGame || {});

  const CONFIG = {
    CANVAS_WIDTH: 960,
    CANVAS_HEIGHT: 540,
    GROUND_Y: 440,
    BONSAI_X: 690,
    PX_PER_CM: 4.5,
    EYE_HEIGHT_CM: 12.0,
    MIN_DISTANCE_CM: 20,
    MAX_DISTANCE_CM: 80,
    MIN_ANGLE_DEG: 5,
    MAX_ANGLE_DEG: 75,
  };

  function degToRad(deg) {
    return (deg * Math.PI) / 180;
  }

  function radToDeg(rad) {
    return (rad * 180) / Math.PI;
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  /**
   * Computes measured height in cm using H = h0 + d * tan(theta).
   */
  function computeMeasuredHeight(eyeHeightCm, distanceCm, angleDeg) {
    const tanTheta = Math.tan(degToRad(angleDeg));
    return eyeHeightCm + distanceCm * tanTheta;
  }

  /**
   * Computes the exact elevation angle in degrees to hit a target height.
   */
  function computeTargetAngle(eyeHeightCm, distanceCm, targetHeightCm) {
    const rise = targetHeightCm - eyeHeightCm;
    return radToDeg(Math.atan2(rise, distanceCm));
  }

  /**
   * Evaluates player accuracy and awards 0-3 stars.
   */
  function evaluateGuess(guessCm, actualCm, toleranceCm) {
    const error = Math.abs(guessCm - actualCm);
    if (error <= toleranceCm * 0.35) {
      return { passed: true, stars: 3, points: 300, error };
    }
    if (error <= toleranceCm * 0.7) {
      return { passed: true, stars: 2, points: 200, error };
    }
    if (error <= toleranceCm) {
      return { passed: true, stars: 1, points: 100, error };
    }
    return { passed: false, stars: 0, points: 0, error };
  }

  ns.CONFIG = CONFIG;
  ns.MathUtil = {
    degToRad,
    radToDeg,
    clamp,
    computeMeasuredHeight,
    computeTargetAngle,
    evaluateGuess,
  };
})(window);
