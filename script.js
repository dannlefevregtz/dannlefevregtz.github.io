// ===== SONIDOS DIVERTIDOS CON WEB AUDIO API =====
let soundEnabled = true;
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playBark() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(280, now);
  osc.frequency.exponentialRampToValueAtTime(520, now + 0.05);
  osc.frequency.exponentialRampToValueAtTime(170, now + 0.16);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.22, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.19);
}

function playPop(freq = 540) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.45, now + 0.09);

  gain.gain.setValueAtTime(0.14, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

function playBonk() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(210, now);
  osc.frequency.exponentialRampToValueAtTime(85, now + 0.22);

  gain.gain.setValueAtTime(0.16, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.25);
}

const soundToggle = document.getElementById('soundToggle');
soundToggle.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundToggle.textContent = soundEnabled ? '🔊' : '🔇';
  soundToggle.setAttribute('aria-pressed', String(soundEnabled));
  if (soundEnabled) playPop(600);
});

// ===== MENÚ MÓVIL =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    });
  });
}

// ===== BARRA DE PROGRESO SALCHICHA AL HACER SCROLL =====
const scrollBody = document.getElementById('scrollBody');

function updateScrollDachshund() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
  const maxTrackWidth = Math.max(24, window.innerWidth - 40);
  const currentWidth = 24 + progress * (maxTrackWidth - 24);
  scrollBody.style.width = `${currentWidth}px`;
}

window.addEventListener('scroll', updateScrollDachshund, { passive: true });
window.addEventListener('resize', updateScrollDachshund);
updateScrollDachshund();

// ===== LLUVIA DE SALCHICHAS =====
const rainContainer = document.getElementById('rainContainer');
const rainBtn = document.getElementById('rainBtn');
const rainEmojis = ['🌭', '🐾', '🦴', '🧀', '💛', '🐕'];

function triggerSausageRain(count = 28) {
  playBark();
  for (let i = 0; i < count; i++) {
    const item = document.createElement('span');
    item.className = 'rain-item';
    item.textContent = rainEmojis[Math.floor(Math.random() * rainEmojis.length)];
    item.style.left = `${Math.random() * 96}vw`;
    item.style.fontSize = `${1.4 + Math.random() * 1.4}rem`;
    const duration = 2.2 + Math.random() * 2.2;
    item.style.animationDuration = `${duration}s`;
    item.style.animationDelay = `${Math.random() * 0.6}s`;
    rainContainer.appendChild(item);

    setTimeout(() => item.remove(), (duration + 0.8) * 1000);
  }
}

rainBtn.addEventListener('click', () => triggerSausageRain(30));

// ===== HERO PERRO INTERACTIVO =====
const heroDogBtn = document.getElementById('heroDogBtn');
const heroBubble = document.getElementById('heroBubble');
const barkCounterEl = document.getElementById('barkCounter');
const footerBarkBtn = document.getElementById('footerBarkBtn');

const barkPhrases = [
  '¡Guau! ¿Escuché una bolsa de jamón? 🍖',
  '¡Wof wof! Mis patitas son cortas pero mi corazón es gigante 💛',
  '¡Bork! ¿Me prestas tu cobija por tiempo indefinido? 🛌',
  '¡Guau! Alerta máxima: pasó una hoja por la ventana 🍃',
  '¡Arf! 10/10 en caricias, sigue así por favor 🐾',
  '¡Guau! Soy 90% lomo y 100% elegancia ✨',
  '¡Wof! ¿Hoy hay queso o solo miradas tiernas? 🧀'
];

let barkCount = 0;

function petHeroDog() {
  barkCount += 1;
  barkCounterEl.textContent = barkCount;
  heroBubble.textContent = barkPhrases[barkCount % barkPhrases.length];
  heroDogBtn.classList.remove('bouncing');
  void heroDogBtn.offsetWidth;
  heroDogBtn.classList.add('bouncing');
  playBark();
}

heroDogBtn.addEventListener('click', petHeroDog);
heroDogBtn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    petHeroDog();
  }
});

footerBarkBtn.addEventListener('click', () => {
  petHeroDog();
  triggerSausageRain(14);
});

// ===== SECCIÓN ESTRELLA VIP (FOTO REAL) =====
const vipTreatBtn = document.getElementById('vipTreatBtn');
const vipFlashBtn = document.getElementById('vipFlashBtn');
const vipTreatCountEl = document.getElementById('vipTreatCount');
const vipReactionEl = document.getElementById('vipReaction');
const vipFlash = document.getElementById('vipFlash');
const vipPhoto = document.getElementById('vipPhoto');

let vipTreats = 0;
const vipReactions = [
  '¡Ñam! Movió la cola tan rápido que generó viento 🌪️🐾',
  '¡Aprobado por el comité salchicha! Quiere otro premio 🦴',
  '¡Ojos brillosos activados! Oficialmente eres su humano favorito 💛',
  '¡Guau! Dice que ese premio estuvo digno de la realeza 👑',
  '¡Pose de supermodelo desbloqueada! ✨'
];

if (vipTreatBtn && vipFlashBtn) {
  vipTreatBtn.addEventListener('click', () => {
    vipTreats += 1;
    vipTreatCountEl.textContent = vipTreats;
    vipReactionEl.textContent = vipReactions[(vipTreats - 1) % vipReactions.length];
    playPop(620);
    if (vipTreats % 5 === 0) {
      triggerSausageRain(14);
    }
  });

  vipFlashBtn.addEventListener('click', () => {
    vipFlash.classList.remove('flashing');
    void vipFlash.offsetWidth;
    vipFlash.classList.add('flashing');
    vipPhoto.style.transform = 'scale(1.06)';
    setTimeout(() => {
      vipPhoto.style.transform = '';
    }, 260);
    vipReactionEl.textContent = '📸 ¡Click! Portada oficial de la revista Vogue Perruna.';
    playBark();
  });
}

// ===== ESTIRADOR DE SALCHICHAS =====
const stretchSlider = document.getElementById('stretchSlider');
const sdMiddle = document.getElementById('sdMiddle');
const sdBellyText = document.getElementById('sdBellyText');
const stretchRank = document.getElementById('stretchRank');
const stretchLength = document.getElementById('stretchLength');
const stretchFact = document.getElementById('stretchFact');
const bestStretchStat = document.getElementById('bestStretchStat');
const stretchReset = document.getElementById('stretchReset');
const stretchMax = document.getElementById('stretchMax');

let bestStretch = 45;

const stretchMilestones = [
  {
    max: 90,
    rank: 'Mini Salchicha',
    belly: 'SALCHICHA',
    fact: 'Un dachshund estándar adulto mide alrededor de 45 a 60 cm de largo… ¡perfecto para caber en tu regazo!'
  },
  {
    max: 160,
    rank: 'Baguette Peluda',
    belly: 'SAAAALCHICHA',
    fact: '¡Nivel panadería! Ahora puede pedir comida en la cocina mientras su cola sigue descansando en la sala.'
  },
  {
    max: 240,
    rank: 'Limusina Perruna',
    belly: 'SAAAAAAALCHICHAAAA',
    fact: 'Requiere tres camas unidas y dos cobijas king size para hacer su ritual nocturno de burrito.'
  },
  {
    max: 330,
    rank: 'Tren Expreso de Croquetas',
    belly: 'SAAAAAAAAAALCHICHAAAAAAA',
    fact: '¡Cuidado en las curvas! Su ladrido tiene eco de un extremo a otro del pasillo.'
  },
  {
    max: 500,
    rank: 'Salchicha Cósmico ∞',
    belly: 'SAAAAAAAAAAAAAALCHICHAAAAAAAAAAAAA',
    fact: '¡Rompiste las leyes de la física! Este dachshund ahora orbita alrededor de una montaña de queso.'
  }
];

function updateStretch(val) {
  const cm = Number(val);
  const pxWidth = Math.round(55 + (cm - 45) * 1.35);
  sdMiddle.style.width = `${pxWidth}px`;

  const milestone = stretchMilestones.find((m) => cm <= m.max) || stretchMilestones[stretchMilestones.length - 1];
  stretchRank.textContent = milestone.rank;
  sdBellyText.textContent = milestone.belly;
  stretchFact.textContent = milestone.fact;

  if (cm >= 420) {
    stretchLength.textContent = '∞ metros de gloria salchicha';
  } else if (cm >= 100) {
    stretchLength.textContent = `${(cm / 100).toFixed(2)} metros de pura ternura`;
  } else {
    stretchLength.textContent = `${cm} cm de pura ternura`;
  }

  if (cm > bestStretch) {
    bestStretch = cm;
    bestStretchStat.textContent = cm >= 420 ? '∞ m' : cm >= 100 ? `${(cm / 100).toFixed(1)} m` : `${cm} cm`;
  }
}

stretchSlider.addEventListener('input', (e) => {
  updateStretch(e.target.value);
});

stretchReset.addEventListener('click', () => {
  stretchSlider.value = 45;
  updateStretch(45);
  playPop(420);
});

stretchMax.addEventListener('click', () => {
  stretchSlider.value = 420;
  updateStretch(420);
  triggerSausageRain(18);
});

updateStretch(45);

// ===== LOS 6 MODOS DEL PERRO SALCHICHA =====
const modesData = [
  {
    id: 'burrito',
    emoji: '🛌',
    short: 'Modo Cobija',
    title: 'Modo Burrito de Cobija',
    desc: 'Aunque haga 35°C, un perro salchicha excavará hasta quedar 100% envuelto en una manta con solo la nariz afuera.',
    drama: 85
  },
  {
    id: 'alarma',
    emoji: '📢',
    short: 'Modo Alarma',
    title: 'Modo Alarma de Seguridad',
    desc: 'Detecta una ardilla a tres cuadras o el sonido de una puerta a las 3 a.m. y activa su ladrido de rottweiler imaginario.',
    drama: 95
  },
  {
    id: 'suplica',
    emoji: '🥺',
    short: 'Ojos de Súplica',
    desc: 'Inclina la cabeza 15 grados, levanta las cejitas y te convence en 0.4 segundos de que no ha comido en tres semanas.',
    drama: 100
  },
  {
    id: 'zoomies',
    emoji: '⚡',
    short: 'Modo Zoomies',
    desc: 'Después del baño entra en modo cohete supersónico: corre en círculos por el sofá y derrapa en cada esquina.',
    drama: 80
  },
  {
    id: 'sol',
    emoji: '☀️',
    short: 'Salchicha al Sol',
    desc: 'Encuentra el único rayo de sol de toda la casa y se mueve centímetro a centímetro siguiéndolo como un panel solar.',
    drama: 40
  },
  {
    id: 'chef',
    emoji: '🧀',
    short: 'Inspector de Cocina',
    desc: 'Se teletransporta instantáneamente bajo tus pies en cuanto abres el refrigerador, listo para rescatar cualquier migaja.',
    drama: 90
  }
];

const modesGrid = document.getElementById('modesGrid');
const modeDetailIcon = document.getElementById('modeDetailIcon');
const modeDetailTitle = document.getElementById('modeDetailTitle');
const modeDetailDesc = document.getElementById('modeDetailDesc');
const dramaFill = document.getElementById('dramaFill');
const dramaValue = document.getElementById('dramaValue');

function selectMode(modeId) {
  const mode = modesData.find((m) => m.id === modeId) || modesData[0];
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode.id);
  });
  modeDetailIcon.textContent = mode.emoji;
  modeDetailTitle.textContent = mode.title;
  modeDetailDesc.textContent = mode.desc;
  dramaFill.style.width = `${mode.drama}%`;
  dramaValue.textContent = `${mode.drama}%`;
}

modesData.forEach((mode, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `mode-btn${idx === 0 ? ' active' : ''}`;
  btn.dataset.mode = mode.id;
  btn.innerHTML = `<span class="mode-emoji">${mode.emoji}</span><strong>${mode.short}</strong>`;
  btn.addEventListener('click', () => {
    selectMode(mode.id);
    playPop(520);
  });
  modesGrid.appendChild(btn);
});

// ===== GENERADOR DE NOMBRES =====
const nameCatalog = {
  comida: [
    { name: 'Don Chorizo', bio: 'Experto en localizar queso rallado antes de que toque el piso.', traits: ['🧀 Radar de Queso', '🛌 Siesta Pro', '🐾 Patitas Veloz'] },
    { name: 'Churro', bio: 'Dulce, crujiente por fuera y 100% acurrucable en días lluviosos.', traits: ['🍯 Pura Dulzura', '🧣 Fan de Suéteres', '💛 Cariñoso'] },
    { name: 'Pancho Villa-Salchicha', bio: 'Pequeño en estatura pero con el corazón de todo un revolucionario del parque.', traits: ['🔥 Valiente', '🔊 Ladrido Fuerte', '🌭 Clásico'] },
    { name: 'Canelita', bio: 'Se enrolla como rol de canela en el centro exacto de tu almohada.', traits: ['🌀 Modo Caracol', '☀️ Ama el Sol', '✨ Tierna'] },
    { name: 'Waffle', bio: 'Despierta temprano solo si huele a desayuno recién hecho.', traits: ['🥞 Desayunador', '👀 Ojos Tiernos', '🛋️ Rey del Sofá'] }
  ],
  realeza: [
    { name: 'Sir Longfellow III', bio: 'Exige que le abran las cobijas con reverencia cada noche.', traits: ['👑 Sangre Azul', '🎩 Elegante', '🛋️ Trono Propio'] },
    { name: 'Duquesa Moka', bio: 'Camina por el parque sabiendo que todos los humanos están hablando de ella.', traits: ['💅 Glamurosa', '✨ Magnética', '🐾 Paso Fino'] },
    { name: 'Barón Von Salchichón', bio: 'Defensor oficial del jardín frente a ardillas y palomas intrusas.', traits: ['🛡️ Guardián', '📢 Voz de Mando', '🏅 Noble'] },
    { name: 'Princesa Trufa', bio: 'Solo acepta premios artesanales y caricias detrás de las orejas.', traits: ['💎 Exigente', '🍫 Color Chocolate', '💛 Mimada'] }
  ],
  clasicos: [
    { name: 'Bruno', bio: 'Fiel compañero de maratones de series y paseos largos al atardecer.', traits: ['🎬 Cineasta', '🐾 Leal', '😊 Siempre Feliz'] },
    { name: 'Lola', bio: 'La reina absoluta de los zoomies después de cada baño.', traits: ['⚡ Energía Pura', '🎀 Coqueta', '🏃 Corredora'] },
    { name: 'Toby', bio: 'Especialista en esconder calcetines como si fueran tesoros piratas.', traits: ['🧦 Coleccionista', '🔍 Curioso', '🎉 Juguetón'] },
    { name: 'Milo', bio: 'Saluda moviendo no solo la cola, sino toda la mitad trasera del cuerpo.', traits: ['💃 Bailarín', '💛 Amigable', '☀️ Radiante'] }
  ],
  epicos: [
    { name: 'Thor-tilla', bio: 'Su ladrido retumba como un trueno cuando llega el repartidor.', traits: ['⚡ Dios del Trueno', '🌮 Poderoso', '🛡️ Heroico'] },
    { name: 'Salchichilla', bio: 'Mitad perro salchicha, mitad kaiju imparable frente a los peluches.', traits: ['🦖 Invencible', '🧸 Destructor Suave', '🔥 Épico'] },
    { name: 'Capitán Patacorta', bio: 'Navega por debajo de sillones y camas donde ningún otro perro llega.', traits: ['🧭 Explorador', '🏴‍☠️ Aventurero', '⭐ Valiente'] },
    { name: 'Noodle Cósmico', bio: 'Se estira tanto al bostezar que parece desafiar el espacio-tiempo.', traits: ['🚀 Galáctico', '🌀 Infinito', '✨ Místico'] }
  ]
};

let currentCategory = 'comida';
let lastNameIndex = -1;

const generatedNameEl = document.getElementById('generatedName');
const generatedBioEl = document.getElementById('generatedBio');
const generatedTraitsEl = document.getElementById('generatedTraits');
const nameResultBox = document.getElementById('nameResult');
const generateNameBtn = document.getElementById('generateNameBtn');

function generateDachshundName() {
  const list = nameCatalog[currentCategory];
  let idx = Math.floor(Math.random() * list.length);
  if (idx === lastNameIndex && list.length > 1) {
    idx = (idx + 1) % list.length;
  }
  lastNameIndex = idx;
  const pick = list[idx];

  generatedNameEl.textContent = pick.name;
  generatedBioEl.textContent = pick.bio;
  generatedTraitsEl.innerHTML = pick.traits.map((t) => `<span>${t}</span>`).join('');

  nameResultBox.classList.remove('pop');
  void nameResultBox.offsetWidth;
  nameResultBox.classList.add('pop');
  playPop(640);
}

document.querySelectorAll('.category-pills .pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.category-pills .pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    currentCategory = pill.dataset.cat;
    lastNameIndex = -1;
    generateDachshundName();
  });
});

generateNameBtn.addEventListener('click', generateDachshundName);

// ===== TARJETAS VOLTEABLES =====
document.querySelectorAll('.flip-card').forEach((card) => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
    playPop(card.classList.contains('flipped') ? 680 : 460);
  });
});

// ===== MINI-JUEGO: ¡ATRAPA LAS CROQUETAS! =====
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const canvasWrapper = canvas.parentElement;
const gameOverlay = document.getElementById('gameOverlay');
const startGameBtn = document.getElementById('startGameBtn');
const overlayEmoji = document.getElementById('overlayEmoji');
const overlayTitle = document.getElementById('overlayTitle');
const overlayDesc = document.getElementById('overlayDesc');

const gameScoreEl = document.getElementById('gameScore');
const gameBestEl = document.getElementById('gameBest');
const gameLengthEl = document.getElementById('gameLength');
const gameLivesEl = document.getElementById('gameLives');
const highScoreStat = document.getElementById('highScoreStat');

let bestScore = Number(localStorage.getItem('salchicha_best_score') || 0);
gameBestEl.textContent = bestScore;
highScoreStat.textContent = `${bestScore} pts`;

let viewW = 760;
let viewH = 420;
let baseDogWidth = 108;

const gameState = {
  running: false,
  score: 0,
  lives: 3,
  dogX: 380,
  dogWidth: 108,
  dogFacing: 1,
  speed: 6.5,
  items: [],
  particles: [],
  spawnTimer: 0,
  keys: { left: false, right: false },
  lastTime: 0,
  animId: null
};

function resizeGameCanvas() {
  const rect = canvasWrapper.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const prevW = viewW || rect.width;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  viewW = Math.round(rect.width);
  viewH = Math.round(rect.height);

  canvas.width = Math.round(viewW * dpr);
  canvas.height = Math.round(viewH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const isCompact = viewW < 500;
  baseDogWidth = isCompact ? 82 : 108;
  gameState.speed = isCompact ? 5.2 : 6.8;

  // Mantener la posición relativa del perro al rotar o redimensionar
  const ratioX = prevW > 0 ? gameState.dogX / prevW : 0.5;
  const maxDogW = Math.max(baseDogWidth + 40, viewW * 0.52);
  gameState.dogWidth = Math.min(maxDogW, Math.max(baseDogWidth, gameState.dogWidth));
  const margin = gameState.dogWidth / 2 + 22;
  gameState.dogX = Math.max(margin, Math.min(viewW - margin, ratioX * viewW));

  if (!gameState.running) {
    drawGameBackground();
    drawGameDog();
  }
}

window.addEventListener('resize', resizeGameCanvas);
window.addEventListener('orientationchange', () => setTimeout(resizeGameCanvas, 120));
window.addEventListener('load', resizeGameCanvas);

const itemTypes = [
  { emoji: '🦴', points: 10, good: true, speed: 3.1, weight: 40 },
  { emoji: '🌭', points: 20, good: true, speed: 3.6, weight: 30 },
  { emoji: '🧀', points: 30, good: true, speed: 4.2, weight: 15 },
  { emoji: '🫧', points: 0, good: false, speed: 3.5, weight: 10 },
  { emoji: '🧹', points: 0, good: false, speed: 4.0, weight: 5 }
];

function pickItemType() {
  const total = itemTypes.reduce((sum, item) => sum + item.weight, 0);
  let r = Math.random() * total;
  for (const item of itemTypes) {
    r -= item.weight;
    if (r <= 0) return item;
  }
  return itemTypes[0];
}

function resetGame() {
  resizeGameCanvas();
  gameState.score = 0;
  gameState.lives = 3;
  gameState.dogX = viewW / 2;
  gameState.dogWidth = baseDogWidth;
  gameState.dogFacing = 1;
  gameState.items = [];
  gameState.particles = [];
  gameState.spawnTimer = 0;
  updateHud();
}

function updateHud() {
  gameScoreEl.textContent = gameState.score;
  gameBestEl.textContent = bestScore;
  highScoreStat.textContent = `${bestScore} pts`;
  const meters = (1 + Math.max(0, gameState.dogWidth - baseDogWidth) / 40).toFixed(1);
  gameLengthEl.textContent = `${meters} m`;
  gameLivesEl.textContent = gameState.lives > 0 ? '❤️'.repeat(gameState.lives) : '💔';
}

function spawnParticles(x, y, text, color) {
  gameState.particles.push({
    x,
    y,
    vy: -1.6,
    life: 1,
    text,
    color
  });
}

function drawGameBackground() {
  const grassH = Math.max(52, Math.round(viewH * 0.15));

  // Cielo
  const sky = ctx.createLinearGradient(0, 0, 0, viewH - grassH);
  sky.addColorStop(0, '#D4F0FF');
  sky.addColorStop(1, '#FFF8EE');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, viewW, viewH);

  // Nubes proporcionales
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  const cloudScale = viewW < 480 ? 0.72 : 1;
  drawCloud(viewW * 0.16, viewH * 0.16, 24 * cloudScale);
  drawCloud(viewW * 0.52, viewH * 0.12, 28 * cloudScale);
  drawCloud(viewW * 0.82, viewH * 0.2, 22 * cloudScale);

  // Pasto
  ctx.fillStyle = '#84C97A';
  ctx.fillRect(0, viewH - grassH, viewW, grassH);
  ctx.fillStyle = '#6BB861';
  ctx.fillRect(0, viewH - grassH, viewW, 9);
}

function drawCloud(x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.arc(x + r * 0.9, y - r * 0.2, r * 0.85, 0, Math.PI * 2);
  ctx.arc(x + r * 1.7, y + r * 0.05, r * 0.75, 0, Math.PI * 2);
  ctx.fill();
}

function drawGameDog() {
  const grassH = Math.max(52, Math.round(viewH * 0.15));
  const scale = viewW < 480 ? 0.84 : 1;
  const w = gameState.dogWidth / scale;
  const x = gameState.dogX;
  const y = viewH - grassH - 6;
  const dir = gameState.dogFacing;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * scale, scale);

  // Sombra
  ctx.fillStyle = 'rgba(43, 24, 16, 0.16)';
  ctx.beginPath();
  ctx.ellipse(0, 22, w * 0.52, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  const half = w / 2;

  // Cola
  ctx.strokeStyle = '#542B14';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-half + 6, -4);
  ctx.quadraticCurveTo(-half - 12, -20 + Math.sin(Date.now() / 80) * 5, -half - 6, -28);
  ctx.stroke();

  // Patitas
  ctx.fillStyle = '#542B14';
  const walkOffset = (gameState.keys.left || gameState.keys.right) ? Math.sin(Date.now() / 65) * 4 : 0;
  ctx.fillRect(-half + 14, 4, 10, 18 + walkOffset);
  ctx.fillRect(-half + 28, 4, 10, 18 - walkOffset);
  ctx.fillRect(half - 34, 4, 10, 18 - walkOffset);
  ctx.fillRect(half - 20, 4, 10, 18 + walkOffset);

  // Cuerpo salchicha
  ctx.fillStyle = '#8C4B27';
  roundRect(ctx, -half + 4, -18, w - 8, 28, 14);
  ctx.fill();

  // Collar rojo
  ctx.fillStyle = '#E85D4A';
  ctx.fillRect(half - 16, -18, 8, 28);

  // Cabeza
  ctx.fillStyle = '#8C4B27';
  ctx.beginPath();
  ctx.ellipse(half + 4, -18, 18, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hocico
  ctx.fillStyle = '#A85A2A';
  ctx.beginPath();
  ctx.ellipse(half + 20, -14, 12, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Nariz
  ctx.fillStyle = '#1A0E09';
  ctx.beginPath();
  ctx.arc(half + 30, -16, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Ojo
  ctx.fillStyle = '#1A0E09';
  ctx.beginPath();
  ctx.arc(half + 10, -21, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(half + 11, -22, 1.3, 0, Math.PI * 2);
  ctx.fill();

  // Oreja
  ctx.fillStyle = '#542B14';
  ctx.beginPath();
  ctx.ellipse(half - 5, -9, 7, 15, 0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

function endGame() {
  gameState.running = false;
  if (gameState.score > bestScore) {
    bestScore = gameState.score;
    localStorage.setItem('salchicha_best_score', String(bestScore));
  }
  updateHud();

  let title = '¡Buen intento, Cachorro!';
  let emoji = '🐾';
  if (gameState.score >= 250) {
    title = '¡Rey Salchicha Supremo!';
    emoji = '👑';
    triggerSausageRain(24);
  } else if (gameState.score >= 120) {
    title = '¡Maestro de las Croquetas!';
    emoji = '🌭';
  }

  overlayEmoji.textContent = emoji;
  overlayTitle.textContent = title;
  overlayDesc.innerHTML = `Lograste <strong>${gameState.score} puntos</strong> y tu salchicha alcanzó <strong>${gameLengthEl.textContent}</strong> de largo.`;
  startGameBtn.textContent = '🔄 ¡Jugar Otra Vez!';
  gameOverlay.classList.remove('hidden');
}

function gameLoop(timestamp) {
  if (!gameState.running) return;
  const dt = Math.min(32, timestamp - (gameState.lastTime || timestamp)) / 16.67;
  gameState.lastTime = timestamp;

  // Movimiento del perro
  if (gameState.keys.left) {
    gameState.dogX -= gameState.speed * dt;
    gameState.dogFacing = -1;
  }
  if (gameState.keys.right) {
    gameState.dogX += gameState.speed * dt;
    gameState.dogFacing = 1;
  }

  const margin = gameState.dogWidth / 2 + 22;
  gameState.dogX = Math.max(margin, Math.min(viewW - margin, gameState.dogX));

  // Generación de objetos
  gameState.spawnTimer += dt;
  const spawnInterval = Math.max(24, 48 - Math.floor(gameState.score / 25));
  if (gameState.spawnTimer >= spawnInterval) {
    gameState.spawnTimer = 0;
    const type = pickItemType();
    const speedScale = viewH / 420;
    gameState.items.push({
      x: 28 + Math.random() * Math.max(40, viewW - 56),
      y: -24,
      speed: (type.speed + Math.min(2.4, gameState.score / 180)) * speedScale,
      ...type
    });
  }

  // Dibujo
  drawGameBackground();

  // Actualizar y dibujar ítems
  const itemFontSize = viewW < 480 ? 28 : 32;
  ctx.font = `${itemFontSize}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const grassH = Math.max(52, Math.round(viewH * 0.15));
  const dogTop = viewH - grassH - 34;
  const dogBottom = viewH - grassH + 16;
  const dogLeft = gameState.dogX - gameState.dogWidth / 2 - 12;
  const dogRight = gameState.dogX + gameState.dogWidth / 2 + 18;
  const maxDogW = Math.max(baseDogWidth + 40, viewW * 0.52);

  for (let i = gameState.items.length - 1; i >= 0; i--) {
    const item = gameState.items[i];
    item.y += item.speed * dt;
    ctx.fillText(item.emoji, item.x, item.y);

    // Colisión con el perro
    if (item.y >= dogTop && item.y <= dogBottom && item.x >= dogLeft && item.x <= dogRight) {
      if (item.good) {
        gameState.score += item.points;
        gameState.dogWidth = Math.min(maxDogW, gameState.dogWidth + 5);
        spawnParticles(item.x, item.y - 10, `+${item.points}`, '#3A9D78');
        playPop(560 + item.points * 6);
      } else {
        gameState.lives -= 1;
        spawnParticles(item.x, item.y - 10, '¡Ay! -1 ❤️', '#E85D4A');
        playBonk();
      }
      gameState.items.splice(i, 1);
      updateHud();

      if (gameState.lives <= 0) {
        endGame();
        return;
      }
      continue;
    }

    if (item.y > viewH + 30) {
      gameState.items.splice(i, 1);
    }
  }

  drawGameDog();

  // Partículas flotantes
  ctx.font = `bold ${viewW < 480 ? 17 : 20}px Fredoka, sans-serif`;
  for (let i = gameState.particles.length - 1; i >= 0; i--) {
    const p = gameState.particles[i];
    p.y += p.vy * dt;
    p.life -= 0.025 * dt;
    if (p.life <= 0) {
      gameState.particles.splice(i, 1);
      continue;
    }
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.fillText(p.text, p.x, p.y);
    ctx.globalAlpha = 1;
  }

  gameState.animId = requestAnimationFrame(gameLoop);
}

startGameBtn.addEventListener('click', () => {
  resetGame();
  gameOverlay.classList.add('hidden');
  gameState.running = true;
  gameState.lastTime = performance.now();
  playBark();
  gameState.animId = requestAnimationFrame(gameLoop);
});

// Controles de teclado
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
    gameState.keys.left = true;
  }
  if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
    gameState.keys.right = true;
  }
});

window.addEventListener('keyup', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
    gameState.keys.left = false;
  }
  if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
    gameState.keys.right = false;
  }
});

// Controles táctiles y ratón dentro del canvas
function moveDogToPointer(clientX) {
  if (!gameState.running) return;
  const rect = canvas.getBoundingClientRect();
  const targetX = clientX - rect.left;
  const margin = gameState.dogWidth / 2 + 22;
  const clampedX = Math.max(margin, Math.min(viewW - margin, targetX));
  if (Math.abs(clampedX - gameState.dogX) > 2) {
    gameState.dogFacing = clampedX > gameState.dogX ? 1 : -1;
    gameState.dogX = clampedX;
  }
}

canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse' || e.buttons > 0 || e.pointerType === 'touch') {
    moveDogToPointer(e.clientX);
  }
});

canvas.addEventListener('pointerdown', (e) => {
  if (canvas.setPointerCapture) {
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
  }
  moveDogToPointer(e.clientX);
});

const btnLeft = document.getElementById('btnLeft');
const btnRight = document.getElementById('btnRight');

function bindHoldButton(button, key) {
  const start = (e) => {
    e.preventDefault();
    gameState.keys[key] = true;
  };
  const stop = () => {
    gameState.keys[key] = false;
  };
  button.addEventListener('pointerdown', start);
  button.addEventListener('pointerup', stop);
  button.addEventListener('pointerleave', stop);
  button.addEventListener('pointercancel', stop);
  button.addEventListener('contextmenu', (e) => e.preventDefault());
}

bindHoldButton(btnLeft, 'left');
bindHoldButton(btnRight, 'right');

// Inicializar dimensiones y dibujo del escenario del juego
resizeGameCanvas();
