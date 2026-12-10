"use strict";

const canvas = document.querySelector("#game-canvas");
const studio = document.querySelector(".studio");
const startScreen = document.querySelector("#start-screen");
const gameScreen = document.querySelector("#game-screen");
const instructionsDialog = document.querySelector("#instructions-dialog");
const settingsDialog = document.querySelector("#settings-dialog");

if (
  canvas instanceof HTMLCanvasElement &&
  studio instanceof HTMLElement &&
  startScreen instanceof HTMLElement &&
  gameScreen instanceof HTMLElement &&
  instructionsDialog instanceof HTMLDialogElement &&
  settingsDialog instanceof HTMLDialogElement
) {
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

    const startButton = document.querySelector("#start-game");
    const backButton = document.querySelector("#back-to-menu");
    const instructionsButton = document.querySelector("#how-to-play");
    const settingsButton = document.querySelector("#open-settings");
    const closeButtons = document.querySelectorAll(".dialog-close");
    const reducedMotion = document.querySelector("#reduced-motion");
    const highContrast = document.querySelector("#high-contrast");

    if (startButton instanceof HTMLButtonElement) {
      startButton.addEventListener("click", () => {
        startScreen.hidden = true;
        gameScreen.hidden = false;
        requestAnimationFrame(render);
        const title = document.querySelector("#game-screen-title");
        if (title instanceof HTMLElement) title.focus();
      });
    }

    if (backButton instanceof HTMLButtonElement) {
      backButton.addEventListener("click", () => {
        gameScreen.hidden = true;
        startScreen.hidden = false;
        startButton instanceof HTMLElement && startButton.focus();
      });
    }

    if (instructionsButton instanceof HTMLButtonElement) {
      instructionsButton.addEventListener("click", () => instructionsDialog.showModal());
    }

    if (settingsButton instanceof HTMLButtonElement) {
      settingsButton.addEventListener("click", () => settingsDialog.showModal());
    }

    closeButtons.forEach((button) => {
      if (button instanceof HTMLButtonElement) {
        button.addEventListener("click", () => {
          const dialog = button.closest("dialog");
          if (dialog instanceof HTMLDialogElement) dialog.close();
        });
      }
    });

    if (reducedMotion instanceof HTMLInputElement) {
      reducedMotion.addEventListener("change", () => {
        studio.classList.toggle("reduce-motion", reducedMotion.checked);
      });
    }

    if (highContrast instanceof HTMLInputElement) {
      highContrast.addEventListener("change", () => {
        studio.classList.toggle("high-contrast", highContrast.checked);
      });
    }
  }
}
