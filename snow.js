(function () {
  "use strict";

  if (window.__snowEffectInitialized) return;
  window.__snowEffectInitialized = true;

  const symbols = ["\u2744", "\u2745", "\u2746"];
  const snowCount = 25;
  let canvas = null;
  let animationId = null;
  let resizeHandler = null;

  function isAllowed() {
    return !window.location.pathname.toLowerCase().includes("/deposit");
  }

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  function start() {
    if (!isAllowed() || canvas || !document.body) return;

    canvas = document.createElement("canvas");
    canvas.id = "snow-effect";
    canvas.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;background:transparent!important;pointer-events:none;z-index:9999;";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      stop();
      return;
    }

    let width, height;
    resizeHandler = function () {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resizeHandler();

    const flakes = Array.from({ length: snowCount }, () => ({
      x: random(0, width),
      y: random(0, height),
      radius: random(1.5, 4.5),
      speed: random(1, 3),
      wind: random(-0.5, 1.5),
      symbol: symbols[Math.floor(Math.random() * symbols.length)]
    }));

    function animate() {
      if (!isAllowed()) {
        stop();
        return;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      flakes.forEach((flake) => {
        ctx.font = flake.radius * 2 + "px Arial, Segoe UI Symbol, sans-serif";
        ctx.fillText(flake.symbol, flake.x, flake.y);
        flake.y += flake.speed;
        flake.x += flake.wind;

        if (flake.y > height) {
          flake.y = -10;
          flake.x = random(0, width);
        }
        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;
      });

      animationId = requestAnimationFrame(animate);
    }

    window.addEventListener("resize", resizeHandler);
    animate();
  }

  function stop() {
    if (animationId !== null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
    if (resizeHandler) {
      window.removeEventListener("resize", resizeHandler);
      resizeHandler = null;
    }
    if (canvas) {
      canvas.remove();
      canvas = null;
    }
  }

  function checkPage() {
    if (isAllowed()) start();
    else stop();
  }

  function init() {
    checkPage();
    setInterval(checkPage, 500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
