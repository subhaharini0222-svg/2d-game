"use strict";

const canvas = document.querySelector("#game-canvas");
const studio = document.querySelector(".studio");
const startScreen = document.querySelector("#start-screen");
const levelTwoIntroScreen = document.querySelector("#level-two-intro-screen");
const gameScreen = document.querySelector("#game-screen");
const startButton = document.querySelector("#start-game");
const levelTwoMenuButton = document.querySelector("#level-two-menu-button");
const enterLevelTwoButton = document.querySelector("#enter-level-two");
const levelTwoIntroBackButton = document.querySelector("#level-two-intro-back");
const backButton = document.querySelector("#back-to-menu");
const instructionsButton = document.querySelector("#how-to-play");
const settingsButton = document.querySelector("#open-settings");
const instructionsDialog = document.querySelector("#instructions-dialog");
const settingsDialog = document.querySelector("#settings-dialog");
const pauseButton = document.querySelector("#pause-game");
const pauseOverlay = document.querySelector("#pause-overlay");
const resumeButton = document.querySelector("#resume-game");
const restartLevelButton = document.querySelector("#restart-level");
const pauseMainMenuButton = document.querySelector("#pause-main-menu");
const rotateLeftButton = document.querySelector("#rotate-left");
const rotateRightButton = document.querySelector("#rotate-right");
const switchMirrorButton = document.querySelector("#switch-mirror");
const pressureMeter = document.querySelector("#pressure-meter");
const pressureFill = document.querySelector("#pressure-fill");
const pressureValue = document.querySelector("#pressure-value");
const scoreValue = document.querySelector("#score-value");
const highScoreValue = document.querySelector("#high-score-value");
const alignmentCountValue = document.querySelector("#alignment-count");
const remainingTimeValue = document.querySelector("#remaining-time");
const lowTimeWarning = document.querySelector("#low-time-warning");
const timerDisplay = document.querySelector(".hud-timer");
const levelOneDifficulty = document.querySelector("#level-one-difficulty");
const difficultyStageLabel = document.querySelector("#difficulty-stage-label");
const difficultyWarning = document.querySelector("#difficulty-warning");
const difficultyProgress = document.querySelector("#difficulty-progress");
const difficultyProgressFill = document.querySelector("#difficulty-progress-fill");
const collectorNotification = document.querySelector("#collector-notification");
const canvasFrame = document.querySelector(".canvas-frame");
const mirrorAngleLabel = document.querySelector("#mirror-angle");
const mirrorDirection = document.querySelector("#mirror-direction");
const activeMirrorLabel = document.querySelector("#active-mirror-label");
const sunlightStatus = document.querySelector("#sunlight-status");
const sunlightStatusText = document.querySelector("#sunlight-status-text");
const pressureWidget = document.querySelector(".pressure-widget");
const pressureState = document.querySelector("#pressure-state");
const pressureWarning = document.querySelector("#pressure-warning");
const inkWarning = document.querySelector("#ink-warning");
const activeGameScreen = document.querySelector("#active-game-screen");
const gameOverScreen = document.querySelector("#game-over-screen");
const restartButton = document.querySelector("#restart-game");
const gameOverMenuButton = document.querySelector("#game-over-menu");
const gameOverTitle = document.querySelector("#game-over-title");
const finalScore = document.querySelector("#final-score");
const gameOverMessage = document.querySelector("#game-over-message");
const gameOverMissionStatus = document.querySelector("#game-over-mission-status");
const tutorialPanel = document.querySelector("#tutorial-panel");
const tutorialStepLabel = document.querySelector("#tutorial-step-label");
const tutorialProgressLabel = document.querySelector("#tutorial-progress-label");
const tutorialProgress = document.querySelector("#tutorial-progress");
const tutorialProgressFill = document.querySelector("#tutorial-progress-fill");
const tutorialTitle = document.querySelector("#tutorial-title");
const tutorialInstruction = document.querySelector("#tutorial-instruction");
const tutorialNextButton = document.querySelector("#tutorial-next");
const musicToggleButton = document.querySelector("#music-toggle");
const settingsMusicToggle = document.querySelector("#settings-music-toggle");
const volumeControl = document.querySelector("#volume-control");
const muteButton = document.querySelector("#mute-audio");
const effectsToggleButton = document.querySelector("#settings-effects-toggle");
const difficultySelect = document.querySelector("#difficulty-select");
const resetSettingsButton = document.querySelector("#reset-settings");
const settingsBackMenuButton = document.querySelector("#settings-back-menu");
const levelCompleteScreen = document.querySelector("#level-complete-screen");
const levelTwoCompleteScreen = document.querySelector("#level-two-complete-screen");
const finalVictoryScreen = document.querySelector("#final-victory-screen");
const completedScore = document.querySelector("#completed-score");
const completedAlignments = document.querySelector("#completed-alignments");
const completedTime = document.querySelector("#completed-time");
const completedMissionStatus = document.querySelector("#completed-mission-status");
const starRating = document.querySelector("#star-rating");
const starRatingLabel = document.querySelector("#star-rating-label");
const continueLevelTwoButton = document.querySelector("#continue-level-two");
const replayLevelOneButton = document.querySelector("#replay-level-one");
const victoryMainMenuButton = document.querySelector("#victory-main-menu");
const gameOverAlignments = document.querySelector("#game-over-alignments");
const levelNumber = document.querySelector("#level-number");
const levelObjectiveLabel = document.querySelector("#level-objective-label");
const levelObjectiveTitle = document.querySelector("#level-objective-title");
const collectorMotionLabel = document.querySelector("#collector-motion-label");
const collectorMotionArrow = document.querySelector(".collector-motion-arrow");
const levelTwoProgressContainer = document.querySelector("#level-two-progress-container");
const levelTwoProgress = document.querySelector("#level-two-progress");
const levelTwoProgressFill = document.querySelector("#level-two-progress-fill");
const levelTwoProgressLabel = document.querySelector("#level-two-progress-label");
const levelTwoLaneStatus = document.querySelector("#level-two-lane-status");
const levelTwoUpperStatus = document.querySelector("#level-two-upper-status");
const levelTwoLowerStatus = document.querySelector("#level-two-lower-status");
const collectorDirectionWarning = document.querySelector("#collector-direction-warning");
const levelTwoCompletedScore = document.querySelector("#level-two-completed-score");
const levelTwoCollectorsLit = document.querySelector("#level-two-collectors-lit");
const levelTwoCompletedTime = document.querySelector("#level-two-completed-time");
const levelTwoStarRating = document.querySelector("#level-two-star-rating");
const levelTwoStarLabel = document.querySelector("#level-two-star-label");
const continueFinalVictoryButton = document.querySelector("#continue-to-final-victory");
const replayLevelTwoButton = document.querySelector("#replay-level-two");
const levelTwoCompletionMenuButton = document.querySelector("#level-two-completion-menu");
const combinedScoreValue = document.querySelector("#combined-score");
const playAgainButton = document.querySelector("#play-again");
const finalMainMenuButton = document.querySelector("#final-main-menu");

if (
  canvas instanceof HTMLCanvasElement &&
  studio instanceof HTMLElement &&
  startScreen instanceof HTMLElement &&
  levelTwoIntroScreen instanceof HTMLElement &&
  gameScreen instanceof HTMLElement &&
  startButton instanceof HTMLButtonElement &&
  levelTwoMenuButton instanceof HTMLButtonElement &&
  enterLevelTwoButton instanceof HTMLButtonElement &&
  levelTwoIntroBackButton instanceof HTMLButtonElement &&
  backButton instanceof HTMLButtonElement &&
  instructionsButton instanceof HTMLButtonElement &&
  settingsButton instanceof HTMLButtonElement &&
  instructionsDialog instanceof HTMLDialogElement &&
  settingsDialog instanceof HTMLDialogElement &&
  pauseButton instanceof HTMLButtonElement &&
  pauseOverlay instanceof HTMLElement &&
  resumeButton instanceof HTMLButtonElement &&
  restartLevelButton instanceof HTMLButtonElement &&
  pauseMainMenuButton instanceof HTMLButtonElement &&
  rotateLeftButton instanceof HTMLButtonElement &&
  rotateRightButton instanceof HTMLButtonElement &&
  switchMirrorButton instanceof HTMLButtonElement &&
  pressureMeter instanceof HTMLElement &&
  pressureFill instanceof HTMLElement &&
  pressureValue instanceof HTMLElement &&
  scoreValue instanceof HTMLElement &&
  highScoreValue instanceof HTMLElement &&
  alignmentCountValue instanceof HTMLElement &&
  remainingTimeValue instanceof HTMLElement &&
  lowTimeWarning instanceof HTMLElement &&
  timerDisplay instanceof HTMLElement &&
  levelOneDifficulty instanceof HTMLElement &&
  difficultyStageLabel instanceof HTMLElement &&
  difficultyWarning instanceof HTMLElement &&
  difficultyProgress instanceof HTMLElement &&
  difficultyProgressFill instanceof HTMLElement &&
  collectorNotification instanceof HTMLElement &&
  canvasFrame instanceof HTMLElement &&
  mirrorAngleLabel instanceof HTMLElement &&
  mirrorDirection instanceof HTMLElement &&
  activeMirrorLabel instanceof HTMLElement &&
  sunlightStatus instanceof HTMLElement &&
  sunlightStatusText instanceof HTMLElement &&
  pressureWidget instanceof HTMLElement &&
  pressureState instanceof HTMLElement &&
  pressureWarning instanceof HTMLElement &&
  inkWarning instanceof HTMLElement &&
  activeGameScreen instanceof HTMLElement &&
  gameOverScreen instanceof HTMLElement &&
  restartButton instanceof HTMLButtonElement &&
  gameOverMenuButton instanceof HTMLButtonElement &&
  gameOverTitle instanceof HTMLElement &&
  finalScore instanceof HTMLElement &&
  gameOverMessage instanceof HTMLElement &&
  gameOverMissionStatus instanceof HTMLElement &&
  tutorialPanel instanceof HTMLElement &&
  tutorialStepLabel instanceof HTMLElement &&
  tutorialProgressLabel instanceof HTMLElement &&
  tutorialProgress instanceof HTMLElement &&
  tutorialProgressFill instanceof HTMLElement &&
  tutorialTitle instanceof HTMLElement &&
  tutorialInstruction instanceof HTMLElement &&
  tutorialNextButton instanceof HTMLButtonElement &&
  musicToggleButton instanceof HTMLButtonElement &&
  settingsMusicToggle instanceof HTMLButtonElement &&
  volumeControl instanceof HTMLInputElement &&
  muteButton instanceof HTMLButtonElement &&
  effectsToggleButton instanceof HTMLButtonElement &&
  difficultySelect instanceof HTMLSelectElement &&
  resetSettingsButton instanceof HTMLButtonElement &&
  settingsBackMenuButton instanceof HTMLButtonElement &&
  levelCompleteScreen instanceof HTMLElement &&
  levelTwoCompleteScreen instanceof HTMLElement &&
  finalVictoryScreen instanceof HTMLElement &&
  completedScore instanceof HTMLElement &&
  completedAlignments instanceof HTMLElement &&
  completedTime instanceof HTMLElement &&
  completedMissionStatus instanceof HTMLElement &&
  starRating instanceof HTMLElement &&
  starRatingLabel instanceof HTMLElement &&
  continueLevelTwoButton instanceof HTMLButtonElement &&
  replayLevelOneButton instanceof HTMLButtonElement &&
  victoryMainMenuButton instanceof HTMLButtonElement &&
  gameOverAlignments instanceof HTMLElement &&
  levelNumber instanceof HTMLElement &&
  levelObjectiveLabel instanceof HTMLElement &&
  levelObjectiveTitle instanceof HTMLElement &&
  collectorMotionLabel instanceof HTMLElement &&
  collectorMotionArrow instanceof HTMLElement &&
  levelTwoProgressContainer instanceof HTMLElement &&
  levelTwoProgress instanceof HTMLElement &&
  levelTwoProgressFill instanceof HTMLElement &&
  levelTwoProgressLabel instanceof HTMLElement &&
  levelTwoLaneStatus instanceof HTMLElement &&
  levelTwoUpperStatus instanceof HTMLElement &&
  levelTwoLowerStatus instanceof HTMLElement &&
  collectorDirectionWarning instanceof HTMLElement &&
  levelTwoCompletedScore instanceof HTMLElement &&
  levelTwoCollectorsLit instanceof HTMLElement &&
  levelTwoCompletedTime instanceof HTMLElement &&
  levelTwoStarRating instanceof HTMLElement &&
  levelTwoStarLabel instanceof HTMLElement &&
  continueFinalVictoryButton instanceof HTMLButtonElement &&
  replayLevelTwoButton instanceof HTMLButtonElement &&
  levelTwoCompletionMenuButton instanceof HTMLButtonElement &&
  combinedScoreValue instanceof HTMLElement &&
  playAgainButton instanceof HTMLButtonElement &&
  finalMainMenuButton instanceof HTMLButtonElement
) {
  const context = canvas.getContext("2d");
  const reducedMotion = document.querySelector("#reduced-motion");
  const highContrast = document.querySelector("#high-contrast");
  const difficultyIndicator = document.querySelector("#level-two-difficulty strong");
  const closeButtons = document.querySelectorAll(".dialog-close");
  const gameTitle = document.querySelector("#game-screen-title");

  if (context) {
    const maxMirrorOffset = 0.55;
    const mirrorStep = 0.025;
    let mirrorOffset = 0;
    let targetMirrorOffset = 0;
    let mirrorOffsets = [0, 0];
    let targetMirrorOffsets = [0, 0];
    let activeMirrorIndex = 0;
    let pressure = 20;
    let score = 0;
    let highScore = 0;
    let alignmentCount = 0;
    let remainingTime = 120;
    let levelOnePlayTime = 0;
    let activeLevel = 1;
    let levelTwoUnlocked = false;
    let levelOneTutorialCompleted = false;
    let levelTwoProgressByLane = [0, 0];
    let levelOneFinalScore = 0;
    let levelTwoFinalScore = 0;
    let lastCollectorDirections = [null, null];
    let directionWarningUntil = 0;
    let directionWarningLanes = [];
    let illuminatedCollectorIndices = [];
    let collectorSuccessAt = [-Infinity, -Infinity];
    let collectorNotificationUntil = -Infinity;
    let elapsed = 0;
    let previousFrame = 0;
    let animationFrame = null;
    let paused = false;
    let gameOver = false;
    let draggingMirror = false;
    let tutorialActive = false;
    let tutorialCompletePending = false;
    let tutorialStep = 0;
    let tutorialHasRotated = false;
    let tutorialSawBeamMiss = false;
    let tutorialSawInkBlock = false;
    let tutorialSawInkClear = false;
    let tutorialSawAlignment = false;
    let tutorialPressureBaseline = 20;
    let tutorialPressurePeak = 20;
    let tutorialSawPressureRise = false;
    let tutorialSawPressureFall = false;
    let tutorialHazardStart = 0;
    let tutorialSpillPosition = null;
    let victoryShown = false;
    let finalVictoryShown = false;
    let gameOverReason = "pressure";
    let lastPressureStatus = "safe";
    let musicEnabled = true;
    let effectsEnabled = true;
    let audioMuted = false;
    let volume = Number(volumeControl.value) / 100;
    let difficulty = difficultySelect.value;
    let audioContext = null;
    let masterGain = null;
    let musicGain = null;
    let effectsGain = null;
    let musicTimer = null;
    let musicNoteIndex = 0;
    let lastEffectAt = 0;
    let lastMirrorEffectAt = 0;
    const settingsStorageKey = "ink-stroke-heliostat-settings";
    const highScoreStorageKey = "ink-stroke-heliostat-high-score";
    const levelOneCompletedStorageKey = "ink-stroke-heliostat-level-one-completed";
    const settingsDefaults = {
      musicEnabled: true,
      effectsEnabled: true,
      audioMuted: false,
      volume: 35,
      difficulty: "standard",
      reducedMotion: false,
      highContrast: false,
    };

    const loadSavedSettings = () => {
      let serialized;
      try {
        serialized = window.localStorage.getItem(settingsStorageKey);
      } catch (error) {
        console.error("Unable to read saved game settings.", error);
        return null;
      }

      if (serialized === null) return null;

      let saved;
      try {
        saved = JSON.parse(serialized);
      } catch (error) {
        console.error("Saved game settings could not be parsed.", error);
        return null;
      }

      if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
        console.error("Saved game settings have an invalid format.");
        return null;
      }

      const settings = { ...settingsDefaults };
      ["musicEnabled", "effectsEnabled", "audioMuted", "reducedMotion", "highContrast"].forEach((key) => {
        if (typeof saved[key] === "boolean") settings[key] = saved[key];
        else if (key in saved) console.warn(`Ignoring invalid saved setting: ${key}.`);
      });
      if (Number.isFinite(saved.volume) && saved.volume >= 0 && saved.volume <= 100) {
        settings.volume = saved.volume;
      } else if ("volume" in saved) {
        console.warn("Ignoring invalid saved setting: volume.");
      }
      if (["gentle", "standard", "challenging"].includes(saved.difficulty)) {
        settings.difficulty = saved.difficulty;
      } else if ("difficulty" in saved) {
        console.warn("Ignoring invalid saved setting: difficulty.");
      }
      return settings;
    };

    const loadSavedHighScore = () => {
      let serialized;
      try {
        serialized = window.localStorage.getItem(highScoreStorageKey);
      } catch (error) {
        console.error("Unable to read the saved high score.", error);
        return 0;
      }

      if (serialized === null) return 0;
      const savedHighScore = Number(serialized);
      if (Number.isSafeInteger(savedHighScore) && savedHighScore >= 0) return savedHighScore;
      console.warn("Ignoring invalid saved high score.");
      return 0;
    };

    const loadLevelOneCompletion = () => {
      try {
        return window.localStorage.getItem(levelOneCompletedStorageKey) === "true";
      } catch (error) {
        console.error("Unable to read Level 1 completion.", error);
        return false;
      }
    };

    const saveLevelOneCompletion = () => {
      try {
        window.localStorage.setItem(levelOneCompletedStorageKey, "true");
      } catch (error) {
        console.error("Unable to save Level 1 completion.", error);
      }
    };

    const saveHighScore = (candidateScore) => {
      if (candidateScore <= highScore) return;
      highScore = candidateScore;
      try {
        window.localStorage.setItem(highScoreStorageKey, String(highScore));
      } catch (error) {
        console.error("Unable to save the high score.", error);
      }
    };

    highScore = loadSavedHighScore();
    levelTwoUnlocked = loadLevelOneCompletion();

    const loadedSettings = loadSavedSettings();
    if (loadedSettings) {
      musicEnabled = loadedSettings.musicEnabled;
      effectsEnabled = loadedSettings.effectsEnabled;
      audioMuted = loadedSettings.audioMuted;
      volume = loadedSettings.volume / 100;
      difficulty = loadedSettings.difficulty;
      volumeControl.value = String(loadedSettings.volume);
      difficultySelect.value = difficulty;
      if (reducedMotion instanceof HTMLInputElement) {
        reducedMotion.checked = loadedSettings.reducedMotion;
        studio.classList.toggle("reduce-motion", loadedSettings.reducedMotion);
      }
      if (highContrast instanceof HTMLInputElement) {
        highContrast.checked = loadedSettings.highContrast;
        studio.classList.toggle("high-contrast", loadedSettings.highContrast);
      }
    }

    const levelOneAlignmentGoal = 5;
    const levelOneDifficultyStages = [
      { label: "Warm-up", speed: 1, alignmentTolerance: 1, inkPeriod: 1, pathStage: 0 },
      { label: "Quickened", speed: 1.1, alignmentTolerance: 0.94, inkPeriod: 0.92, pathStage: 1 },
      { label: "Weaving path", speed: 1.2, alignmentTolerance: 0.88, inkPeriod: 0.84, pathStage: 2 },
      { label: "Final challenge", speed: 1.3, alignmentTolerance: 0.82, inkPeriod: 0.76, pathStage: 3 },
    ];
    const getLevelOneDifficultyIndex = () => Math.min(
      levelOneDifficultyStages.length - 1,
      Math.floor(levelOnePlayTime / 30),
    );
    const getLevelOneDifficulty = () => activeLevel === 1 && !tutorialActive
      ? levelOneDifficultyStages[getLevelOneDifficultyIndex()]
      : levelOneDifficultyStages[0];
    const levelTwoAlignmentGoalPerLane = 1;
    const levelTwoAlignmentGoal = levelTwoAlignmentGoalPerLane * 2;
    const difficultyProfiles = {
      gentle: {
        levelTwoTime: 95,
        pressureMultiplier: 0.72,
        collectorSpeedMultiplier: 0.86,
        inkPeriodMultiplier: 1.25,
      },
      standard: {
        levelTwoTime: 75,
        pressureMultiplier: 1,
        collectorSpeedMultiplier: 1,
        inkPeriodMultiplier: 1,
      },
      challenging: {
        levelTwoTime: 70,
        pressureMultiplier: 1.2,
        collectorSpeedMultiplier: 1.12,
        inkPeriodMultiplier: 0.84,
      },
    };
    const getDifficultyProfile = () => difficultyProfiles[difficulty];

    const unlockAudio = () => {
      if (!audioContext) {
        if (!window.AudioContext) return false;
        audioContext = new window.AudioContext();
        masterGain = audioContext.createGain();
        musicGain = audioContext.createGain();
        effectsGain = audioContext.createGain();
        musicGain.gain.value = 0;
        effectsGain.gain.value = 0.65;
        masterGain.gain.value = audioMuted ? 0 : volume;
        musicGain.connect(masterGain);
        effectsGain.connect(masterGain);
        masterGain.connect(audioContext.destination);
      }

      if (audioContext.state === "suspended") {
        const resumePromise = audioContext.resume();
        if (resumePromise && typeof resumePromise.catch === "function") {
          resumePromise.catch((error) => console.error("Unable to resume game audio.", error));
        }
      }
      return true;
    };

    const syncAudioButtons = () => {
      musicToggleButton.textContent = musicEnabled ? "Music: On" : "Music: Off";
      settingsMusicToggle.textContent = musicEnabled ? "Music: On" : "Music: Off";
      effectsToggleButton.textContent = effectsEnabled ? "Effects: On" : "Effects: Off";
      musicToggleButton.setAttribute("aria-pressed", String(musicEnabled));
      settingsMusicToggle.setAttribute("aria-pressed", String(musicEnabled));
      effectsToggleButton.setAttribute("aria-pressed", String(effectsEnabled));
      muteButton.textContent = audioMuted ? "Unmute" : "Mute";
      muteButton.setAttribute("aria-pressed", String(audioMuted));
    };

    const scheduleMusicNote = () => {
      if (!audioContext || !musicGain || audioMuted || !musicEnabled || gameScreen.hidden || paused || gameOver || victoryShown || tutorialCompletePending) return;
      const melody = [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23];
      const now = audioContext.currentTime + 0.025;
      const oscillator = audioContext.createOscillator();
      const envelope = audioContext.createGain();
      const noteLength = 1.25;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(melody[musicNoteIndex % melody.length], now);
      envelope.gain.setValueAtTime(0.0001, now);
      envelope.gain.exponentialRampToValueAtTime(0.32, now + 0.18);
      envelope.gain.exponentialRampToValueAtTime(0.0001, now + noteLength);
      oscillator.connect(envelope);
      envelope.connect(musicGain);
      oscillator.start(now);
      oscillator.stop(now + noteLength + 0.03);
      musicNoteIndex += 1;
      musicTimer = window.setTimeout(() => {
        musicTimer = null;
        scheduleMusicNote();
      }, 1700);
    };

    const updateMusicPlayback = () => {
      if (!musicGain || !audioContext) return;
      const shouldPlay = musicEnabled
        && !audioMuted
        && !gameScreen.hidden
        && !paused
        && !gameOver
        && !victoryShown
        && !tutorialCompletePending;
      musicGain.gain.setTargetAtTime(shouldPlay ? 0.12 : 0, audioContext.currentTime, 0.12);
      if (shouldPlay && musicTimer === null) scheduleMusicNote();
      if (!shouldPlay && musicTimer !== null) {
        window.clearTimeout(musicTimer);
        musicTimer = null;
      }
    };

    const updateMasterVolume = () => {
      if (masterGain && audioContext) {
        masterGain.gain.setTargetAtTime(
          audioMuted ? 0 : volume,
          audioContext.currentTime,
          0.035,
        );
      }
    };

    const persistSettings = () => {
      const settings = {
        musicEnabled,
        effectsEnabled,
        audioMuted,
        volume: Math.round(volume * 100),
        difficulty,
        reducedMotion: reducedMotion instanceof HTMLInputElement && reducedMotion.checked,
        highContrast: highContrast instanceof HTMLInputElement && highContrast.checked,
      };
      try {
        window.localStorage.setItem(settingsStorageKey, JSON.stringify(settings));
      } catch (error) {
        console.error("Unable to save game settings.", error);
      }
    };

    const playEffect = (effect) => {
      if (!audioContext || !effectsGain || !effectsEnabled || audioMuted || volume === 0) return;
      const now = audioContext.currentTime;
      if (effect === "mirror" && now - lastMirrorEffectAt < 0.075) return;
      if (now - lastEffectAt < 0.09 && effect !== "mirror") return;
      if (effect === "mirror") lastMirrorEffectAt = now;
      lastEffectAt = now;

      const patterns = {
        mirror: [{ frequency: 510, delay: 0, duration: 0.055, level: 0.15 }],
        collector: [
          { frequency: 660, delay: 0, duration: 0.16, level: 0.22 },
          { frequency: 880, delay: 0.07, duration: 0.17, level: 0.16 },
        ],
        critical: [
          { frequency: 220, delay: 0, duration: 0.13, level: 0.22 },
          { frequency: 165, delay: 0.16, duration: 0.15, level: 0.2 },
        ],
        complete: [
          { frequency: 523.25, delay: 0, duration: 0.22, level: 0.2 },
          { frequency: 659.25, delay: 0.11, duration: 0.22, level: 0.2 },
          { frequency: 783.99, delay: 0.22, duration: 0.22, level: 0.2 },
          { frequency: 1046.5, delay: 0.33, duration: 0.34, level: 0.22 },
        ],
        gameOver: [
          { frequency: 392, delay: 0, duration: 0.2, level: 0.2 },
          { frequency: 311.13, delay: 0.15, duration: 0.22, level: 0.2 },
          { frequency: 233.08, delay: 0.3, duration: 0.3, level: 0.22 },
        ],
      };

      (patterns[effect] || []).forEach((note) => {
        const startAt = now + note.delay;
        const oscillator = audioContext.createOscillator();
        const envelope = audioContext.createGain();
        oscillator.type = effect === "mirror" ? "triangle" : "sine";
        oscillator.frequency.setValueAtTime(note.frequency, startAt);
        envelope.gain.setValueAtTime(0.0001, startAt);
        envelope.gain.exponentialRampToValueAtTime(note.level, startAt + 0.012);
        envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + note.duration);
        oscillator.connect(envelope);
        envelope.connect(effectsGain);
        oscillator.start(startAt);
        oscillator.stop(startAt + note.duration + 0.025);
      });
    };

    const spillSchedules = [
      { x: 0.63, y: 0.565, radiusX: 0.05, radiusY: 0.042, startAt: 5, period: 26 },
      { x: 0.7, y: 0.54, radiusX: 0.052, radiusY: 0.04, startAt: 13, period: 26 },
      { x: 0.57, y: 0.57, radiusX: 0.045, radiusY: 0.04, startAt: 21, period: 26 },
    ];
    const levelTwoSpillSchedules = [
      {
        lane: "upper",
        x: 0.58,
        y: 0.42,
        radiusX: 0.062,
        radiusY: 0.048,
        startAt: 2,
        period: 15,
        motionX: 0.065,
        motionY: 0.014,
        motionSpeed: 0.72,
        phaseOffset: 0,
      },
      {
        lane: "upper",
        x: 0.68,
        y: 0.39,
        radiusX: 0.055,
        radiusY: 0.044,
        startAt: 10,
        period: 18,
        motionX: 0.052,
        motionY: 0.024,
        motionSpeed: 0.58,
        phaseOffset: 1.4,
      },
      {
        lane: "lower",
        x: 0.67,
        y: 0.66,
        radiusX: 0.058,
        radiusY: 0.05,
        startAt: 5,
        period: 16,
        motionX: 0.028,
        motionY: 0.052,
        motionSpeed: 0.82,
        phaseOffset: 0.7,
      },
      {
        lane: "lower",
        x: 0.74,
        y: 0.61,
        radiusX: 0.052,
        radiusY: 0.046,
        startAt: 13,
        period: 19,
        motionX: 0.045,
        motionY: 0.032,
        motionSpeed: 0.64,
        phaseOffset: 2.1,
      },
    ];
    const spillFade = 0.6;
    const spillDuration = 3.2;

    const getSpillOpacity = (phase, fade = spillFade, duration = spillDuration) => {
      let opacity = 0;
      if (phase < fade) opacity = phase / fade;
      else if (phase < fade + duration) opacity = 1;
      else if (phase < fade * 2 + duration) {
        opacity = 1 - (phase - fade - duration) / fade;
      }
      return opacity;
    };

    const makeSpill = (width, height, schedule, opacity, seed, phase = 0, warning = false) => ({
      x: width * (
        schedule.x
        + (schedule.motionX || 0) * Math.sin(phase * (schedule.motionSpeed || 1) + (schedule.phaseOffset || 0))
      ),
      y: height * (
        schedule.y
        + (schedule.motionY || 0) * Math.cos(phase * (schedule.motionSpeed || 1) * 0.82 + (schedule.phaseOffset || 0))
      ),
      radiusX: width * schedule.radiusX,
      radiusY: height * schedule.radiusY,
      opacity,
      seed,
      lane: schedule.lane || null,
      warning,
      active: schedule.lane ? phase >= 1.15 && phase < 4.35 : opacity >= 0.65,
    });

    const getInkSpills = (width, height) => {
      if (tutorialActive) {
        if (tutorialStep !== 3 || elapsed < tutorialHazardStart) return [];
        const phase = ((elapsed - tutorialHazardStart) % 8 + 8) % 8;
        return [makeSpill(
          width,
          height,
          {
            ...(tutorialSpillPosition || { x: 0.65, y: 0.56 }),
            radiusX: 0.06,
            radiusY: 0.046,
          },
          getSpillOpacity(phase, 0.7, 3.6),
          0,
          phase,
        )];
      }

      const schedules = activeLevel === 2 ? levelTwoSpillSchedules : spillSchedules;
      return schedules.map((schedule, index) => {
        const progressionMultiplier = activeLevel === 1 ? getLevelOneDifficulty().inkPeriod : 1;
        const periodMultiplier = getDifficultyProfile().inkPeriodMultiplier * progressionMultiplier;
        const period = schedule.period * periodMultiplier;
        const startAt = schedule.startAt * periodMultiplier;
        const phase = ((elapsed - startAt) % period + period) % period;
        const warningDuration = activeLevel === 2 ? 1.15 : spillFade;
        const activeDuration = activeLevel === 2 ? 3.2 : spillDuration;
        const warning = activeLevel === 2
          ? phase < warningDuration || phase > period - warningDuration
          : false;
        return makeSpill(
          width,
          height,
          schedule,
          warning && phase > period - warningDuration
            ? 0.22
            : getSpillOpacity(phase, warningDuration, activeDuration),
          index,
          phase,
          warning,
        );
      });
    };

    const segmentEllipseIntersection = (start, end, spill) => {
      const startX = (start.x - spill.x) / spill.radiusX;
      const startY = (start.y - spill.y) / spill.radiusY;
      const deltaX = (end.x - start.x) / spill.radiusX;
      const deltaY = (end.y - start.y) / spill.radiusY;
      const a = deltaX * deltaX + deltaY * deltaY;
      const b = 2 * (startX * deltaX + startY * deltaY);
      const c = startX * startX + startY * startY - 1;
      const discriminant = b * b - 4 * a * c;

      if (discriminant < 0 || a === 0) return null;
      const entry = (-b - Math.sqrt(discriminant)) / (2 * a);
      const exit = (-b + Math.sqrt(discriminant)) / (2 * a);
      if (entry <= 0 && exit >= 0) return 0;
      if (entry >= 0 && entry <= 1) return entry;
      if (exit >= 0 && exit <= 1) return exit;
      return null;
    };

    const getScene = (width, height) => {
      const sun = { x: width * 0.25, y: height * 0.15 };
      const progression = getLevelOneDifficulty();
      const speed = getDifficultyProfile().collectorSpeedMultiplier
        * (activeLevel === 1 ? progression.speed : 1)
        * (tutorialActive ? 0.4 : 1);
      const collectorRadius = Math.min(
        Math.max(16, Math.min(width * 0.06, height * 0.13)),
        width / 2,
        height * (activeLevel === 2 ? 0.34 : 0.47),
      );
      const collectorMargin = collectorRadius;
      const collectorCenterX = Math.max(
        collectorMargin,
        Math.min(width * 0.76, width - collectorMargin),
      );
      const collectorMovementLimit = Math.max(
        0,
        Math.min(collectorCenterX - collectorMargin, width - collectorMargin - collectorCenterX),
      );
      const upperMovementRange = Math.min(width * 0.112, collectorMovementLimit / 1.12);
      const horizontalMovementRange = Math.min(width * 0.12, collectorMovementLimit);
      const upperPhase = elapsed * 0.98 * speed;
      const lowerPhase = elapsed * 1.27 * speed + 1.4;
      const upperMovement = Math.sin(upperPhase) + 0.12 * Math.sin(upperPhase * 0.5 + 0.4);
      const lowerMovement = 0.78 * Math.sin(lowerPhase) + 0.22 * Math.sin(lowerPhase * 0.58 + 0.8);
      const upperDirection = 0.98 * (Math.cos(upperPhase) + 0.06 * Math.cos(upperPhase * 0.5 + 0.4)) >= 0;
      const lowerDirection = 1.27 * (0.78 * Math.cos(lowerPhase) + 0.1276 * Math.cos(lowerPhase * 0.58 + 0.8)) >= 0;
      const levelOnePathStage = activeLevel === 1 && !tutorialActive ? progression.pathStage : 0;
      const levelOnePhase = elapsed * 0.55 * speed;
      let levelOneMovement = Math.sin(levelOnePhase);
      let levelOneVelocity = Math.cos(levelOnePhase);
      if (levelOnePathStage >= 1) {
        levelOneMovement = 0.88 * levelOneMovement + 0.12 * Math.sin(levelOnePhase * 2.15 + 0.6);
        levelOneVelocity = 0.55 * Math.cos(levelOnePhase) + 0.12 * 2.15 * Math.cos(levelOnePhase * 2.15 + 0.6);
      }
      if (levelOnePathStage >= 3) {
        levelOneMovement += 0.07 * Math.sin(levelOnePhase * 3.1 + 1.1);
        levelOneVelocity += 0.07 * 3.1 * Math.cos(levelOnePhase * 3.1 + 1.1);
      }
      const levelOneY = height * (
        0.53
        + (levelOnePathStage >= 2 ? 0.022 * Math.sin(elapsed * 0.87 * speed + 0.5) : 0)
        + (levelOnePathStage >= 3 ? 0.01 * Math.sin(elapsed * 1.31 * speed + 1.2) : 0)
      );
      const collectors = activeLevel === 2
        ? [
          {
            x: collectorCenterX + upperMovement * upperMovementRange,
            y: height * 0.37,
            lane: "upper",
          },
          {
            x: collectorCenterX + lowerMovement * horizontalMovementRange,
            y: height * 0.66,
            lane: "lower",
          },
        ]
        : [{
          x: Math.max(
            collectorRadius,
            Math.min(
              width - collectorRadius,
              collectorCenterX + levelOneMovement * horizontalMovementRange,
            ),
          ),
          y: levelOneY,
          lane: "single",
        }];
      const collector = collectors[0];
      const spills = getInkSpills(width, height);
      const mirrors = activeLevel === 2
        ? [
          { x: width * 0.43, y: height * 0.49, lane: "upper" },
          { x: width * 0.57, y: height * 0.70, lane: "lower" },
        ]
        : [{ x: width * 0.47, y: height * 0.59, lane: "single" }];

      const makeBeamState = (mirror, mirrorIndex, target) => {
        const incomingAngle = Math.atan2(mirror.y - sun.y, mirror.x - sun.x);
        const targetAngle = Math.atan2(target.y - mirror.y, target.x - mirror.x);
        const baseMirrorAngle = (incomingAngle + targetAngle) / 2;
        const offset = activeLevel === 2 ? mirrorOffsets[mirrorIndex] : mirrorOffset;
        const mirrorAngle = baseMirrorAngle + offset;
        const reflectedAngle = 2 * mirrorAngle - incomingAngle;
        const directionX = Math.cos(reflectedAngle);
        const directionY = Math.sin(reflectedAngle);
        const boundaryX = directionX >= 0 ? width * 1.03 : -width * 0.03;
        const boundaryY = directionY >= 0 ? height * 1.03 : -height * 0.03;
        const boundaryScale = Math.abs(directionX) > 0.001
          ? (boundaryX - mirror.x) / directionX
          : (boundaryY - mirror.y) / directionY;
        const targetLineEnd = {
          x: mirror.x + directionX * boundaryScale,
          y: mirror.y + directionY * boundaryScale,
        };
        let blockingSpill = null;
        let blockingDistance = 1;

        if (
          tutorialActive
          && tutorialStep === 3
          && tutorialSpillPosition === null
          && spills[0]
          && spills[0].opacity > 0.01
        ) {
          const distanceToCollector = Math.hypot(target.x - mirror.x, target.y - mirror.y);
          const beamLength = Math.hypot(targetLineEnd.x - mirror.x, targetLineEnd.y - mirror.y);
          const spillDistance = Math.min(distanceToCollector * 0.55, beamLength * 0.75);
          tutorialSpillPosition = {
            x: (mirror.x + directionX * spillDistance) / width,
            y: (mirror.y + directionY * spillDistance) / height,
          };
          spills[0].x = tutorialSpillPosition.x * width;
          spills[0].y = tutorialSpillPosition.y * height;
        }

        spills.forEach((spill) => {
          if (
            spill.opacity < 0.65
            || (activeLevel === 2 && spill.lane !== mirror.lane)
          ) return;
          const distance = segmentEllipseIntersection(mirror, targetLineEnd, spill);
          if (distance !== null && distance < blockingDistance) {
            blockingSpill = spill;
            blockingDistance = distance;
          }
        });

        const deltaX = target.x - mirror.x;
        const deltaY = target.y - mirror.y;
        const distanceAlongRay = deltaX * directionX + deltaY * directionY;
        const distanceFromRay = Math.abs(deltaX * directionY - deltaY * directionX);
        const alignmentRadius = activeLevel === 1
          ? collectorRadius * progression.alignmentTolerance + height * 0.012
          : collectorRadius + height * 0.012;
        const aligned = blockingSpill === null
          && distanceAlongRay > 0
          && distanceFromRay <= alignmentRadius;

        return {
          mirror,
          baseMirrorAngle,
          mirrorAngle,
          reflectedAngle,
          aligned,
          blockingSpill,
          beamEnd: blockingSpill
            ? {
              x: mirror.x + (targetLineEnd.x - mirror.x) * blockingDistance,
              y: mirror.y + (targetLineEnd.y - mirror.y) * blockingDistance,
            }
            : targetLineEnd,
        };
      };

      const beamStates = activeLevel === 2
        ? mirrors.map((mirror, index) => makeBeamState(mirror, index, collectors[index]))
        : [makeBeamState(mirrors[0], 0, collector)];
      const alignedCollectorIndices = activeLevel === 2
        ? beamStates.flatMap((beam, index) => beam.aligned ? [index] : [])
        : beamStates[0].aligned ? [0] : [];
      const activeBeam = beamStates[activeMirrorIndex] || beamStates[0];
      const warningLanes = activeLevel === 2
        ? spills
          .filter((spill) => spill.warning)
          .map((spill) => spill.lane)
          .filter((lane, index, lanes) => lanes.indexOf(lane) === index)
        : [];
      const blockedLanes = activeLevel === 2
        ? beamStates
          .filter((beam) => beam.blockingSpill !== null)
          .map((beam) => beam.mirror.lane)
          .filter((lane, index, lanes) => lanes.indexOf(lane) === index)
        : [];

      return {
        sun,
        mirror: activeBeam.mirror,
        mirrors,
        beamStates,
        collector,
        collectors,
        collectorRadius,
        collectorMovementRange: activeLevel === 1
          ? {
            left: collectorCenterX - horizontalMovementRange,
            right: collectorCenterX + horizontalMovementRange,
            y: collector.y - collectorRadius * 1.9,
          }
          : null,
        collectorDirections: activeLevel === 2
          ? [upperDirection, lowerDirection]
          : [levelOneVelocity >= 0],
        spills,
        beamBlocked: beamStates.some((beam) => beam.blockingSpill !== null),
        blockingSpill: activeBeam.blockingSpill,
        warningLanes,
        blockedLanes,
        baseMirrorAngle: activeBeam.baseMirrorAngle,
        mirrorAngle: activeBeam.mirrorAngle,
        reflectedAngle: activeBeam.reflectedAngle,
        alignedCollectorIndices,
        alignedCollectorIndex: alignedCollectorIndices.includes(activeMirrorIndex)
          ? activeMirrorIndex
          : alignedCollectorIndices[0] ?? -1,
        aligned: alignedCollectorIndices.length > 0,
        beamEnd: activeBeam.beamEnd,
      };
    };

    const strokeLine = (x1, y1, x2, y2, color, width, dash = []) => {
      context.beginPath();
      context.setLineDash(dash);
      context.moveTo(x1, y1);
      context.lineTo(x2, y2);
      context.strokeStyle = color;
      context.lineWidth = width;
      context.stroke();
      context.setLineDash([]);
    };

    const drawBeam = (from, to, phase, aligned) => {
      const color = aligned ? "#fff6b0" : "#ffd66f";
      const beamLength = Math.hypot(to.x - from.x, to.y - from.y);
      const pulseCount = Math.max(1, Math.ceil(beamLength / 150));
      context.save();
      context.lineCap = "round";
      context.globalAlpha = aligned ? 0.95 : 0.68;
      context.shadowColor = color;
      context.shadowBlur = 17;
      strokeLine(from.x, from.y, to.x, to.y, color, 8);
      context.shadowBlur = 0;
      context.globalAlpha = 0.9;
      context.lineDashOffset = -phase * 32;
      strokeLine(from.x, from.y, to.x, to.y, "#fff9dc", 2.5, [12, 14]);

      for (let pulseIndex = 0; pulseIndex < pulseCount; pulseIndex += 1) {
        const pulse = (phase * 0.32 + pulseIndex / pulseCount) % 1;
        const pulseX = from.x + (to.x - from.x) * pulse;
        const pulseY = from.y + (to.y - from.y) * pulse;
        context.beginPath();
        context.arc(pulseX, pulseY, aligned ? 5.5 : 4.2, 0, Math.PI * 2);
        context.fillStyle = "#fffde6";
        context.shadowColor = color;
        context.shadowBlur = aligned ? 16 : 12;
        context.fill();
      }
      context.restore();
    };

    const drawSun = (sun, radius, phase) => {
      const glow = context.createRadialGradient(sun.x, sun.y, radius * 0.2, sun.x, sun.y, radius * 3.2);
      glow.addColorStop(0, "rgba(255, 227, 139, 0.45)");
      glow.addColorStop(1, "rgba(255, 227, 139, 0)");
      context.fillStyle = glow;
      context.beginPath();
      context.arc(sun.x, sun.y, radius * 3.2, 0, Math.PI * 2);
      context.fill();

      context.save();
      context.translate(sun.x, sun.y);
      context.rotate(phase * 0.08);
      context.strokeStyle = "rgba(164, 104, 39, 0.62)";
      context.lineWidth = 2;
      for (let ray = 0; ray < 12; ray += 1) {
        context.rotate(Math.PI / 6);
        strokeLine(0, -radius * 1.35, 0, -radius * 1.72, "rgba(164, 104, 39, 0.62)", 2);
      }
      context.restore();

      const disc = context.createRadialGradient(
        sun.x - radius * 0.32,
        sun.y - radius * 0.36,
        radius * 0.08,
        sun.x,
        sun.y,
        radius,
      );
      disc.addColorStop(0, "#fff4c6");
      disc.addColorStop(0.65, "#eebd61");
      disc.addColorStop(1, "#b87838");
      context.beginPath();
      context.arc(sun.x, sun.y, radius, 0, Math.PI * 2);
      context.fillStyle = disc;
      context.fill();
      context.strokeStyle = "#80552f";
      context.lineWidth = 2;
      context.stroke();
      context.beginPath();
      context.arc(sun.x, sun.y, radius * 0.68, 0.18, Math.PI - 0.18);
      context.strokeStyle = "rgba(113, 70, 37, 0.72)";
      context.lineWidth = 1.5;
      context.stroke();
    };

    const drawGear = (x, y, radius, rotation) => {
      context.save();
      context.translate(x, y);
      context.rotate(rotation);
      context.strokeStyle = "#745331";
      context.fillStyle = "rgba(190, 151, 91, 0.58)";
      context.lineWidth = Math.max(1.5, radius * 0.11);
      context.beginPath();
      for (let tooth = 0; tooth < 16; tooth += 1) {
        const angle = tooth * Math.PI / 8;
        const toothRadius = tooth % 2 === 0 ? radius : radius * 0.82;
        const xPoint = Math.cos(angle) * toothRadius;
        const yPoint = Math.sin(angle) * toothRadius;
        if (tooth === 0) context.moveTo(xPoint, yPoint);
        else context.lineTo(xPoint, yPoint);
      }
      context.closePath();
      context.fill();
      context.stroke();
      context.beginPath();
      context.arc(0, 0, radius * 0.34, 0, Math.PI * 2);
      context.fillStyle = "#e8d5ae";
      context.fill();
      context.stroke();
      context.restore();
    };

    const drawLevelTwoMounts = (width, height) => {
      const mounts = [
        { x: width * 0.43, y: height * 0.49, rotation: -0.18 },
        { x: width * 0.57, y: height * 0.70, rotation: 0.22 },
      ];

      mounts.forEach((mount) => {
        const radius = Math.min(width * 0.035, height * 0.075);
        context.save();
        context.translate(mount.x, mount.y);
        context.rotate(mount.rotation);
        context.strokeStyle = "#684a2c";
        context.fillStyle = "#b58b50";
        context.lineWidth = Math.max(2, radius * 0.12);
        context.beginPath();
        context.moveTo(-radius * 0.7, radius * 0.8);
        context.lineTo(-radius * 0.35, radius * 0.25);
        context.lineTo(radius * 0.35, radius * 0.25);
        context.lineTo(radius * 0.7, radius * 0.8);
        context.closePath();
        context.fill();
        context.stroke();
        context.beginPath();
        context.arc(0, 0, radius * 0.58, 0, Math.PI * 2);
        context.fillStyle = "#ead6ad";
        context.fill();
        context.stroke();
        context.beginPath();
        context.moveTo(-radius * 1.15, 0);
        context.lineTo(radius * 1.15, 0);
        context.strokeStyle = "#58422e";
        context.lineWidth = Math.max(3, radius * 0.18);
        context.stroke();
        context.restore();
      });
    };

    const drawMirrorAssembly = (width, height, mirror, beam, index, active, aligned) => {
      context.beginPath();
      context.arc(mirror.x, mirror.y, height * (active ? 0.058 : 0.052), 0, Math.PI * 2);
      context.fillStyle = active ? "#c49b60" : "#b58b50";
      context.fill();
      context.strokeStyle = active ? "#4d3724" : "#60452b";
      context.lineWidth = active ? 3 : 2;
      context.stroke();
      context.beginPath();
      context.arc(mirror.x, mirror.y, height * 0.035, 0, Math.PI * 2);
      context.fillStyle = "#ecd7a8";
      context.fill();
      context.stroke();

      const mirrorLength = Math.min(width * 0.16, height * 0.34);
      const mirrorDx = Math.cos(beam.mirrorAngle) * mirrorLength / 2;
      const mirrorDy = Math.sin(beam.mirrorAngle) * mirrorLength / 2;
      context.save();
      context.shadowColor = aligned ? "#fff1a7" : "rgba(76, 57, 36, 0.35)";
      context.shadowBlur = aligned ? 13 : 4;
      strokeLine(
        mirror.x - mirrorDx,
        mirror.y - mirrorDy,
        mirror.x + mirrorDx,
        mirror.y + mirrorDy,
        active ? "#493424" : "#58422e",
        Math.max(12, height * 0.038),
      );
      context.restore();
      strokeLine(
        mirror.x - mirrorDx,
        mirror.y - mirrorDy,
        mirror.x + mirrorDx,
        mirror.y + mirrorDy,
        aligned ? "#fff8d4" : "#c8e1df",
        Math.max(5, height * 0.016),
      );
      strokeLine(
        mirror.x - mirrorDx * 0.78,
        mirror.y - mirrorDy * 0.78 - 2,
        mirror.x + mirrorDx * 0.78,
        mirror.y + mirrorDy * 0.78 - 2,
        "rgba(255, 255, 255, 0.72)",
        1.5,
      );

      const arrowLength = Math.max(15, height * 0.045);
      const arrowStart = {
        x: mirror.x + Math.cos(beam.reflectedAngle) * height * 0.07,
        y: mirror.y + Math.sin(beam.reflectedAngle) * height * 0.07,
      };
      const arrowTip = {
        x: arrowStart.x + Math.cos(beam.reflectedAngle) * arrowLength,
        y: arrowStart.y + Math.sin(beam.reflectedAngle) * arrowLength,
      };
      strokeLine(arrowStart.x, arrowStart.y, arrowTip.x, arrowTip.y, "#58422e", 3);
      for (const wingAngle of [-0.65, 0.65]) {
        strokeLine(
          arrowTip.x,
          arrowTip.y,
          arrowTip.x - Math.cos(beam.reflectedAngle + wingAngle) * arrowLength * 0.42,
          arrowTip.y - Math.sin(beam.reflectedAngle + wingAngle) * arrowLength * 0.42,
          "#58422e",
          3,
        );
      }

      context.fillStyle = active ? "#56391f" : "#735638";
      context.font = `700 ${Math.max(9, height * 0.025)}px "Trebuchet MS", Arial, sans-serif`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(`M${index + 1}`, mirror.x, mirror.y + height * 0.085);
    };

    const drawInkSpill = (spill, phase, blocking = false) => {
      if (spill.opacity <= 0.01) return;
      const wobble = shouldReduceMotion() ? 0 : Math.sin(phase * 2 + spill.seed) * 0.012;
      const scale = 0.92 + spill.opacity * 0.08 + wobble;
      const radiusX = spill.radiusX;
      const radiusY = spill.radiusY;

      context.save();
      context.translate(spill.x, spill.y);
      context.scale(scale, scale);
      context.globalAlpha = spill.opacity;
      context.fillStyle = "#191713";
      context.strokeStyle = "#0e0d0b";
      context.lineWidth = Math.max(1.5, radiusY * 0.07);
      context.shadowColor = "rgba(12, 10, 8, 0.55)";
      context.shadowBlur = 7;
      context.beginPath();
      context.moveTo(-radiusX * 0.82, -radiusY * 0.08);
      context.bezierCurveTo(-radiusX * 1.05, -radiusY * 0.45, -radiusX * 0.5, -radiusY * 0.8, -radiusX * 0.18, -radiusY * 0.62);
      context.bezierCurveTo(radiusX * 0.05, -radiusY * 1.02, radiusX * 0.55, -radiusY * 0.72, radiusX * 0.68, -radiusY * 0.45);
      context.bezierCurveTo(radiusX * 1.08, -radiusY * 0.34, radiusX * 1.02, radiusY * 0.2, radiusX * 0.72, radiusY * 0.3);
      context.bezierCurveTo(radiusX * 0.5, radiusY * 0.75, radiusX * 0.12, radiusY * 0.76, -radiusX * 0.12, radiusY * 0.55);
      context.bezierCurveTo(-radiusX * 0.5, radiusY * 0.82, -radiusX * 1.05, radiusY * 0.45, -radiusX * 0.82, -radiusY * 0.08);
      context.closePath();
      context.fill();
      context.stroke();

      for (const drop of [
        { x: -0.83, y: 0.32, rx: 0.12, ry: 0.2 },
        { x: 0.87, y: 0.44, rx: 0.09, ry: 0.16 },
        { x: 0.16, y: 0.82, rx: 0.075, ry: 0.18 },
      ]) {
        context.beginPath();
        context.ellipse(
          radiusX * drop.x,
          radiusY * drop.y,
          radiusX * drop.rx,
          radiusY * drop.ry,
          drop.x * 0.2,
          0,
          Math.PI * 2,
        );
        context.fill();
      }

      context.shadowBlur = 0;
      context.globalAlpha = spill.opacity * (0.18 + Math.sin(phase * 2.4 + spill.seed) * 0.04);
      strokeLine(-radiusX * 0.45, -radiusY * 0.34, radiusX * 0.04, -radiusY * 0.48, "#9a907a", Math.max(1, radiusY * 0.035));
      if (spill.warning) {
        context.globalAlpha = 0.55 + (shouldReduceMotion() ? 0 : Math.sin(phase * 5) * 0.18);
        context.strokeStyle = "#9b3d2c";
        context.lineWidth = Math.max(2, radiusY * 0.08);
        context.setLineDash([Math.max(5, radiusX * 0.18), Math.max(4, radiusX * 0.14)]);
        context.beginPath();
        context.ellipse(0, 0, radiusX * 1.32, radiusY * 1.38, 0, 0, Math.PI * 2);
        context.stroke();
        context.setLineDash([]);
      }
      if (blocking) {
        context.globalAlpha = 0.72 + (shouldReduceMotion() ? 0 : Math.sin(phase * 5) * 0.12);
        context.strokeStyle = "#f1c766";
        context.lineWidth = Math.max(2, radiusY * 0.07);
        context.setLineDash([Math.max(3, radiusY * 0.16), Math.max(2, radiusY * 0.1)]);
        context.beginPath();
        context.ellipse(0, 0, radiusX * 1.18, radiusY * 1.2, 0, 0, Math.PI * 2);
        context.stroke();
      }
      context.restore();
    };

    const drawScene = (width, height, phase, alignment, scene) => {
      const paper = context.createLinearGradient(0, 0, 0, height);
      paper.addColorStop(0, "#f7e9c8");
      paper.addColorStop(0.62, "#ead4a6");
      paper.addColorStop(1, "#d5b985");
      context.fillStyle = paper;
      context.fillRect(0, 0, width, height);

      const atmosphere = context.createRadialGradient(
        width * 0.25,
        height * 0.12,
        0,
        width * 0.25,
        height * 0.12,
        Math.max(width, height) * 0.72,
      );
      atmosphere.addColorStop(0, "rgba(255, 245, 191, 0.44)");
      atmosphere.addColorStop(0.42, "rgba(255, 232, 162, 0.12)");
      atmosphere.addColorStop(1, "rgba(99, 72, 42, 0.12)");
      context.fillStyle = atmosphere;
      context.fillRect(0, 0, width, height);

      context.save();
      context.globalAlpha = 0.13;
      for (let y = 12; y < height; y += 24) {
        strokeLine(0, y, width, y + Math.sin(y) * 1.5, "#765b39", 0.55);
      }
      context.restore();

      context.save();
      context.globalAlpha = 0.08;
      context.strokeStyle = "#6d5031";
      context.lineWidth = 1;
      for (let x = 0; x < width; x += 46) {
        const offset = Math.sin(x * 0.025) * 8;
        context.beginPath();
        context.moveTo(x, 0);
        context.bezierCurveTo(x + offset, height * 0.3, x - offset, height * 0.68, x + offset * 0.5, height);
        context.stroke();
      }
      context.restore();

      const hills = context.createLinearGradient(0, height * 0.68, 0, height);
      hills.addColorStop(0, "rgba(157, 125, 76, 0.08)");
      hills.addColorStop(1, "rgba(122, 91, 52, 0.34)");
      context.fillStyle = hills;
      context.beginPath();
      context.moveTo(0, height * 0.78);
      context.quadraticCurveTo(width * 0.2, height * 0.71, width * 0.38, height * 0.8);
      context.quadraticCurveTo(width * 0.7, height * 0.9, width, height * 0.75);
      context.lineTo(width, height);
      context.lineTo(0, height);
      context.closePath();
      context.fill();

      context.save();
      context.globalAlpha = 0.16;
      context.fillStyle = "#6f5031";
      for (let tuft = 0; tuft < 14; tuft += 1) {
        const tuftX = width * (0.03 + tuft * 0.071);
        const tuftY = height * (0.82 + Math.sin(tuft * 2.1) * 0.025);
        strokeLine(tuftX, tuftY, tuftX - 3, tuftY - 7, "#6f5031", 1);
        strokeLine(tuftX, tuftY, tuftX + 3, tuftY - 8, "#6f5031", 1);
      }
      context.restore();

      context.strokeStyle = "rgba(93, 65, 38, 0.34)";
      context.lineWidth = 2;
      context.strokeRect(9, 9, width - 18, height - 18);

      const sunRadius = Math.min(width * 0.038, height * 0.085);
      drawSun(scene.sun, sunRadius, phase);

      scene.beamStates.forEach((beam, index) => {
        const beamAligned = beam.aligned;
        drawBeam(scene.sun, beam.mirror, phase + index * 0.35, beamAligned);
        drawBeam(beam.mirror, beam.beamEnd, phase + 0.7 + index * 0.35, beamAligned);
      });
      scene.spills.forEach((spill) => drawInkSpill(
        spill,
        phase,
        scene.beamStates.some((beam) => beam.blockingSpill === spill),
      ));

      const groundY = height * 0.84;
      const machineX = width * 0.48;
      const baseWidth = Math.min(width * 0.24, height * 0.44);

      context.fillStyle = "rgba(74, 51, 31, 0.13)";
      context.beginPath();
      context.ellipse(machineX, groundY + height * 0.015, baseWidth * 0.72, height * 0.025, 0, 0, Math.PI * 2);
      context.fill();

      context.strokeStyle = "#684a2c";
      context.lineWidth = Math.max(3, height * 0.018);
      context.lineCap = "round";
      scene.mirrors.forEach((mirror) => {
        strokeLine(machineX - baseWidth * 0.3, groundY, mirror.x - width * 0.035, mirror.y + height * 0.04, "#74502e", Math.max(4, height * 0.025));
        strokeLine(machineX + baseWidth * 0.3, groundY, mirror.x + width * 0.035, mirror.y + height * 0.04, "#74502e", Math.max(4, height * 0.025));
        strokeLine(machineX, groundY - height * 0.015, mirror.x, mirror.y + height * 0.035, "#543b27", Math.max(5, height * 0.03));
      });

      const baseGradient = context.createLinearGradient(machineX, groundY - height * 0.035, machineX, groundY + height * 0.02);
      baseGradient.addColorStop(0, "#bd9558");
      baseGradient.addColorStop(1, "#765333");
      context.fillStyle = baseGradient;
      context.strokeStyle = "#553b25";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(machineX - baseWidth * 0.5, groundY - height * 0.025);
      context.lineTo(machineX - baseWidth * 0.38, groundY + height * 0.018);
      context.lineTo(machineX + baseWidth * 0.38, groundY + height * 0.018);
      context.lineTo(machineX + baseWidth * 0.5, groundY - height * 0.025);
      context.closePath();
      context.fill();
      context.stroke();

      const gearRadius = Math.min(width * 0.038, height * 0.09);
      drawGear(machineX - baseWidth * 0.31, groundY - height * 0.065, gearRadius, phase * 0.32);
      drawGear(machineX + baseWidth * 0.31, groundY - height * 0.065, gearRadius * 0.78, -phase * 0.4);
      if (activeLevel === 2) drawLevelTwoMounts(width, height);

      scene.beamStates.forEach((beam, index) => {
        drawMirrorAssembly(
          width,
          height,
          beam.mirror,
          beam,
          index,
          activeLevel === 1 || index === activeMirrorIndex,
          beam.aligned,
        );
      });

      const targetRadius = scene.collectorRadius;
      if (scene.collectors.length > 1) {
        context.save();
        context.setLineDash([6, 8]);
        context.strokeStyle = "rgba(100, 74, 43, 0.34)";
        context.lineWidth = 1.5;
        scene.collectors.forEach((target) => {
          context.beginPath();
          context.moveTo(width * 0.56, target.y);
          context.lineTo(width * 0.96, target.y);
          context.stroke();
        });
        context.restore();
      }

      if (scene.collectorMovementRange) {
        const { left, right, y } = scene.collectorMovementRange;
        context.save();
        context.strokeStyle = "rgba(100, 74, 43, 0.5)";
        context.fillStyle = "#795a34";
        context.lineWidth = 1.5;
        context.setLineDash([3, 5]);
        context.beginPath();
        context.moveTo(left, y);
        context.lineTo(right, y);
        context.stroke();
        context.setLineDash([]);
        for (const endpoint of [left, right]) {
          context.beginPath();
          context.moveTo(endpoint, y - 4);
          context.lineTo(endpoint, y + 4);
          context.stroke();
        }
        context.beginPath();
        context.arc(scene.collector.x, y, 3, 0, Math.PI * 2);
        context.fill();
        context.font = `700 ${Math.max(9, height * 0.03)}px "Trebuchet MS", Arial, sans-serif`;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(scene.collectorDirections[0] ? "→" : "←", scene.collector.x, y - 9);
        context.restore();
      }

      scene.collectors.forEach((target, targetIndex) => {
        const targetAligned = scene.alignedCollectorIndices.includes(targetIndex);
        context.save();
        context.translate(target.x, target.y);
        context.rotate(shouldReduceMotion() ? 0 : Math.sin(phase * 0.2 + targetIndex) * 0.02);
        context.strokeStyle = targetAligned ? "#80642e" : "#735638";
        context.lineWidth = 2;
        const collectorGlow = context.createRadialGradient(
          0,
          0,
          targetRadius * 0.12,
          0,
          0,
          targetRadius * 1.75,
        );
        collectorGlow.addColorStop(0, targetAligned ? "rgba(255, 237, 153, 0.5)" : "rgba(255, 225, 148, 0.18)");
        collectorGlow.addColorStop(1, "rgba(255, 220, 130, 0)");
        context.beginPath();
        context.arc(0, 0, targetRadius * 1.75, 0, Math.PI * 2);
        context.fillStyle = collectorGlow;
        context.fill();
        for (let ring = 1; ring <= 3; ring += 1) {
          context.beginPath();
          context.arc(0, 0, targetRadius * ring / 3, 0, Math.PI * 2);
          context.stroke();
        }
        context.beginPath();
        context.moveTo(-targetRadius * 1.15, 0);
        context.lineTo(targetRadius * 1.15, 0);
        context.moveTo(0, -targetRadius * 1.15);
        context.lineTo(0, targetRadius * 1.15);
        context.stroke();
        if (targetAligned) {
          const glowPulse = 0.22 + (shouldReduceMotion() ? 0 : Math.sin(phase * 4) * 0.08);
          context.beginPath();
          context.arc(0, 0, targetRadius * 1.45, 0, Math.PI * 2);
          context.fillStyle = `rgba(255, 226, 130, ${glowPulse})`;
          context.shadowColor = "#ffe69a";
          context.shadowBlur = 24;
          context.fill();
          context.beginPath();
          context.arc(0, 0, targetRadius * 0.42, 0, Math.PI * 2);
          context.fillStyle = "rgba(255, 237, 153, 0.72)";
          context.shadowColor = "#ffe69a";
          context.shadowBlur = 15;
          context.fill();
        }
        if (
          collectorSuccessAt[targetIndex] >= 0
          && elapsed - collectorSuccessAt[targetIndex] >= 0
          && elapsed - collectorSuccessAt[targetIndex] < 0.8
        ) {
          const progress = (elapsed - collectorSuccessAt[targetIndex]) / 0.8;
          context.globalAlpha = 1 - progress;
          context.strokeStyle = "#fff1a8";
          context.lineWidth = Math.max(1.5, targetRadius * 0.07 * (1 - progress));
          context.beginPath();
          context.arc(0, 0, targetRadius * (1.15 + progress * 1.4), 0, Math.PI * 2);
          context.stroke();
          context.globalAlpha = 1;
        }
        context.restore();

        context.fillStyle = "#5f472e";
        context.textAlign = "center";
        context.textBaseline = "alphabetic";
        context.font = `700 ${Math.max(9, height * 0.032)}px "Trebuchet MS", Arial, sans-serif`;
        const label = scene.collectors.length > 1
          ? `${target.lane.toUpperCase()} TARGET`
          : "COLLECTOR";
        context.fillText(label, target.x, target.y + targetRadius * 1.65);
        if (targetAligned) {
          context.fillStyle = "#755526";
          context.font = `italic ${Math.max(10, height * 0.034)}px Georgia, "Times New Roman", serif`;
          context.fillText("Collector Illuminated!", target.x, target.y - targetRadius * 1.45);
        }
      });

      context.fillStyle = "#5f472e";
      context.textAlign = "center";
      context.textBaseline = "alphabetic";
      context.font = `700 ${Math.max(9, height * 0.032)}px "Trebuchet MS", Arial, sans-serif`;
      context.fillText("SUN MIRROR", scene.mirror.x, scene.mirror.y + height * 0.105);
    };

    const shouldReduceMotion = () => studio.classList.contains("reduce-motion")
      || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const paint = () => {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      const pixelRatio = window.devicePixelRatio || 1;
      const pixelWidth = Math.round(bounds.width * pixelRatio);
      const pixelHeight = Math.round(bounds.height * pixelRatio);

      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const scene = getScene(bounds.width, bounds.height);
      drawScene(bounds.width, bounds.height, shouldReduceMotion() ? 0 : elapsed, scene.aligned, scene);
      canvasFrame.classList.toggle("is-illuminated", scene.aligned);
      updateMirrorReadout(scene);
      return scene;
    };

    const updateMirrorReadout = (scene) => {
      const degrees = Math.round(scene.mirrorAngle * 180 / Math.PI);
      mirrorAngleLabel.textContent = `${degrees >= 0 ? "+" : ""}${degrees}°`;
      mirrorDirection.style.transform = `rotate(${scene.reflectedAngle * 180 / Math.PI}deg)`;
      const mirrorName = activeLevel === 2
        ? activeMirrorIndex === 0 ? "Upper" : "Lower"
        : "Single";
      activeMirrorLabel.textContent = `Active: ${mirrorName} Mirror`;
      switchMirrorButton.hidden = activeLevel !== 2;
      switchMirrorButton.textContent = `Switch to ${activeMirrorIndex === 0 ? "Lower" : "Upper"} Mirror`;
    };

    const formatTime = (seconds) => {
      const wholeSeconds = Math.max(0, Math.ceil(seconds));
      const minutes = Math.floor(wholeSeconds / 60);
      const remainder = wholeSeconds % 60;
      return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
    };

    const updateLevelTwoProgress = (scene = null) => {
      const total = levelTwoProgressByLane.filter((value) => value > 0).length;
      levelTwoProgressFill.style.transform = `scaleX(${total / levelTwoAlignmentGoal})`;
      levelTwoProgress.setAttribute("aria-valuenow", String(total));
      levelTwoProgressLabel.textContent = `${total} / ${levelTwoAlignmentGoal}`;
      const updateTargetStatus = (element, lane, index) => {
        const charged = levelTwoProgressByLane[index] > 0;
        const illuminated = scene && scene.alignedCollectorIndices.includes(index);
        element.classList.toggle("active", Boolean(illuminated));
        element.classList.toggle("complete", !illuminated && charged);
        element.classList.toggle("pending", !illuminated && !charged);
        element.textContent = `${lane} collector: ${illuminated ? "Illuminated now" : charged ? "Charged" : "Awaiting sunlight"}`;
      };
      updateTargetStatus(levelTwoUpperStatus, "Upper", 0);
      updateTargetStatus(levelTwoLowerStatus, "Lower", 1);
      levelTwoLaneStatus.textContent = total === levelTwoAlignmentGoal
        ? "Dual-target objective complete!"
        : "Illuminate each moving collector once.";
    };

    const updateLevelPresentation = () => {
      const levelTwo = activeLevel === 2;
      levelNumber.textContent = String(activeLevel);
      timerDisplay.setAttribute("aria-label", `Level ${activeLevel} time remaining`);
      levelObjectiveLabel.textContent = `Level ${activeLevel} objective`;
      levelObjectiveTitle.textContent = levelTwo
        ? "Illuminate both moving collectors"
        : "Illuminate the Moving Collector";
      collectorMotionLabel.textContent = levelTwo ? "Independent lanes" : "Moving target";
      levelTwoProgressContainer.hidden = !levelTwo;
      tutorialPanel.hidden = levelTwo || !tutorialActive && !tutorialCompletePending;
      levelOneDifficulty.hidden = levelTwo || tutorialActive || tutorialCompletePending;
      switchMirrorButton.hidden = !levelTwo;
      if (difficultyIndicator instanceof HTMLElement) {
        difficultyIndicator.textContent = difficulty === "challenging"
          ? "Challenging"
          : difficulty === "gentle"
            ? "Gentle"
            : "Standard";
      }
      if (gameTitle instanceof HTMLElement) {
        gameTitle.textContent = levelTwo ? "Level 2 – Dual Target Challenge" : "Guide the sunlight";
      }
      canvas.setAttribute(
        "aria-label",
        levelTwo
          ? "Level 2 dual target challenge. Use the arrow keys or drag a sun mirror to illuminate both collector lanes."
          : "Level 1 heliostat workshop. Use the arrow keys or drag the sun mirror to aim the moving light beam at the collector.",
      );
      updateLevelTwoProgress();
    };

    const updateHud = (scene) => {
      const percentage = Math.round(pressure);
      const state = pressure >= 80 ? "critical" : pressure >= 55 ? "warning" : "safe";
      pressureFill.style.transform = `scaleX(${pressure / 100})`;
      pressureMeter.setAttribute("aria-valuenow", String(percentage));
      pressureMeter.setAttribute("aria-valuetext", `${percentage}%, ${state}`);
      const pressureText = `${percentage}%`;
      if (pressureValue.textContent !== pressureText) pressureValue.textContent = pressureText;
      pressureWidget.dataset.status = state;
      const pressureStateText = state[0].toUpperCase() + state.slice(1);
      if (pressureState.textContent !== pressureStateText) pressureState.textContent = pressureStateText;
      const pressureWarningText = state === "critical"
        ? activeLevel === 2
          ? "Critical pressure! Illuminate both lanes now!"
          : "Critical pressure! Illuminate the collector now!"
        : activeLevel === 2
          ? "Pressure rising! Re-align either missed lane."
          : "Pressure rising! Realign the collector.";
      if (pressureWarning.textContent !== pressureWarningText) {
        pressureWarning.textContent = pressureWarningText;
      }
      pressureWarning.hidden = state === "safe";
      collectorMotionArrow.textContent = scene.collectorDirections[0] ? "→" : "←";
      saveHighScore(score);
      const scoreText = String(score);
      if (scoreValue.textContent !== scoreText) scoreValue.textContent = scoreText;
      const highScoreText = String(highScore);
      if (highScoreValue.textContent !== highScoreText) highScoreValue.textContent = highScoreText;
      const alignmentText = String(alignmentCount);
      if (alignmentCountValue.textContent !== alignmentText) alignmentCountValue.textContent = alignmentText;
      const timeText = formatTime(remainingTime);
      if (remainingTimeValue.textContent !== timeText) remainingTimeValue.textContent = timeText;
      const lowTime = remainingTime <= 20;
      timerDisplay.classList.toggle("is-low-time", lowTime);
      lowTimeWarning.hidden = !lowTime;
      const difficultyIndex = getLevelOneDifficultyIndex();
      const difficultyStage = levelOneDifficultyStages[difficultyIndex];
      const difficultyProgressValue = Math.min(120, Math.floor(levelOnePlayTime));
      const difficultyProgressText = String(difficultyProgressValue);
      difficultyProgressFill.style.transform = `scaleX(${difficultyProgressValue / 120})`;
      difficultyProgress.setAttribute("aria-valuenow", difficultyProgressText);
      difficultyStageLabel.textContent = `Difficulty ${difficultyIndex + 1} / 4 · ${difficultyStage.label}`;
      const nextDifficultyAt = (difficultyIndex + 1) * 30;
      const warningSeconds = nextDifficultyAt - levelOnePlayTime;
      difficultyWarning.hidden = activeLevel !== 1
        || tutorialActive
        || difficultyIndex >= levelOneDifficultyStages.length - 1
        || warningSeconds > 5
        || warningSeconds <= 0;
      levelOneDifficulty.classList.toggle("is-warning", !difficultyWarning.hidden);
      if (!difficultyWarning.hidden) {
        difficultyWarning.textContent = `Faster collector, tighter aim & more ink in ${Math.ceil(warningSeconds)}s`;
      }
      const statusText = scene.aligned
        ? activeLevel === 2
          ? `Sunlight ON · ${scene.alignedCollectorIndices.map((index) => index === 0 ? "Upper" : "Lower").join(" & ")} Collector${scene.alignedCollectorIndices.length > 1 ? "s" : ""} Illuminated!`
          : "Sunlight ON · Collector Illuminated!"
        : scene.beamBlocked
          ? "Sunlight OFF · Ink spill blocks the collector path!"
          : "Sunlight OFF · Collector Not Aligned";
      if (sunlightStatusText.textContent !== statusText) sunlightStatusText.textContent = statusText;
      sunlightStatus.classList.toggle("is-illuminated", scene.aligned);
      collectorNotification.hidden = elapsed >= collectorNotificationUntil;
      const warningLaneNames = scene.warningLanes.map((lane) => lane === "upper" ? "Upper" : "Lower");
      const blockedLaneNames = scene.blockedLanes.map((lane) => lane === "upper" ? "Upper" : "Lower");
      inkWarning.hidden = blockedLaneNames.length === 0 && warningLaneNames.length === 0;
      if (!inkWarning.hidden) {
        const activeNames = blockedLaneNames.length > 0 ? blockedLaneNames : warningLaneNames;
        inkWarning.textContent = blockedLaneNames.length > 0
          ? `${activeNames.join(" & ")} lane spill blocks sunlight! Switch mirrors or wait for it to clear.`
          : `${activeNames.join(" & ")} lane spill approaching — prepare to switch mirrors.`;
      }
      if (activeLevel === 2) updateLevelTwoProgress(scene);

      if (state === "critical" && lastPressureStatus !== "critical") playEffect("critical");
      lastPressureStatus = state;
    };

    const renderTutorialStep = () => {
      const steps = [
        {
          title: "Turn the mirror",
          instruction: "Use the arrow keys, the − / + controls, or drag the mirror. Watch the beam leave the collector as you turn it.",
        },
        {
          title: "Catch the moving collector",
          instruction: "Aim the reflected beam at the moving collector. You will see it glow when the beam is aligned.",
        },
        {
          title: "Watch the pressure gauge",
          instruction: "This practice room is untimed and keeps you safe. Let the beam miss to watch pressure rise, then align the moving collector to make pressure fall.",
        },
        {
          title: "Avoid the ink spill",
          instruction: "A spill will cross the light path. Notice the warning, then wait or rotate away until the beam clears.",
        },
      ];
      const progress = tutorialStep / steps.length * 100;
      tutorialStepLabel.textContent = `Step ${tutorialStep + 1} of ${steps.length}`;
      tutorialProgressLabel.textContent = `${Math.round(progress)}% complete`;
      tutorialProgressFill.style.transform = `scaleX(${progress / 100})`;
      tutorialProgress.setAttribute("aria-valuenow", String(tutorialStep));
      tutorialTitle.textContent = steps[tutorialStep].title;
      tutorialInstruction.textContent = steps[tutorialStep].instruction;
      tutorialNextButton.hidden = true;
      tutorialNextButton.textContent = "Continue";
    };

    const completeTutorial = () => {
      tutorialActive = false;
      tutorialCompletePending = true;
      levelOneTutorialCompleted = true;
      stopAnimation();
      tutorialStepLabel.textContent = "Tutorial complete";
      tutorialProgressLabel.textContent = "100% complete";
      tutorialProgressFill.style.transform = "scaleX(1)";
      tutorialProgress.setAttribute("aria-valuenow", "4");
      tutorialTitle.textContent = "Level 1 is yours to explore";
      tutorialInstruction.textContent = "You know how to aim the mirror, read the pressure gauge, and avoid ink. Continue when you are ready to begin the full Level 1 challenge.";
      tutorialNextButton.textContent = "Continue to Level 1";
      tutorialNextButton.hidden = false;
      updateMusicPlayback();
      playEffect("complete");
    };

    const updateTutorial = (scene) => {
      if (!tutorialActive) return;
      if (tutorialStep === 0 && tutorialHasRotated && !scene.aligned) {
        tutorialSawBeamMiss = true;
      }
      if (tutorialStep === 1 && scene.aligned) tutorialSawAlignment = true;
      if (tutorialStep === 2) {
        if (pressure >= tutorialPressureBaseline + 3) {
          tutorialSawPressureRise = true;
          tutorialPressurePeak = Math.max(tutorialPressurePeak, pressure);
        }
        if (
          tutorialSawPressureRise
          && scene.aligned
          && pressure <= tutorialPressurePeak - 0.5
        ) {
          tutorialSawPressureFall = true;
        }
      }
      if (tutorialStep === 3) {
        if (scene.beamBlocked) tutorialSawInkBlock = true;
        if (tutorialSawInkBlock && !scene.beamBlocked) tutorialSawInkClear = true;
      }

      const canAdvance = tutorialStep === 0
        ? tutorialHasRotated && tutorialSawBeamMiss
        : tutorialStep === 1
          ? tutorialSawAlignment
          : tutorialStep === 2
            ? tutorialSawPressureRise && tutorialSawPressureFall
            : tutorialSawInkBlock && tutorialSawInkClear;
      tutorialNextButton.hidden = !canAdvance;

      if (tutorialStep === 3 && canAdvance) completeTutorial();
    };

    const updateDirectionWarnings = (scene) => {
      if (activeLevel !== 2) {
        collectorDirectionWarning.hidden = true;
        lastCollectorDirections = [null, null];
        return;
      }

      const laneNames = ["Upper", "Lower"];
      const changedLanes = [];
      scene.collectorDirections.forEach((direction, index) => {
        if (lastCollectorDirections[index] !== null && lastCollectorDirections[index] !== direction) {
          changedLanes.push(laneNames[index]);
        }
        lastCollectorDirections[index] = direction;
      });

      if (changedLanes.length > 0) {
        directionWarningLanes = changedLanes;
        directionWarningUntil = elapsed + 1.5;
      }

      collectorDirectionWarning.hidden = elapsed >= directionWarningUntil;
      if (!collectorDirectionWarning.hidden) {
        collectorDirectionWarning.textContent = `${directionWarningLanes.join(" & ")} collector${directionWarningLanes.length > 1 ? "s are" : " is"} changing direction!`;
      }
    };

    const showLevelComplete = () => {
      if (victoryShown || gameOver || activeLevel !== 1) return;
      victoryShown = true;
      levelTwoUnlocked = true;
      saveLevelOneCompletion();
      levelOneTutorialCompleted = true;
      stopAnimation();
      paused = false;
      pauseOverlay.hidden = true;
      activeGameScreen.classList.remove("is-paused");
      pauseButton.disabled = true;
      rotateLeftButton.disabled = true;
      rotateRightButton.disabled = true;
      draggingMirror = false;
      canvas.classList.remove("mirror-dragging");
      activeGameScreen.hidden = true;
      gameOverScreen.hidden = true;
      levelCompleteScreen.hidden = false;
      const timeBonus = Math.floor(remainingTime / 12);
      const finalTotal = score + timeBonus;
      score = finalTotal;
      levelOneFinalScore = finalTotal;
      saveHighScore(finalTotal);
      completedScore.textContent = String(finalTotal);
      completedAlignments.textContent = String(alignmentCount);
      completedTime.textContent = formatTime(remainingTime);
      completedMissionStatus.textContent = "Complete";
      const stars = finalTotal >= 58 ? 3 : finalTotal >= 54 ? 2 : 1;
      starRating.textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
      starRating.setAttribute("aria-label", `${stars} out of 3 stars`);
      starRatingLabel.textContent = stars === 3
        ? "A radiant performance"
        : stars === 2
          ? "A bright performance"
          : "A promising first light";
      levelTwoMenuButton.hidden = false;
      scoreValue.textContent = String(score);
      highScoreValue.textContent = String(highScore);
      playEffect("complete");
      updateMusicPlayback();
      replayLevelOneButton.focus();
    };

    const showLevelTwoComplete = () => {
      if (victoryShown || gameOver || activeLevel !== 2) return;
      victoryShown = true;
      stopAnimation();
      paused = false;
      activeGameScreen.hidden = true;
      gameOverScreen.hidden = true;
      levelCompleteScreen.hidden = true;
      levelTwoCompleteScreen.hidden = false;
      const timeBonus = Math.floor(remainingTime / 8);
      levelTwoFinalScore = score + timeBonus;
      saveHighScore(levelTwoFinalScore);
      levelTwoCompletedScore.textContent = String(levelTwoFinalScore);
      levelTwoCollectorsLit.textContent = `${levelTwoProgressByLane.filter((value) => value > 0).length} / 2`;
      levelTwoCompletedTime.textContent = formatTime(remainingTime);
      const stars = levelTwoFinalScore >= 35 ? 3 : levelTwoFinalScore >= 28 ? 2 : 1;
      levelTwoStarRating.textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
      levelTwoStarRating.setAttribute("aria-label", `${stars} out of 3 stars`);
      levelTwoStarLabel.textContent = stars === 3
        ? "A masterful dual-target run"
        : stars === 2
          ? "A finely balanced performance"
          : "Both targets found their light";
      playEffect("complete");
      updateMusicPlayback();
      continueFinalVictoryButton.focus();
    };

    const showFinalVictory = () => {
      if (finalVictoryShown || !victoryShown || activeLevel !== 2) return;
      finalVictoryShown = true;
      levelTwoCompleteScreen.hidden = true;
      finalVictoryScreen.hidden = false;
      combinedScoreValue.textContent = String(levelOneFinalScore + levelTwoFinalScore);
      updateMusicPlayback();
      playEffect("complete");
      playAgainButton.focus();
    };

    const endGame = () => {
      if (gameOver || victoryShown) return;
      gameOver = true;
      paused = false;
      pauseOverlay.hidden = true;
      activeGameScreen.classList.remove("is-paused");
      pauseButton.disabled = true;
      rotateLeftButton.disabled = true;
      rotateRightButton.disabled = true;
      draggingMirror = false;
      canvas.classList.remove("mirror-dragging");
      stopAnimation();
      levelCompleteScreen.hidden = true;
      levelTwoCompleteScreen.hidden = true;
      finalVictoryScreen.hidden = true;
      activeGameScreen.hidden = true;
      gameOverScreen.hidden = false;
      gameOverTitle.textContent = `Level ${activeLevel} Game Over`;
      finalScore.textContent = String(score);
      gameOverAlignments.textContent = String(alignmentCount);
      gameOverMissionStatus.textContent = "Incomplete";
      gameOverMessage.textContent = gameOverReason === "time"
        ? "Time ran out before the heliostat challenge was complete. Restart and try a faster alignment."
        : "The pressure vessel reached its limit. Realign the heliostat and try again.";
      playEffect("gameOver");
      updateMusicPlayback();
      restartButton.focus();
    };

    const animate = (timestamp) => {
      animationFrame = null;
      if (gameScreen.hidden || paused || gameOver || victoryShown || tutorialCompletePending) return;

      const timestampDelta = previousFrame === 0 ? 0 : (timestamp - previousFrame) / 1000;
      const delta = Number.isFinite(timestampDelta) ? Math.min(timestampDelta, 0.05) : 0;
      previousFrame = timestamp;
      elapsed += delta;
      if (activeLevel === 1 && !tutorialActive) levelOnePlayTime += delta;
      const easing = shouldReduceMotion() ? 1 : 1 - Math.exp(-16 * delta);
      mirrorOffset += (targetMirrorOffset - mirrorOffset) * easing;
      mirrorOffsets = mirrorOffsets.map((offset, index) => (
        offset + (targetMirrorOffsets[index] - offset) * easing
      ));
      if (!tutorialActive) remainingTime = Math.max(0, remainingTime - delta);

      const scene = paint();
      if (scene) {
        const alignedIndices = scene.alignedCollectorIndices;
        const newlyAlignedIndices = alignedIndices.filter(
          (index) => !illuminatedCollectorIndices.includes(index),
        );
        newlyAlignedIndices.forEach((alignedIndex) => {
          collectorSuccessAt[alignedIndex] = elapsed;
          if (!tutorialActive && !gameOver && !victoryShown) {
            const alignmentBonus = activeLevel === 1 ? 5 : 0;
            score += 10 + alignmentBonus;
            alignmentCount += 1;
            scoreValue.classList.remove("score-updated");
            void scoreValue.offsetWidth;
            scoreValue.classList.add("score-updated");
            const collectorName = activeLevel === 2
              ? `${alignedIndex === 0 ? "Upper" : "Lower"} collector`
              : "Collector";
            collectorNotification.textContent = alignmentBonus
              ? `${collectorName} illuminated! +15 points, including +5 bonus`
              : `${collectorName} illuminated! +10 points`;
            collectorNotification.hidden = false;
            collectorNotification.classList.remove("is-visible");
            void collectorNotification.offsetWidth;
            collectorNotification.classList.add("is-visible");
            collectorNotificationUntil = elapsed + 1.8;
            if (activeLevel === 2) {
              levelTwoProgressByLane[alignedIndex] = Math.min(
                levelTwoAlignmentGoalPerLane,
                levelTwoProgressByLane[alignedIndex] + 1,
              );
              updateLevelTwoProgress();
            }
            playEffect("collector");
          }
        });
        illuminatedCollectorIndices = alignedIndices;
        if (tutorialActive && tutorialStep === 1 && scene.aligned) tutorialSawAlignment = true;
        if (!tutorialActive || tutorialStep >= 2) {
          const difficultyMultiplier = getDifficultyProfile().pressureMultiplier;
          const incorrectRate = (activeLevel === 2 ? 6.2 : 4.5) * difficultyMultiplier;
          const coolingRate = activeLevel === 2
            ? (8.5 + Math.max(0, alignedIndices.length - 1) * 3) * difficultyMultiplier
            : 8 * difficultyMultiplier;
          const blockedLanePenalty = activeLevel === 2
            ? scene.blockedLanes.length * 1.4 * difficultyMultiplier
            : 0;
          const pressureDelta = activeLevel === 2
            ? alignedIndices.length * -coolingRate
              + (2 - alignedIndices.length) * incorrectRate
              + blockedLanePenalty
            : (scene.aligned ? -coolingRate : incorrectRate);
          const pressureLimit = tutorialActive ? 78 : 100;
          pressure = Math.max(0, Math.min(
            pressureLimit,
            pressure + pressureDelta * delta,
          ));
        }
        updateDirectionWarnings(scene);
        updateHud(scene);
        updateTutorial(scene);
        if (tutorialCompletePending) return;
        if (!tutorialActive && pressure >= 100) {
          gameOverReason = "pressure";
          endGame();
          return;
        }
        if (!tutorialActive && remainingTime <= 0) {
          gameOverReason = "time";
          endGame();
          return;
        }
        if (activeLevel === 2 && levelTwoProgressByLane.every((value) => value > 0)) {
          showLevelTwoComplete();
          return;
        }
        if (activeLevel === 1 && !tutorialActive && !tutorialCompletePending && alignmentCount >= levelOneAlignmentGoal) {
          showLevelComplete();
          return;
        }
      }

      animationFrame = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!gameScreen.hidden && !paused && !gameOver && !victoryShown && !tutorialCompletePending && animationFrame === null) {
        previousFrame = 0;
        animationFrame = window.requestAnimationFrame(animate);
      }
    };

    const stopAnimation = () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
      previousFrame = 0;
    };

    const rotateMirror = (direction) => {
      if (gameScreen.hidden || paused || gameOver || victoryShown || tutorialCompletePending) return;
      const currentOffset = activeLevel === 2
        ? targetMirrorOffsets[activeMirrorIndex]
        : targetMirrorOffset;
      const nextOffset = Math.max(
        -maxMirrorOffset,
        Math.min(maxMirrorOffset, currentOffset + direction * mirrorStep),
      );
      if (nextOffset !== currentOffset) {
        if (activeLevel === 2) targetMirrorOffsets[activeMirrorIndex] = nextOffset;
        else targetMirrorOffset = nextOffset;
        if (tutorialActive) tutorialHasRotated = true;
        playEffect("mirror");
      }
    };

    const setActiveMirror = (index) => {
      if (activeLevel !== 2 || index < 0 || index > 1) return;
      activeMirrorIndex = index;
      const scene = paint();
      if (scene) updateHud(scene);
    };

    const setPaused = (nextPaused) => {
      if (gameOver || victoryShown || tutorialCompletePending) return;
      paused = nextPaused;
      pauseOverlay.hidden = !paused;
      pauseButton.textContent = paused ? "Resume" : "Pause";
      pauseButton.setAttribute("aria-pressed", String(paused));
      rotateLeftButton.disabled = paused;
      rotateRightButton.disabled = paused;
      activeGameScreen.classList.toggle("is-paused", paused);
      draggingMirror = false;
      canvas.classList.remove("mirror-dragging");
      if (paused) {
        stopAnimation();
        const scene = paint();
        if (scene) updateHud(scene);
        resumeButton.focus();
      } else {
        startAnimation();
      }
      updateMusicPlayback();
    };

    const resetGame = (level = activeLevel) => {
      if (level === 2 && !levelTwoUnlocked) return false;
      stopAnimation();
      if (level === 1) {
        levelOneFinalScore = 0;
        levelTwoFinalScore = 0;
      } else {
        levelTwoFinalScore = 0;
      }
      activeLevel = level;
      pressure = 20;
      score = 0;
      alignmentCount = 0;
      const profile = getDifficultyProfile();
      remainingTime = activeLevel === 1 ? 120 : profile.levelTwoTime;
      levelTwoProgressByLane = [0, 0];
      lastCollectorDirections = [null, null];
      directionWarningUntil = 0;
      directionWarningLanes = [];
      illuminatedCollectorIndices = [];
      collectorSuccessAt = [-Infinity, -Infinity];
      collectorNotificationUntil = -Infinity;
      collectorNotification.hidden = true;
      collectorNotification.classList.remove("is-visible");
      scoreValue.classList.remove("score-updated");
      elapsed = 0;
      levelOnePlayTime = 0;
      previousFrame = 0;
      paused = false;
      gameOver = false;
      activeGameScreen.classList.remove("is-paused");
      victoryShown = false;
      finalVictoryShown = false;
      gameOverReason = "pressure";
      lastPressureStatus = "safe";
      tutorialActive = activeLevel === 1 && !levelOneTutorialCompleted;
      tutorialCompletePending = false;
      mirrorOffset = tutorialActive ? 0 : -0.12;
      targetMirrorOffset = mirrorOffset;
      mirrorOffsets = [-0.12, 0.28];
      targetMirrorOffsets = [-0.12, 0.28];
      activeMirrorIndex = 0;
      tutorialStep = 0;
      tutorialHasRotated = false;
      tutorialSawBeamMiss = false;
      tutorialSawInkBlock = false;
      tutorialSawInkClear = false;
      tutorialSawAlignment = false;
      tutorialPressureBaseline = pressure;
      tutorialPressurePeak = pressure;
      tutorialSawPressureRise = false;
      tutorialSawPressureFall = false;
      tutorialHazardStart = 0;
      tutorialSpillPosition = null;
      gameScreen.hidden = false;
      activeGameScreen.hidden = false;
      gameOverScreen.hidden = true;
      levelCompleteScreen.hidden = true;
      levelTwoCompleteScreen.hidden = true;
      finalVictoryScreen.hidden = true;
      pauseOverlay.hidden = true;
      pauseButton.textContent = "Pause";
      pauseButton.setAttribute("aria-pressed", "false");
      pauseButton.disabled = false;
      rotateLeftButton.disabled = false;
      rotateRightButton.disabled = false;
      canvas.classList.remove("mirror-dragging");
      collectorDirectionWarning.hidden = true;
      levelTwoMenuButton.hidden = !levelTwoUnlocked;
      updateLevelPresentation();
      if (tutorialActive) renderTutorialStep();
      const scene = paint();
      if (scene) updateHud(scene);
      return true;
    };

    const showMainMenu = () => {
      stopAnimation();
      paused = false;
      activeGameScreen.classList.remove("is-paused");
      pauseOverlay.hidden = true;
      gameScreen.hidden = true;
      gameOverScreen.hidden = true;
      levelCompleteScreen.hidden = true;
      levelTwoCompleteScreen.hidden = true;
      finalVictoryScreen.hidden = true;
      levelTwoIntroScreen.hidden = true;
      startScreen.hidden = false;
      levelTwoMenuButton.hidden = !levelTwoUnlocked;
      updateMusicPlayback();
      startButton.focus();
    };

    const showLevelTwoIntro = () => {
      if (!levelTwoUnlocked) return;
      stopAnimation();
      paused = false;
      activeGameScreen.classList.remove("is-paused");
      pauseOverlay.hidden = true;
      gameScreen.hidden = true;
      levelTwoIntroScreen.hidden = false;
      startScreen.hidden = true;
      updateMusicPlayback();
      const introTitle = levelTwoIntroScreen.querySelector("#level-two-intro-title");
      if (introTitle instanceof HTMLElement) introTitle.focus();
    };

    const startLevel = (level) => {
      if (!resetGame(level)) return;
      startScreen.hidden = true;
      levelTwoIntroScreen.hidden = true;
      gameScreen.hidden = false;
      activeGameScreen.hidden = false;
      unlockAudio();
      updateMusicPlayback();
      startAnimation();
      if (gameTitle instanceof HTMLElement) gameTitle.focus();
    };

    const resizeObserver = "ResizeObserver" in window
      ? new ResizeObserver(() => paint())
      : null;

    if (resizeObserver) resizeObserver.observe(canvas);
    else window.addEventListener("resize", paint);

    startButton.addEventListener("click", () => startLevel(1));
    levelTwoMenuButton.addEventListener("click", showLevelTwoIntro);

    backButton.addEventListener("click", showMainMenu);

    restartButton.addEventListener("click", () => {
      startLevel(activeLevel);
    });

    gameOverMenuButton.addEventListener("click", showMainMenu);

    pauseButton.addEventListener("click", () => setPaused(!paused));
    resumeButton.addEventListener("click", () => {
      setPaused(false);
      pauseButton.focus();
    });
    restartLevelButton.addEventListener("click", () => startLevel(activeLevel));
    pauseMainMenuButton.addEventListener("click", showMainMenu);
    rotateLeftButton.addEventListener("click", () => rotateMirror(-1));
    rotateRightButton.addEventListener("click", () => rotateMirror(1));

    tutorialNextButton.addEventListener("click", () => {
      if (tutorialCompletePending) {
        resetGame(1);
        updateMusicPlayback();
        startAnimation();
        return;
      }
      if (!tutorialActive || tutorialNextButton.hidden) return;
      tutorialStep += 1;
      if (tutorialStep === 2) {
        tutorialPressureBaseline = pressure;
        tutorialPressurePeak = pressure;
        tutorialSawPressureRise = false;
        tutorialSawPressureFall = false;
      }
      if (tutorialStep === 3) {
        tutorialHazardStart = elapsed + 0.75;
        tutorialSpillPosition = null;
        tutorialSawInkBlock = false;
        tutorialSawInkClear = false;
      }
      renderTutorialStep();
    });

    continueLevelTwoButton.addEventListener("click", showLevelTwoIntro);
    replayLevelOneButton.addEventListener("click", () => startLevel(1));
    victoryMainMenuButton.addEventListener("click", showMainMenu);
    continueFinalVictoryButton.addEventListener("click", showFinalVictory);
    replayLevelTwoButton.addEventListener("click", showLevelTwoIntro);
    levelTwoCompletionMenuButton.addEventListener("click", showMainMenu);
    playAgainButton.addEventListener("click", () => startLevel(1));
    finalMainMenuButton.addEventListener("click", showMainMenu);
    enterLevelTwoButton.addEventListener("click", () => startLevel(2));
    levelTwoIntroBackButton.addEventListener("click", showMainMenu);

    const toggleMusic = () => {
      musicEnabled = !musicEnabled;
      if (musicEnabled) unlockAudio();
      syncAudioButtons();
      updateMusicPlayback();
      persistSettings();
    };
    musicToggleButton.addEventListener("click", toggleMusic);
    settingsMusicToggle.addEventListener("click", toggleMusic);

    effectsToggleButton.addEventListener("click", () => {
      effectsEnabled = !effectsEnabled;
      syncAudioButtons();
      persistSettings();
    });

    muteButton.addEventListener("click", () => {
      audioMuted = !audioMuted;
      unlockAudio();
      syncAudioButtons();
      updateMasterVolume();
      updateMusicPlayback();
      persistSettings();
    });

    volumeControl.addEventListener("input", () => {
      volume = Number(volumeControl.value) / 100;
      unlockAudio();
      updateMasterVolume();
      persistSettings();
    });

    difficultySelect.addEventListener("change", () => {
      difficulty = difficultySelect.value;
      if (difficultyIndicator instanceof HTMLElement) {
        difficultyIndicator.textContent = difficulty === "challenging"
          ? "Challenging"
          : difficulty === "gentle"
            ? "Gentle"
            : "Standard";
      }
      persistSettings();
    });

    resetSettingsButton.addEventListener("click", () => {
      musicEnabled = settingsDefaults.musicEnabled;
      effectsEnabled = settingsDefaults.effectsEnabled;
      audioMuted = settingsDefaults.audioMuted;
      volume = settingsDefaults.volume / 100;
      difficulty = settingsDefaults.difficulty;
      volumeControl.value = String(settingsDefaults.volume);
      difficultySelect.value = settingsDefaults.difficulty;
      if (reducedMotion instanceof HTMLInputElement) {
        reducedMotion.checked = settingsDefaults.reducedMotion;
        studio.classList.toggle("reduce-motion", settingsDefaults.reducedMotion);
      }
      if (highContrast instanceof HTMLInputElement) {
        highContrast.checked = settingsDefaults.highContrast;
        studio.classList.toggle("high-contrast", settingsDefaults.highContrast);
      }
      syncAudioButtons();
      levelTwoMenuButton.hidden = !levelTwoUnlocked;
      updateLevelPresentation();
      updateMasterVolume();
      updateMusicPlayback();
      persistSettings();
    });

    settingsBackMenuButton.addEventListener("click", () => settingsDialog.close());

    const getMirrorHit = (event) => {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return null;
      const scene = getScene(bounds.width, bounds.height);
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const hitRadius = Math.min(bounds.height * 0.21, bounds.width * 0.1);
      let nearestIndex = -1;
      let nearestDistance = Infinity;
      scene.mirrors.forEach((mirror, index) => {
        const distance = Math.hypot(x - mirror.x, y - mirror.y);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });
      if (nearestIndex < 0 || nearestDistance > hitRadius) return null;
      return { scene, x, y, index: nearestIndex };
    };

    const aimMirrorAtPointer = (event) => {
      const hit = getMirrorHit(event);
      if (!hit) return;
      const mirror = hit.scene.mirrors[hit.index];
      const beam = hit.scene.beamStates[hit.index];
      let pointerAngle = Math.atan2(hit.y - mirror.y, hit.x - mirror.x);
      pointerAngle += Math.round((beam.baseMirrorAngle - pointerAngle) / Math.PI) * Math.PI;
      const nextOffset = Math.max(
        -maxMirrorOffset,
        Math.min(maxMirrorOffset, pointerAngle - beam.baseMirrorAngle),
      );
      const currentOffset = activeLevel === 2
        ? targetMirrorOffsets[hit.index]
        : targetMirrorOffset;
      if (Math.abs(nextOffset - currentOffset) > 0.006) {
        if (activeLevel === 2) targetMirrorOffsets[hit.index] = nextOffset;
        else targetMirrorOffset = nextOffset;
        if (tutorialActive) tutorialHasRotated = true;
        playEffect("mirror");
      }
    };

    canvas.addEventListener("pointerdown", (event) => {
      if (gameScreen.hidden || paused || gameOver || victoryShown || tutorialCompletePending || event.button !== 0) return;
      const hit = getMirrorHit(event);
      if (!hit) return;
      event.preventDefault();
      if (activeLevel === 2) setActiveMirror(hit.index);
      draggingMirror = true;
      canvas.classList.add("mirror-dragging");
      canvas.setPointerCapture(event.pointerId);
    });

    canvas.addEventListener("pointermove", (event) => {
      if (gameScreen.hidden || paused || gameOver || victoryShown || tutorialCompletePending) return;
      if (draggingMirror) {
        aimMirrorAtPointer(event);
        return;
      }
      canvas.style.cursor = getMirrorHit(event) ? "grab" : "default";
    });

    const endMirrorDrag = (event) => {
      if (!draggingMirror) return;
      draggingMirror = false;
      canvas.classList.remove("mirror-dragging");
      if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    };

    canvas.addEventListener("pointerup", endMirrorDrag);
    canvas.addEventListener("pointercancel", endMirrorDrag);

    document.addEventListener("keydown", (event) => {
      if (gameScreen.hidden) return;
      if (paused) {
        if (event.key === "Escape") {
          setPaused(false);
          pauseButton.focus();
          return;
        }
        if (event.key === "Tab") {
          const pauseActions = [resumeButton, restartLevelButton, pauseMainMenuButton];
          const focusedIndex = pauseActions.indexOf(document.activeElement);
          if (event.shiftKey && focusedIndex === 0) {
            event.preventDefault();
            pauseActions[pauseActions.length - 1].focus();
          } else if (!event.shiftKey && focusedIndex === pauseActions.length - 1) {
            event.preventDefault();
            pauseActions[0].focus();
          }
        }
        return;
      }
      const target = event.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement) return;

      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        rotateMirror(event.key === "ArrowLeft" ? -1 : 1);
      } else if (activeLevel === 2 && event.key.toLowerCase() === "m") {
        event.preventDefault();
        setActiveMirror(activeMirrorIndex === 0 ? 1 : 0);
      }
    });

    instructionsButton.addEventListener("click", () => instructionsDialog.showModal());
    settingsButton.addEventListener("click", () => settingsDialog.showModal());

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
        persistSettings();
      });
    }

    if (highContrast instanceof HTMLInputElement) {
      highContrast.addEventListener("change", () => {
        studio.classList.toggle("high-contrast", highContrast.checked);
        persistSettings();
      });
    }

    switchMirrorButton.addEventListener("click", () => {
      setActiveMirror(activeMirrorIndex === 0 ? 1 : 0);
    });

    syncAudioButtons();
    levelTwoMenuButton.hidden = !levelTwoUnlocked;
    updateLevelPresentation();
    updateHud(getScene(16, 9));
    updateMirrorReadout(getScene(16, 9));
  }
}
