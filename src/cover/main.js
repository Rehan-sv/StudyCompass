// StudyCompass — scroll-driven 3D cover.
// All geometry, textures, shaders, music and sound effects are generated in code at runtime.
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

/* =====================================================================
   CONTENT — cover copy, edit freely
   ===================================================================== */
const CONTENT = {
  intro: 'StudyCompass — find it, learn it and prove it, in one place.',
  chapters: [
    {
      short: 'Find the moment',
      title: 'Find the exact moment',
      line: 'Ask for any topic and StudyCompass jumps to the exact minute of a vetted lecture and the exact page of the book.',
      stats: [['Step', 'Find'], ['Source', 'Verified'], ['Returns', 'Minute + page']],
      tags: ['Lecture · 14:32', 'Book · p. 212', 'Course notes · §3.2', 'Verified source'],
    },
    {
      short: 'Teach it visually',
      title: 'Teach it with live visuals',
      line: 'Each idea is explained in chat with code-drawn animations, and the source sits beside every claim.',
      stats: [['Step', 'Teach'], ['Visuals', 'Code-drawn'], ['Claims', 'Cited']],
      tags: ['head → 3', 'Insert 12', 'Source · 4:05', 'Step 3 of 5'],
    },
    {
      short: 'Check it stuck',
      title: 'Check that it stuck',
      line: 'A short quiz or practice task right after the lesson, graded on the spot.',
      stats: [['Step', 'Check'], ['Format', 'Quiz + practice'], ['Grading', 'Instant']],
      tags: ['Quiz', 'Practice task', 'Graded ✓', 'Worked example'],
    },
    {
      short: 'Remember you',
      title: 'Remember what works for you',
      line: 'It records what you know, what you still miss, and which sources and formats actually helped.',
      stats: [['Step', 'Remember'], ['Tracks', 'Mastery'], ['Learns', 'What helps']],
      tags: ['Knows · arrays', 'Missing · heaps', 'Helped · diagrams', 'Review in 2 days'],
    },
    {
      short: "Guide what's next",
      title: 'Guide what comes next',
      line: 'It picks your next topic, schedules a review before you forget, and fits it into your study plan.',
      stats: [['Step', 'Guide'], ['Next', 'Picked for you'], ['Reviews', 'Spaced']],
      tags: ['Next · binary trees', 'Review · Friday', 'Plan · week 3', 'On track'],
    },
  ],
  finale: { kicker: 'Find · Teach · Check · Remember · Guide', title: 'Learn anything. <em>Prove it.</em>' },
};
const NCH = CONTENT.chapters.length; // 5

/* which page this bundle is running on */
const LOGIN = document.body.dataset.mode === 'login';
const LOGIN_HREF = 'StudyCompass-login.html';
const COVER_HREF = 'StudyCompass-cover-scroll.html';

/* login portal copy, edit freely */
const AUTH = {
  login: { title: 'Welcome back.', sub: 'Log in with your StudyCompass ID to pick up where you left off.' },
  signup: { title: 'Start learning.', sub: 'Create your account. It takes under a minute.' },
};

/* =====================================================================
   LOOK — one grade per segment (intro, 5 chapters, finale)
   ===================================================================== */
const GRADES = [
  { acc: [0.78, 1.0, 0.2], fog: [0.012, 0.014, 0.008], exp: 1.0, bloom: 0.95, streak: 0.55, ca: 0.0026, tint: [1.0, 1.02, 0.95], lift: [0.004, 0.006, 0.0], sat: 1.04, con: 1.08, vig: 0.62, grain: 0.065, dust: [0.85, 0.92, 0.72] },
  { acc: [1.0, 0.6, 0.16], fog: [0.016, 0.01, 0.004], exp: 1.02, bloom: 0.9, streak: 0.5, ca: 0.003, tint: [1.04, 0.98, 0.9], lift: [0.008, 0.004, 0.0], sat: 1.02, con: 1.07, vig: 0.64, grain: 0.07, dust: [1.0, 0.8, 0.55] },
  { acc: [0.16, 1.0, 0.68], fog: [0.003, 0.016, 0.011], exp: 1.0, bloom: 0.95, streak: 0.4, ca: 0.0032, tint: [0.92, 1.03, 0.98], lift: [0.0, 0.008, 0.006], sat: 1.0, con: 1.06, vig: 0.66, grain: 0.075, dust: [0.6, 1.0, 0.85] },
  { acc: [1.0, 0.26, 0.1], fog: [0.03, 0.006, 0.003], exp: 1.0, bloom: 1.0, streak: 0.35, ca: 0.0036, tint: [1.06, 0.95, 0.9], lift: [0.012, 0.0, 0.0], sat: 1.06, con: 1.1, vig: 0.7, grain: 0.085, dust: [1.0, 0.5, 0.35] },
  { acc: [0.42, 0.5, 1.0], fog: [0.006, 0.007, 0.024], exp: 1.0, bloom: 1.0, streak: 0.45, ca: 0.0035, tint: [0.93, 0.97, 1.06], lift: [0.0, 0.002, 0.012], sat: 1.0, con: 1.07, vig: 0.66, grain: 0.075, dust: [0.7, 0.78, 1.0] },
  { acc: [0.9, 1.0, 0.32], fog: [0.012, 0.013, 0.006], exp: 1.02, bloom: 0.95, streak: 0.55, ca: 0.003, tint: [1.02, 1.02, 0.94], lift: [0.006, 0.006, 0.0], sat: 1.04, con: 1.08, vig: 0.6, grain: 0.07, dust: [0.95, 1.0, 0.7] },
  { acc: [0.9, 1.0, 0.32], fog: [0.008, 0.009, 0.004], exp: 0.95, bloom: 0.9, streak: 0.5, ca: 0.0028, tint: [1.0, 1.0, 0.95], lift: [0.004, 0.004, 0.0], sat: 1.0, con: 1.08, vig: 0.72, grain: 0.07, dust: [0.95, 1.0, 0.7] },
];

/* camera keyframes: [progress, position, target, fov]  (segment = 1 unit of progress) */
const CENTERS = [0, -80, -170, -275, -380, -470];
const KEYS = [
  [0.0, [0, 0, 17], [0, 0, 0], 38],
  [0.45, [0, 0.25, 13.5], [0, 0, 0], 40],
  [1.12, [2.6, 1.3, -62], [0, 0, -80], 46],
  [1.88, [-2.8, -0.9, -68.5], [0, -0.4, -82], 43],
  [2.12, [5.5, 2.6, -150], [0, 0, -170], 46],
  [2.88, [-5.5, -1.2, -156], [0, 0.2, -171], 43],
  [3.12, [0, 0, -232], [0, 0, -300], 62],
  [3.88, [0, 0, -314], [0, 0, -380], 66],
  [4.12, [10, 4, -358], [0, 0, -380], 48],
  [4.88, [-10, -3, -361], [0, 0, -381], 45],
  [5.12, [0, 0.6, -445], [0, 0, -470], 44],
  [5.88, [0, -0.3, -449], [0, 0, -470], 40],
  [6.5, [0, 6.5, -417], [0, -0.5, -472], 42],
];
const P_MAX = 6.5;

/* =====================================================================
   small helpers
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeIO = (t) => -(Math.cos(Math.PI * t) - 1) / 2;
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const pad2 = (n) => String(n).padStart(2, '0');
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// deterministic random
let _seed = 1337;
const rand = () => { _seed = (_seed * 16807) % 2147483647; return (_seed - 1) / 2147483646; };
const rr = (a, b) => a + (b - a) * rand();

// 3D value noise for procedural rocks
function hash3(x, y, z) {
  let h = x * 374761393 + y * 668265263 + z * 2147483647;
  h = (h ^ (h >>> 13)) * 1274126177;
  h = h ^ (h >>> 16);
  return (h & 0xffffff) / 0xffffff;
}
function noise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const c = (a, b, d) => hash3(xi + a, yi + b, zi + d);
  const x00 = lerp(c(0, 0, 0), c(1, 0, 0), u), x10 = lerp(c(0, 1, 0), c(1, 1, 0), u);
  const x01 = lerp(c(0, 0, 1), c(1, 0, 1), u), x11 = lerp(c(0, 1, 1), c(1, 1, 1), u);
  return lerp(lerp(x00, x10, v), lerp(x01, x11, v), w) * 2 - 1;
}
const fbm3 = (x, y, z, o = 4) => { let s = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { s += a * noise3(x * f, y * f, z * f); f *= 2.03; a *= 0.5; } return s; };

const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);

/* =====================================================================
   RENDERER + POST
   ===================================================================== */
const canvas = $('#gl');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false });
} catch (e) {
  document.body.insertAdjacentHTML('beforeend', '<div style="position:fixed;inset:0;display:grid;place-items:center;background:#000;color:#eee;z-index:99;font:15px system-ui">This page needs WebGL. Try another browser or turn on hardware acceleration.</div>');
  throw e;
}
renderer.setClearColor(0x000000, 1);
renderer.toneMapping = THREE.NoToneMapping;
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

const isTouch = matchMedia('(pointer: coarse)').matches;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let pixelRatio = Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 1.75);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x000000, 0.014);
const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.1, 1600);
camera.position.set(0, 0, 17);

const RT_OPTS = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping, depthBuffer: false };
const rtScene = new THREE.WebGLRenderTarget(4, 4, { ...RT_OPTS, depthBuffer: true, samples: 4 });
const BLOOM_LEVELS = 6;
const rtDown = [], rtUp = [];
for (let i = 0; i < BLOOM_LEVELS; i++) { rtDown.push(new THREE.WebGLRenderTarget(4, 4, RT_OPTS)); rtUp.push(new THREE.WebGLRenderTarget(4, 4, RT_OPTS)); }
const rtStreakA = new THREE.WebGLRenderTarget(4, 4, RT_OPTS);
const rtStreakB = new THREE.WebGLRenderTarget(4, 4, RT_OPTS);

const fsGeo = new THREE.BufferGeometry();
fsGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const fsScene = new THREE.Scene();
const fsMesh = new THREE.Mesh(fsGeo);
fsMesh.frustumCulled = false;
fsScene.add(fsMesh);
const FS_VERT = 'varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const passMat = (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: FS_VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false });

const brightMat = passMat(`
uniform sampler2D tIn; uniform vec2 uTexel; uniform float uTh; uniform float uKnee; varying vec2 vUv;
void main(){
  vec3 c = texture2D(tIn, vUv + uTexel*vec2(-.5,-.5)).rgb + texture2D(tIn, vUv + uTexel*vec2(.5,-.5)).rgb
         + texture2D(tIn, vUv + uTexel*vec2(-.5,.5)).rgb + texture2D(tIn, vUv + uTexel*vec2(.5,.5)).rgb;
  c = min(c * 0.25, vec3(60.0));
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uTh + uKnee, 0.0, 2.0 * uKnee); soft = soft * soft / (4.0 * uKnee + 1e-4);
  float w = max(soft, br - uTh) / max(br, 1e-4);
  gl_FragColor = vec4(c * w, 1.0);
}`, { tIn: { value: null }, uTexel: { value: new THREE.Vector2() }, uTh: { value: 1.0 }, uKnee: { value: 0.6 } });

const downMat = passMat(`
uniform sampler2D tIn; uniform vec2 uTexel; varying vec2 vUv;
void main(){
  vec3 s = texture2D(tIn, vUv).rgb * 4.0;
  s += texture2D(tIn, vUv + uTexel * vec2(-1.0,-1.0)).rgb;
  s += texture2D(tIn, vUv + uTexel * vec2( 1.0,-1.0)).rgb;
  s += texture2D(tIn, vUv + uTexel * vec2(-1.0, 1.0)).rgb;
  s += texture2D(tIn, vUv + uTexel * vec2( 1.0, 1.0)).rgb;
  gl_FragColor = vec4(s / 8.0, 1.0);
}`, { tIn: { value: null }, uTexel: { value: new THREE.Vector2() } });

const upMat = passMat(`
uniform sampler2D tIn; uniform sampler2D tBase; uniform vec2 uTexel; uniform float uMix; varying vec2 vUv;
void main(){
  vec2 h = uTexel;
  vec3 s = texture2D(tIn, vUv + vec2(-h.x*2.0, 0.0)).rgb;
  s += texture2D(tIn, vUv + vec2(-h.x, h.y)).rgb * 2.0;
  s += texture2D(tIn, vUv + vec2(0.0, h.y*2.0)).rgb;
  s += texture2D(tIn, vUv + vec2(h.x, h.y)).rgb * 2.0;
  s += texture2D(tIn, vUv + vec2(h.x*2.0, 0.0)).rgb;
  s += texture2D(tIn, vUv + vec2(h.x, -h.y)).rgb * 2.0;
  s += texture2D(tIn, vUv + vec2(0.0, -h.y*2.0)).rgb;
  s += texture2D(tIn, vUv + vec2(-h.x, -h.y)).rgb * 2.0;
  gl_FragColor = vec4(s / 12.0 + texture2D(tBase, vUv).rgb * uMix, 1.0);
}`, { tIn: { value: null }, tBase: { value: null }, uTexel: { value: new THREE.Vector2() }, uMix: { value: 1 } });

const streakMat = passMat(`
uniform sampler2D tIn; uniform vec2 uTexel; uniform float uStep; uniform float uGain; varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0); float tw = 0.0;
  for (int i = -7; i <= 7; i++) {
    float fi = float(i); float w = exp(-fi*fi/22.0);
    s += texture2D(tIn, vUv + vec2(fi * uStep * uTexel.x, 0.0)).rgb * w; tw += w;
  }
  gl_FragColor = vec4(s / tw * uGain, 1.0);
}`, { tIn: { value: null }, uTexel: { value: new THREE.Vector2() }, uStep: { value: 1 }, uGain: { value: 1 } });

const compMat = passMat(`
uniform sampler2D tScene; uniform sampler2D tBloom; uniform sampler2D tStreak;
uniform vec2 uRes; uniform float uTime; uniform float uBlur; uniform float uCA; uniform float uBloom; uniform float uStreak;
uniform float uExp; uniform float uGrain; uniform float uVig; uniform float uSat; uniform float uCon; uniform float uFade; uniform float uFlash;
uniform vec3 uTint; uniform vec3 uLift; uniform vec3 uAcc;
varying vec2 vUv;
vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main(){
  vec2 c0 = vUv - 0.5;
  float r2 = dot(c0, c0);
  vec2 uv = 0.5 + c0 * (1.0 - 0.035 * r2);
  vec2 c = uv - 0.5;
  // radial zoom blur (speed) + chromatic aberration
  vec3 col = vec3(0.0); float tw = 0.0;
  float bl = uBlur;
  for (int i = 0; i < 12; i++) {
    float t = float(i) / 11.0;
    float s = 1.0 - bl * t * 0.11;
    float w = 1.0 - t * 0.55;
    vec2 b = 0.5 + c * s;
    vec2 d = c * (uCA * (1.0 + 4.0 * r2) + bl * 0.006);
    col.r += texture2D(tScene, b + d).r * w;
    col.g += texture2D(tScene, b).g * w;
    col.b += texture2D(tScene, b - d).b * w;
    tw += w;
    if (bl < 0.02) break;
  }
  col /= tw;
  vec2 dB = c * uCA * 2.0;
  vec3 bloom = vec3(texture2D(tBloom, uv + dB).r, texture2D(tBloom, uv).g, texture2D(tBloom, uv - dB).b);
  vec3 streak = texture2D(tStreak, uv).rgb;
  col += bloom * uBloom + streak * uStreak * mix(vec3(1.0), normalize(uAcc + 0.25) * 1.4, 0.55);
  col += uAcc * uFlash;
  col *= uExp;
  col = aces(col);
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(l), col, uSat);
  col = (col - 0.5) * uCon + 0.5;
  col = max(col, 0.0) * uTint;
  col += uLift * (1.0 - col);
  float v = smoothstep(0.95, 0.18, length(c * vec2(1.0, 0.82)) * 1.18);
  col *= mix(1.0, v, uVig);
  col = pow(max(col, 0.0), vec3(1.0 / 2.2));
  float g = hash(vUv * uRes + fract(uTime * 7.31) * 913.0) - 0.5;
  col += g * uGrain;
  col *= uFade;
  gl_FragColor = vec4(col, 1.0);
}`, {
  tScene: { value: null }, tBloom: { value: null }, tStreak: { value: null }, uRes: { value: new THREE.Vector2() }, uTime: { value: 0 },
  uBlur: { value: 0 }, uCA: { value: 0.003 }, uBloom: { value: 1 }, uStreak: { value: 0.5 }, uExp: { value: 1 }, uGrain: { value: 0.07 },
  uVig: { value: 0.6 }, uSat: { value: 1 }, uCon: { value: 1.08 }, uFade: { value: 0 }, uFlash: { value: 0 },
  uTint: { value: new THREE.Vector3(1, 1, 1) }, uLift: { value: new THREE.Vector3() }, uAcc: { value: new THREE.Vector3(0.8, 1, 0.2) },
});

function blit(mat, target) {
  fsMesh.material = mat;
  renderer.setRenderTarget(target);
  renderer.render(fsScene, fsCam);
}

let W = 0, H = 0;
function resize() {
  W = innerWidth; H = innerHeight;
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(W, H, false);
  const w = Math.max(2, Math.floor(W * pixelRatio)), h = Math.max(2, Math.floor(H * pixelRatio));
  rtScene.setSize(w, h);
  let bw = Math.max(2, w >> 1), bh = Math.max(2, h >> 1);
  for (let i = 0; i < BLOOM_LEVELS; i++) { rtDown[i].setSize(bw, bh); rtUp[i].setSize(bw, bh); bw = Math.max(2, bw >> 1); bh = Math.max(2, bh >> 1); }
  rtStreakA.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2));
  rtStreakB.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2));
  camera.aspect = W / H;
  camera.updateProjectionMatrix();
  compMat.uniforms.uRes.value.set(w, h);
  layoutScroll();
}

function renderPost() {
  renderer.setRenderTarget(rtScene);
  renderer.render(scene, camera);
  // bloom
  brightMat.uniforms.tIn.value = rtScene.texture;
  brightMat.uniforms.uTexel.value.set(1 / rtScene.width, 1 / rtScene.height);
  blit(brightMat, rtDown[0]);
  for (let i = 1; i < BLOOM_LEVELS; i++) {
    downMat.uniforms.tIn.value = rtDown[i - 1].texture;
    downMat.uniforms.uTexel.value.set(1 / rtDown[i - 1].width, 1 / rtDown[i - 1].height);
    blit(downMat, rtDown[i]);
  }
  let src = rtDown[BLOOM_LEVELS - 1];
  for (let i = BLOOM_LEVELS - 2; i >= 0; i--) {
    upMat.uniforms.tIn.value = src.texture;
    upMat.uniforms.tBase.value = rtDown[i].texture;
    upMat.uniforms.uTexel.value.set(1 / src.width, 1 / src.height);
    upMat.uniforms.uMix.value = 1.0;
    blit(upMat, rtUp[i]);
    src = rtUp[i];
  }
  // anamorphic streak
  streakMat.uniforms.tIn.value = rtDown[0].texture;
  streakMat.uniforms.uTexel.value.set(1 / rtStreakA.width, 1 / rtStreakA.height);
  streakMat.uniforms.uStep.value = 1.5; streakMat.uniforms.uGain.value = 1;
  blit(streakMat, rtStreakA);
  streakMat.uniforms.tIn.value = rtStreakA.texture; streakMat.uniforms.uStep.value = 5;
  blit(streakMat, rtStreakB);
  streakMat.uniforms.tIn.value = rtStreakB.texture; streakMat.uniforms.uStep.value = 16;
  blit(streakMat, rtStreakA);
  streakMat.uniforms.tIn.value = rtStreakA.texture; streakMat.uniforms.uStep.value = 44; streakMat.uniforms.uGain.value = 1.6;
  blit(streakMat, rtStreakB);
  // composite
  compMat.uniforms.tScene.value = rtScene.texture;
  compMat.uniforms.tBloom.value = rtUp[0].texture;
  compMat.uniforms.tStreak.value = rtStreakB.texture;
  blit(compMat, null);
}

/* =====================================================================
   MATERIALS
   ===================================================================== */
const hdr = (rgb, k) => new THREE.Color(rgb[0] * k, rgb[1] * k, rgb[2] * k);

function rockMaterial(base = 0x34343a) {
  const m = new THREE.MeshStandardMaterial({ color: base, roughness: 0.93, metalness: 0.0 });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObjP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjP = position;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vObjP;
float rh3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rn3(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(rh3(i), rh3(i+vec3(1,0,0)), f.x), mix(rh3(i+vec3(0,1,0)), rh3(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(rh3(i+vec3(0,0,1)), rh3(i+vec3(1,0,1)), f.x), mix(rh3(i+vec3(0,1,1)), rh3(i+vec3(1,1,1)), f.x), f.y), f.z); }
vec3 rockBump(vec3 sp, vec3 sn, float h){
  vec3 dx = dFdx(sp), dy = dFdy(sp); vec3 r1 = cross(dy, sn), r2 = cross(sn, dx);
  float det = dot(dx, r1); vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  return normalize(abs(det) * sn - g);
}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
  float rkA = rn3(vObjP * 2.6);
  float rkS = rn3(vObjP * 90.0);
  diffuseColor.rgb *= (0.55 + 0.7 * rkA) * (0.75 + 0.5 * rn3(vObjP * 14.0));
  diffuseColor.rgb += step(0.94, rkS) * 0.12;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  float rkH = rn3(vObjP * 9.0) * 0.55 + rn3(vObjP * 26.0) * 0.3 + rn3(vObjP * 70.0) * 0.15;
  normal = rockBump(-vViewPosition, normal, rkH * 0.05);`);
  };
  return m;
}

function beamMaterial(color, k = 1) {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(...color) }, uI: { value: k }, uGrow: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 uColor; uniform float uI; uniform float uGrow; varying vec2 vUv;
void main(){
  float x = abs(vUv.x - 0.5) * 2.0;
  float y = abs(vUv.y - 0.5) * 2.0;
  float core = exp(-x * x * 1400.0);
  float g = exp(-x * 11.0) * 0.05 + exp(-x * 42.0) * 0.38;
  float a = smoothstep(uGrow, uGrow - 0.12, y);
  vec3 c = uColor * (g * 1.6) + mix(uColor, vec3(1.0), 0.55) * core * 7.0;
  gl_FragColor = vec4(c * a * uI, 1.0);
}`,
    blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, side: THREE.DoubleSide,
  });
}

function glowMaterial(color, k = 1, sharp = 6) {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(...color) }, uI: { value: k }, uSharp: { value: sharp } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 uColor; uniform float uI; uniform float uSharp; varying vec2 vUv;
void main(){ float d = length(vUv - 0.5) * 2.0; float a = exp(-d * d * uSharp) * 0.55 + exp(-d * 16.0) * 1.4; a *= smoothstep(1.0, 0.6, d);
  gl_FragColor = vec4(uColor * a * uI, 1.0); }`,
    blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
  });
}

const billboards = [];
function glow(color, size, k, sharp) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), glowMaterial(color, k, sharp));
  m.renderOrder = 5;
  billboards.push(m);
  return m;
}

function pointsMaterial(opts = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }, uSize: { value: opts.size || 1 }, uPR: { value: pixelRatio }, uColor: { value: new THREE.Color(1, 1, 1) },
      uFar: { value: opts.far || 90 }, uReveal: { value: 1 }, uBoost: { value: opts.boost || 1 },
    },
    vertexShader: `attribute float aSeed; uniform float uTime; uniform float uSize; uniform float uPR; uniform float uFar; uniform float uReveal;
varying float vA; varying float vSeed;
void main(){
  vec3 p = position;
  p.x += sin(uTime * 0.21 + aSeed * 40.0) * 0.35;
  p.y += cos(uTime * 0.17 + aSeed * 23.0) * 0.35;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float d = max(-mv.z, 0.05);
  float s = uSize * uPR * (0.35 + aSeed * 1.2) * (34.0 / d);
  gl_PointSize = clamp(s, 0.0, 140.0 * uPR);
  vA = smoothstep(uFar, uFar * 0.15, d) * smoothstep(0.4, 3.0, d) * (0.55 + 0.45 * sin(uTime * (1.0 + aSeed * 2.0) + aSeed * 60.0));
  vA *= step(aSeed, uReveal);
  vA /= max(1.0, s * 0.06);
  vSeed = aSeed;
}`,
    fragmentShader: `uniform vec3 uColor; uniform float uBoost; varying float vA; varying float vSeed;
void main(){
  vec2 c = gl_PointCoord - 0.5; float r = length(c);
  float a = smoothstep(0.5, 0.0, r); a = a * a * 1.3 + smoothstep(0.5, 0.42, r) * 0.08;
  vec3 col = mix(uColor, vec3(1.0), step(0.93, vSeed) * 0.7) * uBoost;
  gl_FragColor = vec4(col * a * vA, 1.0);
}`,
    blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
  });
}

/* =====================================================================
   GEOMETRY GENERATORS
   ===================================================================== */
function makeRockGeometry(seed, detail = 5) {
  let g = new THREE.IcosahedronGeometry(1, detail);
  g.deleteAttribute('normal');
  g.deleteAttribute('uv');
  g = mergeVertices(g);
  const pos = g.attributes.position;
  const v = new THREE.Vector3();
  _seed = 1000 + seed * 7919;
  const planes = [];
  const nPlanes = 8 + Math.floor(rand() * 5);
  for (let i = 0; i < nPlanes; i++) {
    const n = new THREE.Vector3(rr(-1, 1), rr(-1, 1), rr(-1, 1)).normalize();
    planes.push([n, rr(0.46, 0.8)]);
  }
  const sx = rr(0.85, 1.2), sy = rr(0.75, 1.05), sz = rr(0.75, 1.0);
  const o = seed * 13.7;
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    let r = 1 + 0.22 * fbm3(v.x * 1.2 + o, v.y * 1.2, v.z * 1.2, 3) + 0.05 * fbm3(v.x * 4 + o, v.y * 4, v.z * 4, 2);
    v.multiplyScalar(r);
    for (const [n, d] of planes) {
      const k = v.dot(n);
      if (k > d) v.addScaledVector(n, -(k - d) * 0.94);
    }
    v.x *= sx; v.y *= sy; v.z *= sz;
    const j = 0.018 * noise3(v.x * 11 + o, v.y * 11, v.z * 11);
    v.multiplyScalar(1 + j);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
const FONT = "'Geist','Inter',system-ui,sans-serif";
const MONO = "'Geist Mono',ui-monospace,monospace";

function canvasTex(c) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function videoCardTexture(title, time, total, prog, acc) {
  const Wc = 640, Hc = 400, c = document.createElement('canvas'); c.width = Wc; c.height = Hc;
  const g = c.getContext('2d');
  roundRect(g, 2, 2, Wc - 4, Hc - 4, 26); g.fillStyle = 'rgba(16,15,13,0.94)'; g.fill();
  g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,0.14)'; g.stroke();
  // "thumbnail": abstract chalkboard diagram
  g.save(); roundRect(g, 22, 22, Wc - 44, 250, 16); g.clip();
  const gr = g.createLinearGradient(0, 22, 0, 272); gr.addColorStop(0, '#1d1f1a'); gr.addColorStop(1, '#0d0e0c'); g.fillStyle = gr; g.fillRect(22, 22, Wc - 44, 250);
  g.strokeStyle = 'rgba(241,240,234,0.22)'; g.lineWidth = 2;
  _seed = title.length * 97 + time.length;
  for (let i = 0; i < 6; i++) { const x = 70 + i * 85, y = 120 + Math.sin(i * 1.7) * 40; g.beginPath(); g.arc(x, y, 20, 0, Math.PI * 2); g.stroke(); if (i) { g.beginPath(); g.moveTo(x - 65, 120 + Math.sin((i - 1) * 1.7) * 40); g.lineTo(x - 20, y); g.stroke(); } }
  g.fillStyle = 'rgba(241,240,234,0.12)'; for (let i = 0; i < 4; i++) g.fillRect(60, 200 + i * 14, 120 + rand() * 260, 5);
  g.restore();
  // play glyph
  g.beginPath(); g.arc(Wc / 2, 147, 30, 0, Math.PI * 2); g.fillStyle = 'rgba(0,0,0,0.45)'; g.fill(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.stroke();
  g.beginPath(); g.moveTo(Wc / 2 - 9, 133); g.lineTo(Wc / 2 + 14, 147); g.lineTo(Wc / 2 - 9, 161); g.closePath(); g.fillStyle = '#f1f0ea'; g.fill();
  // timeline
  g.fillStyle = 'rgba(255,255,255,0.14)'; g.fillRect(22, 290, Wc - 44, 4);
  g.fillStyle = acc; g.fillRect(22, 290, (Wc - 44) * prog, 4);
  g.beginPath(); g.arc(22 + (Wc - 44) * prog, 292, 7, 0, Math.PI * 2); g.fill();
  g.font = `500 26px ${FONT}`; g.fillStyle = '#f1f0ea'; g.fillText(title, 24, 340);
  g.font = `400 20px ${MONO}`; g.fillStyle = 'rgba(241,240,234,0.5)'; g.fillText(`${time} / ${total}`, 24, 374);
  g.fillStyle = acc; g.fillText('●  segment found', Wc - 250, 374);
  return canvasTex(c);
}

function pageCardTexture(head, num, acc) {
  const Wc = 480, Hc = 640, c = document.createElement('canvas'); c.width = Wc; c.height = Hc;
  const g = c.getContext('2d');
  roundRect(g, 2, 2, Wc - 4, Hc - 4, 18); g.fillStyle = 'rgba(20,19,16,0.95)'; g.fill();
  g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,0.13)'; g.stroke();
  g.font = `500 22px ${FONT}`; g.fillStyle = '#f1f0ea'; g.fillText(head, 36, 64);
  g.font = `400 16px ${MONO}`; g.fillStyle = 'rgba(241,240,234,0.45)'; g.fillText(`p. ${num}`, Wc - 92, 64);
  g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(36, 84, Wc - 72, 2);
  _seed = num * 31;
  let y = 120; const hi = 5 + Math.floor(rand() * 8);
  for (let i = 0; i < 24; i++) {
    const w = (i % 6 === 5) ? 140 + rand() * 120 : Wc - 72 - rand() * 40;
    if (i === hi || i === hi + 1) { g.fillStyle = acc; g.globalAlpha = 0.28; g.fillRect(30, y - 9, Wc - 60, 22); g.globalAlpha = 1; g.fillStyle = acc; }
    else g.fillStyle = 'rgba(241,240,234,0.2)';
    g.fillRect(36, y, w, 6);
    y += (i % 6 === 5) ? 34 : 20;
  }
  return canvasTex(c);
}

function labelTexture(text, size = 120, color = '#f1f0ea', font = FONT, weight = 400) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const g = c.getContext('2d'); g.font = `${weight} ${size}px ${font}`; g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, 128, 132);
  return canvasTex(c);
}

function circleLine(radius, segs, color, k, opacity = 1) {
  const pts = [];
  for (let i = 0; i <= segs; i++) { const a = (i / segs) * Math.PI * 2; pts.push(Math.cos(a) * radius, Math.sin(a) * radius, 0); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return new THREE.Line(g, new THREE.LineBasicMaterial({ color: hdr(color, k), transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
}
function ticks(r0, r1, n, color, k, longEvery = 0, longR = 0) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    const re = (longEvery && i % longEvery === 0) ? longR : r1;
    pts.push(c * r0, s * r0, 0, c * re, s * re, 0);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: hdr(color, k), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
}

/* =====================================================================
   SCENE BUILD — staged so the loader can show real progress
   ===================================================================== */
const S = {}; // scene handles
const animators = []; // (t, dt, P, speed) => void
const chapterAnchors = [[], [], [], [], [], []]; // world anchors for floating tags, per segment

function buildCommon() {
  scene.add(new THREE.HemisphereLight(0x8090a0, 0x050403, 0.1));
  const key = new THREE.DirectionalLight(0xc8d0ff, 0.3); key.position.set(-6, 8, 10); scene.add(key);

  S.rockGeos = [];
  for (let i = 0; i < 7; i++) S.rockGeos.push(makeRockGeometry(i, 5));
  S.pebbleGeo = makeRockGeometry(11, 2);
  S.rockMat = rockMaterial(0x3b3b41);

  // chapter lights
  S.lights = [];
  CENTERS.forEach((z, i) => {
    const lc = new THREE.Color(...GRADES[i].acc).lerp(new THREE.Color(1, 0.96, 0.9), 0.35);
    const L = new THREE.PointLight(lc, i === 0 ? 170 : 100, 0, 2);
    L.position.set(0, 0, z);
    scene.add(L); S.lights.push(L);
  });
  // light spilling from the arms of the opening cross
  [[4.5, 0], [-4.5, 0], [0, 4.5], [0, -4.5]].forEach(([x, y]) => { const L = new THREE.PointLight(new THREE.Color(...GRADES[0].acc).lerp(new THREE.Color(1, 1, 1), 0.3), 30, 0, 2); L.position.set(x, y, 0.5); scene.add(L); });

  // dust along the entire flight path (bokeh near the lens)
  const N = isTouch ? 5000 : 9000;
  const pos = new Float32Array(N * 3), seed = new Float32Array(N);
  _seed = 77;
  for (let i = 0; i < N; i++) {
    const r = Math.pow(rand(), 0.7) * 24;
    const a = rand() * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = Math.sin(a) * r * 0.7; pos[i * 3 + 2] = rr(30, -520);
    seed[i] = rand();
  }
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  dg.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  S.dustMat = pointsMaterial({ size: 0.5, far: 70, boost: 1.4 });
  const dust = new THREE.Points(dg, S.dustMat); dust.frustumCulled = false; scene.add(dust);

  // far stars, travel with the camera
  const NS = 2600, sp = new Float32Array(NS * 3), ss = new Float32Array(NS);
  for (let i = 0; i < NS; i++) {
    const v = new THREE.Vector3(rr(-1, 1), rr(-1, 1), rr(-1, 1)).normalize().multiplyScalar(rr(500, 900));
    sp[i * 3] = v.x; sp[i * 3 + 1] = v.y; sp[i * 3 + 2] = v.z; ss[i] = rand();
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  sg.setAttribute('aSeed', new THREE.BufferAttribute(ss, 1));
  S.starMat = pointsMaterial({ size: 9, far: 3000, boost: 0.9 });
  S.stars = new THREE.Points(sg, S.starMat); S.stars.frustumCulled = false; scene.add(S.stars);

  // pebbles everywhere
  const NP = 260;
  const peb = new THREE.InstancedMesh(S.pebbleGeo, S.rockMat, NP);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), p = new THREE.Vector3();
  _seed = 4242;
  for (let i = 0; i < NP; i++) {
    let x, y; do { x = rr(-26, 26); y = rr(-16, 16); } while (Math.abs(x) < 3.5 && Math.abs(y) < 2.5);
    p.set(x, y, rr(25, -510));
    e.set(rr(0, 6), rr(0, 6), rr(0, 6)); q.setFromEuler(e);
    const s = Math.pow(rand(), 3) * 0.5 + 0.05; sc.set(s, s, s);
    m4.compose(p, q, sc); peb.setMatrixAt(i, m4);
  }
  scene.add(peb);

  // scattered big stones along the path, for continuity
  S.drifters = [];
  _seed = 999;
  for (let i = 0; i < 46; i++) {
    const m = new THREE.Mesh(S.rockGeos[i % S.rockGeos.length], S.rockMat);
    let x, y; do { x = rr(-24, 24); y = rr(-14, 14); } while (Math.abs(x) < 6 && Math.abs(y) < 4.5);
    m.position.set(x, y, rr(-30, -500));
    const s = rr(0.5, 2.0); m.scale.setScalar(s);
    m.rotation.set(rr(0, 6), rr(0, 6), rr(0, 6));
    m.userData.spin = new THREE.Vector3(rr(-0.2, 0.2), rr(-0.2, 0.2), rr(-0.2, 0.2));
    scene.add(m); S.drifters.push(m);
  }
  animators.push((t, dt, P, spd) => {
    for (const m of S.drifters) { m.rotation.x += m.userData.spin.x * dt * (1 + spd * 3); m.rotation.y += m.userData.spin.y * dt * (1 + spd * 3); }
  });
}

function buildIntro() {
  const acc = GRADES[0].acc;
  const g = new THREE.Group(); scene.add(g); S.intro = g;

  // compass cross of light
  const len = 24;
  S.beamV = new THREE.Mesh(new THREE.PlaneGeometry(1.8, len), beamMaterial(acc, 1));
  S.beamH = new THREE.Mesh(new THREE.PlaneGeometry(1.8, len), beamMaterial(acc, 1));
  S.beamH.rotation.z = Math.PI / 2;
  g.add(S.beamV, S.beamH);
  // long faint horizon line, like a lens flare across the frame
  S.horizon = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 140), beamMaterial(acc, 0.22));
  S.horizon.rotation.z = Math.PI / 2; S.horizon.position.z = -6; g.add(S.horizon);

  // graduations along the beams + tiny data glyphs
  const tickPts = [];
  for (let i = -10; i <= 10; i++) {
    if (!i) continue;
    const L = (i % 5 === 0) ? 0.55 : 0.22, d = i * 1.05;
    tickPts.push(-L, d, 0, L, d, 0, d, -L, 0, d, L, 0);
  }
  _seed = 5;
  for (let i = 0; i < 40; i++) {
    const arm = Math.floor(rand() * 4), d = rr(1.6, 10), off = rr(0.25, 0.7) * (rand() > 0.5 ? 1 : -1), l = rr(0.15, 0.9);
    if (arm < 2) { const s = arm ? 1 : -1; tickPts.push(s * d, off, 0, s * (d + l), off, 0); }
    else { const s = arm === 2 ? 1 : -1; tickPts.push(off, s * d, 0, off, s * (d + l), 0); }
  }
  const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(tickPts, 3));
  S.introTicks = new THREE.LineSegments(tg, new THREE.LineBasicMaterial({ color: hdr(acc, 2.4), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  g.add(S.introTicks);

  // compass dial
  S.dial = new THREE.Group();
  S.dial.add(circleLine(2.4, 160, acc, 1.4, 0.5));
  S.dial.add(ticks(2.55, 2.7, 72, acc, 1.2, 9, 2.95));
  g.add(S.dial);
  const core = glow(acc, 6, 0.8, 5); g.add(core); S.introCore = core;
  const coreHot = glow([1, 1, 1], 1.4, 1.4, 8); g.add(coreHot);

  // cardinal letters
  const NESW = ['N', 'E', 'S', 'W'];
  S.cardinals = [];
  NESW.forEach((L, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshBasicMaterial({ map: labelTexture(L, 120, '#f1f0ea', MONO), transparent: true, depthWrite: false, fog: false, opacity: 0.75 }));
    const a = Math.PI / 2 - i * Math.PI / 2;
    m.position.set(Math.cos(a) * 3.45, Math.sin(a) * 3.45, 0);
    g.add(m); S.cardinals.push(m);
  });

  // ring of stones
  S.ring = [];
  _seed = 321;
  const n = 8;
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(S.rockGeos[i % S.rockGeos.length], S.rockMat);
    m.userData.a = (i / n) * Math.PI * 2 + Math.PI / 8 + rr(-0.12, 0.12);
    m.userData.r = rr(6.6, 7.6);
    m.userData.z = rr(-1.5, 1.2);
    m.userData.s = rr(1.45, 1.95);
    m.userData.spin = new THREE.Vector3(rr(-0.25, 0.25), rr(-0.25, 0.25), rr(-0.1, 0.1));
    m.userData.ph = rr(0, 6);
    m.rotation.set(rr(0, 6), rr(0, 6), rr(0, 6));
    g.add(m); S.ring.push(m);
  }
  // second, deeper ring
  for (let i = 0; i < 7; i++) {
    const m = new THREE.Mesh(S.rockGeos[(i + 3) % S.rockGeos.length], S.rockMat);
    m.userData.a = (i / 7) * Math.PI * 2 + rr(0, 0.5);
    m.userData.r = rr(11, 15); m.userData.z = rr(-14, -6); m.userData.s = rr(1.2, 2.2);
    m.userData.spin = new THREE.Vector3(rr(-0.2, 0.2), rr(-0.2, 0.2), 0); m.userData.ph = rr(0, 6);
    m.rotation.set(rr(0, 6), rr(0, 6), rr(0, 6));
    g.add(m); S.ring.push(m);
  }

  animators.push((t, dt, P, spd) => {
    const expand = smooth(0.25, 1.15, P);
    const ignite = S.ignite;
    S.beamV.material.uniforms.uGrow.value = 0.02 + ignite * 1.0;
    S.beamH.material.uniforms.uGrow.value = 0.02 + smooth(0.25, 1, ignite) * 1.0;
    const flick = 1 + Math.sin(t * 13.0) * 0.03 + Math.sin(t * 2.1) * 0.06 + spd * 0.8;
    S.beamV.material.uniforms.uI.value = flick * ignite;
    S.beamH.material.uniforms.uI.value = flick * ignite;
    S.horizon.material.uniforms.uI.value = 0.2 * ignite * (1 - expand * 0.5);
    S.introTicks.material.opacity = 0.75 * smooth(0.5, 1, ignite) * (0.85 + 0.15 * Math.sin(t * 9));
    S.introCore.material.uniforms.uI.value = (0.75 + Math.sin(t * 2.3) * 0.1) * ignite;
    S.dial.rotation.z = t * 0.04 + P * 1.2;
    S.dial.scale.setScalar(1 + expand * 1.5);
    S.cardinals.forEach((m) => { m.material.opacity = 0.75 * smooth(0.6, 1, ignite) * (1 - expand); });
    const spin = t * 0.025 + P * 0.55;
    for (const m of S.ring) {
      const u = m.userData;
      const a = u.a + spin;
      const r = u.r * (1 + expand * 1.6);
      m.position.set(Math.cos(a) * r, Math.sin(a) * r + Math.sin(t * 0.6 + u.ph) * 0.18, u.z + expand * 6);
      m.scale.setScalar(u.s);
      m.rotation.x += u.spin.x * dt * (1 + spd * 4); m.rotation.y += u.spin.y * dt * (1 + spd * 4); m.rotation.z += u.spin.z * dt;
    }
  });
}

function buildFind() {
  const acc = GRADES[1].acc, accCss = '#ffae3d';
  const z0 = CENTERS[1];
  const g = new THREE.Group(); g.position.z = z0; scene.add(g); S.find = g;
  const lectures = [['Heaps & priority queues', '14:32', '52:10', 0.28], ['Big-O in ten minutes', '03:12', '10:04', 0.32], ['Linked lists, visually', '07:45', '21:30', 0.36],
    ['BFS vs DFS', '11:02', '33:41', 0.33], ['Recursion, step by step', '05:20', '18:12', 0.29], ['Hash tables explained', '09:58', '27:05', 0.37],
    ['Binary search trees', '22:40', '48:00', 0.47], ['Dynamic programming', '31:15', '1:02:44', 0.5], ['Sorting, compared', '16:07', '40:19', 0.4],
    ['Graphs from scratch', '04:44', '29:57', 0.16], ['Stacks and queues', '02:10', '12:30', 0.17], ['Tries in practice', '13:30', '24:00', 0.56]];
  const pages = [['Ch. 6 · Heapsort', 212], ['Ch. 10 · Lists', 236], ['Ch. 12 · Trees', 286], ['Ch. 22 · Graphs', 589], ['Ch. 15 · DP', 359], ['Ch. 11 · Hashing', 253]];
  S.cards = [];
  _seed = 8080;
  const place = (mesh, i, total) => {
    let x, y; do { x = rr(-17, 17); y = rr(-9, 9); } while (Math.abs(x) < 5.5 && Math.abs(y) < 3.6);
    mesh.position.set(x, y, rr(14, -22));
    mesh.rotation.set(rr(-0.25, 0.25), rr(-0.5, 0.5), rr(-0.08, 0.08));
    mesh.userData.ph = rr(0, 6); mesh.userData.base = mesh.position.clone();
  };
  lectures.forEach((L, i) => {
    const mat = new THREE.MeshBasicMaterial({ map: videoCardTexture(L[0], L[1], L[2], L[3], accCss), color: new THREE.Color(1.35, 1.35, 1.35), transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: true });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 3.0), mat);
    if (i === 0) { m.scale.setScalar(1.25); m.position.set(0, 0, 0); m.userData.base = m.position.clone(); m.userData.ph = 0; S.target = m; }
    else place(m, i, lectures.length);
    g.add(m); S.cards.push(m);
  });
  pages.forEach((Pg, i) => {
    const mat = new THREE.MeshBasicMaterial({ map: pageCardTexture(Pg[0], Pg[1], accCss), color: new THREE.Color(1.3, 1.3, 1.3), transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: true });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 3.6), mat);
    if (i === 0) { m.position.set(4.6, -1.9, -2.5); m.rotation.y = -0.35; m.userData.base = m.position.clone(); m.userData.ph = 1; S.targetPage = m; }
    else place(m, i, pages.length);
    g.add(m); S.cards.push(m);
  });
  // reticle around the found segment
  S.reticle = new THREE.Group(); S.reticle.position.set(0, 0, 0.05);
  const br = [];
  const bw = 3.25, bh = 2.1, bl = 0.55;
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) br.push(sx * bw, sy * bh, 0, sx * (bw - bl), sy * bh, 0, sx * bw, sy * bh, 0, sx * bw, sy * (bh - bl), 0);
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(br, 3));
  S.reticle.add(new THREE.LineSegments(bg, new THREE.LineBasicMaterial({ color: hdr(acc, 3.5), toneMapped: false, fog: false })));
  S.reticleRing = circleLine(4.4, 200, acc, 1.6, 0.6); S.reticle.add(S.reticleRing);
  S.reticleTicks = ticks(4.6, 4.8, 90, acc, 1.4, 15, 5.1); S.reticle.add(S.reticleTicks);
  g.add(S.reticle);
  // scanner beam through the target
  S.scan = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 160), beamMaterial(acc, 0.9));
  S.scan.rotation.z = -0.95; S.scan.position.set(0, 0, -0.4); g.add(S.scan);
  const back = glow(acc, 14, 0.3, 3); back.position.set(0, 0, -3); g.add(back);
  // playhead highlight on target
  S.playhead = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.045), new THREE.MeshBasicMaterial({ color: hdr(acc, 6), toneMapped: false, fog: false }));
  S.playhead.position.set(-2.73 * 1.25, -0.545 * 1.25, 0.02); g.add(S.playhead);

  chapterAnchors[1] = [new THREE.Vector3(-2.9, 1.95, z0), new THREE.Vector3(5.6, -0.4, z0 - 2.5), new THREE.Vector3(-7.5, 3.9, z0 + 1), new THREE.Vector3(3.2, 2.0, z0)];
  animators.push((t, dt, P) => {
    if (!g.visible) return;
    const loc = smooth(0.9, 1.7, P);
    for (const m of S.cards) {
      const b = m.userData.base;
      m.position.set(b.x, b.y + Math.sin(t * 0.5 + m.userData.ph) * 0.15, b.z);
    }
    S.reticle.rotation.z = 0;
    S.reticleRing.rotation.z = t * 0.2;
    S.reticleTicks.rotation.z = -t * 0.1;
    const rs = 1.6 - easeOut(loc) * 0.6;
    S.reticle.scale.setScalar(rs);
    S.scan.material.uniforms.uI.value = 0.6 + 0.3 * Math.sin(t * 3.1);
    S.scan.material.uniforms.uGrow.value = smooth(0.85, 1.25, P) * 1.0;
    const w = 5.46 * 1.25 * (0.28 + 0.1 * smooth(1.2, 1.9, P));
    S.playhead.scale.x = w; S.playhead.position.x = -2.73 * 1.25 + w / 2;
  });
}

function makeRibbonGeometry(curve, width, segs) {
  const frames = curve.computeFrenetFrames(segs, false);
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, p = curve.getPointAt(t);
    const a = t * 3.2;
    const side = frames.normals[i].clone().multiplyScalar(Math.sin(a)).add(frames.binormals[i].clone().multiplyScalar(Math.cos(a)));
    pos.push(p.x - side.x * width / 2, p.y - side.y * width / 2, p.z - side.z * width / 2, p.x + side.x * width / 2, p.y + side.y * width / 2, p.z + side.z * width / 2);
    uv.push(t, 0, t, 1);
    if (i < segs) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

function buildTeach() {
  const acc = GRADES[2].acc;
  const z0 = CENTERS[2];
  const g = new THREE.Group(); g.position.z = z0; scene.add(g); S.teach = g;

  // flowing ribbon drawn as you scroll
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-34, 14, 32), new THREE.Vector3(-14, -2, 14), new THREE.Vector3(-4, -5.5, 4), new THREE.Vector3(6, -3.6, -1),
    new THREE.Vector3(15, 3.5, -6), new THREE.Vector3(7, 8.5, -12), new THREE.Vector3(-9, 5, -18), new THREE.Vector3(-26, -9, -34),
  ], false, 'catmullrom', 0.5);
  const ribMat = new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(...acc) }, uTime: { value: 0 }, uReveal: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 uColor; uniform float uTime; uniform float uReveal; varying vec2 vUv;
void main(){
  float lines = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(vUv.y * 140.0), 3.0);
  float edge = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
  float pulse = exp(-pow(fract(vUv.x * 2.5 - uTime * 0.12) - 0.5, 2.0) * 70.0);
  float head = exp(-pow((vUv.x - uReveal) * 60.0, 2.0));
  float rev = smoothstep(uReveal + 0.002, uReveal - 0.01, vUv.x);
  vec3 c = uColor * (0.55 + pulse * 2.5) * lines * edge + vec3(1.0) * head * 5.0 * edge;
  gl_FragColor = vec4(c * rev, 1.0);
}`,
    blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, side: THREE.DoubleSide,
  });
  S.ribbon = new THREE.Mesh(makeRibbonGeometry(curve, 0.75, 600), ribMat);
  S.ribbon.frustumCulled = false;
  g.add(S.ribbon);
  // a second, thinner thread
  const curve2 = new THREE.CatmullRomCurve3([new THREE.Vector3(30, -12, 26), new THREE.Vector3(10, -6, 8), new THREE.Vector3(0, 2.6, 0), new THREE.Vector3(-12, 4, -10), new THREE.Vector3(-30, 14, -30)]);
  S.ribbon2 = new THREE.Mesh(makeRibbonGeometry(curve2, 0.35, 400), ribMat.clone());
  S.ribbon2.material.uniforms.uColor.value = new THREE.Color(acc[0] * 0.7 + 0.3, acc[1], acc[2] * 0.8 + 0.2);
  S.ribbon2.frustumCulled = false; g.add(S.ribbon2);

  // a linked list, drawn by code
  const vals = ['3', '7', '12', '18', '24'];
  S.nodes = [];
  const nodeGeo = new THREE.BoxGeometry(2.1, 1.35, 0.32);
  const edgeGeo = new THREE.EdgesGeometry(nodeGeo);
  const nodeMat = new THREE.MeshStandardMaterial({ color: 0x0b0e0d, roughness: 0.35, metalness: 0.6 });
  const edgeMat = new THREE.LineBasicMaterial({ color: hdr(acc, 3.2), toneMapped: false, fog: false });
  const arrowMat = new THREE.LineBasicMaterial({ color: hdr(acc, 2.2), toneMapped: false, fog: false });
  vals.forEach((v, i) => {
    const n = new THREE.Group();
    const x = (i - 2) * 3.4, y = Math.sin(i * 0.9) * 0.6;
    n.position.set(x, y, -Math.abs(i - 2) * 0.8);
    n.add(new THREE.Mesh(nodeGeo, nodeMat));
    n.add(new THREE.LineSegments(edgeGeo, edgeMat));
    const lbl = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshBasicMaterial({ map: labelTexture(v, 110, '#f1f0ea', MONO, 500), transparent: true, depthWrite: false }));
    lbl.position.set(-0.25, 0, 0.17); n.add(lbl);
    const sep = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 1.0), new THREE.MeshBasicMaterial({ color: hdr(acc, 2), toneMapped: false }));
    sep.position.set(0.5, 0, 0.17); n.add(sep);
    const dot = new THREE.Mesh(new THREE.CircleGeometry(0.09, 16), new THREE.MeshBasicMaterial({ color: hdr(acc, 5), toneMapped: false }));
    dot.position.set(0.78, 0, 0.17); n.add(dot);
    n.userData.i = i;
    g.add(n); S.nodes.push(n);
  });
  // arrows
  const ap = [];
  for (let i = 0; i < vals.length - 1; i++) {
    const a = S.nodes[i].position, b = S.nodes[i + 1].position;
    const s = new THREE.Vector3(a.x + 0.8, a.y, a.z + 0.17), e = new THREE.Vector3(b.x - 1.1, b.y, b.z + 0.17);
    ap.push(s.x, s.y, s.z, e.x, e.y, e.z);
    const d = e.clone().sub(s).normalize(), nrm = new THREE.Vector3(-d.y, d.x, 0).multiplyScalar(0.18);
    const back = e.clone().addScaledVector(d, -0.26);
    ap.push(e.x, e.y, e.z, back.x + nrm.x, back.y + nrm.y, back.z, e.x, e.y, e.z, back.x - nrm.x, back.y - nrm.y, back.z);
  }
  const ag = new THREE.BufferGeometry(); ag.setAttribute('position', new THREE.Float32BufferAttribute(ap, 3));
  S.arrows = new THREE.LineSegments(ag, arrowMat); g.add(S.arrows);
  S.pulse = glow(acc, 1.6, 3, 7); g.add(S.pulse);
  const back = glow(acc, 26, 0.12, 2.5); back.position.set(0, 0, -8); g.add(back);
  const headLbl = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: labelTexture('head', 64, '#9fffd8', MONO), transparent: true, depthWrite: false }));
  headLbl.position.set(S.nodes[0].position.x - 0.3, S.nodes[0].position.y + 1.35, S.nodes[0].position.z); S.headLbl = headLbl;

  chapterAnchors[2] = [
    new THREE.Vector3(S.nodes[0].position.x - 1.05, S.nodes[0].position.y + 0.7, z0 + S.nodes[0].position.z),
    new THREE.Vector3(S.nodes[2].position.x, S.nodes[2].position.y - 0.7, z0 + S.nodes[2].position.z),
    new THREE.Vector3(9, 6.6, z0 - 8),
    new THREE.Vector3(S.nodes[4].position.x + 1.05, S.nodes[4].position.y + 0.7, z0 + S.nodes[4].position.z),
  ];
  animators.push((t, dt, P) => {
    if (!g.visible) return;
    S.ribbon.material.uniforms.uTime.value = t;
    S.ribbon.material.uniforms.uReveal.value = smooth(1.7, 2.75, P) * 1.02;
    S.ribbon2.material.uniforms.uTime.value = t * 1.3;
    S.ribbon2.material.uniforms.uReveal.value = smooth(1.95, 2.9, P) * 1.02;
    S.nodes.forEach((n, i) => {
      const k = easeOut(smooth(2.0 + i * 0.09, 2.2 + i * 0.09, P));
      n.scale.setScalar(0.001 + k);
      n.rotation.y = (1 - k) * 1.2 + Math.sin(t * 0.6 + i) * 0.06;
      n.rotation.x = Math.sin(t * 0.5 + i * 1.3) * 0.05;
    });
    S.arrows.material.opacity = smooth(2.45, 2.6, P);
    S.arrows.material.transparent = true;
    S.headLbl.material.opacity = smooth(2.1, 2.25, P);
    const f = (t * 0.35) % 1, seg = f * (S.nodes.length - 1), i0 = Math.floor(seg), fr = seg - i0;
    const a = S.nodes[i0].position, b = S.nodes[Math.min(i0 + 1, S.nodes.length - 1)].position;
    S.pulse.position.set(lerp(a.x, b.x, fr), lerp(a.y, b.y, fr), lerp(a.z, b.z, fr) + 0.3);
    S.pulse.material.uniforms.uI.value = smooth(2.5, 2.65, P) * 2.2;
  });
}

function buildCheck() {
  const acc = GRADES[3].acc;
  const g = new THREE.Group(); scene.add(g); S.check = g;
  const zA = -222, zB = -345;
  // speed streaks
  const N = isTouch ? 800 : 1200;
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: true }), N);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(), col = new THREE.Color();
  _seed = 3131;
  for (let i = 0; i < N; i++) {
    const a = rand() * Math.PI * 2, r = 3.2 + Math.pow(rand(), 0.8) * 13;
    p.set(Math.cos(a) * r, Math.sin(a) * r, rr(zA, zB));
    const th = rr(0.012, 0.05); sc.set(th, th, rr(1.2, 9));
    m4.compose(p, q, sc); im.setMatrixAt(i, m4);
    const k = Math.pow(rand(), 3) * 4 + 0.25;
    if (rand() < 0.08) col.setRGB(k, k, k); else col.setRGB(acc[0] * k, acc[1] * k * rr(0.6, 1.6), acc[2] * k);
    im.setColorAt(i, col);
  }
  g.add(im);
  // checkpoint gates
  S.gates = [];
  for (let i = 0; i < 8; i++) {
    const z = -240 - i * 13;
    const gate = new THREE.Group(); gate.position.z = z;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.022, 6, 220), new THREE.MeshBasicMaterial({ color: hdr(acc, 2.2), toneMapped: false, fog: true }));
    gate.add(ring);
    const arc = new THREE.Mesh(new THREE.TorusGeometry(5.75, 0.05, 6, 120, 0.9 + (i % 3) * 0.5), new THREE.MeshBasicMaterial({ color: hdr([1, 1, 1], 3), toneMapped: false, fog: true }));
    arc.rotation.z = i * 1.3; gate.add(arc);
    gate.add(ticks(5.35, 5.5, 60, acc, 1.6, 5, 5.7));
    gate.userData.arc = arc; gate.userData.z = z; gate.userData.passed = false;
    g.add(gate); S.gates.push(gate);
  }
  const far = glow(acc, 40, 0.55, 2); far.position.set(0, 0, -352); g.add(far);
  chapterAnchors[3] = [new THREE.Vector3(-5.2, 1.5, -266), new THREE.Vector3(5.2, -1.6, -279), new THREE.Vector3(3.5, 3.9, -292), new THREE.Vector3(-4.2, -3.2, -305)];
  animators.push((t, dt, P, spd) => {
    if (!g.visible) return;
    S.gates.forEach((gt, i) => { gt.userData.arc.rotation.z += dt * (0.4 + spd * 6) * (i % 2 ? 1 : -1); gt.rotation.z = Math.sin(t * 0.3 + i) * 0.05; });
  });
}

function buildRemember() {
  const acc = GRADES[4].acc;
  const z0 = CENTERS[4];
  const g = new THREE.Group(); g.position.z = z0; scene.add(g); S.mem = g;
  const N = 900, R = 5.6, pts = [];
  const pos = new Float32Array(N * 3), seed = new Float32Array(N);
  const golden = Math.PI * (3 - Math.sqrt(5));
  _seed = 5150;
  for (let i = 0; i < N; i++) {
    const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), ph = i * golden;
    const k = R * (1 + 0.1 * fbm3(Math.cos(ph) * r * 2, y * 2, Math.sin(ph) * r * 2, 2));
    const v = new THREE.Vector3(Math.cos(ph) * r * k, y * k, Math.sin(ph) * r * k);
    pts.push(v); pos.set([v.x, v.y, v.z], i * 3); seed[i] = rand();
  }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pg.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  S.memMat = pointsMaterial({ size: 1.5, far: 120, boost: 2.6 });
  S.memMat.uniforms.uColor.value = new THREE.Color(...acc);
  const sphere = new THREE.Points(pg, S.memMat); g.add(sphere);
  // neighbour links
  const lp = [];
  for (let i = 0; i < N; i++) {
    let b1 = -1, b2 = -1, d1 = 1e9, d2 = 1e9;
    for (let j = 0; j < N; j++) {
      if (j === i) continue;
      const d = pts[i].distanceToSquared(pts[j]);
      if (d < d1) { d2 = d1; b2 = b1; d1 = d; b1 = j; } else if (d < d2) { d2 = d; b2 = j; }
    }
    if (b1 > i) lp.push(pts[i].x, pts[i].y, pts[i].z, pts[b1].x, pts[b1].y, pts[b1].z);
    if (b2 > i && rand() < 0.6) lp.push(pts[i].x, pts[i].y, pts[i].z, pts[b2].x, pts[b2].y, pts[b2].z);
  }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
  S.memLines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: hdr(acc, 0.9), transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, fog: true }));
  g.add(S.memLines);
  // a few long "recall" arcs across the sphere
  const arcs = [];
  for (let k = 0; k < 14; k++) {
    const a = pts[Math.floor(rand() * N)], b = pts[Math.floor(rand() * N)];
    for (let s = 0; s < 40; s++) {
      const t0 = s / 40, t1 = (s + 1) / 40;
      const p0 = a.clone().lerp(b, t0).normalize().multiplyScalar(R * (1.04 + Math.sin(t0 * Math.PI) * 0.25));
      const p1 = a.clone().lerp(b, t1).normalize().multiplyScalar(R * (1.04 + Math.sin(t1 * Math.PI) * 0.25));
      arcs.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
    }
  }
  const arcG = new THREE.BufferGeometry(); arcG.setAttribute('position', new THREE.Float32BufferAttribute(arcs, 3));
  S.memArcs = new THREE.LineSegments(arcG, new THREE.LineBasicMaterial({ color: hdr([1, 1, 1], 1.6), transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false }));
  g.add(S.memArcs);
  // inner cloud
  const NI = 1400, ip = new Float32Array(NI * 3), is = new Float32Array(NI);
  for (let i = 0; i < NI; i++) { const v = new THREE.Vector3(rr(-1, 1), rr(-1, 1), rr(-1, 1)).normalize().multiplyScalar(Math.pow(rand(), 0.5) * R * 0.85); ip.set([v.x, v.y, v.z], i * 3); is[i] = rand(); }
  const ig = new THREE.BufferGeometry(); ig.setAttribute('position', new THREE.BufferAttribute(ip, 3)); ig.setAttribute('aSeed', new THREE.BufferAttribute(is, 1));
  const imat = pointsMaterial({ size: 0.45, far: 120, boost: 1.3 }); imat.uniforms.uColor.value = new THREE.Color(acc[0] * 0.6 + 0.4, acc[1] * 0.6 + 0.4, 1);
  g.add(new THREE.Points(ig, imat)); S.memInner = imat;
  const core = glow(acc, 12, 0.4, 3); g.add(core); S.memCore = core;
  const core2 = glow([1, 1, 1], 2.4, 0.7, 6); g.add(core2);
  // stones orbiting the memory
  S.memStones = [];
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(S.rockGeos[i % S.rockGeos.length], S.rockMat);
    m.userData.a = i / 6 * Math.PI * 2; m.userData.r = rr(9, 11); m.userData.y = (i % 2 ? 1 : -1) * rr(4, 6); m.scale.setScalar(rr(1, 1.7));
    g.add(m); S.memStones.push(m);
  }
  chapterAnchors[4] = [new THREE.Vector3(-4.2, 3.8, z0 + 2), new THREE.Vector3(5.9, 0.8, z0 + 1), new THREE.Vector3(-6.4, 0.2, z0 + 1), new THREE.Vector3(4.2, -3.9, z0 + 2)];
  animators.push((t, dt, P, spd) => {
    if (!g.visible) return;
    const loc = smooth(3.85, 4.6, P);
    g.rotation.y += dt * (0.06 + spd * 0.8);
    g.rotation.x = Math.sin(t * 0.1) * 0.15;
    S.memMat.uniforms.uReveal.value = 0.15 + loc * 0.85;
    S.memLines.material.opacity = 0.05 + loc * 0.2;
    S.memArcs.material.opacity = smooth(4.3, 4.7, P) * (0.25 + 0.25 * Math.sin(t * 1.7));
    S.memCore.material.uniforms.uI.value = 0.35 + Math.sin(t * 1.4) * 0.08 + loc * 0.15;
    S.memStones.forEach((m) => { const u = m.userData; const a = u.a - t * 0.05; m.position.set(Math.cos(a) * u.r, u.y, Math.sin(a) * u.r); m.rotation.x += dt * 0.2; m.rotation.y += dt * 0.15; });
  });
}

function buildGuide() {
  const acc = GRADES[5].acc;
  const z0 = CENTERS[5];
  const g = new THREE.Group(); g.position.z = z0; scene.add(g); S.guide = g;
  S.rose = new THREE.Group(); g.add(S.rose);
  [[3.2, 0.5], [6.2, 0.7], [9.0, 1.0], [9.35, 0.4], [13.0, 0.25]].forEach(([r, o]) => S.rose.add(circleLine(r, 240, acc, 1.6, o)));
  S.roseTicks = ticks(9.0, 9.4, 120, acc, 1.8, 10, 9.9); S.rose.add(S.roseTicks);
  S.rose.add(ticks(6.2, 6.4, 36, acc, 1.2));
  ['N', 'E', 'S', 'W'].forEach((L, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: labelTexture(L, 120, '#f1f0ea', MONO, 500), transparent: true, depthWrite: false, fog: false }));
    const a = Math.PI / 2 - i * Math.PI / 2; m.position.set(Math.cos(a) * 11, Math.sin(a) * 11, 0); S.rose.add(m);
  });
  // needle
  const s = new THREE.Shape();
  s.moveTo(0, 6); s.lineTo(0.62, 0.62); s.lineTo(3.0, 0); s.lineTo(0.62, -0.62); s.lineTo(0, -6); s.lineTo(-0.62, -0.62); s.lineTo(-3.0, 0); s.lineTo(-0.62, 0.62); s.closePath();
  const ng = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 2, curveSegments: 1 });
  ng.translate(0, 0, -0.08);
  S.needle = new THREE.Group(); g.add(S.needle);
  S.needle.add(new THREE.Mesh(ng, new THREE.MeshStandardMaterial({ color: 0x121410, roughness: 0.3, metalness: 0.85 })));
  S.needle.add(new THREE.LineSegments(new THREE.EdgesGeometry(ng, 25), new THREE.LineBasicMaterial({ color: hdr(acc, 1.6), toneMapped: false })));
  const tip = new THREE.Shape(); tip.moveTo(0, 6); tip.lineTo(0.62, 0.62); tip.lineTo(-0.62, 0.62); tip.closePath();
  const tipM = new THREE.Mesh(new THREE.ShapeGeometry(tip), new THREE.MeshBasicMaterial({ color: hdr(acc, 3.2), toneMapped: false, side: THREE.DoubleSide }));
  tipM.position.z = 0.2; S.needle.add(tipM);
  const hub = new THREE.Mesh(new THREE.CircleGeometry(0.32, 32), new THREE.MeshBasicMaterial({ color: hdr([1, 1, 1], 4), toneMapped: false })); hub.position.z = 0.24; S.needle.add(hub);
  const core = glow(acc, 16, 0.3, 3); core.position.z = -1; g.add(core);
  // waypoint + dotted path
  const way = new THREE.Vector3(7.6, 5.0, 0.5);
  const path = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0.3), new THREE.Vector3(1.5, 6.0, 0.4), way);
  const NP = 70, pp = new Float32Array(NP * 3), ps = new Float32Array(NP);
  for (let i = 0; i < NP; i++) { const v = path.getPoint(i / (NP - 1)); pp.set([v.x, v.y, v.z], i * 3); ps[i] = i / (NP - 1); }
  const pathG = new THREE.BufferGeometry(); pathG.setAttribute('position', new THREE.BufferAttribute(pp, 3)); pathG.setAttribute('aSeed', new THREE.BufferAttribute(ps, 1));
  S.pathMat = new THREE.ShaderMaterial({
    uniforms: { uReveal: { value: 0 }, uPR: { value: pixelRatio }, uColor: { value: new THREE.Color(...acc) }, uTime: { value: 0 } },
    vertexShader: `attribute float aSeed; uniform float uReveal; uniform float uPR; uniform float uTime; varying float vA;
void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
  gl_PointSize = uPR * 70.0 / -mv.z; vA = step(aSeed, uReveal) * (0.6 + 0.4 * sin(aSeed * 40.0 - uTime * 4.0)); }`,
    fragmentShader: 'uniform vec3 uColor; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.2, d); gl_FragColor = vec4(uColor * 3.0 * a * vA, 1.0); }',
    blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
  });
  g.add(new THREE.Points(pathG, S.pathMat));
  S.way = new THREE.Group(); S.way.position.copy(way); g.add(S.way);
  S.wayGlow = glow(acc, 5, 0, 5); S.way.add(S.wayGlow);
  S.wayRing = circleLine(0.7, 64, acc, 3, 1); S.way.add(S.wayRing);
  // echo of the opening ring
  S.guideStones = [];
  _seed = 6060;
  for (let i = 0; i < 10; i++) {
    const m = new THREE.Mesh(S.rockGeos[i % S.rockGeos.length], S.rockMat);
    m.userData.a = i / 10 * Math.PI * 2 + rr(-0.1, 0.1); m.userData.r = rr(15, 18); m.userData.z = rr(-4, 1); m.userData.ph = rr(0, 6);
    m.scale.setScalar(rr(1.4, 2.4)); m.rotation.set(rr(0, 6), rr(0, 6), rr(0, 6));
    g.add(m); S.guideStones.push(m);
  }
  chapterAnchors[5] = [new THREE.Vector3(way.x + 0.8, way.y, z0 + way.z), new THREE.Vector3(-9.4, 3.2, z0), new THREE.Vector3(8.6, -5.0, z0), new THREE.Vector3(-10.6, -1.2, z0)];
  animators.push((t, dt, P) => {
    if (!g.visible) return;
    const k = smooth(4.95, 5.7, P);
    S.rose.rotation.z = (1 - k) * -1.6 + t * 0.01;
    S.roseTicks.rotation.z = -t * 0.05;
    const heading = Math.atan2(way.x, way.y);
    const swing = (1 - k) * Math.sin(t * 2.2) * 1.6 + (1 - k) * 2.4;
    S.needle.rotation.z = -(heading + swing * 0.5) + Math.sin(t * 1.3) * 0.025 * k - (S.kick || 0);
    S.pathMat.uniforms.uReveal.value = smooth(5.3, 5.85, P) * 1.01;
    S.pathMat.uniforms.uTime.value = t;
    const wk = smooth(5.75, 5.95, P);
    S.wayGlow.material.uniforms.uI.value = wk * (1.1 + Math.sin(t * 3) * 0.3);
    S.wayRing.scale.setScalar(1 + ((t * 0.8) % 1) * 1.8); S.wayRing.material.opacity = wk * (1 - ((t * 0.8) % 1));
    S.guideStones.forEach((m) => { const u = m.userData; const a = u.a + t * 0.02; m.position.set(Math.cos(a) * u.r, Math.sin(a) * u.r + Math.sin(t * 0.5 + u.ph) * 0.2, u.z); m.rotation.x += dt * 0.12; m.rotation.y += dt * 0.1; });
  });
}

/* =====================================================================
   CAMERA PATH
   ===================================================================== */
const camCurve = new THREE.CatmullRomCurve3(KEYS.map((k) => new THREE.Vector3(...k[1])), false, 'centripetal');
const tgtCurve = new THREE.CatmullRomCurve3(KEYS.map((k) => new THREE.Vector3(...k[2])), false, 'centripetal');
const _cp = new THREE.Vector3(), _ct = new THREE.Vector3();
function cameraAt(P, outPos, outTgt) {
  P = clamp(P, 0, P_MAX);
  let i = 0;
  while (i < KEYS.length - 2 && P > KEYS[i + 1][0]) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  let s = clamp((P - a[0]) / (b[0] - a[0]));
  const travel = i % 2 === 1 || i === KEYS.length - 2; // chapter-to-chapter flights
  if (travel) s = easeIO(s);
  const u = (i + s) / (KEYS.length - 1);
  camCurve.getPoint(u, outPos);
  tgtCurve.getPoint(u, outTgt);
  return lerp(a[3], b[3], s);
}

/* =====================================================================
   GRADE BLENDING
   ===================================================================== */
const gradeNow = JSON.parse(JSON.stringify(GRADES[0]));
function gradeAt(P) {
  const q = clamp(P - 0.1, 0, GRADES.length - 1.0001);
  const i = Math.floor(q), f = q - i;
  const t = smooth(0.75, 1.0, f);
  const A = GRADES[i], B = GRADES[Math.min(i + 1, GRADES.length - 1)];
  const out = {};
  for (const k in A) out[k] = Array.isArray(A[k]) ? A[k].map((v, j) => lerp(v, B[k][j], t)) : lerp(A[k], B[k], t);
  return out;
}

/* =====================================================================
   SOUND — generative score + scroll-reactive effects (Web Audio)
   ===================================================================== */
const CHORDS = [
  { v: [57, 60, 64, 71], r: 45 }, // Am9
  { v: [53, 57, 60, 64], r: 41 }, // Fmaj7
  { v: [55, 60, 62, 67], r: 48 }, // Cadd9
  { v: [52, 55, 59, 62], r: 40 }, // Em7
  { v: [50, 53, 57, 64], r: 38 }, // Dm9
  { v: [53, 59, 64, 69], r: 41 }, // Fmaj7#11
  { v: [57, 60, 64, 69], r: 45 }, // Am
];
const SCALE = [69, 71, 72, 74, 76, 79, 81, 83, 84, 88];

class Sound {
  constructor() { this.ctx = null; this.on = false; this.chord = -1; this.nextSpark = 0; this.wantOn = false; }
  init() {
    if (this.ctx) return;
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    const ctx = (this.ctx = new C());
    this.master = ctx.createGain(); this.master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.3;
    this.master.connect(comp).connect(ctx.destination);
    this.verb = ctx.createConvolver(); this.verb.buffer = this.impulse(5.5, 2.4);
    const vg = ctx.createGain(); vg.gain.value = 0.7; this.verb.connect(vg).connect(this.master);
    this.send = ctx.createGain(); this.send.gain.value = 1; this.send.connect(this.verb);

    // pad
    this.padF = ctx.createBiquadFilter(); this.padF.type = 'lowpass'; this.padF.frequency.value = 520; this.padF.Q.value = 0.8;
    this.padG = ctx.createGain(); this.padG.gain.value = 0.11;
    this.padF.connect(this.padG); this.padG.connect(this.master); this.padG.connect(this.send);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.06; const lg = ctx.createGain(); lg.gain.value = 160; lfo.connect(lg).connect(this.padF.frequency); lfo.start();
    this.voices = [];
    for (let i = 0; i < 4; i++) {
      const g = ctx.createGain(); g.gain.value = 0.22; g.connect(this.padF);
      const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      const oscs = [];
      [['sawtooth', -7], ['sawtooth', 7], ['triangle', 0]].forEach(([type, det]) => {
        const o = ctx.createOscillator(); o.type = type; o.detune.value = det + (i - 1.5) * 2; o.frequency.value = midi(CHORDS[0].v[i]);
        if (pan) { pan.pan.value = (i - 1.5) * 0.35; o.connect(pan); } else o.connect(g);
        o.start(); oscs.push(o);
      });
      if (pan) pan.connect(g);
      this.voices.push(oscs);
    }
    // sub drone
    this.sub = ctx.createOscillator(); this.sub.type = 'sine'; this.sub.frequency.value = midi(CHORDS[0].r);
    this.subG = ctx.createGain(); this.subG.gain.value = 0.09; this.sub.connect(this.subG).connect(this.master); this.sub.start();
    // slow pulse: a soft heartbeat on the sub
    this.pulseG = ctx.createGain(); this.pulseG.gain.value = 0.0;
    const pOsc = ctx.createOscillator(); pOsc.type = 'sine'; pOsc.frequency.value = midi(CHORDS[0].r + 12); pOsc.connect(this.pulseG).connect(this.master); pOsc.start(); this.pOsc = pOsc;
    // wind / air, opened by scroll speed
    const nb = ctx.createBuffer(2, ctx.sampleRate * 3, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = nb.getChannelData(c); let last = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5 + w * 0.08; } }
    this.noiseBuf = nb;
    const ns = ctx.createBufferSource(); ns.buffer = nb; ns.loop = true;
    this.windF = ctx.createBiquadFilter(); this.windF.type = 'bandpass'; this.windF.frequency.value = 400; this.windF.Q.value = 0.7;
    this.windG = ctx.createGain(); this.windG.gain.value = 0.02;
    ns.connect(this.windF).connect(this.windG); this.windG.connect(this.master); this.windG.connect(this.send); ns.start();
    this.setChord(0, true);
  }
  impulse(sec, decay) {
    const ctx = this.ctx, len = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
    return b;
  }
  setOn(on) {
    this.wantOn = on;
    if (on) this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (on) {
      this.ctx.resume();
      this.master.gain.cancelScheduledValues(now); this.master.gain.setValueAtTime(this.master.gain.value, now); this.master.gain.linearRampToValueAtTime(0.85, now + 2.0);
    } else {
      this.master.gain.cancelScheduledValues(now); this.master.gain.setValueAtTime(this.master.gain.value, now); this.master.gain.linearRampToValueAtTime(0, now + 0.6);
      clearTimeout(this._sus); this._sus = setTimeout(() => { if (!this.wantOn) this.ctx.suspend(); }, 800);
    }
    this.on = on;
  }
  setChord(i, instant = false) {
    if (!this.ctx || i === this.chord) return;
    this.chord = i;
    const now = this.ctx.currentTime, c = CHORDS[i], tc = instant ? 0.01 : 0.9;
    this.voices.forEach((oscs, k) => oscs.forEach((o) => o.frequency.setTargetAtTime(midi(c.v[k]), now, tc)));
    this.sub.frequency.setTargetAtTime(midi(c.r), now, tc);
    this.pOsc.frequency.setTargetAtTime(midi(c.r + 12), now, tc);
  }
  bell(m, when = 0, gain = 0.05, pan = 0, dur = 3) {
    if (!this.on) return;
    const ctx = this.ctx, t = ctx.currentTime + when, f = midi(m);
    const car = ctx.createOscillator(); car.frequency.value = f;
    const mod = ctx.createOscillator(); mod.frequency.value = f * 3.5;
    const mg = ctx.createGain(); mg.gain.setValueAtTime(f * 1.8, t); mg.gain.exponentialRampToValueAtTime(f * 0.05, t + dur * 0.6);
    mod.connect(mg).connect(car.frequency);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let out = g;
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); out = p; }
    car.connect(g); out.connect(this.master); out.connect(this.send);
    car.start(t); mod.start(t); car.stop(t + dur + 0.1); mod.stop(t + dur + 0.1);
  }
  boom(gain = 0.35) {
    if (!this.on) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(36, t + 1.1);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + 1.7);
  }
  whoosh(gain = 0.12, dur = 1.2, up = true) {
    if (!this.on) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.4;
    f.frequency.setValueAtTime(up ? 300 : 3000, t); f.frequency.exponentialRampToValueAtTime(up ? 3200 : 260, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.55); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g); g.connect(this.master); g.connect(this.send); s.start(t, Math.random() * 2); s.stop(t + dur + 0.05);
  }
  tick(freq = 2200, gain = 0.025) {
    if (!this.on) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(freq * 0.5, t + 0.05);
    const g = ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.08);
  }
  chapter(i) {
    if (!this.on) return;
    const c = CHORDS[Math.min(i, CHORDS.length - 1)];
    [c.v[0] + 12, c.v[1] + 12, c.v[2] + 12, c.v[3] + 12].forEach((m, k) => this.bell(m, k * 0.11, 0.035, (k - 1.5) * 0.4, 3.5));
    this.boom(0.22);
  }
  update(dt, P, speed, t) {
    if (!this.ctx || !this.on) return;
    const now = this.ctx.currentTime;
    const seg = clamp(Math.floor(P + 0.15), 0, CHORDS.length - 1);
    this.setChord(seg);
    const sp = clamp(speed, 0, 1.5);
    this.padF.frequency.setTargetAtTime(480 + sp * 2400 + (seg === 3 ? 400 : 0), now, 0.25);
    this.padG.gain.setTargetAtTime(0.1 + sp * 0.05, now, 0.3);
    this.windG.gain.setTargetAtTime(0.018 + sp * 0.22, now, 0.15);
    this.windF.frequency.setTargetAtTime(320 + sp * 2200, now, 0.2);
    // slow heartbeat swell
    const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI * 0.9)), 18);
    this.pulseG.gain.setTargetAtTime(beat * 0.05, now, 0.03);
    // sparkle notes, more frequent while moving
    if (t > this.nextSpark) {
      const m = SCALE[Math.floor(Math.random() * SCALE.length)] - (Math.random() < 0.3 ? 12 : 0);
      this.bell(m, 0, 0.012 + sp * 0.02, Math.random() * 1.6 - 0.8, 2.6);
      this.nextSpark = t + lerp(2.4, 0.25, clamp(sp)) * (0.6 + Math.random() * 0.8);
    }
  }
}
const sound = new Sound();

/* =====================================================================
   UI
   ===================================================================== */
const ui = {
  intro: $('#intro'), introTitle: $('#intro-title'), chapter: $('#chapter'), chNum: $('#ch-num'), chTitle: $('#ch-title'), chLine: $('#ch-line'), chStats: $('#ch-stats'),
  count: $('#count-now'), countTotal: $('#count-total'), indexList: $('#index-list'), railFill: $('#rail-fill'), railHead: $('#rail-head'), railLabel: $('#rail-label'), rail: $('#rail'),
  cue: $('#cue'), tags: $('#tags'), finale: $('#finale'), finKick: $('#fin-kick'), finTitle: $('#fin-title'), soundBtn: $('#sound-btn'), soundState: $('#sound-state'),
  loader: $('#loader'), ldFill: $('#ld-fill'), ldP: $('#ld-p'), cursor: $('#cursor'),
};

function splitText(el, text, baseDelay = 0) {
  el.innerHTML = '';
  el.classList.add('split');
  el.style.setProperty('--d', baseDelay + 'ms');
  el.setAttribute('aria-label', text.replace(/<[^>]+>/g, ''));
  let i = 0;
  // supports one level of <em>
  const parts = text.split(/(<em>.*?<\/em>)/g).filter(Boolean);
  parts.forEach((part) => {
    const em = part.startsWith('<em>');
    const raw = em ? part.slice(4, -5) : part;
    const host = em ? document.createElement('em') : el;
    if (em) el.appendChild(host);
    raw.split(/(\s+)/).forEach((word) => {
      if (!word) return;
      if (/^\s+$/.test(word)) { host.appendChild(document.createTextNode(' ')); return; }
      const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
      for (const ch of word) { const c = document.createElement('span'); c.className = 'c'; c.textContent = ch; c.style.setProperty('--i', i++); w.appendChild(c); }
      host.appendChild(w);
    });
  });
}

function buildUI() {
  ui.countTotal.textContent = pad2(NCH);
  splitText(ui.introTitle, CONTENT.intro, 300);
  ui.finKick.textContent = CONTENT.finale.kicker;
  splitText(ui.finTitle, CONTENT.finale.title, 100);
  CONTENT.chapters.forEach((c, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<button data-jump="${i + 1}"><span class="n">${pad2(i + 1)}</span><span>${c.short}</span></button>`;
    ui.indexList.appendChild(li);
  });
  // rail ticks
  for (let i = 0; i <= NCH + 1; i++) {
    const t = document.createElement('i'); t.className = 'rail-tick'; t.style.top = (railPos(i) * 100) + '%'; ui.rail.appendChild(t);
  }
  // floating tags (4 reusable)
  ui.tagEls = [];
  for (let i = 0; i < 4; i++) {
    const d = document.createElement('div'); d.className = 'tag l';
    d.innerHTML = '<span class="pill"></span><span class="ln"></span><span class="dt"></span>';
    ui.tags.appendChild(d); ui.tagEls.push(d);
  }
  document.addEventListener('click', (e) => {
    const j = e.target.closest('[data-jump]');
    if (!j) return;
    e.preventDefault();
    jumpTo(+j.dataset.jump);
  });
  ui.soundBtn.addEventListener('click', () => setSound(!sound.on));
}
const railPos = (p) => clamp(p / 6);

let shownCount = 0;
function setCount(n) {
  if (n === shownCount) return;
  const dir = n > shownCount ? 1 : -1;
  shownCount = n;
  const old = ui.count.querySelector('b:not(.out)');
  const nb = document.createElement('b'); nb.textContent = pad2(n); nb.className = 'in';
  nb.style.transform = `translateY(${dir * 110}%)`;
  ui.count.appendChild(nb);
  if (old) { old.classList.add('out'); old.style.transform = `translateY(${-dir * 110}%)`; setTimeout(() => old.remove(), 750); }
  requestAnimationFrame(() => requestAnimationFrame(() => { nb.classList.remove('in'); nb.style.transform = ''; }));
}

let curChapter = -1, swapTimer = 0;
function setChapter(i) {
  if (i === curChapter) return;
  const prev = curChapter;
  curChapter = i;
  clearTimeout(swapTimer);
  ui.chapter.classList.remove('on');
  ui.tagEls.forEach((t) => t.classList.remove('on'));
  [...ui.indexList.children].forEach((li, k) => li.classList.toggle('on', k === i - 1));
  if (i >= 1) {
    const c = CONTENT.chapters[i - 1];
    swapTimer = setTimeout(() => {
      ui.chNum.textContent = pad2(i);
      splitText(ui.chTitle, c.title, 120);
      ui.chLine.textContent = c.line;
      ui.chStats.innerHTML = c.stats.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
      ui.tagEls.forEach((t, k) => { t.querySelector('.pill').textContent = c.tags[k] || ''; });
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (curChapter !== i) return;
        ui.chapter.classList.add('on');
        ui.tagEls.forEach((t, k) => setTimeout(() => { if (curChapter === i) t.classList.add('on'); }, 500 + k * 140));
      }));
    }, prev >= 1 ? 420 : 60);
    sound.chapter(i);
  }
}

/* cursor */
const cur = { x: innerWidth / 2, y: innerHeight / 2, rx: innerWidth / 2, ry: innerHeight / 2 };
const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
if (!isTouch) document.documentElement.classList.add('fine');
addEventListener('pointermove', (e) => {
  cur.x = e.clientX; cur.y = e.clientY;
  mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = -((e.clientY / innerHeight) * 2 - 1);
});
addEventListener('pointerdown', () => ui.cursor.classList.add('down'));
addEventListener('pointerup', () => ui.cursor.classList.remove('down'));
let lastHover = null;
document.addEventListener('pointerover', (e) => {
  const h = e.target.closest('a,button');
  ui.cursor.classList.toggle('hover', !!h);
  if (h && h !== lastHover) sound.tick(2600, 0.018);
  lastHover = h;
});
const cDot = $('.c-dot'), cRing = $('.c-ring');

/* =====================================================================
   SCROLL
   ===================================================================== */
const scrollEl = $('#scroll');
let segH = 1;
function layoutScroll() {
  if (!scrollEl) return;
  segH = innerHeight * 3;
  scrollEl.style.height = (P_MAX * segH + innerHeight) + 'px';
}
let jumpAnim = null;
function jumpTo(i) {
  const P = i === 0 ? 0 : i >= NCH + 1 ? P_MAX : i + 0.5;
  const from = scrollY, to = P * segH, dist = Math.abs(to - from);
  if (dist < 2) return;
  const dur = clamp(dist / (segH * 2.2), 0.8, 2.6) * 1000;
  const t0 = performance.now();
  jumpAnim = { from, to, t0, dur };
  sound.whoosh(0.14, dur / 1000 * 0.9, to > from);
}
['wheel', 'touchstart', 'keydown'].forEach((ev) => addEventListener(ev, () => { jumpAnim = null; }, { passive: true }));

/* =====================================================================
   STATE + LOOP
   ===================================================================== */
const state = { P: 0, Ps: 0, prevPs: 0, speed: 0, blur: 0, entered: false, enterT: 0, flash: 0, t: 0, exit: null, exitK: 0 };
const LC = { x: -8.5, dolly: 0, dollyT: 0, kickT: 0 };
S.kick = 0;
S.ignite = 0;
const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3(), prevCam = new THREE.Vector3(0, 0, 17), v3 = new THREE.Vector3();
let lastT = performance.now(), fpsAcc = 0, fpsN = 0, adapted = false;
let lastGateZ = 99;

function frame(now) {
  requestAnimationFrame(frame);
  let dt = (now - lastT) / 1000; lastT = now;
  if (!S.ready) return;
  if (dt > 0.1) dt = 0.1;
  state.t += dt;
  const t = state.t;

  // adaptive resolution
  if (state.entered && !adapted) {
    fpsAcc += dt; fpsN++;
    if (fpsAcc > 2.5) {
      const fps = fpsN / fpsAcc;
      if (fps < 38 && pixelRatio > 0.75) { pixelRatio = Math.max(0.75, pixelRatio * (fps < 24 ? 0.6 : 0.8)); resize(); }
      adapted = true;
    }
  }

  let P, pSpeed = 0;
  if (LOGIN) {
    P = state.Ps = 5.95;
  } else {
    if (jumpAnim) {
      const k = clamp((now - jumpAnim.t0) / jumpAnim.dur);
      window.scrollTo(0, lerp(jumpAnim.from, jumpAnim.to, k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2));
      if (k >= 1) jumpAnim = null;
    }
    state.P = clamp(scrollY / segH, 0, P_MAX);
    state.prevPs = state.Ps;
    state.Ps = damp(state.Ps, state.P, reduceMotion ? 20 : 3.6, dt);
    P = state.Ps;
    pSpeed = Math.abs(state.Ps - state.prevPs) / Math.max(dt, 1e-3);
  }

  // enter animation
  if (state.entered) state.enterT = Math.min(1, state.enterT + dt / 3.2);
  const eT = easeOut(state.enterT);
  S.ignite = smooth(0.15, 0.75, state.enterT);

  // camera
  let fov;
  if (LOGIN) {
    const narrow = W < 860;
    LC.x = damp(LC.x, narrow ? 0 : -9.5, 3, dt);
    LC.dolly = damp(LC.dolly, LC.dollyT, 2.2, dt);
    S.kick = damp(S.kick, LC.kickT, 2.6, dt);
    camPos.set(LC.x, narrow ? -3.2 : 0.4, (narrow ? -444 : -439) + LC.dolly);
    camTgt.set(LC.x * 0.82, narrow ? -2.6 : 0, -470);
    fov = 40;
  } else fov = cameraAt(P, camPos, camTgt);
  camPos.z += (1 - eT) * 34;
  camPos.y += (1 - eT) * 2;
  // leaving: fly forward through the scene, the same flight as between chapters
  if (state.exit) {
    const k = clamp((now - state.exit.t0) / state.exit.dur);
    state.exitK = k;
    const fwd = v3.copy(camTgt).sub(camPos).normalize();
    const push = Math.pow(k, 2.2) * 95;
    camPos.addScaledVector(fwd, push); camTgt.addScaledVector(fwd, push);
    if (k >= 1 && !state.exit.done) { state.exit.done = true; finishExit(); }
  }
  mouse.sx = damp(mouse.sx, mouse.x, 2.5, dt); mouse.sy = damp(mouse.sy, mouse.y, 2.5, dt);
  camera.position.copy(camPos);
  camera.position.x += mouse.sx * 0.55 + Math.sin(t * 0.31) * 0.08;
  camera.position.y += mouse.sy * 0.35 + Math.cos(t * 0.27) * 0.08;
  camera.lookAt(camTgt.x + mouse.sx * 0.25, camTgt.y + mouse.sy * 0.15, camTgt.z);
  const tunnel = smooth(2.95, 3.2, P) * (1 - smooth(3.85, 4.05, P));
  camera.rotateZ(Math.sin(t * 0.4) * 0.012 + tunnel * (P - 3) * 0.9 - mouse.sx * 0.02);
  const asp = W / Math.max(H, 1), widen = clamp(0.8 / asp, 1, 1.9);
  const fovEff = widen > 1 ? THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * widen)) : fov;
  if (Math.abs(camera.fov - fovEff) > 0.01) { camera.fov = fovEff; camera.updateProjectionMatrix(); }
  const camSpeed = camera.position.distanceTo(prevCam) / Math.max(dt, 1e-3);
  prevCam.copy(camera.position);
  state.speed = damp(state.speed, clamp(camSpeed / 70, 0, 1.6), 6, dt);
  state.blur = damp(state.blur, reduceMotion ? 0 : clamp(camSpeed / 55, 0, 1.4), 5, dt);

  // gates: tick as we pass each one
  if (S.gates) {
    for (const g of S.gates) {
      const z = g.userData.z;
      if ((lastGateZ > z && camera.position.z <= z) || (lastGateZ < z && camera.position.z >= z)) { sound.tick(1300, 0.05); sound.whoosh(0.05, 0.5, true); state.flash = 0.06; }
    }
    lastGateZ = camera.position.z;
  }
  state.flash = damp(state.flash, 0, 6, dt);

  // visibility culling per chapter group
  const cz = camera.position.z;
  if (S.intro) S.intro.visible = cz > -60;
  if (S.find) S.find.visible = cz < -8 && cz > -140;
  if (S.teach) S.teach.visible = cz < -40 && cz > -230;
  if (S.check) S.check.visible = cz < -150 && cz > -360;
  if (S.mem) S.mem.visible = cz < -250 && cz > -440;
  if (S.guide) S.guide.visible = cz < -330;
  S.stars.position.copy(camera.position);

  // grade
  const gr = gradeAt(P);
  for (const k in gr) gradeNow[k] = Array.isArray(gr[k]) ? gradeNow[k].map((v, j) => damp(v, gr[k][j], 4, dt)) : damp(gradeNow[k], gr[k], 4, dt);
  const G = gradeNow;
  scene.fog.color.setRGB(G.fog[0], G.fog[1], G.fog[2]);
  renderer.setClearColor(scene.fog.color);
  scene.fog.density = 0.013 + tunnel * 0.004;
  const cu = compMat.uniforms;
  cu.uTime.value = t; cu.uBlur.value = state.blur; cu.uCA.value = G.ca * (1 + state.speed * 1.5); cu.uBloom.value = G.bloom * 0.26; cu.uStreak.value = G.streak * 0.42;
  cu.uExp.value = G.exp; cu.uGrain.value = G.grain; cu.uVig.value = G.vig; cu.uSat.value = G.sat; cu.uCon.value = G.con;
  cu.uTint.value.set(...G.tint); cu.uLift.value.set(...G.lift); cu.uAcc.value.set(...G.acc);
  cu.uFade.value = (state.entered ? smooth(0, 0.35, state.enterT) : 0) * (1 - smooth(0.55, 1, state.exitK));
  cu.uFlash.value = state.flash + Math.sin(Math.PI * state.exitK) * 0.12;
  S.dustMat.uniforms.uColor.value.setRGB(...G.dust);
  S.dustMat.uniforms.uTime.value = t; S.starMat.uniforms.uTime.value = t;
  if (S.memMat) S.memMat.uniforms.uTime.value = t;
  if (S.memInner) S.memInner.uniforms.uTime.value = t;
  document.documentElement.style.setProperty('--acc', `rgb(${G.acc.map((v) => Math.round(clamp(v) * 255)).join(',')})`);

  for (const a of animators) a(t, dt, P, state.speed);
  for (const b of billboards) b.quaternion.copy(camera.quaternion);

  if (!LOGIN) updateUI(P, dt);
  sound.update(dt, P, state.speed + pSpeed * 0.4, t);

  renderPost();

  // cursor
  cur.rx = damp(cur.rx, cur.x, 14, dt); cur.ry = damp(cur.ry, cur.y, 14, dt);
  cDot.style.transform = `translate(${cur.x}px,${cur.y}px)`;
  cRing.style.transform = `translate(${cur.rx}px,${cur.ry}px)`;
}

const proj = new THREE.Vector3();
function updateUI(P, dt) {
  if (!state.entered) return;
  const i = Math.floor(P + 1e-4), f = P - i;
  const introOn = P < 0.3;
  ui.intro.classList.toggle('on', introOn);
  ui.introTitle.classList.toggle('on', introOn);
  const chOn = i >= 1 && i <= NCH && f > 0.13 && f < 0.9;
  setChapter(chOn ? i : -1);
  const fin = P > 6.08;
  ui.finale.classList.toggle('on', fin);
  ui.finTitle.classList.toggle('on', fin);
  document.documentElement.classList.toggle('at-end', fin);
  ui.cue.classList.toggle('off', P > 0.04);
  setCount(clamp(i, 0, NCH));
  if (!chOn) [...ui.indexList.children].forEach((li, k) => li.classList.toggle('on', k === clamp(i, 1, NCH) - 1 && i >= 1 && i <= NCH));
  const rp = railPos(P);
  ui.railFill.style.transform = `scaleY(${rp})`;
  ui.railHead.style.top = (rp * 100) + '%';
  ui.railHead.style.opacity = i >= 1 && i <= NCH ? 1 : 0;
  const ci = clamp(i, 1, NCH);
  const lbl = `${pad2(ci)} ${CONTENT.chapters[ci - 1].short}`;
  if (ui.railLabel.textContent !== lbl) ui.railLabel.textContent = lbl;

  // tags follow their 3D anchors
  const anchors = chapterAnchors[curChapter] || [];
  const rr0 = ui.railHead.style.opacity !== '0' ? ui.railHead.getBoundingClientRect() : null;
  ui.tagEls.forEach((el, k) => {
    const a = anchors[k];
    if (!a || curChapter < 1) return;
    let ax = a.x, ay = a.y, az = a.z;
    proj.set(ax, ay, az).project(camera);
    const behind = proj.z > 1;
    const x = (proj.x * 0.5 + 0.5) * W, y = (-proj.y * 0.5 + 0.5) * H;
    const left = x < W / 2;
    if (el._side !== left) { el._side = left; el.classList.toggle('l', left); el.classList.toggle('r', !left); }
    const w = el.offsetWidth || 160;
    const tx = left ? x - w : x;
    el.style.transform = `translate3d(${tx.toFixed(1)}px,${(y - 15).toFixed(1)}px,0)`;
    const x0 = tx, x1 = tx + w, y0 = y - 18, y1 = y + 18;
    const hit = (ax, ay, bx, by) => x1 > ax && x0 < bx && y1 > ay && y0 < by;
    const blocked = hit(0, H - 390, W * 0.62, H) || hit(W - 360, 60, W, 260) || hit(W - 420, H - 100, W, H) || (rr0 && hit(rr0.left - 10, rr0.top - 6, rr0.right + 10, rr0.bottom + 6)) || x0 < 12 || x1 > W - 12 || y0 < 70 || y1 > H - 20;
    el.style.visibility = behind ? 'hidden' : 'visible';
    el.style.opacity = blocked ? '0' : '';
  });
}

/* sound toggle */
function setSound(on) {
  sound.setOn(on);
  ui.soundBtn.classList.toggle('on', on);
  ui.soundBtn.setAttribute('aria-pressed', on);
  ui.soundState.textContent = on ? 'on' : 'off';
  try { localStorage.setItem('sc-sound', on ? '1' : '0'); } catch (e) {}
}
document.addEventListener('visibilitychange', () => {
  if (!sound.ctx) return;
  if (document.hidden) sound.ctx.suspend(); else if (sound.on) sound.ctx.resume();
});

/* =====================================================================
   BOOT
   ===================================================================== */
let returning = false;
try { returning = !LOGIN && sessionStorage.getItem('sc-return') === '1'; sessionStorage.removeItem('sc-return'); } catch (e) {}
const soundPref = () => { try { return localStorage.getItem('sc-sound') === '1'; } catch (e) { return false; } };

async function boot() {
  history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  if (LOGIN) buildLoginUI(); else buildUI();
  resize();
  addEventListener('resize', resize);
  requestAnimationFrame(frame);

  let shown = 0, target = 0;
  const t0 = performance.now();
  const tickLoader = () => {
    shown = lerp(shown, target, 0.12);
    if (target >= 100 && shown > 99.4) shown = 100;
    ui.ldFill.style.transform = `scaleX(${shown / 100})`;
    ui.ldP.textContent = String(Math.round(shown)).padStart(3, '0');
    if (shown < 100) requestAnimationFrame(tickLoader);
  };
  requestAnimationFrame(tickLoader);
  const step = async (fn, pct) => { fn(); target = pct; await nextFrame(); await nextFrame(); };

  await Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), wait(1500)]);
  target = 8; await nextFrame();
  const builders = LOGIN
    ? [[buildCommon, 55], [buildGuide, 94]]
    : [[buildCommon, 30], [buildIntro, 42], [buildFind, 56], [buildTeach, 68], [buildCheck, 78], [buildRemember, 88], [buildGuide, 94]];
  for (const [fn, pct] of builders) await step(fn, pct);
  S.ready = true;
  try { renderer.compile(scene, camera); } catch (e) {}
  target = 100;
  const minT = (LOGIN || returning ? 0 : 1600) - (performance.now() - t0);
  if (minT > 0) await wait(minT);
  if (!(LOGIN || returning)) while (shown < 100) await nextFrame();
  await wait(LOGIN || returning ? 0 : 250);
  if (LOGIN || returning) { enter(soundPref(), returning); return; }
  ui.loader.classList.add('ready');

  ui.loader.querySelectorAll('[data-enter]').forEach((b) => b.addEventListener('click', () => enter(b.dataset.enter === 'sound')));
}

function enter(withSound, atEnd = false) {
  if (state.entered) return;
  state.entered = true;
  ui.loader.classList.add('gone');
  document.documentElement.classList.remove('gate');
  document.documentElement.classList.add('entered');
  if (withSound) { setSound(true); setTimeout(() => { sound.boom(0.3); sound.whoosh(0.12, 2.4, true); }, 120); }
  if (atEnd) { window.scrollTo(0, P_MAX * segH); state.P = state.Ps = state.prevPs = P_MAX; }
  else window.scrollTo(0, 0);
  if (LOGIN) { document.querySelector('.auth')?.classList.add('on'); $('#auth-title')?.classList.add('on'); }
}

/* audio may need a click on a page we arrived at without one */
['pointerdown', 'keydown'].forEach((ev) => addEventListener(ev, () => { if (sound.ctx && sound.wantOn && sound.ctx.state !== 'running') sound.ctx.resume(); }, { capture: true }));

/* =====================================================================
   PAGE TRANSITIONS — fly forward, then go
   ===================================================================== */
function warpTo(href) {
  if (state.exit) return;
  state.exit = { t0: performance.now(), dur: reduceMotion ? 500 : 1500, href };
  document.documentElement.classList.add('leaving');
  sound.whoosh(0.18, 1.5, true);
  setTimeout(() => sound.boom(0.26), 700);
  // don't depend on the render loop to leave (it can be paused or throttled)
  setTimeout(() => { if (state.exit && !state.exit.done) { state.exit.done = true; finishExit(); } }, state.exit.dur + 300);
}
function coverUrl() {
  let u = null;
  try { u = sessionStorage.getItem('sc-cover'); } catch (e) {}
  if (!u && document.referrer) {
    try { const r = new URL(document.referrer); if (r.origin === location.origin && location.origin !== 'null' && !/StudyCompass-login/i.test(r.pathname)) u = r.href; } catch (e) {}
  }
  return u || COVER_HREF;
}
if (!LOGIN) { try { sessionStorage.setItem('sc-cover', location.href.split('#')[0]); } catch (e) {} }
function finishExit() {
  const href = state.exit.href;
  if (href === 'back') {
    try { sessionStorage.setItem('sc-return', '1'); } catch (e) {}
    location.href = coverUrl();
  } else location.href = href;
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-go]');
  if (!a) return;
  e.preventDefault();
  warpTo(a.dataset.go === 'back' ? 'back' : a.getAttribute('href'));
});
addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  state.exit = null; state.exitK = 0;
  document.documentElement.classList.remove('leaving');
});

/* =====================================================================
   LOGIN PORTAL
   ===================================================================== */
// Demo accounts, kept in this browser only. Replace authApi with calls to your auth service.
// Sample login: ID "demo" (or demo@studycompass.app), password "Study@2026".
const APP_HREF = 'StudyCompass-app.html';
const DEMO = { id: 'demo', email: 'demo@studycompass.app', password: 'Study@2026', name: 'Demo Learner' };
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
};
function startSession(u, remember) {
  const s = JSON.stringify({ id: u.id, name: u.name, email: u.email, t: Date.now() });
  try { sessionStorage.setItem('sc-session', s); } catch (e) {}
  try { if (remember) localStorage.setItem('sc-session', s); else localStorage.removeItem('sc-session'); } catch (e) {}
}
const authApi = {
  login: async ({ id, password }) => {
    await wait(700);
    const key = id.toLowerCase();
    const users = [DEMO, ...(store.get('sc-users') || [])];
    const u = users.find((x) => x.id.toLowerCase() === key || (x.email || '').toLowerCase() === key);
    if (!u || u.password !== password) return { ok: false, error: 'That ID and password don\'t match. Try the demo account: ID demo, password Study@2026.' };
    return { ok: true, user: u };
  },
  signup: async ({ name, email, id, password }) => {
    await wait(900);
    const users = store.get('sc-users') || [];
    const taken = [DEMO, ...users].some((x) => x.id.toLowerCase() === id.toLowerCase() || (x.email || '').toLowerCase() === email.toLowerCase());
    if (taken) return { ok: false, error: 'That ID or email already has an account. Log in instead.' };
    const u = { id, email, password, name };
    users.push(u); store.set('sc-users', users);
    return { ok: true, user: u };
  },
};

function buildLoginUI() {
  const root = document.querySelector('.auth');
  const title = $('#auth-title'), sub = $('#auth-sub');
  const forms = { login: $('#f-login'), signup: $('#f-signup') };
  const seg = $('.seg');
  let tab = 'login', busy = false;
  splitText(title, AUTH.login.title, 250);
  sub.textContent = AUTH.login.sub;

  const show = (next) => {
    if (next === tab || busy) return;
    const dir = next === 'signup' ? 1 : -1;
    const cur = forms[tab], nf = forms[next];
    tab = next;
    seg.dataset.tab = next;
    seg.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === next));
    document.querySelectorAll('.swap').forEach((p) => { p.hidden = p.dataset.for !== next; });
    title.classList.remove('on');
    sub.classList.add('fade');
    cur.classList.add('out');
    LC.dollyT = next === 'signup' ? -2.5 : 0;
    LC.kickT += dir * Math.PI * 2;
    sound.whoosh(0.1, 0.9, dir > 0);
    sound.tick(1500, 0.03);
    state.flash = 0.05;
    setTimeout(() => {
      cur.classList.remove('on', 'out');
      cur.hidden = true;
      nf.hidden = false;
      splitText(title, AUTH[next].title, 0);
      sub.textContent = AUTH[next].sub;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        nf.classList.add('on', 'swapped');
        title.classList.add('on');
        sub.classList.remove('fade');
        nf.querySelector('input')?.focus({ preventScroll: true });
      }));
    }, 300);
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]');
    if (b) { e.preventDefault(); show(b.dataset.tab); }
  });

  // show / hide password
  root.querySelectorAll('.eye').forEach((b) => b.addEventListener('click', () => {
    const inp = b.parentElement.querySelector('input');
    const vis = inp.type === 'password';
    inp.type = vis ? 'text' : 'password';
    b.textContent = vis ? 'Hide' : 'Show';
    b.setAttribute('aria-pressed', vis);
  }));

  // password strength
  const meter = $('#pw-meter'), meterLbl = $('#pw-meter-lbl');
  $('#su-pw').addEventListener('input', (e) => {
    const v = e.target.value;
    let sc = 0;
    if (v.length >= 8) sc++;
    if (/[A-Z]/.test(v) && /[a-z]/.test(v)) sc++;
    if (/\d/.test(v)) sc++;
    if (/[^A-Za-z0-9]/.test(v) || v.length >= 14) sc++;
    meter.dataset.s = v ? sc : 0;
    meterLbl.textContent = v ? ['Too weak', 'Weak', 'Okay', 'Good', 'Strong'][sc] : '';
  });

  const setErr = (input, msg) => {
    const f = input.closest('.field');
    f.classList.toggle('bad', !!msg);
    f.querySelector('.err').textContent = msg || '';
    input.setAttribute('aria-invalid', !!msg);
  };
  root.querySelectorAll('input').forEach((i) => i.addEventListener('input', () => { if (i.closest('.field')?.classList.contains('bad')) setErr(i, ''); }));

  const rules = {
    'login-id': (v) => (v.trim().length < 3 ? 'Enter your ID or email.' : ''),
    'login-pw': (v) => (!v ? 'Enter your password.' : ''),
    'su-name': (v) => (!v.trim() ? 'Enter your name.' : ''),
    'su-email': (v) => (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? 'Enter a valid email address.' : ''),
    'su-id': (v) => (!/^[A-Za-z0-9_.]{3,24}$/.test(v.trim()) ? 'Use 3 to 24 letters, numbers, dots or underscores.' : ''),
    'su-pw': (v) => (v.length < 8 ? 'Use at least 8 characters.' : ''),
    'su-pw2': (v) => (v !== $('#su-pw').value || !v ? 'Passwords don\'t match.' : ''),
  };

  Object.entries(forms).forEach(([kind, form]) => form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    const msg = form.querySelector('.msg');
    msg.textContent = ''; msg.className = 'msg';
    let first = null;
    form.querySelectorAll('input[id]').forEach((i) => {
      const r = rules[i.id];
      if (!r) return;
      const m = r(i.value);
      setErr(i, m);
      if (m && !first) first = i;
    });
    if (first) {
      form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
      first.focus();
      sound.tick(420, 0.05);
      return;
    }
    busy = true;
    const btn = form.querySelector('.cta');
    btn.classList.add('busy'); btn.disabled = true;
    sound.whoosh(0.06, 0.8, true);
    const data = kind === 'login'
      ? { id: $('#login-id').value.trim(), password: $('#login-pw').value, remember: $('#remember').checked }
      : { name: $('#su-name').value.trim(), email: $('#su-email').value.trim(), id: $('#su-id').value.trim(), password: $('#su-pw').value };
    try {
      const res = await authApi[kind](data);
      if (res.ok) {
        msg.className = 'msg ok';
        msg.textContent = (kind === 'login' ? `Welcome back, ${res.user.name.split(' ')[0]}.` : `Account created. Welcome, ${res.user.name.split(' ')[0]}.`) + ' Opening your dashboard…';
        startSession(res.user, kind === 'signup' || data.remember);
        LC.kickT += Math.PI * 2;
        state.flash = 0.08;
        sound.chapter(5);
        setTimeout(() => warpTo(APP_HREF + '#/home'), 650);
      } else {
        msg.className = 'msg bad';
        msg.textContent = res.error || 'That didn\'t work. Check your details and try again.';
      }
    } catch (err) {
      msg.className = 'msg bad';
      msg.textContent = 'Couldn\'t reach the server. Try again in a moment.';
    }
    btn.classList.remove('busy'); btn.disabled = false;
    busy = false;
  }));

  $('#demo-fill')?.addEventListener('click', () => {
    if (tab !== 'login') show('login');
    setTimeout(() => {
      $('#login-id').value = DEMO.id; $('#login-pw').value = DEMO.password;
      ['login-id', 'login-pw'].forEach((i) => setErr($('#' + i), ''));
      const m = forms.login.querySelector('.msg'); m.textContent = ''; m.className = 'msg';
      sound.tick(1500, 0.03);
      $('#login-pw').focus({ preventScroll: true });
    }, tab === 'login' ? 0 : 450);
  });
  $('#forgot').addEventListener('click', (e) => {
    e.preventDefault();
    const msg = forms.login.querySelector('.msg');
    msg.className = 'msg';
    msg.textContent = 'Password reset isn\'t connected yet.';
  });
  ui.soundBtn.addEventListener('click', () => setSound(!sound.on));
}

// small hook for automated checks
window.__studycompass = { jump: (i) => jumpTo(i), state, enter, warpTo };

boot();
