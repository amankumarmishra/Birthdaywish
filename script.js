/* ============================
   BIRTHDAY ADVENTURE - Main Script
   Complete interactive birthday experience
   ============================ */

/* ============================
   CORE CONFIGURATION
   ============================ */
const CONFIG = {
  currentStage: 0,
  totalStages: 8,
  isTransitioning: false,
  reducedMotion: false,
  isMobile: false,
  wishes: { destination: null, adventure: null, power: null },
  balloonScore: 0,
  balloonTimeLeft: 30,
  balloonTarget: 15,
  konamiProgress: [],
  konamiCode: ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'],
  easterEggsActivated: { moon: false, konami: false, secretGift: false }
};

const QUIZ_DATA = [
  {
    question: "What day deserves the most celebration?",
    options: ["Monday", "Your Birthday 🎉", "Wednesday", "Friday"],
    correct: 1,
    feedback: ["Ugh, Monday? No way!", "YES! Birthday beats everything! 🎉", "Hump day? Not special enough!", "Close, but birthdays win!"]
  },
  {
    question: "Who deserves happiness today?",
    options: ["A stranger", "Your boss", "YOU! 🌟", "Your pet"],
    correct: 2,
    feedback: ["Strangers are cool, but...", "Maybe on their birthday!", "Absolutely! You deserve it all! 🌟", "Pets are great, but today is YOUR day!"]
  },
  {
    question: "What should happen on birthdays?",
    options: ["Work", "Magic ✨", "Cleaning", "Homework"],
    correct: 1,
    feedback: ["No work allowed!", "YES! Magic happens on birthdays! ✨", "Save that for another day!", "Absolutely not today!"]
  },
  {
    question: "How many candles on a birthday cake?",
    options: ["Zero", "Just one", "Enough to make a wish! 🕯️", "A million"],
    correct: 2,
    feedback: ["That's just a cake then!", "One wish per year!", "Perfect answer! Make a wish! 🕯️", "The fire department says no!"]
  },
  {
    question: "What's the best birthday gift?",
    options: ["Money", "Love & Joy 💖", "Socks", "A car"],
    correct: 1,
    feedback: ["Tempting, but not the best!", "Yes! Love makes everything better! 💖", "Maybe for your grandpa!", "Nice, but love is better!"]
  }
];

const MEMORY_DATA = [
  { emoji: '🌟', message: 'You shine bright!' },
  { emoji: '🎉', message: 'Party time!' },
  { emoji: '💖', message: 'You are loved!' },
  { emoji: '✨', message: 'You are magic!' },
  { emoji: '🎂', message: 'Sweet as cake!' },
  { emoji: '👑', message: 'You are royalty!' }
];


const BALLOON_MESSAGES = [
  "🎉 Pop-tastic!",
  "✨ Excellent aim!",
  "🌟 Boom!",
  "💥 Kaboom!",
  "🎈 So satisfying!",
  "👏 Nice pop!",
  "🔥 On fire!",
  "⭐ Stellar pop!",
  "🎊 Party time!",
  "💫 Magical!",
  "🏆 Champion pop!",
  "🎵 Pop goes the balloon!",
  "✨ Keep going!",
  "🌟 You're on a roll!",
  "🎈 POP!",
  "💥 Balloon down!",
  "⭐ Perfect pop!",
  "🎉 Another one!",
  "👆 Right on target!",
  "🔥 Unstoppable!"
];

const BALLOON_GOLDEN_MESSAGES = [
  "🌟 GOLDEN BALLOON! +3 Points!",
  "⭐ SPECIAL GOLDEN POP! +3!",
  "🏅 GOLD! You're a star! +3!",
  "✨ SHINY! Golden balloon bonus! +3!"
];

/* ============================
   DOM REFS
   ============================ */
const $ = (id) => document.getElementById(id);
const qs = (sel) => document.querySelector(sel);
const qsa = (sel) => document.querySelectorAll(sel);

// Stage elements
const stages = {
  loading: $('loading-screen'),
  container: $('game-container'),
  threeContainer: $('three-container'),
  stageIndicator: $('stage-indicator'),
  musicToggle: $('music-toggle'),
  skipBtn: $('skip-btn'),
  notification: $('notification'),
  stage0: $('stage-0'),
  stage1: $('stage-1'),
  stage2: $('stage-2'),
  stage3: $('stage-3'),
  stage4: $('stage-4'),
  stage5: $('stage-5'),
  stage6: $('stage-6'),
  stage7: $('stage-7'),
  finaleTitle: $('finale-title'),
  finaleMessages: $('finale-messages'),
  finaleSignature: $('finale-signature'),
  finaleRestart: $('finale-restart-btn'),
  beginBtn: $('begin-btn'),
  progressFill: $('progress-fill'),
  bgMusic: $('bg-music'),
  memoryGrid: $('memory-grid'),
  matchCount: $('match-count'),
  flipCount: $('flip-count'),
  gameCanvas: $('game-canvas'),
  gameScore: $('game-score'),
  gameTimer: $('game-timer'),
  gameTarget: $('game-target'),
  gameStartBtn: $('game-start-btn'),
  quizQuestion: $('quiz-question-text'),
  quizOptions: $('quiz-options'),
  quizFeedback: $('quiz-feedback'),
  quizCurrent: $('quiz-current'),
  quizTotal: $('quiz-total'),
  quizFill: $('quiz-fill'),
  balloonScore: $('balloon-score'),
  balloonTimer: $('balloon-timer'),
  balloonTarget: $('balloon-target'),
  balloonArea: $('balloon-area'),
  balloonStartBtn: $('balloon-start-btn'),
  balloonMessage: $('balloon-message'),
  balloonComplete: $('balloon-complete'),
  balloonHint: $('balloon-hint'),
  wishRevealBtn: $('wish-reveal-btn'),
  easterEggMoon: $('easter-egg-moon'),
  secretGift: $('secret-gift'),
  konamiIndicator: $('konami-indicator')
};

const allStages = [stages.stage0, stages.stage1, stages.stage2, stages.stage3, stages.stage4, stages.stage5, stages.stage6, stages.stage7];

/* ============================
   UTILITY FUNCTIONS
   ============================ */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function lerp(a, b, t) { return a + (b - a) * t; }

function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

function showNotification(msg, duration = 3000) {
  const n = stages.notification;
  n.textContent = msg;
  n.classList.remove('hidden');
  clearTimeout(n._timeout);
  n._timeout = setTimeout(() => n.classList.add('hidden'), duration);
}

function debounce(fn, ms = 100) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); };
}

/* ============================
   REDUCED MOTION DETECTION
   ============================ */
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
CONFIG.reducedMotion = motionQuery.matches;
motionQuery.addEventListener('change', () => {
  CONFIG.reducedMotion = motionQuery.matches;
});

/* ============================
   MOBILE DETECTION
   ============================ */
CONFIG.isMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

/* ============================
   THREE.JS CORE SETUP
   ============================ */
let scene, camera, renderer, threeClock;
let threeObjects = { stars: [], particles: [], planets: [], portal: null, portalParticles: [], finaleElements: [] };
let raycaster, mouse;
let isPointerDown = false;
let pointerDownPos = { x: 0, y: 0 };
let orbitControls = { theta: 0, phi: Math.PI / 4, radius: 8, target: new THREE.Vector3(0, 0, 0) };
let orbitTarget = { theta: 0, phi: Math.PI / 4, radius: 8 };

function initThree() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 2, 8);

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.outputEncoding = THREE.sRGBEncoding;
  stages.threeContainer.appendChild(renderer.domElement);

  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();
  threeClock = new THREE.Clock();

  // Lights
  const ambient = new THREE.AmbientLight(0x222244, 0.5);
  scene.add(ambient);
  const dirLight = new THREE.DirectionalLight(0xffeedd, 0.8);
  dirLight.position.set(5, 10, 7);
  scene.add(dirLight);
  const pointLight = new THREE.PointLight(0xff6ec7, 0.5, 20);
  pointLight.position.set(0, 3, 0);
  scene.add(pointLight);

  window.addEventListener('resize', onResize);
  window.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);

  animate();
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function onPointerDown(e) {
  isPointerDown = true;
  pointerDownPos.x = e.clientX;
  pointerDownPos.y = e.clientY;
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
}

function onPointerMove(e) {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
}

function onPointerUp(e) {
  isPointerDown = false;
  // Check for click (not drag)
  const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (dist < 5) {
    handleClick(e);
  }
}

function handleClick(e) {
  if (!renderer) return;
  if (e.target !== renderer.domElement && !e.target.closest('#three-container')) return;
}

/* ============================
   THREE.JS STAGE BUILDERS
   ============================ */

// Stage 0 - Starfield, particles, portal
let introStars;

function buildIntroScene() {
  // Starfield
  const starGeo = new THREE.BufferGeometry();
  const starCount = 2000;
  const starPos = new Float32Array(starCount * 3);
  const starSizes = new Float32Array(starCount);
  const starColors = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = randomBetween(-50, 50);
    starPos[i * 3 + 1] = randomBetween(-50, 50);
    starPos[i * 3 + 2] = randomBetween(-50, 50);
    starSizes[i] = randomBetween(0.1, 0.8);
    const c = new THREE.Color().setHSL(randomBetween(0.6, 0.9), 0.5, randomBetween(0.5, 1));
    starColors[i * 3] = c.r;
    starColors[i * 3 + 1] = c.g;
    starColors[i * 3 + 2] = c.b;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('size', new THREE.BufferAttribute(starSizes, 1));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

  const starMat = new THREE.PointsMaterial({
    size: 0.15,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  introStars = new THREE.Points(starGeo, starMat);
  scene.add(introStars);

  // Floating particles
  const pCount = 500;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(pCount * 3);
  const pVelocities = [];
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = randomBetween(-20, 20);
    pPos[i * 3 + 1] = randomBetween(-20, 20);
    pPos[i * 3 + 2] = randomBetween(-20, 20);
    pVelocities.push({
      x: randomBetween(-0.005, 0.005),
      y: randomBetween(-0.005, 0.005),
      z: randomBetween(-0.005, 0.005)
    });
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xff6ec7,
    size: 0.05,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
  });
  const particles = new THREE.Points(pGeo, pMat);
  particles.userData.velocities = pVelocities;
  scene.add(particles);
  threeObjects.particles.push(particles);

  // Glowing portal
  const portalGroup = new THREE.Group();

  const ringGeo = new THREE.TorusGeometry(1.2, 0.08, 32, 64);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xff6ec7, transparent: true, opacity: 0.8 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  portalGroup.add(ring);

  const ring2Geo = new THREE.TorusGeometry(1.5, 0.05, 32, 64);
  const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x7b68ee, transparent: true, opacity: 0.6 });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.x = Math.PI / 2;
  portalGroup.add(ring2);

  // Portal glow disc
  const discGeo = new THREE.RingGeometry(0.2, 1.1, 64);
  const discMat = new THREE.MeshBasicMaterial({
    color: 0xff6ec7,
    transparent: true,
    opacity: 0.15,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending
  });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.rotation.x = Math.PI / 2;
  portalGroup.add(disc);

  // Inner glow
  const innerGeo = new THREE.CircleGeometry(0.8, 32);
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0x7b68ee,
    transparent: true,
    opacity: 0.2,
    blending: THREE.AdditiveBlending
  });
  const inner = new THREE.Mesh(innerGeo, innerMat);
  inner.rotation.x = Math.PI / 2;
  portalGroup.add(inner);

  portalGroup.position.set(0, 1.5, -2);
  scene.add(portalGroup);
  threeObjects.portal = portalGroup;
  threeObjects.portal.userData = { ring, ring2, disc, inner };

  // Portal particles
  const portalParticleCount = 200;
  const ppGeo = new THREE.BufferGeometry();
  const ppPos = new Float32Array(portalParticleCount * 3);
  for (let i = 0; i < portalParticleCount; i++) {
    const theta = randomBetween(0, Math.PI * 2);
    const r = randomBetween(0.3, 1.5);
    ppPos[i * 3] = Math.cos(theta) * r;
    ppPos[i * 3 + 1] = randomBetween(-0.5, 0.5);
    ppPos[i * 3 + 2] = Math.sin(theta) * r;
  }
  ppGeo.setAttribute('position', new THREE.BufferAttribute(ppPos, 3));
  const ppMat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.03,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending
  });
  const ppMesh = new THREE.Points(ppGeo, ppMat);
  ppMesh.position.copy(portalGroup.position);
  scene.add(ppMesh);
  threeObjects.portalParticles.push(ppMesh);
}

/* ============================
   STAGE 1 - Catch the Shooting Stars
   ============================ */
let starCatchState = null;

function buildStarCatchScene() {
  clearStarCatchScene();

  starCatchState = {
    score: 0,
    targetScore: 20,
    items: [],
    isRunning: true,
    isWon: false,
    spawnTimer: 0,
    spawnInterval: 1.2,
    difficultyTimer: 0,
    speed: 1.5,
    maxSpeed: 4,
    cometChance: 0.15
  };

  // Distant background stars
  const bgCount = 600;
  const bgGeo = new THREE.BufferGeometry();
  const bgPos = new Float32Array(bgCount * 3);
  for (let i = 0; i < bgCount; i++) {
    bgPos[i * 3] = randomBetween(-15, 15);
    bgPos[i * 3 + 1] = randomBetween(-12, 12);
    bgPos[i * 3 + 2] = randomBetween(-20, -5);
  }
  bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3));
  const bgMat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.06,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const bgStars = new THREE.Points(bgGeo, bgMat);
  bgStars.userData.isStarCatchBg = true;
  scene.add(bgStars);
  starCatchState.bgStars = bgStars;

  // Catcher - glowing ring basket
  const group = new THREE.Group();
  const ringGeo = new THREE.TorusGeometry(0.55, 0.07, 12, 28);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.9 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  group.add(ring);

  const discGeo = new THREE.CircleGeometry(0.5, 24);
  const discMat = new THREE.MeshBasicMaterial({
    color: 0xffd700, transparent: true, opacity: 0.12,
    blending: THREE.AdditiveBlending, side: THREE.DoubleSide
  });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.rotation.x = -Math.PI / 2;
  disc.position.y = -0.04;
  group.add(disc);

  group.position.set(0, -2.3, 0);
  scene.add(group);
  starCatchState.group = group;

  // Catcher ambient glow
  const glowGeo = new THREE.SphereGeometry(0.75, 12, 12);
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0xffd700, transparent: true, opacity: 0.06,
    blending: THREE.AdditiveBlending
  });
  const glow = new THREE.Mesh(glowGeo, glowMat);
  glow.position.set(0, -2.3, 0);
  scene.add(glow);
  starCatchState.glow = glow;

  // Sparkle ring orbiting catcher
  const spCount = 16;
  const spGeo = new THREE.BufferGeometry();
  const spPos = new Float32Array(spCount * 3);
  for (let i = 0; i < spCount; i++) {
    const a = (i / spCount) * Math.PI * 2;
    spPos[i * 3] = Math.cos(a) * 0.7;
    spPos[i * 3 + 1] = 0;
    spPos[i * 3 + 2] = Math.sin(a) * 0.7;
  }
  spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3));
  const spMat = new THREE.PointsMaterial({
    color: 0xffd700, size: 0.03,
    transparent: true, blending: THREE.AdditiveBlending
  });
  const sp = new THREE.Points(spGeo, spMat);
  group.add(sp);
  starCatchState.sparkles = sp;

  // Camera
  camera.position.set(0, 1.2, 5);
  camera.lookAt(0, -0.3, 0);

  // Reset UI
  const scoreEl = document.getElementById('score-display');
  const meterEl = document.getElementById('meter-fill');
  if (scoreEl) scoreEl.textContent = '0';
  if (meterEl) meterEl.style.width = '0%';

  showNotification('🌠 Move your mouse to catch stars!');
}

function clearStarCatchScene() {
  if (!starCatchState) return;
  starCatchState.isRunning = false;

  starCatchState.items.forEach(item => {
    scene.remove(item.mesh);
    item.mesh.geometry.dispose();
    item.mesh.material.dispose();
    if (item.trail) {
      scene.remove(item.trail);
      item.trail.geometry.dispose();
      item.trail.material.dispose();
    }
  });

  if (starCatchState.group) {
    scene.remove(starCatchState.group);
    starCatchState.group.children.forEach(c => {
      if (c.geometry) c.geometry.dispose();
      if (c.material) c.material.dispose();
    });
  }
  if (starCatchState.glow) {
    scene.remove(starCatchState.glow);
    starCatchState.glow.geometry.dispose();
    starCatchState.glow.material.dispose();
  }
  if (starCatchState.bgStars) {
    scene.remove(starCatchState.bgStars);
    starCatchState.bgStars.geometry.dispose();
    starCatchState.bgStars.material.dispose();
  }

  starCatchState = null;
}

function spawnStarCatchItem() {
  const isGold = Math.random() < 0.15;
  const isComet = !isGold && Math.random() < starCatchState.cometChance;

  let color, size, type;
  const starColors = [0x4fc3f7, 0xff6ec7, 0xce93d8, 0x81deea];

  if (isComet) {
    color = 0xff4444;
    size = 0.2;
    type = 'comet';
  } else if (isGold) {
    color = 0xffd700;
    size = 0.18;
    type = 'gold';
  } else {
    color = starColors[Math.floor(Math.random() * starColors.length)];
    size = 0.12;
    type = 'normal';
  }

  const geo = new THREE.SphereGeometry(size, 8, 8);
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 });
  const mesh = new THREE.Mesh(geo, mat);

  mesh.position.set(
    randomBetween(-2.8, 2.8),
    randomBetween(3.5, 4.5),
    randomBetween(-0.8, 0.8)
  );
  scene.add(mesh);

  // Trail glow behind star
  let trail = null;
  if (!isComet) {
    const tGeo = new THREE.SphereGeometry(size * 0.4, 6, 6);
    const tMat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.25,
      blending: THREE.AdditiveBlending
    });
    trail = new THREE.Mesh(tGeo, tMat);
    trail.position.copy(mesh.position);
    trail.position.y -= 0.15;
    scene.add(trail);
  }

  starCatchState.items.push({ mesh, type, color, trail, phase: randomBetween(0, Math.PI * 2) });
}

function updateStarCatchGame(dt, elapsed) {
  // Difficulty ramp
  starCatchState.difficultyTimer += dt;
  if (starCatchState.difficultyTimer > 3) {
    starCatchState.difficultyTimer = 0;
    starCatchState.spawnInterval = Math.max(0.35, starCatchState.spawnInterval - 0.08);
    starCatchState.speed = Math.min(starCatchState.maxSpeed, starCatchState.speed + 0.2);
  }

  // Spawn timer
  starCatchState.spawnTimer += dt;
  if (starCatchState.spawnTimer >= starCatchState.spawnInterval) {
    starCatchState.spawnTimer = 0;
    spawnStarCatchItem();
  }

  const catcherPos = starCatchState.group.position;

  // Update all falling items
  for (let i = starCatchState.items.length - 1; i >= 0; i--) {
    const item = starCatchState.items[i];
    item.mesh.position.y -= starCatchState.speed * dt;
    item.mesh.position.x += Math.sin(elapsed * 2 + item.phase) * dt * 0.3;
    item.mesh.rotation.x += dt * 2;
    item.mesh.rotation.y += dt * 1.5;

    // Update trail position
    if (item.trail) {
      item.trail.position.copy(item.mesh.position);
      item.trail.position.y -= 0.1;
    }

    // Collision check with catcher
    const dx = item.mesh.position.x - catcherPos.x;
    const dz = item.mesh.position.z - catcherPos.z;
    const dist = Math.sqrt(dx * dx + dz * dz);

    if (dist < 0.7 && Math.abs(item.mesh.position.y - catcherPos.y) < 0.5) {
      // Caught!
      if (item.type === 'comet') {
        starCatchState.score = Math.max(0, starCatchState.score - 1);
        createParticleBurst(item.mesh.position, 0xff4444, 12);
        showNotification('💥 Avoid the comets! -1');
      } else {
        const points = item.type === 'gold' ? 3 : 1;
        starCatchState.score += points;
        createParticleBurst(item.mesh.position, item.color, 18);
        if (points > 1) showNotification('✨ Golden Star! +3');
      }

      scene.remove(item.mesh);
      item.mesh.geometry.dispose();
      item.mesh.material.dispose();
      if (item.trail) {
        scene.remove(item.trail);
        item.trail.geometry.dispose();
        item.trail.material.dispose();
      }
      starCatchState.items.splice(i, 1);
      updateStarCatchUI();

      // Win check
      if (starCatchState.score >= starCatchState.targetScore) {
        onStarCatchWin();
        return;
      }
      continue;
    }

    // Remove if fallen past catcher
    if (item.mesh.position.y < -3.5) {
      scene.remove(item.mesh);
      item.mesh.geometry.dispose();
      item.mesh.material.dispose();
      if (item.trail) {
        scene.remove(item.trail);
        item.trail.geometry.dispose();
        item.trail.material.dispose();
      }
      starCatchState.items.splice(i, 1);
    }
  }
}

function updateStarCatchUI() {
  const scoreEl = document.getElementById('score-display');
  const meterEl = document.getElementById('meter-fill');
  if (scoreEl) scoreEl.textContent = starCatchState.score;
  if (meterEl) {
    const pct = Math.min(100, (starCatchState.score / starCatchState.targetScore) * 100);
    meterEl.style.width = pct + '%';
  }
}

function onStarCatchWin() {
  if (starCatchState.isWon) return;
  starCatchState.isWon = true;

  showNotification('🎉 Amazing! You filled the birthday magic!');

  // Celebration particle bursts
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      createParticleBurst(
        new THREE.Vector3(randomBetween(-2, 2), randomBetween(0, 2), randomBetween(-1, 1)),
        0xffd700, 25
      );
    }, i * 200);
  }

  // Clear remaining items
  starCatchState.items.forEach(item => {
    scene.remove(item.mesh);
    item.mesh.geometry.dispose();
    item.mesh.material.dispose();
    if (item.trail) {
      scene.remove(item.trail);
      item.trail.geometry.dispose();
      item.trail.material.dispose();
    }
  });
  starCatchState.items = [];

  gsap.delayedCall(1.5, () => {
    clearStarCatchScene();
    goToStage(2);
  });
}

function createParticleBurst(position, color, count = 50) {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const velocities = [];
  const colors = new Float32Array(count * 3);
  const c = new THREE.Color(color);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = position.x;
    positions[i * 3 + 1] = position.y;
    positions[i * 3 + 2] = position.z;
    const theta = randomBetween(0, Math.PI * 2);
    const phi = Math.acos(2 * Math.random() - 1);
    const speed = randomBetween(0.05, 0.2);
    velocities.push({ x: Math.sin(phi) * Math.cos(theta) * speed, y: Math.sin(phi) * Math.sin(theta) * speed, z: Math.cos(phi) * speed });
    colors[i * 3] = c.r + randomBetween(-0.2, 0.2);
    colors[i * 3 + 1] = c.g + randomBetween(-0.2, 0.2);
    colors[i * 3 + 2] = c.b + randomBetween(-0.2, 0.2);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.1,
    vertexColors: true,
    transparent: true,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const mesh = new THREE.Points(geo, mat);
  mesh.userData.velocities = velocities;
  mesh.userData.life = 1;
  scene.add(mesh);

  // Animate burst
  const animateBurst = () => {
    const pos = mesh.geometry.attributes.position.array;
    let alive = false;
    for (let i = 0; i < velocities.length; i++) {
      pos[i * 3] += velocities[i].x;
      pos[i * 3 + 1] += velocities[i].y;
      pos[i * 3 + 2] += velocities[i].z;
      velocities[i].x *= 0.98;
      velocities[i].y *= 0.98;
      velocities[i].z *= 0.98;
      if (Math.abs(velocities[i].x) > 0.001) alive = true;
    }
    mesh.geometry.attributes.position.needsUpdate = true;
    mesh.userData.life -= 0.02;
    mesh.material.opacity = Math.max(0, mesh.userData.life);
    if (alive && mesh.userData.life > 0) {
      requestAnimationFrame(animateBurst);
    } else {
      scene.remove(mesh);
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
  };
  animateBurst();
}

/* ============================
   STAGE 2 - MEMORY MATCH
   ============================ */
let memoryCards = [];
let memoryState = { flipped: [], matched: 0, flips: 0, locked: false };

function buildMemoryGame() {
  const grid = stages.memoryGrid;
  grid.innerHTML = '';
  memoryCards = [];
  memoryState = { flipped: [], matched: 0, flips: 0, locked: false };
  stages.matchCount.textContent = 'Pairs: 0/6';
  stages.flipCount.textContent = 'Flips: 0';

  // Create pairs
  let cards = [];
  MEMORY_DATA.forEach((data, idx) => {
    cards.push({ id: idx, emoji: data.emoji, message: data.message });
    cards.push({ id: idx, emoji: data.emoji, message: data.message });
  });
  shuffle(cards);

  cards.forEach((card, idx) => {
    const el = document.createElement('div');
    el.className = 'memory-card';
    el.dataset.index = idx;
    el.dataset.id = card.id;
    el.setAttribute('role', 'gridcell');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', 'Memory card');
    el.innerHTML = `
      <div class="card-face card-back"></div>
      <div class="card-face card-front">${card.emoji}</div>
    `;
    el.addEventListener('click', () => flipCard(el));
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipCard(el); } });
    grid.appendChild(el);
    memoryCards.push(el);
  });
}

function flipCard(el) {
  if (memoryState.locked) return;
  if (el.classList.contains('flipped') || el.classList.contains('matched')) return;
  if (memoryState.flipped.length >= 2) return;

  el.classList.add('flipped');
  memoryState.flipped.push(el);
  memoryState.flips++;
  stages.flipCount.textContent = `Flips: ${memoryState.flips}`;

  if (memoryState.flipped.length === 2) {
    memoryState.locked = true;
    checkMatch();
  }
}

function checkMatch() {
  const [a, b] = memoryState.flipped;
  const match = a.dataset.id === b.dataset.id;

  if (match) {
    setTimeout(() => {
      a.classList.add('matched');
      b.classList.add('matched');
      a.setAttribute('aria-label', 'Matched card');
      b.setAttribute('aria-label', 'Matched card');
      memoryState.matched++;
      stages.matchCount.textContent = `Pairs: ${memoryState.matched}/6`;
      memoryState.flipped = [];
      memoryState.locked = false;
      showNotification(MEMORY_DATA[parseInt(a.dataset.id)].message);

      if (memoryState.matched === 6) {
        setTimeout(onMemoryComplete, 600);
      }
    }, 500);
  } else {
    setTimeout(() => {
      a.classList.remove('flipped');
      b.classList.remove('flipped');
      memoryState.flipped = [];
      memoryState.locked = false;
    }, 1000);
  }
}

function onMemoryComplete() {
  showNotification('🎉 All pairs found! Amazing memory!');
  createConfetti();
  gsap.delayedCall(1.5, () => goToStage(3));
}

/* ============================
   CONFETTI SYSTEM
   ============================ */
let confettiPieces = [];

function createConfetti(count = 100) {
  const colors = ['#ff6ec7', '#ffd700', '#7b68ee', '#00d4ff', '#ff1493', '#00ff88', '#ff4500'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.style.cssText = `
      position: fixed;
      width: ${randomBetween(6, 12)}px;
      height: ${randomBetween(6, 12)}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      top: -20px;
      left: ${randomBetween(0, 100)}vw;
      z-index: 1000;
      pointer-events: none;
      opacity: 0;
    `;
    document.body.appendChild(el);
    confettiPieces.push(el);

    gsap.to(el, {
      y: window.innerHeight + 40,
      x: randomBetween(-100, 100),
      rotation: randomBetween(-720, 720),
      duration: randomBetween(2, 4),
      delay: randomBetween(0, 0.5),
      ease: 'power1.out',
      opacity: 1,
      onComplete: () => {
        el.remove();
        confettiPieces = confettiPieces.filter(p => p !== el);
      }
    });
  }
}

/* ============================
   STAGE 3 - POP THE BALLOONS
   ============================ */
let balloonGame = {
  running: false,
  score: 0,
  timeLeft: 30,
  targetScore: 15,
  balloons: [],
  spawnTimer: null,
  gameTimer: null,
  difficultyTimer: null,
  messageTimer: null
};

function buildBalloonGame() {
  const area = stages.balloonArea;
  area.innerHTML = '';

  stages.balloonScore.textContent = '0';
  stages.balloonTarget.textContent = balloonGame.targetScore;
  stages.balloonTimer.textContent = balloonGame.timeLeft;
  stages.balloonMessage.style.opacity = '0';
  stages.balloonMessage.textContent = '';
  stages.balloonComplete.classList.add('hidden');
  stages.balloonHint.textContent = 'Tap the balloons to pop them! Watch out for golden ones!';

  // Start button
  const startBtn = document.createElement('button');
  startBtn.id = 'balloon-start-btn';
  startBtn.className = 'btn-glow pulse-btn balloon-start-btn';
  startBtn.textContent = '🎈 Start Popping!';
  startBtn.setAttribute('aria-label', 'Start balloon popping game');
  area.appendChild(startBtn);

  // Message overlay
  const msg = document.createElement('div');
  msg.id = 'balloon-message';
  msg.className = 'balloon-message';
  msg.setAttribute('aria-live', 'polite');
  area.appendChild(msg);

  // Complete overlay
  const complete = document.createElement('div');
  complete.id = 'balloon-complete';
  complete.className = 'balloon-complete hidden';
  complete.innerHTML = '<div class="complete-icon">🎉</div><div class="complete-text">All balloons popped!</div>';
  area.appendChild(complete);

  // Re-bind element references
  stages.balloonStartBtn = area.querySelector('#balloon-start-btn');
  stages.balloonMessage = area.querySelector('#balloon-message');
  stages.balloonComplete = area.querySelector('#balloon-complete');

  stages.balloonStartBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    startBalloonGame();
  });

  // Click/tap on the area pops balloons
  area.addEventListener('click', (e) => {
    if (!balloonGame.running) return;
    const balloonEl = e.target.closest('.balloon');
    if (balloonEl && !balloonEl.classList.contains('balloon-pop')) {
      popBalloon(balloonEl);
    }
  });

  area.addEventListener('touchstart', (e) => {
    if (!balloonGame.running) return;
    const touch = e.touches[0];
    const el = document.elementFromPoint(touch.clientX, touch.clientY);
    if (el) {
      const balloonEl = el.closest('.balloon');
      if (balloonEl && !balloonEl.classList.contains('balloon-pop')) {
        e.preventDefault();
        popBalloon(balloonEl);
      }
    }
  }, { passive: false });

  balloonGame = {
    running: false,
    score: 0,
    timeLeft: 30,
    targetScore: 15,
    balloons: [],
    spawnTimer: null,
    gameTimer: null,
    difficultyTimer: null,
    messageTimer: null
  };

  stages.balloonScore.textContent = '0';
  stages.balloonTimer.textContent = '30';
  stages.balloonComplete.classList.add('hidden');
}

function startBalloonGame() {
  if (balloonGame.running) return;

  balloonGame.running = true;
  balloonGame.score = 0;
  balloonGame.timeLeft = 30;
  balloonGame.balloons = [];

  stages.balloonScore.textContent = '0';
  stages.balloonTimer.textContent = '30';
  stages.balloonComplete.classList.add('hidden');
  stages.balloonStartBtn.classList.add('hidden');
  stages.balloonHint.textContent = '🎈 POP! POP! POP!';

  // Clear any existing balloons
  stages.balloonArea.querySelectorAll('.balloon').forEach(b => b.remove());

  // Game timer
  balloonGame.gameTimer = setInterval(() => {
    balloonGame.timeLeft--;
    stages.balloonTimer.textContent = balloonGame.timeLeft;
    if (balloonGame.timeLeft <= 0) {
      endBalloonGame();
    }
  }, 1000);

  // Spawn timer - increases frequency over time
  let spawnDelay = 800;
  const doSpawn = () => {
    if (!balloonGame.running) return;
    spawnBalloon();
    // Increase difficulty
    spawnDelay = Math.max(300, spawnDelay - 8);
    balloonGame.spawnTimer = setTimeout(doSpawn, spawnDelay + randomBetween(-100, 100));
  };
  balloonGame.spawnTimer = setTimeout(doSpawn, 500);
}

function spawnBalloon() {
  if (!balloonGame.running) return;

  const area = stages.balloonArea;
  const areaW = area.offsetWidth;
  const areaH = area.offsetHeight;

  if (areaW === 0) return;

  const size = randomBetween(38, 58);
  const x = randomBetween(size, areaW - size);
  const isGolden = Math.random() < 0.15;
  const hue = isGolden ? 50 : randomBetween(0, 360);
  const sat = isGolden ? 100 : randomBetween(60, 90);
  const light = isGolden ? 60 : randomBetween(45, 65);
  const color = `hsl(${hue}, ${sat}%, ${light}%)`;
  const knotColor = isGolden ? '#b8960f' : `hsl(${hue}, ${sat}%, ${light - 20}%)`;
  const duration = randomBetween(4, 7);

  const el = document.createElement('div');
  el.className = `balloon${isGolden ? ' golden' : ''}`;
  el.dataset.golden = isGolden ? '1' : '0';
  el.style.cssText = `
    width: ${size}px;
    height: ${size * 1.15}px;
    left: ${x}px;
    bottom: -${size * 1.5}px;
  `;
  el.innerHTML = `
    <div class="balloon-body" style="background: ${color};"></div>
    <div class="balloon-knot" style="background: ${knotColor};"></div>
    <div class="balloon-string"></div>
  `;

  area.appendChild(el);
  balloonGame.balloons.push(el);

  // Float up animation
  gsap.to(el, {
    y: -(areaH + size * 2),
    x: `+=${randomBetween(-30, 30)}`,
    duration: duration,
    ease: 'none',
    onComplete: () => {
      el.remove();
      balloonGame.balloons = balloonGame.balloons.filter(b => b !== el);
    }
  });

  // Gentle sway
  gsap.to(el, {
    rotation: randomBetween(-8, 8),
    duration: randomBetween(1.5, 3),
    yoyo: true,
    repeat: -1,
    ease: 'sine.inOut'
  });
}

function popBalloon(el) {
  if (!balloonGame.running) return;
  if (el.classList.contains('balloon-pop')) return;

  el.classList.add('balloon-pop');
  const isGolden = el.dataset.golden === '1';

  // Score
  const points = isGolden ? 3 : 1;
  balloonGame.score += points;
  stages.balloonScore.textContent = balloonGame.score;

  // Particles
  const rect = el.getBoundingClientRect();
  const areaRect = stages.balloonArea.getBoundingClientRect();
  const cx = rect.left - areaRect.left + rect.width / 2;
  const cy = rect.top - areaRect.top + rect.height / 2;
  createPopParticles(cx, cy, el.dataset.golden === '1' ? '#ffd700' : null);

  // Show message
  const msg = isGolden
    ? BALLOON_GOLDEN_MESSAGES[Math.floor(Math.random() * BALLOON_GOLDEN_MESSAGES.length)]
    : BALLOON_MESSAGES[Math.floor(Math.random() * BALLOON_MESSAGES.length)];
  showBalloonMessage(msg, isGolden);

  // Remove after animation
  setTimeout(() => {
    el.remove();
    balloonGame.balloons = balloonGame.balloons.filter(b => b !== el);
  }, 400);

  // Check win condition
  if (balloonGame.score >= balloonGame.targetScore) {
    endBalloonGame(true);
  }
}

function createPopParticles(cx, cy, color) {
  const count = color ? 20 : 10;
  const area = stages.balloonArea;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'pop-particle';
    const size = randomBetween(4, 10);
    const hue = randomBetween(0, 360);
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${cx}px;
      top: ${cy}px;
      background: ${color || `hsl(${hue}, 80%, 60%)`};
      box-shadow: 0 0 ${size}px ${color || `hsl(${hue}, 80%, 60%)`};
    `;
    area.appendChild(p);

    gsap.to(p, {
      x: randomBetween(-80, 80),
      y: randomBetween(-80, 80),
      rotation: randomBetween(-360, 360),
      scale: 0,
      duration: randomBetween(0.4, 0.8),
      ease: 'power2.out',
      onComplete: () => p.remove()
    });
  }
}

function showBalloonMessage(msg, isGolden) {
  const el = stages.balloonMessage;
  if (!el) return;
  el.textContent = msg;
  el.style.color = isGolden ? '#ffd700' : '#ffffff';
  el.style.opacity = '1';
  clearTimeout(balloonGame.messageTimer);
  balloonGame.messageTimer = setTimeout(() => {
    el.style.opacity = '0';
  }, 800);
}

function endBalloonGame(won) {
  if (!balloonGame.running) return;
  balloonGame.running = false;

  clearInterval(balloonGame.gameTimer);
  clearTimeout(balloonGame.spawnTimer);
  clearTimeout(balloonGame.difficultyTimer);

  // Remove remaining balloons
  balloonGame.balloons.forEach(b => {
    gsap.killTweensOf(b);
    b.remove();
  });
  balloonGame.balloons = [];

  if (won) {
    stages.balloonComplete.classList.remove('hidden');
    stages.balloonHint.textContent = '🎉 Amazing! You popped them all!';
    createConfetti(100);
    gsap.delayedCall(2, () => goToStage(4));
  } else {
    stages.balloonStartBtn.classList.remove('hidden');
    stages.balloonStartBtn.textContent = `🔄 Try Again (${balloonGame.score}/${balloonGame.targetScore})`;
    stages.balloonHint.textContent = `You got ${balloonGame.score}/${balloonGame.targetScore}. Keep trying!`;
    showNotification(`Time's up! You need ${balloonGame.targetScore} pops to continue!`);
  }
}

function clearBalloonGame() {
  balloonGame.running = false;
  clearInterval(balloonGame.gameTimer);
  clearTimeout(balloonGame.spawnTimer);
  clearTimeout(balloonGame.messageTimer);
  balloonGame.balloons.forEach(b => {
    gsap.killTweensOf(b);
    if (b.parentNode) b.parentNode.removeChild(b);
  });
  balloonGame.balloons = [];

  const area = stages.balloonArea;
  if (area) {
    area.querySelectorAll('.balloon, .pop-particle').forEach(el => {
      gsap.killTweensOf(el);
      el.remove();
    });
  }
}

/* ============================
   STAGE 4 - MINI GAME
   ============================ */
let gameState = { running: false, score: 0, timeLeft: 30, targetScore: 150, gifts: [], basket: { x: 0 }, animId: null };
let gameCtx = null;

function initGame() {
  const canvas = stages.gameCanvas;
  gameCtx = canvas.getContext('2d');
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.min(400, rect.width * (400 / rect.width) || 400);
  canvas.height = Math.min(500, rect.height * (500 / rect.height) || 500);

  stages.gameStartBtn.addEventListener('click', startGame);
  stages.gameStartBtn.textContent = 'Start Game';
  stages.gameStartBtn.classList.remove('hidden');

  // Touch/mouse control
  const handleMove = (e) => {
    if (!gameState.running) return;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
    gameState.basket.x = clamp(x / rect.width, 0, 1);
  };
  canvas.addEventListener('mousemove', handleMove);
  canvas.addEventListener('touchmove', (e) => { e.preventDefault(); handleMove(e); }, { passive: false });

  drawGame();
}

function startGame() {
  if (gameState.running) return;
  gameState = { running: true, score: 0, timeLeft: 30, targetScore: 150, gifts: [], basket: { x: 0.5 }, animId: null };
  stages.gameScore.textContent = '0';
  stages.gameTimer.textContent = '30';
  stages.gameStartBtn.textContent = 'Playing...';
  stages.gameStartBtn.classList.add('hidden');

  gameState.timeLeft = 30;
  gameState.score = 0;
  gameState.gifts = [];
  gameState.basket.x = 0.5;

  if (gameState.animId) cancelAnimationFrame(gameState.animId);
  gameLoop();
}

function gameLoop() {
  if (!gameState.running) return;

  // Update
  gameState.timeLeft -= 1 / 60;
  if (gameState.timeLeft <= 0) {
    gameState.timeLeft = 0;
    gameState.running = false;
    onGameEnd();
    return;
  }

  // Spawn gifts
  if (Math.random() < 0.03 + gameState.score * 0.0001) {
    const x = Math.random();
    const speed = 0.005 + gameState.score * 0.00002;
    const size = 0.04 + Math.random() * 0.03;
    const type = Math.random() > 0.3 ? 'gift' : (Math.random() > 0.5 ? 'balloon' : 'star');
    const colors = { gift: '#ff6ec7', balloon: '#ffd700', star: '#00d4ff' };
    gameState.gifts.push({
      x, y: -0.05, speed, size,
      color: colors[type] || '#ffffff',
      type
    });
  }

  // Move gifts
  for (let i = gameState.gifts.length - 1; i >= 0; i--) {
    const g = gameState.gifts[i];
    g.y += g.speed;

    // Check catch
    const basketW = 0.12;
    if (g.y > 0.82 && g.y < 0.95 && Math.abs(g.x - gameState.basket.x) < basketW) {
      gameState.score += g.type === 'gift' ? 10 : (g.type === 'balloon' ? 5 : 15);
      stages.gameScore.textContent = gameState.score;
      gameState.gifts.splice(i, 1);
      // Score pop effect
      continue;
    }

    // Remove if off screen
    if (g.y > 1) {
      gameState.gifts.splice(i, 1);
    }
  }

  // Update timer display
  stages.gameTimer.textContent = Math.ceil(gameState.timeLeft);

  drawGame();

  gameState.animId = requestAnimationFrame(gameLoop);
}

function drawGame() {
  const ctx = gameCtx;
  const w = stages.gameCanvas.width;
  const h = stages.gameCanvas.height;
  if (!ctx) return;

  ctx.clearRect(0, 0, w, h);

  // Background
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#0a0015');
  grad.addColorStop(0.5, '#1a0a2e');
  grad.addColorStop(1, '#0a0015');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Stars bg
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  for (let i = 0; i < 50; i++) {
    const sx = (i * 137.5 + 50) % w;
    const sy = (i * 97.3 + 20) % h;
    ctx.beginPath();
    ctx.arc(sx, sy, 1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Draw gifts
  gameState.gifts.forEach(g => {
    const x = g.x * w;
    const y = g.y * h;
    const s = g.size * w;

    ctx.shadowColor = g.color;
    ctx.shadowBlur = 10;

    if (g.type === 'gift') {
      ctx.fillStyle = g.color;
      ctx.fillRect(x - s / 2, y - s / 2, s, s);
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.fillRect(x - s / 6, y - s / 2, s / 3, s);
      ctx.fillRect(x - s / 2, y - s / 6, s, s / 3);
    } else if (g.type === 'balloon') {
      ctx.fillStyle = g.color;
      ctx.beginPath();
      ctx.ellipse(x, y - s / 4, s / 2, s * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y + s * 0.1);
      ctx.lineTo(x, y + s * 0.4);
      ctx.stroke();
    } else {
      ctx.fillStyle = g.color;
      const points = 5;
      const outerR = s / 2;
      const innerR = s / 5;
      ctx.beginPath();
      for (let j = 0; j < points * 2; j++) {
        const r = j % 2 === 0 ? outerR : innerR;
        const angle = (j * Math.PI) / points - Math.PI / 2;
        const px = x + r * Math.cos(angle);
        const py = y + r * Math.sin(angle);
        j === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }

    ctx.shadowBlur = 0;
  });

  // Draw basket
  const bx = gameState.basket.x * w;
  const by = h - 30;
  ctx.shadowColor = '#ff6ec7';
  ctx.shadowBlur = 15;
  ctx.fillStyle = '#7b68ee';
  ctx.beginPath();
  ctx.moveTo(bx - 30, by);
  ctx.lineTo(bx + 30, by);
  ctx.lineTo(bx + 20, by + 15);
  ctx.lineTo(bx - 20, by + 15);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.fillRect(bx - 25, by + 3, 50, 5);
  ctx.shadowBlur = 0;

  // Score popup if just scored
  // HUD drawn via DOM
}

function onGameEnd() {
  stages.gameStartBtn.classList.remove('hidden');
  if (gameState.score >= gameState.targetScore) {
    stages.gameStartBtn.textContent = '🎉 You Win! Continue →';
    showNotification('🎉 Amazing! You caught enough gifts!');
    createConfetti(150);
    gsap.delayedCall(2, () => goToStage(5));
  } else {
    stages.gameStartBtn.textContent = `Try Again (${gameState.score}/${gameState.targetScore})`;
    showNotification(`Almost! You need ${gameState.targetScore} points. Try again!`);
  }
}

/* ============================
   STAGE 5 - QUIZ
   ============================ */
let quizState = { current: 0, total: 5, answered: false };

function initQuiz() {
  quizState = { current: 0, total: QUIZ_DATA.length, answered: false };
  stages.quizTotal.textContent = QUIZ_DATA.length;
  showQuestion();
}

function showQuestion() {
  const qData = QUIZ_DATA[quizState.current];
  if (!qData) {
    onQuizComplete();
    return;
  }

  stages.quizQuestion.textContent = qData.question;
  stages.quizCurrent.textContent = quizState.current + 1;
  stages.quizFill.style.width = `${((quizState.current) / QUIZ_DATA.length) * 100}%`;
  stages.quizFeedback.textContent = '';
  quizState.answered = false;

  const opts = stages.quizOptions;
  opts.innerHTML = '';
  qData.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.dataset.index = idx;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-label', opt);
    btn.addEventListener('click', () => answerQuestion(idx));
    opts.appendChild(btn);
  });
}

function answerQuestion(idx) {
  if (quizState.answered) return;
  quizState.answered = true;

  const qData = QUIZ_DATA[quizState.current];
  const buttons = stages.quizOptions.querySelectorAll('.quiz-option');
  const isCorrect = idx === qData.correct;

  buttons.forEach((btn, i) => {
    btn.style.pointerEvents = 'none';
    if (i === qData.correct) btn.classList.add('correct');
    if (i === idx && !isCorrect) btn.classList.add('wrong');
  });

  const feedback = isCorrect ? qData.feedback[qData.correct] : qData.feedback[idx] || 'Not quite!';
  stages.quizFeedback.textContent = isCorrect ? `✅ Correct! ${feedback}` : `❌ ${feedback}`;

  if (isCorrect) {
    createParticleBurst(new THREE.Vector3(0, 1, 0), 0xffd700, 20);
  }

  setTimeout(() => {
    quizState.current++;
    if (quizState.current < QUIZ_DATA.length) {
      showQuestion();
    } else {
      onQuizComplete();
    }
  }, isCorrect ? 1200 : 1800);
}

function onQuizComplete() {
  stages.quizFill.style.width = '100%';
  stages.quizFeedback.textContent = '🎉 Quiz complete! You are a birthday expert!';
  createConfetti(80);
  gsap.delayedCall(1.5, () => goToStage(6));
}

/* ============================
   STAGE 6 - DREAM WISHES
   ============================ */
function initWishes() {
  CONFIG.wishes = { destination: null, adventure: null, power: null };

  qsa('.wish-options').forEach(group => {
    group.querySelectorAll('.wish-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.wish-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');

        const category = group.id.replace('wish-', '');
        CONFIG.wishes[category] = btn.dataset.value;
      });
    });
  });

  stages.wishRevealBtn.addEventListener('click', () => {
    const allSet = CONFIG.wishes.destination && CONFIG.wishes.adventure && CONFIG.wishes.power;
    if (!allSet) {
      showNotification('Please choose all three wishes first! ✨');
      return;
    }
    showNotification('Your wishes will definaterly come true ✨');
    gsap.delayedCall(1.5, () => goToStage(7));
  });
}

/* ============================
   STAGE 7 - GRAND FINALE
   ============================ */
function buildFinaleScene() {
  clearFinaleScene();

  // Ambient light
  const ambient = new THREE.AmbientLight(0x222244, 0.8);
  scene.add(ambient);
  threeObjects.finaleElements.push(ambient);

  // 3D Birthday Cake
  const cakeGroup = new THREE.Group();

  // Base
  const baseGeo = new THREE.CylinderGeometry(1.5, 1.6, 0.4, 24);
  const baseMat = new THREE.MeshPhongMaterial({ color: 0xff6ec7, shininess: 30 });
  const base = new THREE.Mesh(baseGeo, baseMat);
  base.position.y = -0.2;
  cakeGroup.add(base);

  // Middle tier
  const midGeo = new THREE.CylinderGeometry(1.2, 1.3, 0.4, 24);
  const midMat = new THREE.MeshPhongMaterial({ color: 0x7b68ee, shininess: 30 });
  const mid = new THREE.Mesh(midGeo, midMat);
  mid.position.y = 0.2;
  cakeGroup.add(mid);

  // Top tier
  const topGeo = new THREE.CylinderGeometry(0.9, 1.0, 0.4, 24);
  const topMat = new THREE.MeshPhongMaterial({ color: 0xffd700, shininess: 30 });
  const top = new THREE.Mesh(topGeo, topMat);
  top.position.y = 0.6;
  cakeGroup.add(top);

  // Frosting drips
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const dropGeo = new THREE.SphereGeometry(0.08, 6, 6);
    const dropMat = new THREE.MeshPhongMaterial({ color: 0xff1493 });
    const drop = new THREE.Mesh(dropGeo, dropMat);
    drop.position.set(Math.cos(angle) * 1.4, -0.3 + Math.random() * 0.1, Math.sin(angle) * 1.4);
    cakeGroup.add(drop);
  }

  // Candles
  const candleColors = [0xff6ec7, 0xffd700, 0x00d4ff, 0x00ff88, 0xff1493];
  candleColors.forEach((color, idx) => {
    const angle = (idx / candleColors.length) * Math.PI * 2 + 0.3;
    const r = 0.5;
    const candleGeo = new THREE.CylinderGeometry(0.04, 0.05, 0.3, 8);
    const candleMat = new THREE.MeshPhongMaterial({ color: 0xffffff });
    const candle = new THREE.Mesh(candleGeo, candleMat);
    candle.position.set(Math.cos(angle) * r, 0.9, Math.sin(angle) * r);
    cakeGroup.add(candle);

    // Flame
    const flameGeo = new THREE.SphereGeometry(0.05, 8, 8);
    const flameMat = new THREE.MeshBasicMaterial({ color });
    const flame = new THREE.Mesh(flameGeo, flameMat);
    flame.position.set(Math.cos(angle) * r, 1.05, Math.sin(angle) * r);
    flame.userData.flameId = idx;
    flame.userData.phase = Math.random() * Math.PI * 2;
    cakeGroup.add(flame);
    threeObjects.finaleElements.push(flame);
  });

  cakeGroup.position.set(0, -0.5, 0);
  scene.add(cakeGroup);
  threeObjects.finaleElements.push(cakeGroup);

  // Balloons
  const balloonColors = [0xff6ec7, 0xffd700, 0x7b68ee, 0x00d4ff, 0xff1493, 0x00ff88];
  for (let i = 0; i < 20; i++) {
    const bg = new THREE.Group();
    const bGeo = new THREE.SphereGeometry(0.25 + Math.random() * 0.15, 12, 12);
    const color = balloonColors[i % balloonColors.length];
    const bMat = new THREE.MeshPhongMaterial({ color, emissive: color, emissiveIntensity: 0.1 });
    const bMesh = new THREE.Mesh(bGeo, bMat);
    bg.add(bMesh);

    // String
    const stringGeo = new THREE.BufferGeometry();
    const stringPoints = [];
    for (let j = 0; j < 5; j++) {
      stringPoints.push(0, -0.25 - j * 0.08, 0);
    }
    stringGeo.setAttribute('position', new THREE.Float32BufferAttribute(stringPoints, 3));
    const stringMat = new THREE.LineBasicMaterial({ color: 0x888888, transparent: true, opacity: 0.5 });
    const string = new THREE.Line(stringGeo, stringMat);
    bg.add(string);

    bg.position.set(
      randomBetween(-5, 5),
      randomBetween(-2, 4),
      randomBetween(-4, 4)
    );
    bg.userData = {
      floatSpeed: randomBetween(0.002, 0.008),
      floatPhase: randomBetween(0, Math.PI * 2),
      swingPhase: randomBetween(0, Math.PI * 2),
      swingSpeed: randomBetween(0.005, 0.015),
      startY: bg.position.y
    };
    scene.add(bg);
    threeObjects.finaleElements.push(bg);
  }

  // Fireworks
  for (let i = 0; i < 5; i++) {
    scheduleFirework(i * 0.8);
  }

  // Floating lanterns
  for (let i = 0; i < 8; i++) {
    const lg = new THREE.Group();
    const lGeo = new THREE.BoxGeometry(0.15, 0.2, 0.15);
    const lMat = new THREE.MeshBasicMaterial({
      color: 0xffd700,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });
    const lMesh = new THREE.Mesh(lGeo, lMat);
    lg.add(lMesh);

    // Glow
    const glowLGeo = new THREE.SphereGeometry(0.1, 8, 8);
    const glowLMat = new THREE.MeshBasicMaterial({
      color: 0xff6ec7,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending
    });
    const glowLMesh = new THREE.Mesh(glowLGeo, glowLMat);
    lg.add(glowLMesh);

    lg.position.set(randomBetween(-6, 6), randomBetween(-2, 1), randomBetween(-4, 4));
    lg.userData = {
      floatSpeed: randomBetween(0.003, 0.008),
      floatPhase: randomBetween(0, Math.PI * 2),
      drift: randomBetween(-0.002, 0.002)
    };
    scene.add(lg);
    threeObjects.finaleElements.push(lg);
  }

  // Camera position
  camera.position.set(0, 1, 5);
  gsap.to(camera.position, {
    z: 4, y: 1.5,
    duration: 3, ease: 'power2.inOut'
  });
}

function clearFinaleScene() {
  threeObjects.finaleElements.forEach(o => {
    scene.remove(o);
    if (o.geometry) o.geometry.dispose();
    if (o.material) o.material.dispose();
    if (o.children) {
      o.children.forEach(c => {
        if (c.geometry) c.geometry.dispose();
        if (c.material) c.material.dispose();
      });
    }
  });
  threeObjects.finaleElements = [];
}

function scheduleFirework(delay = 0) {
  setTimeout(() => {
    if (CONFIG.currentStage !== 7) return;
    const x = randomBetween(-4, 4);
    const y = randomBetween(1, 4);
    const z = randomBetween(-3, 3);
    const colors = [0xff6ec7, 0xffd700, 0x7b68ee, 0x00d4ff, 0xff1493, 0x00ff88, 0xffffff];
    createFirework(new THREE.Vector3(x, y, z), colors[Math.floor(Math.random() * colors.length)]);
    scheduleFirework(randomBetween(0.5, 2));
  }, delay * 1000);
}

function createFirework(pos, color) {
  const count = 80;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const velocities = [];
  const colors = new Float32Array(count * 3);
  const c = new THREE.Color(color);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = pos.x;
    positions[i * 3 + 1] = pos.y;
    positions[i * 3 + 2] = pos.z;
    const theta = randomBetween(0, Math.PI * 2);
    const phi = Math.acos(2 * Math.random() - 1);
    const speed = randomBetween(0.08, 0.25);
    velocities.push({
      x: Math.sin(phi) * Math.cos(theta) * speed,
      y: Math.sin(phi) * Math.sin(theta) * speed,
      z: Math.cos(phi) * speed
    });
    colors[i * 3] = c.r + randomBetween(-0.2, 0.2);
    colors[i * 3 + 1] = c.g + randomBetween(-0.2, 0.2);
    colors[i * 3 + 2] = c.b + randomBetween(-0.2, 0.2);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.08,
    vertexColors: true,
    transparent: true,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const mesh = new THREE.Points(geo, mat);
  mesh.userData.velocities = velocities;
  mesh.userData.life = 1;
  scene.add(mesh);

  const animFirework = () => {
    const posAttr = mesh.geometry.attributes.position;
    const p = posAttr.array;
    let alive = false;
    for (let i = 0; i < velocities.length; i++) {
      p[i * 3] += velocities[i].x;
      p[i * 3 + 1] += velocities[i].y;
      p[i * 3 + 2] += velocities[i].z;
      velocities[i].y -= 0.002;
      velocities[i].x *= 0.99;
      velocities[i].z *= 0.99;
      if (Math.abs(velocities[i].x) > 0.001) alive = true;
    }
    posAttr.needsUpdate = true;
    mesh.userData.life -= 0.015;
    mesh.material.opacity = Math.max(0, mesh.userData.life);
    if (alive && mesh.userData.life > 0) {
      requestAnimationFrame(animFirework);
    } else {
      scene.remove(mesh);
      geo.dispose();
      mat.dispose();
    }
  };
  animFirework();
}

function startFinaleTyping() {
  stages.finaleTitle.style.opacity = '1';
  stages.finaleTitle.style.filter = 'blur(0)';
  gsap.fromTo(stages.finaleTitle,
    { scale: 0.5, opacity: 0 },
    { scale: 1, opacity: 1, duration: 2, ease: 'elastic.out(1, 0.5)' }
  );

  const msgs = stages.finaleMessages.querySelectorAll('.finale-msg');
  msgs.forEach((msg, idx) => {
    const delay = parseInt(msg.dataset.delay) || (idx * 2000 + 1000);
    msg.style.opacity = '0';
    msg.style.transform = 'translateY(20px)';
    gsap.delayedCall(delay / 1000, () => {
      gsap.to(msg, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power2.out'
      });
    });
  });

  const lastDelay = Math.max(...Array.from(msgs).map(m => parseInt(m.dataset.delay) || 2000)) + 1000;
  gsap.delayedCall(lastDelay / 1000 + 0.5, () => {
    stages.finaleSignature.style.opacity = '1';
    gsap.fromTo(stages.finaleSignature,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, ease: 'power2.out' }
    );
  });

  gsap.delayedCall(lastDelay / 1000 + 3, () => {
    stages.finaleRestart.classList.remove('hidden');
    gsap.to(stages.finaleRestart, { opacity: 1, duration: 1, ease: 'power2.out' });
  });
}

/* ============================
   STAGE MANAGEMENT
   ============================ */
function goToStage(stageIndex) {
  if (CONFIG.isTransitioning) return;
  CONFIG.isTransitioning = true;

  CONFIG.currentStage = stageIndex;

  // Hide all stages
  allStages.forEach((s, i) => {
    s.hidden = i !== stageIndex;
    s.classList.toggle('active', i === stageIndex);
  });

  // Update stage indicator
  stages.stageIndicator.querySelectorAll('.stage-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === stageIndex);
    dot.classList.toggle('completed', i < stageIndex);
  });

  // Show skip button for stages 1-6
  stages.skipBtn.classList.toggle('hidden', stageIndex === 0 || stageIndex === 7);

  // Build scene for stage
  buildStageScene(stageIndex);

  // Small delay to let transition settle
  setTimeout(() => {
    CONFIG.isTransitioning = false;
  }, 500);
}

function buildStageScene(stageIndex) {
  // Clear non-essential scene objects
  clearStageScene();

  switch (stageIndex) {
    case 0:
      buildIntroScene();
      break;
    case 1:
      buildStarCatchScene();
      break;
    case 2:
      buildMemoryGame();
      break;
    case 3:
      buildBalloonGame();
      break;
    case 4:
      initGame();
      break;
    case 5:
      initQuiz();
      break;
    case 6:
      initWishes();
      break;
    case 7:
      buildFinaleScene();
      startFinaleTyping();
      createConfetti(200);
      break;
  }
}

function clearStageScene() {
  // Remove particles
  threeObjects.particles.forEach(p => {
    scene.remove(p);
    if (p.geometry) p.geometry.dispose();
    if (p.material) p.material.dispose();
  });
  threeObjects.particles = [];

  // Remove portal particles
  threeObjects.portalParticles.forEach(p => {
    scene.remove(p);
    if (p.geometry) p.geometry.dispose();
    if (p.material) p.material.dispose();
  });
  threeObjects.portalParticles = [];

  // Remove portal
  if (threeObjects.portal) {
    scene.remove(threeObjects.portal);
    threeObjects.portal = null;
  }

  // Remove intro stars
  if (introStars) {
    scene.remove(introStars);
    introStars.geometry.dispose();
    introStars.material.dispose();
    introStars = null;
  }

  // Clear star catch
  clearStarCatchScene();

  // Clear balloon game
  clearBalloonGame();

  // Clear finale
  clearFinaleScene();
}

/* ============================
   EASTER EGGS
   ============================ */
function initEasterEggs() {
  // Konami code
  document.addEventListener('keydown', (e) => {
    CONFIG.konamiProgress.push(e.key);
    if (CONFIG.konamiProgress.length > CONFIG.konamiCode.length) {
      CONFIG.konamiProgress.shift();
    }
    if (CONFIG.konamiProgress.join(',') === CONFIG.konamiCode.join(',')) {
      activateKonami();
    }
  });

  // Secret gift
  const gift = stages.secretGift;
  gift.addEventListener('click', () => {
    if (CONFIG.easterEggsActivated.secretGift) return;
    CONFIG.easterEggsActivated.secretGift = true;
    showNotification('🎁 Secret gift unlocked! You found a hidden treasure!');
    createConfetti(80);
    gsap.fromTo(gift, { scale: 1 }, { scale: 1.5, duration: 0.3, yoyo: true, repeat: 3, ease: 'power2.out' });
  });

  // Show secret gift after a while
  setTimeout(() => {
    gift.classList.add('visible');
  }, 30000);

  // Hidden moon
  // Create a moon easter egg that appears briefly
  const moonEl = stages.easterEggMoon;
  setInterval(() => {
    if (Math.random() < 0.1 && CONFIG.currentStage >= 0 && CONFIG.currentStage < 7) {
      moonEl.classList.remove('hidden');
      moonEl.style.left = `${randomBetween(10, 80)}vw`;
      moonEl.style.top = `${randomBetween(10, 60)}vh`;
      gsap.fromTo(moonEl, { opacity: 0, scale: 0.5 }, {
        opacity: 0.4, scale: 1, duration: 1, ease: 'power2.out',
        onComplete: () => {
          gsap.delayedCall(2, () => {
            gsap.to(moonEl, { opacity: 0, duration: 1, onComplete: () => moonEl.classList.add('hidden') });
          });
        }
      });
    }
  }, 8000);

  // Secret mouse click on moon
  moonEl.addEventListener('click', () => {
    if (CONFIG.easterEggsActivated.moon) return;
    CONFIG.easterEggsActivated.moon = true;
    showNotification('🌙 You found the secret moon! Magical!');
    createFirework(new THREE.Vector3(0, 2, 0), 0xffd700);
  });
}

function activateKonami() {
  if (CONFIG.easterEggsActivated.konami) return;
  CONFIG.easterEggsActivated.konami = true;
  stages.konamiIndicator.classList.remove('hidden');
  setTimeout(() => stages.konamiIndicator.classList.add('hidden'), 3000);
  showNotification('🔥 KONAMI CODE ACTIVATED! Party mode! 🔥');
  createConfetti(300);
  for (let i = 0; i < 5; i++) {
    setTimeout(() => createFirework(new THREE.Vector3(randomBetween(-3, 3), randomBetween(1, 4), randomBetween(-3, 3)), 0xffd700), i * 400);
  }
}

/* ============================
   THREE.JS ANIMATION LOOP
   ============================ */
function animate() {
  requestAnimationFrame(animate);
  const dt = threeClock.getDelta();
  const elapsed = threeClock.getElapsedTime();

  // Starfield rotation
  if (introStars) {
    introStars.rotation.y += dt * 0.01;
    introStars.rotation.x += dt * 0.005;
  }

  // Portal animation
  if (threeObjects.portal) {
    const pData = threeObjects.portal.userData;
    const speed = CONFIG.reducedMotion ? 0.3 : 1;
    if (pData.ring) pData.ring.rotation.z += dt * 0.3 * speed;
    if (pData.ring2) pData.ring2.rotation.z -= dt * 0.2 * speed;
    if (pData.disc) pData.disc.rotation.z += dt * 0.15 * speed;
    if (pData.inner) pData.inner.rotation.z -= dt * 0.1 * speed;
    threeObjects.portal.rotation.y += dt * 0.2 * speed;

    // Pulse opacity
    const pulse = Math.sin(elapsed * 1.5) * 0.5 + 0.5;
    if (pData.disc) pData.disc.material.opacity = 0.1 + pulse * 0.15;
    if (pData.inner) pData.inner.material.opacity = 0.1 + pulse * 0.2;
  }

  // Portal particles
  threeObjects.portalParticles.forEach(pp => {
    const pos = pp.geometry.attributes.position.array;
    for (let i = 0; i < pos.length / 3; i++) {
      const theta = Math.atan2(pos[i * 3 + 2], pos[i * 3]);
      const r = Math.sqrt(pos[i * 3] * pos[i * 3] + pos[i * 3 + 2] * pos[i * 3 + 2]);
      const newTheta = theta + dt * 0.5;
      pos[i * 3] = Math.cos(newTheta) * r;
      pos[i * 3 + 2] = Math.sin(newTheta) * r;
      pos[i * 3 + 1] += Math.sin(elapsed + i) * dt * 0.3;
    }
    pp.geometry.attributes.position.needsUpdate = true;
  });

  // Floating particles
  threeObjects.particles.forEach(p => {
    if (p.userData && p.userData.velocities) {
      // Not used for all particles
    }
    p.rotation.y += dt * 0.02;
  });

  // Star catch game update
  if (CONFIG.currentStage === 1 && starCatchState) {
    if (starCatchState.isRunning && !starCatchState.isWon) {
      updateStarCatchGame(dt, elapsed);
    }

    // Catcher follows mouse on X axis
    const targetX = mouse.x * 3.2;
    starCatchState.group.position.x += (targetX - starCatchState.group.position.x) * Math.min(1, dt * 8);
    starCatchState.glow.position.x = starCatchState.group.position.x;

    // Catcher pulse
    const cPulse = 1 + Math.sin(elapsed * 2) * 0.04;
    starCatchState.group.scale.setScalar(cPulse);

    // Sparkle ring rotation
    if (starCatchState.sparkles) {
      starCatchState.sparkles.rotation.y += dt * 1.5;
    }

    // Catcher glow pulse
    if (starCatchState.glow) {
      starCatchState.glow.material.opacity = 0.04 + Math.sin(elapsed * 1.5) * 0.03;
    }
  }

  // Balloon game idle animation
  if (CONFIG.currentStage === 3 && balloonGame.running) {
    // Balloons are animated by GSAP, no additional per-frame logic needed
  }

  // Finale animations
  if (CONFIG.currentStage === 7) {
    // Balloons float
    threeObjects.finaleElements.forEach(el => {
      if (el.userData && el.userData.floatSpeed) {
        el.position.y += Math.sin(elapsed * el.userData.floatSpeed + el.userData.floatPhase) * dt * 0.1;
        el.position.x += Math.sin(elapsed * el.userData.swingSpeed + el.userData.swingPhase) * dt * 0.02;
        el.rotation.z = Math.sin(elapsed * el.userData.swingSpeed + el.userData.swingPhase) * 0.05;
      }
      // Lanterns
      if (el.userData && el.userData.drift !== undefined) {
        el.position.y += el.userData.floatSpeed;
        el.position.x += el.userData.drift;
        el.position.z += Math.sin(elapsed * 0.5 + el.userData.floatPhase) * dt * 0.01;
        if (el.position.y > 5) el.position.y = -2;
        el.rotation.y += dt * 0.3;
      }
    });

    // Candle flames flicker
    threeObjects.finaleElements.forEach(el => {
      if (el.userData && el.userData.flameId !== undefined) {
        const scale = 0.8 + Math.sin(elapsed * 8 + el.userData.phase) * 0.3;
        el.scale.setScalar(scale);
      }
    });

    // Camera gentle sway
    camera.position.x += Math.sin(elapsed * 0.2) * dt * 0.02;
    camera.position.y += Math.sin(elapsed * 0.15 + 1) * dt * 0.01;
    camera.lookAt(0, 0, 0);
  }

  renderer.render(scene, camera);
}

/* ============================
   EVENT BINDING & INIT
   ============================ */
function bindEvents() {
  // Begin button
  stages.beginBtn.addEventListener('click', () => {
    goToStage(1);
  });

  // Back buttons
  qsa('.back-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = parseInt(btn.dataset.target.replace('stage-', ''));
      goToStage(target);
    });
  });

  // Skip button
  stages.skipBtn.addEventListener('click', () => {
    if (CONFIG.currentStage < 6) {
      goToStage(CONFIG.currentStage + 1);
      showNotification('⏭️ Skipped ahead!');
    }
  });

  // Music toggle
  stages.musicToggle.addEventListener('click', () => {
    const audio = stages.bgMusic;
    if (audio.paused) {
      audio.play().catch(() => {});
      stages.musicToggle.classList.remove('muted');
      stages.musicToggle.querySelector('.music-icon').textContent = '♪';
    } else {
      audio.pause();
      stages.musicToggle.classList.add('muted');
      stages.musicToggle.querySelector('.music-icon').textContent = '♩';
    }
  });

  // Finale restart
  stages.finaleRestart.addEventListener('click', () => {
    location.reload();
  });

  // Keyboard navigation for stages
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && CONFIG.currentStage > 0 && CONFIG.currentStage < 7) {
      goToStage(0);
    }
    if (e.key === 'Enter' && CONFIG.currentStage === 0) {
      goToStage(1);
    }
  });

  // Scroll wheel for 3D zoom (reserved for future use)
  stages.threeContainer.addEventListener('wheel', (e) => { }, { passive: true });
}

/* ============================
   LOADING SCREEN
   ============================ */
function simulateLoading() {
  let progress = 0;
  const interval = setInterval(() => {
    progress += randomBetween(3, 8);
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      stages.progressFill.style.width = '100%';
      setTimeout(() => {
        stages.loading.classList.add('hidden');
        goToStage(0);
      }, 400);
    }
    stages.progressFill.style.width = `${Math.min(progress, 100)}%`;
  }, 200);
}

/* ============================
   INIT
   ============================ */
function init() {
  initThree();
  bindEvents();
  initEasterEggs();
  simulateLoading();
}

document.addEventListener('DOMContentLoaded', init);

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (gameState.animId) cancelAnimationFrame(gameState.animId);
  renderer.dispose();
});
