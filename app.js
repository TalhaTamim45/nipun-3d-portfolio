import * as THREE from 'three';

/* =========================================================
   REAL PHOTOGRAPHIC 3D NUTRITIONAL FRUIT DNA HELIX (CREAM)
   - 18 REAL studio-photographed transparent fruit/veggie PNGs
   - Airy ruby-berry beaded double-helix backbone strands
   - Scroll-driven vertical travel, twist & depth parallax
   - Cursor hover / Mobile tap zooms fruit + shows Name tooltip
   - Desktop Cursor Parallax + Mobile Touch Drag & Gyroscope
   ========================================================= */

const canvas = document.getElementById('bg-canvas');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xfbf6ec, 0.016);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 120);
camera.position.set(0, 0, 14.5);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

// Warm Studio Lighting for Ruby Berry Backbone
scene.add(new THREE.HemisphereLight(0xfffaf0, 0xdcfce7, 1.25));
const sunKey = new THREE.DirectionalLight(0xfff0d4, 2.2);
sunKey.position.set(8, 10, 10);
scene.add(sunKey);
const warmRim = new THREE.PointLight(0xfda4af, 2.0, 32);
warmRim.position.set(-5, 4, -6);
scene.add(warmRim);

const dnaGroup = new THREE.Group();
scene.add(dnaGroup);

// 18 UNIQUE REAL FRUITS & VEGGIES (9 airy base-pair rungs — ZERO duplicates!)
const ITEMS = [
  { file: 'apple.png', name: 'Apple', nutrient: 'Fiber & Vitamin C', color: '#dc2626' },
  { file: 'pear.png', name: 'Pear', nutrient: 'Dietary Fiber & Vit C', color: '#84cc16' },
  { file: 'orange.png', name: 'Orange', nutrient: 'Vitamin C & Folate', color: '#f97316' },
  { file: 'fig.png', name: 'Fig', nutrient: 'Calcium & Prebiotics', color: '#7e22ce' },
  { file: 'broccoli.png', name: 'Broccoli', nutrient: 'Vitamin K & Sulforaphane', color: '#16a34a' },
  { file: 'bellpepper.png', name: 'Bell Pepper', nutrient: 'Vitamin C & Beta-Carotene', color: '#dc2626' },
  { file: 'avocado.png', name: 'Avocado', nutrient: 'Healthy Fats & Potassium', color: '#4d7c0f' },
  { file: 'corn.png', name: 'Sweet Corn', nutrient: 'Lutein & Dietary Fiber', color: '#eab308' },
  { file: 'strawberry.png', name: 'Strawberry', nutrient: 'Antioxidants & Vit C', color: '#e11d48' },
  { file: 'eggplant.png', name: 'Eggplant', nutrient: 'Anthocyanins & Fiber', color: '#581c87' },
  { file: 'lemon.png', name: 'Lemon', nutrient: 'Vitamin C & Citric Acid', color: '#ca8a04' },
  { file: 'carrot.png', name: 'Carrot', nutrient: 'Vitamin A & Beta-Carotene', color: '#f97316' },
  { file: 'kiwi.png', name: 'Kiwi', nutrient: 'Vitamin C & Enzymes', color: '#65a30d' },
  { file: 'pomegranate.png', name: 'Pomegranate', nutrient: 'Polyphenols & Iron', color: '#be123c' },
  { file: 'mango.png', name: 'Mango', nutrient: 'Vitamin A & C', color: '#f59e0b' },
  { file: 'cauliflower.png', name: 'Cauliflower', nutrient: 'Choline & Vitamin C', color: '#a8a29e' },
  { file: 'banana.png', name: 'Banana', nutrient: 'Potassium & Energy', color: '#eab308' },
  { file: 'dragonfruit.png', name: 'Dragonfruit', nutrient: 'Prebiotics & Magnesium', color: '#db2777' }
];

const texLoader = new THREE.TextureLoader();
const rungCount = ITEMS.length / 2; // 9 airy base-pair rungs
const helixRadius = 2.55;
const helixStepY = 1.48; // generous airy spacing ("faka faka")
const strandA = [];
const strandB = [];
const fruitSprites = [];

const bondMat = new THREE.MeshPhysicalMaterial({
  color: 0x1d6f52,
  transparent: true,
  opacity: 0.16,
  roughness: 0.45
});

for (let i = 0; i < rungCount; i++) {
  const angle = i * 0.72;
  const y = (i - (rungCount - 1) / 2) * helixStepY;
  const pA = new THREE.Vector3(Math.cos(angle) * helixRadius, y, Math.sin(angle) * helixRadius);
  const pB = new THREE.Vector3(Math.cos(angle + Math.PI) * helixRadius, y, Math.sin(angle + Math.PI) * helixRadius);
  strandA.push(pA);
  strandB.push(pB);

  // Subtle connecting DNA rung bond
  const dist = pA.distanceTo(pB);
  const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, dist * 0.88, 8), bondMat);
  rung.position.copy(pA).add(pB).multiplyScalar(0.5);
  rung.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pB.clone().sub(pA).normalize());
  dnaGroup.add(rung);

  // Real photographic fruit/veggie billboard sprites on each DNA node
  [
    { info: ITEMS[i * 2], pos: pA },
    { info: ITEMS[i * 2 + 1], pos: pB }
  ].forEach(({ info, pos }) => {
    const tex = texLoader.load(`assets/${info.file}`);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const sMat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      alphaTest: 0.04
    });

    const sprite = new THREE.Sprite(sMat);
    const baseSize = 1.92;
    sprite.position.copy(pos);
    sprite.scale.set(baseSize, baseSize, 1);
    sprite.renderOrder = 3;
    sprite.userData = {
      ...info,
      baseSize,
      currentSize: baseSize,
      baseY: pos.y,
      phase: Math.random() * Math.PI * 2
    };
    dnaGroup.add(sprite);
    fruitSprites.push(sprite);
  });
}

// Delicate Botanical Vine Double-Helix Backbone (subtle, behind fruits)
const curveA = new THREE.CatmullRomCurve3(strandA);
const curveB = new THREE.CatmullRomCurve3(strandB);

const vineMatA = new THREE.MeshPhysicalMaterial({
  color: 0x1d6f52,
  transparent: true,
  opacity: 0.18,
  roughness: 0.45
});
const vineMatB = new THREE.MeshPhysicalMaterial({
  color: 0xd97706,
  transparent: true,
  opacity: 0.18,
  roughness: 0.45
});
dnaGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curveA, 96, 0.022, 8, false), vineMatA));
dnaGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curveB, 96, 0.022, 8, false), vineMatB));

// Crisp Cream-Studio Vitamin & Mineral Medallion Sprites along the Helix
const NUTRIENT_NODES = [
  { label: 'Vit A', name: 'Vitamin A', nutrient: 'Vision & Skin Health', bg1: '#fef3c7', bg2: '#f59e0b', ink: '#78350f', ring: '#d97706' },
  { label: 'Vit C', name: 'Vitamin C', nutrient: 'Immunity & Collagen', bg1: '#ffedd5', bg2: '#fb923c', ink: '#7c2d12', ring: '#ea580c' },
  { label: 'Vit D', name: 'Vitamin D', nutrient: 'Bone & Immune Support', bg1: '#fef9c3', bg2: '#facc15', ink: '#713f12', ring: '#ca8a04' },
  { label: 'Vit E', name: 'Vitamin E', nutrient: 'Antioxidant Protection', bg1: '#dcfce7', bg2: '#4ade80', ink: '#14532d', ring: '#16a34a' },
  { label: 'Vit K', name: 'Vitamin K', nutrient: 'Blood & Bone Health', bg1: '#d1fae5', bg2: '#34d399', ink: '#064e3b', ring: '#059669' },
  { label: 'B12', name: 'Vitamin B12', nutrient: 'Energy & Nerve Function', bg1: '#fee2e2', bg2: '#f87171', ink: '#7f1d1d', ring: '#dc2626' },
  { label: 'Fe', name: 'Iron (Fe)', nutrient: 'Oxygen Transport & Blood', bg1: '#ffe4e6', bg2: '#fb7185', ink: '#881337', ring: '#e11d48' },
  { label: 'Ca', name: 'Calcium (Ca)', nutrient: 'Strong Bones & Teeth', bg1: '#f8fafc', bg2: '#cbd5e1', ink: '#1e293b', ring: '#64748b' },
  { label: 'Mg', name: 'Magnesium (Mg)', nutrient: 'Muscle & Nerve Balance', bg1: '#e0e7ff', bg2: '#818cf8', ink: '#312e81', ring: '#4f46e5' },
  { label: 'Zn', name: 'Zinc (Zn)', nutrient: 'Immunity & Recovery', bg1: '#ecfeff', bg2: '#22d3ee', ink: '#164e63', ring: '#0891b2' },
  { label: 'K+', name: 'Potassium (K)', nutrient: 'Heart & Hydration', bg1: '#f3e8ff', bg2: '#c084fc', ink: '#4c1d95', ring: '#7e22ce' },
  { label: 'Ω-3', name: 'Omega-3', nutrient: 'Brain & Heart Health', bg1: '#fef3c7', bg2: '#fbbf24', ink: '#78350f', ring: '#b45309' },
  { label: 'B9', name: 'Folate (B9)', nutrient: 'Cell Growth & Repair', bg1: '#ecfccb', bg2: '#a3e635', ink: '#365314', ring: '#65a30d' },
  { label: 'Se', name: 'Selenium (Se)', nutrient: 'Thyroid & Antioxidants', bg1: '#fdf2f8', bg2: '#f472b6', ink: '#831843', ring: '#db2777' }
];

function createNutrientBadgeTex(n) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const cx = 128, cy = 128, r = 92;

  // Soft studio drop shadow
  ctx.shadowColor = 'rgba(27, 46, 38, 0.22)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 10;

  // Glossy translucent pill sphere
  const g = ctx.createRadialGradient(cx - 28, cy - 30, 12, cx, cy, r);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.32, n.bg1);
  g.addColorStop(1, n.bg2);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 7;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.stroke();

  ctx.lineWidth = 3;
  ctx.strokeStyle = n.ring;
  ctx.globalAlpha = 0.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Crisp glossy specular arc
  const spec = ctx.createLinearGradient(cx - 50, cy - 75, cx + 20, cy - 20);
  spec.addColorStop(0, 'rgba(255, 255, 255, 0.78)');
  spec.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = spec;
  ctx.beginPath();
  ctx.ellipse(cx - 18, cy - 42, 46, 22, -0.35, 0, Math.PI * 2);
  ctx.fill();

  // Label typography
  ctx.fillStyle = n.ink;
  ctx.font = n.label.length > 3 ? '700 50px "Space Grotesk", system-ui, sans-serif' : '700 58px "Space Grotesk", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(n.label, cx, cy + 4);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const badgeCountPerStrand = 10;
for (let i = 0; i < badgeCountPerStrand; i++) {
  // Position neatly between rungs so they don't overlap the fruits!
  const t = (i + 0.5) / badgeCountPerStrand;

  [
    { curve: curveA, info: NUTRIENT_NODES[(i * 2) % NUTRIENT_NODES.length] },
    { curve: curveB, info: NUTRIENT_NODES[(i * 2 + 1) % NUTRIENT_NODES.length] }
  ].forEach(({ curve, info }) => {
    const tex = createNutrientBadgeTex(info);
    const sMat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthWrite: false
    });
    const sp = new THREE.Sprite(sMat);
    const pos = curve.getPoint(t);
    const baseSize = 0.74;
    sp.position.copy(pos);
    sp.scale.set(baseSize, baseSize, 1);
    sp.renderOrder = 1;
    sp.userData = {
      name: info.name,
      nutrient: info.nutrient,
      color: info.ring,
      baseSize,
      currentSize: baseSize,
      baseY: pos.y,
      phase: Math.random() * Math.PI * 2,
      isBadge: true
    };
    dnaGroup.add(sp);
    fruitSprites.push(sp);
  });
}

// Subtle Warm Floating Pollen Particles
const pCount = 190;
const pPos = new Float32Array(pCount * 3);
for (let i = 0; i < pCount; i++) {
  pPos[i * 3] = (Math.random() - 0.5) * 24;
  pPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
  pPos[i * 3 + 2] = (Math.random() - 0.5) * 16;
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
  color: 0xd97706,
  size: 0.055,
  transparent: true,
  opacity: 0.3
}));
scene.add(particles);

// Raycasting, Hover Tooltip & Interaction
const raycaster = new THREE.Raycaster();
const pointerNdc = new THREE.Vector2(-10, -10);
const tooltip = document.getElementById('fruit-tooltip');
const ftName = document.getElementById('ft-name');
const ftNutrient = document.getElementById('ft-nutrient');
const ftDot = document.getElementById('ft-dot');
const cursorRing = document.getElementById('cursor-ring');

let hoveredSprite = null;
let hoveredUi = false;
let pointerScreenX = 0;
let pointerScreenY = 0;
let targetX = 0;
let targetY = 0;
let dragRotX = 0;
let dragRotY = 0;
let velX = 0;
let velY = 0;
let isDragging = false;
let prevTouchX = 0;
let prevTouchY = 0;
let pulseStrength = 0;
let gyroEnabled = false;
let scrollRatio = 0;

function checkFruitHover() {
  raycaster.setFromCamera(pointerNdc, camera);
  const hits = raycaster.intersectObjects(fruitSprites, false);
  if (hits.length > 0) {
    hoveredSprite = hits[0].object;
    const d = hoveredSprite.userData;
    ftName.textContent = d.name;
    ftNutrient.textContent = d.nutrient;
    ftDot.style.background = d.color;
    tooltip.style.left = `${pointerScreenX}px`;
    tooltip.style.top = `${pointerScreenY}px`;
    tooltip.classList.add('show');
    if (cursorRing) cursorRing.classList.add('active');
  } else {
    hoveredSprite = null;
    tooltip.classList.remove('show');
    if (cursorRing && !hoveredUi) cursorRing.classList.remove('active');
  }
}

window.addEventListener('pointermove', (e) => {
  pointerScreenX = e.clientX;
  pointerScreenY = e.clientY;
  pointerNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointerNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
  if (e.pointerType === 'mouse') {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    checkFruitHover();
  }
  if (isDragging) moveDrag(e.clientX, e.clientY);
});

function startDrag(x, y) { isDragging = true; prevTouchX = x; prevTouchY = y; }
function moveDrag(x, y) {
  if (!isDragging) return;
  velY = (x - prevTouchX) * 0.007;
  velX = (y - prevTouchY) * 0.006;
  dragRotY += velY;
  dragRotX += velX;
  prevTouchX = x;
  prevTouchY = y;
}
function endDrag() { isDragging = false; }

canvas.addEventListener('pointerdown', (e) => {
  pointerScreenX = e.clientX;
  pointerScreenY = e.clientY;
  pointerNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointerNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
  checkFruitHover();
  startDrag(e.clientX, e.clientY);
});
window.addEventListener('pointerup', endDrag);

const profileCard = document.getElementById('profile-card');
if (profileCard) {
  profileCard.addEventListener('touchstart', (e) => startDrag(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  profileCard.addEventListener('touchmove', (e) => moveDrag(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  profileCard.addEventListener('touchend', endDrag);
}

function triggerPulse(cx, cy) {
  pulseStrength = 1.0;
  if (cx !== undefined && cy !== undefined) {
    const r = document.createElement('span');
    r.className = 'touch-ripple';
    r.style.left = `${cx}px`;
    r.style.top = `${cy}px`;
    document.body.appendChild(r);
    setTimeout(() => r.remove(), 680);
  }
}

window.addEventListener('click', (e) => { if (!e.target.closest('a, button')) triggerPulse(e.clientX, e.clientY); });

window.addEventListener('scroll', () => {
  const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight);
  scrollRatio = window.scrollY / maxScroll;
}, { passive: true });

// Animation Loop
const clock = new THREE.Clock();
let smoothScroll = 0;

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  smoothScroll = THREE.MathUtils.lerp(smoothScroll, scrollRatio, 0.08);

  if (!isDragging) {
    dragRotY += velY;
    dragRotX += velX;
    velX *= 0.94;
    velY *= 0.94;
  }

  pulseStrength = pulseStrength > 0.001 ? pulseStrength * 0.92 : 0;

  const isMobile = window.innerWidth < 960;
  const scrollSweepX = isMobile
    ? Math.sin(smoothScroll * Math.PI * 2) * 0.72
    : 2.35 - smoothScroll * 4.5 + Math.sin(smoothScroll * Math.PI * 2) * 0.9;
  const scrollYPos = (smoothScroll - 0.5) * 4.6 + Math.sin(t * 0.55) * 0.22;

  dnaGroup.position.x = THREE.MathUtils.lerp(dnaGroup.position.x, scrollSweepX, 0.07);
  dnaGroup.position.y = THREE.MathUtils.lerp(dnaGroup.position.y, scrollYPos, 0.07);
  dnaGroup.rotation.y = t * 0.22 + dragRotY + targetX * 0.35 + smoothScroll * Math.PI * 2.4;
  dnaGroup.rotation.z = Math.sin(smoothScroll * Math.PI) * 0.28 - 0.14;
  dnaGroup.rotation.x = THREE.MathUtils.lerp(dnaGroup.rotation.x, dragRotX + targetY * 0.22, 0.07);

  const scalePulse = 1 + pulseStrength * 0.07;
  dnaGroup.scale.setScalar(isMobile ? scalePulse * 0.78 : scalePulse);

  // Real-photo fruit sprites smoothly zoom on hover/tap + gentle organic float
  for (const s of fruitSprites) {
    const isHov = s === hoveredSprite;
    const targetSz = s.userData.baseSize * (isHov ? 1.52 : 1.0);
    s.userData.currentSize = THREE.MathUtils.lerp(s.userData.currentSize, targetSz, 0.18);
    s.scale.set(s.userData.currentSize, s.userData.currentSize, 1);
    s.position.y = s.userData.baseY + Math.sin(t * 1.2 + s.userData.phase) * 0.05;
    s.material.rotation = Math.sin(t * 0.5 + s.userData.phase) * 0.08 + (isHov ? 0.1 : 0);
  }

  camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX * 0.42, 0.05);
  camera.position.y = THREE.MathUtils.lerp(camera.position.y, -targetY * 0.3, 0.05);
  camera.position.z = THREE.MathUtils.lerp(camera.position.z, 14.2 - Math.sin(smoothScroll * Math.PI) * 1.5, 0.05);
  camera.lookAt(0, 0, 0);

  particles.rotation.y = t * 0.03 + smoothScroll * 0.5;
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

/* Desktop Magnetic Cursor */
const cursorDot = document.getElementById('cursor-dot');
let ringX = window.innerWidth / 2, ringY = window.innerHeight / 2;
let mouseX = ringX, mouseY = ringY;

if (window.matchMedia('(pointer: fine)').matches && cursorDot && cursorRing) {
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });
  (function updateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    requestAnimationFrame(updateRing);
  })();
  document.querySelectorAll('a, button, .tilt-card').forEach((el) => {
    el.addEventListener('mouseenter', () => { hoveredUi = true; cursorRing.classList.add('active'); });
    el.addEventListener('mouseleave', () => { hoveredUi = false; if (!hoveredSprite) cursorRing.classList.remove('active'); });
  });
}

/* Dual 3D Card Tilt */
document.querySelectorAll('.tilt-card').forEach((card) => {
  const applyTilt = (cx, cy) => {
    const r = card.getBoundingClientRect();
    const x = cx - r.left, y = cy - r.top;
    card.style.setProperty('--mx', `${(x / r.width) * 100}%`);
    card.style.setProperty('--my', `${(y / r.height) * 100}%`);
    card.style.transform = `perspective(900px) rotateX(${(-((y / r.height) - 0.5) * 12).toFixed(2)}deg) rotateY(${(((x / r.width) - 0.5) * 12).toFixed(2)}deg) scale3d(1.015,1.015,1.015)`;
  };
  const resetTilt = () => { card.classList.remove('is-touching'); card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'; };
  card.addEventListener('mousemove', (e) => applyTilt(e.clientX, e.clientY));
  card.addEventListener('mouseleave', resetTilt);
  card.addEventListener('touchstart', (e) => { card.classList.add('is-touching'); applyTilt(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  card.addEventListener('touchmove', (e) => applyTilt(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  card.addEventListener('touchend', resetTilt);
});

/* Filter & Copy Toast */
const filterBtns = document.querySelectorAll('.filter-btn');
const activityCards = document.querySelectorAll('#activity-grid .bento-card');
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    activityCards.forEach((c) => c.classList.toggle('hidden', f !== 'all' && c.dataset.category !== f));
  });
});

const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const val = btn.dataset.copy;
    try { await navigator.clipboard.writeText(val); showToast(`Copied: ${val}`); } catch { showToast(val); }
  });
});
