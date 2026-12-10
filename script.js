"use strict";

const canvas = document.querySelector("#game-canvas");

if (canvas instanceof HTMLCanvasElement) {
  const context = canvas.getContext("2d");

  if (context) {
    const render = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = window.devicePixelRatio || 1;
      const pixelWidth = Math.round(bounds.width * pixelRatio);
      const pixelHeight = Math.round(bounds.height * pixelRatio);

      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, bounds.width, bounds.height);

      const centerX = bounds.width / 2;
      const centerY = bounds.height / 2;

      context.fillStyle = "#f0dfb9";
      context.fillRect(0, 0, bounds.width, bounds.height);

      context.strokeStyle = "rgba(91, 62, 32, 0.12)";
      context.lineWidth = 1;
      context.beginPath();
      context.ellipse(centerX, centerY, bounds.width * 0.35, bounds.height * 0.33, 0, 0, Math.PI * 2);
      context.stroke();

      context.fillStyle = "#392a1d";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.font = `600 ${Math.max(20, Math.min(34, bounds.width * 0.045))}px Georgia, "Times New Roman", serif`;
      context.fillText("Welcome, adventurer!", centerX, centerY - 12);

      context.fillStyle = "#735633";
      context.font = `${Math.max(12, Math.min(17, bounds.width * 0.022))}px Georgia, "Times New Roman", serif`;
      context.fillText("Your heliostat story starts here.", centerX, centerY + 27);
    };

    if ("ResizeObserver" in window) {
      const resizeObserver = new ResizeObserver(render);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener("resize", render);
    }

    render();
  }
}
