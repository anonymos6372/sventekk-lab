/* =========================================================================
   1. PRESETS & AUDIO-STATUS
   ========================================================================= */
const KICK_PRESETS = {
  soft:       { label: 'SOFT KICK',   start: 165, end: 46, punch: 4,  tail: 0.9, crunch: 0.00, drive: 2.0,  dist: 0.05, cutoff: 1800, dauer: 0.45 },
  hard:       { label: 'HARD KICK',   start: 240, end: 45, punch: 6,  tail: 1.0, crunch: 0.15, drive: 5.5,  dist: 0.45, cutoff: 7500, dauer: 0.50 },
  industrial: { label: 'INDUSTRIAL',  start: 330, end: 42, punch: 9,  tail: 1.8, crunch: 0.65, drive: 12.0, dist: 0.65, cutoff: 6200, dauer: 0.65 },
  gabber:     { label: 'GABBER',      start: 410, end: 48, punch: 11, tail: 1.3, crunch: 0.35, drive: 18.0, dist: 0.85, cutoff: 9500, dauer: 0.50 },
  schranz:    { label: 'SCHRANZ',     start: 290, end: 52, punch: 8,  tail: 1.5, crunch: 0.80, drive: 14.0, dist: 0.70, cutoff: 8200, dauer: 0.40 },
  hardtechno: { label: 'HARD TECHNO', start: 210, end: 40, punch: 5,  tail: 2.1, crunch: 0.25, drive: 6.5,  dist: 0.35, cutoff: 4200, dauer: 0.60 }
};

const UPTEMPO_PRESETS = {
  deep:     { label: 'DEEP UPTEMPO', start: 210,  end: 38, tone: 2100,  zaag: 0.90, snap: 34, drive: 34, dauer: 0.34 },
  deepzaag: { label: 'DEEP ZAAG',    start: 290,  end: 42, tone: 3200,  zaag: 1.45, snap: 30, drive: 40, dauer: 0.32 },
  piep:     { label: 'PIEP KICK',    start: 1240, end: 62, tone: 10500, zaag: 0.65, snap: 22, drive: 34, dauer: 0.24 },
  zaag:     { label: 'ZAAG KICK',    start: 780,  end: 54, tone: 8800,  zaag: 1.35, snap: 24, drive: 40, dauer: 0.28 },
  terror:   { label: 'TERROR 230+',  start: 1380, end: 68, tone: 11200, zaag: 1.15, snap: 14, drive: 46, dauer: 0.20 }
};

const BASS_PRESETS = {
  sub:     { label: 'SUB BASS',       wave: 'triangle', freq: 55.0,  sub: 1.25, cutoff: 220,  env: 140,  res: 1.5,  detune: 4,  punch: 2,  drive: 3.0,  dauer: 0.52 },
  offbeat: { label: 'OFFBEAT SAW',    wave: 'sawtooth', freq: 65.4,  sub: 0.90, cutoff: 620,  env: 1200, res: 4.5,  detune: 12, punch: 3,  drive: 9.0,  dauer: 0.28 },
  reese:   { label: 'DARK REESE',     wave: 'sawtooth', freq: 49.0,  sub: 0.95, cutoff: 880,  env: 650,  res: 3.0,  detune: 28, punch: 0,  drive: 13.5, dauer: 0.85 },
  donk:    { label: 'HARDTEKK DONK',  wave: 'donk',     freq: 98.0,  sub: 0.75, cutoff: 1450, env: 1650, res: 3.5,  detune: 8,  punch: 7,  drive: 11.0, dauer: 0.26 },
  acid:    { label: 'ACID 303',       wave: 'square',   freq: 73.4,  sub: 0.70, cutoff: 340,  env: 2400, res: 12.5, detune: 5,  punch: 1,  drive: 14.0, dauer: 0.34 },
  dist:    { label: 'DISTORTED TEKK', wave: 'sawtooth', freq: 55.0,  sub: 1.05, cutoff: 1600, env: 900,  res: 4.0,  detune: 18, punch: 9,  drive: 24.0, dauer: 0.42 }
};

const SNARE_PRESETS = {
  snare:    { label: 'TEKK SNARE',   bodyType: 'drum',   tone: 210, body: 1.10, metal: 0.15, snap: 2.2, noise: 0.65, len: 0.24, filter: 1200, cutoff: 8500,  drive: 4.0 },
  punch808: { label: '808/909 BODY', bodyType: 'drum',   tone: 185, body: 1.45, metal: 0.05, snap: 2.6, noise: 0.18, len: 0.28, filter: 1400, cutoff: 6800,  drive: 5.5 },
  metal:    { label: 'METAL CLANG',  bodyType: 'metal',  tone: 295, body: 1.35, metal: 0.90, snap: 1.8, noise: 0.08, len: 0.30, filter: 2200, cutoff: 10500, drive: 11.5 },
  raw:      { label: 'RAW HOLLOW',   bodyType: 'hollow', tone: 245, body: 1.40, metal: 0.45, snap: 2.9, noise: 0.22, len: 0.26, filter: 1500, cutoff: 7600,  drive: 12.0 },
  clap:     { label: 'RAVE CLAP',    bodyType: 'drum',   tone: 280, body: 0.55, metal: 0.10, snap: 1.8, noise: 1.05, len: 0.32, filter: 1450, cutoff: 9500,  drive: 5.0 },
  rim:      { label: 'WOOD / RIM',   bodyType: 'wood',   tone: 420, body: 1.50, metal: 0.35, snap: 1.6, noise: 0.00, len: 0.12, filter: 2400, cutoff: 8200,  drive: 8.0 },
  uptempo:  { label: 'UPTEMPO',      bodyType: 'hollow', tone: 300, body: 1.25, metal: 0.55, snap: 3.4, noise: 0.60, len: 0.18, filter: 1600, cutoff: 10800, drive: 16.0 },
  laser:    { label: 'LASER ZAP',    bodyType: 'laser',  tone: 640, body: 1.45, metal: 0.20, snap: 4.0, noise: 0.00, len: 0.20, filter: 2200, cutoff: 11000, drive: 8.5 }
};

const MELODY_SCALES = {
  phrygian: [164.81, 174.61, 196.00, 220.00, 246.94, 261.63, 293.66, 329.63],
  aminor:   [220.00, 246.94, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00],
  fminor:   [174.61, 196.00, 207.65, 233.08, 261.63, 277.18, 311.13, 349.23],
  dminor:   [146.83, 164.81, 174.61, 196.00, 220.00, 233.08, 261.63, 293.66],
  harmonic: [196.00, 220.00, 233.08, 261.63, 293.66, 311.13, 369.99, 392.00],
  cminor:   [130.81, 146.83, 155.56, 174.61, 196.00, 207.65, 233.08, 261.63],
  major:    [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25]
};

const MELODY_SYNTH_PRESETS = {
  supersaw: { label: 'SUPERSAW',  detune: 22, release: 0.24, cutoff: 3800 },
  acid303:  { label: 'ACID 303',  detune: 10, release: 0.16, cutoff: 2600 },
  screech:  { label: 'SCREECH',   detune: 28, release: 0.20, cutoff: 4200 },
  pluck:    { label: 'PLUCK',     detune: 14, release: 0.30, cutoff: 4800 },
  hoover:   { label: 'HOOVER',    detune: 36, release: 0.28, cutoff: 3400 },
  bell:     { label: 'DARK BELL', detune: 8,  release: 0.42, cutoff: 5200 }
};

const MELODY_PATTERNS = {
  offbeat:   [0, 3, 2, 4, 0, 5, 4, 3],
  staircase: [0, 1, 2, 3, 4, 5, 6, 7],
  frenzy:    [0, 7, 1, 6, 0, 5, 2, 7],
  acid:      [0, 0, 3, 0, 4, 1, 5, 0],
  anthem:    [4, 4, 5, 3, 2, 2, 3, 0],
  octave:    [0, 7, 0, 7, 3, 7, 4, 7]
};

// 6 Spuren: 0=Kick, 1=Uptempo, 2=Bass, 3=Snare, 4=Hi-Hat, 5=Melody
const trackVoiceModes = ['mono', 'mono', 'mono', 'mono', 'poly', 'mono'];
const trackVolumes = [1.0, 1.0, 0.9, 0.95, 0.85, 0.9];
const activeNodesByTrack = [[], [], [], [], [], []];

const sequenceGrid = [
  [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,1,0], // 0: 01 KICK
  [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0], // 1: 02 UPTEMPO
  [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0], // 2: 03 BASS
  [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1], // 3: 04 SNARE
  [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,1,1,1], // 4: 05 HI-HAT
  [1,0,1,1, 0,1,0,1, 1,0,1,1, 0,1,1,0]  // 5: 06 MELODY
];

const presetSamples = [
  { title: 'K_HARD_240.wav', type: 'Hard Kick', generator: 'hardtekk' },
  { title: 'UP_ZAAG_52.wav', type: 'Zaag Kick', generator: 'uptempo_zaag' },
  { title: 'UP_PIEP_64.wav', type: 'Piep Kick', generator: 'uptempo_piep' },
  { title: 'B_SUB_55.wav',   type: 'Sub Bass',  generator: 'bass' },
  { title: 'MEL_4T_180.wav', type: 'Melodie',   generator: 'melody' }
];

const DOWNLOAD_COUNT_KEY = 'sventekk_wav_download_v1';

let audioCtx = null;
let masterLimiter = null;
let masterOutputGain = null;
let masterAnalyser = null;
let scopeData = null;
let sharedEchoBus = null;
let melodyEchoBus = null;
let isPlaying = false;
let isMelodyPlaying = false;
let currentStep = 0;
let seqMelodyStepIndex = 0;
let stepTimer = null;
let nextNoteTime = 0;
let seqVisualRaf = null;
let lastVisualStep = -1;
const seqVisualQueue = [];
const SEQ_LOOKAHEAD_MS = 35;
const SEQ_SCHEDULE_AHEAD_SEC = 0.35;
let seqClockWorker = null;
let melodyLoopTimer = null;
let melodySessionId = 0;
const activeMelodyPreviewNodes = [];
let activeKickMode = 'hard';
let activeUptempoMode = 'zaag';
let activeBassMode = 'sub';
let activeSnareMode = 'snare';
let activeMelodySynth = 'supersaw';
let currentMelodyIndices = [...MELODY_PATTERNS.offbeat];

function getMasterVolumeValue() {
  const raw = parseFloat(document.getElementById('master_vol')?.value);
  const pct = Number.isFinite(raw) ? raw : 85;
  return Math.max(0, Math.min(1, pct / 100));
}

function setMasterVolume(pct) {
  const v = Math.max(0, Math.min(1, (Number.isFinite(pct) ? pct : 85) / 100));
  if (audioCtx && masterOutputGain) {
    masterOutputGain.gain.setTargetAtTime(v, audioCtx.currentTime, 0.015);
  }
}

function getLiveOversample(ctx, offlineMode = '4x') {
  const isOffline = (typeof OfflineAudioContext !== 'undefined') && (ctx instanceof OfflineAudioContext);
  return isOffline ? offlineMode : 'none';
}

function getAudioCtx() {
  if (!audioCtx) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    try {
      audioCtx = new AudioCtor({ latencyHint: 'playback' });
    } catch (e) {
      audioCtx = new AudioCtor();
    }
    masterLimiter = audioCtx.createDynamicsCompressor();
    masterLimiter.threshold.setValueAtTime(-3.0, audioCtx.currentTime);
    masterLimiter.knee.setValueAtTime(2.0, audioCtx.currentTime);
    masterLimiter.ratio.setValueAtTime(16.0, audioCtx.currentTime);
    masterLimiter.attack.setValueAtTime(0.002, audioCtx.currentTime);
    masterLimiter.release.setValueAtTime(0.08, audioCtx.currentTime);
    masterOutputGain = audioCtx.createGain();
    masterOutputGain.gain.setValueAtTime(getMasterVolumeValue(), audioCtx.currentTime);
    masterAnalyser = audioCtx.createAnalyser();
    masterAnalyser.fftSize = 512;
    scopeData = new Uint8Array(masterAnalyser.fftSize);
    masterLimiter.connect(masterOutputGain);
    masterOutputGain.connect(masterAnalyser);
    masterAnalyser.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function getMasterOut() {
  getAudioCtx();
  return masterLimiter;
}

async function ensureAudioReady() {
  const ctx = getAudioCtx();
  if (ctx.state === 'suspended') {
    await ctx.resume();
  }
  return ctx;
}

const liveTrackGainCache = new WeakMap();

function getTrackOut(ctx, baseDest, trackIdx) {
  if (trackIdx === null || trackIdx === undefined) return baseDest;
  const vol = Math.max(0, Math.min(1.5, trackVolumes[trackIdx] !== undefined ? trackVolumes[trackIdx] : 1.0));
  const isOffline = (typeof OfflineAudioContext !== 'undefined') && (ctx instanceof OfflineAudioContext);
  if (isOffline) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.connect(baseDest);
    return g;
  }
  let map = liveTrackGainCache.get(ctx);
  if (!map) {
    map = new Map();
    liveTrackGainCache.set(ctx, map);
  }
  const key = `${trackIdx}`;
  let node = map.get(key);
  if (!node) {
    node = ctx.createGain();
    node.connect(baseDest);
    map.set(key, node);
  }
  node.gain.setTargetAtTime(vol, ctx.currentTime, 0.01);
  return node;
}

function createEchoChain(ctx, dest, stepSec) {
  const input = ctx.createGain();
  const delay = ctx.createDelay(1.0);
  const feedback = ctx.createGain();
  const wet = ctx.createGain();

  delay.delayTime.setValueAtTime(Math.min(0.75, stepSec * 0.75), ctx.currentTime);
  feedback.gain.setValueAtTime(0.22, ctx.currentTime);
  wet.gain.setValueAtTime(0.16, ctx.currentTime);

  input.connect(dest);
  input.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(wet);
  wet.connect(dest);

  return { ctx, input, delay };
}

function getSharedEchoBus(ctx, dest, stepSec) {
  if (!sharedEchoBus || sharedEchoBus.ctx !== ctx || sharedEchoBus.dest !== dest) {
    const chain = createEchoChain(ctx, dest, stepSec);
    sharedEchoBus = { ...chain, dest };
  } else {
    sharedEchoBus.delay.delayTime.setValueAtTime(Math.min(0.75, stepSec * 0.75), ctx.currentTime);
  }
  return sharedEchoBus.input;
}

function getMelodyTrackEchoBus(ctx, baseDest, stepSec) {
  if (!melodyEchoBus || melodyEchoBus.ctx !== ctx || melodyEchoBus.baseDest !== baseDest) {
    const trackGain = ctx.createGain();
    trackGain.connect(baseDest);
    const chain = createEchoChain(ctx, trackGain, stepSec);
    melodyEchoBus = { ...chain, trackGain, baseDest };
  } else {
    melodyEchoBus.delay.delayTime.setValueAtTime(Math.min(0.75, stepSec * 0.75), ctx.currentTime);
  }
  const vol = trackVolumes[5] !== undefined ? trackVolumes[5] : 1.0;
  melodyEchoBus.trackGain.gain.setValueAtTime(Math.max(0, Math.min(1.5, vol)), ctx.currentTime);
  return melodyEchoBus.input;
}

function registerVoice(trackIdx, stopFn, startTime = null) {
  if (trackIdx === null || trackIdx === undefined) return;
  if (trackVoiceModes[trackIdx] === 'mono') {
    while (activeNodesByTrack[trackIdx].length > 0) {
      const oldStop = activeNodesByTrack[trackIdx].pop();
      try { oldStop(startTime); } catch (e) {}
    }
  } else if (activeNodesByTrack[trackIdx].length > 24) {
    activeNodesByTrack[trackIdx].splice(0, activeNodesByTrack[trackIdx].length - 24);
  }
  activeNodesByTrack[trackIdx].push(stopFn);
}

function setStatus(text) {
  const el = document.getElementById('studio-status-text');
  if (el) el.innerText = text;
}

/* =========================================================================
   2. REGLER + ZAHLENFELDER SYNCHRONISIEREN
   ========================================================================= */
function bindSliderAndNumber(rangeId, numId, onUpdate = null) {
  const rangeEl = document.getElementById(rangeId);
  const numEl = document.getElementById(numId);
  if (!rangeEl || !numEl) return;

  rangeEl.addEventListener('input', () => {
    numEl.value = rangeEl.value;
    if (onUpdate) onUpdate(parseFloat(rangeEl.value));
  });

  numEl.addEventListener('input', () => {
    let val = parseFloat(numEl.value);
    if (Number.isNaN(val)) return;
    const min = parseFloat(numEl.min);
    const max = parseFloat(numEl.max);
    if (!Number.isNaN(min) && val < min) val = min;
    if (!Number.isNaN(max) && val > max) val = max;
    rangeEl.value = val;
    if (onUpdate) onUpdate(val);
  });

  numEl.addEventListener('change', () => {
    let val = parseFloat(numEl.value);
    const min = parseFloat(numEl.min);
    const max = parseFloat(numEl.max);
    if (Number.isNaN(val)) val = parseFloat(rangeEl.value);
    if (!Number.isNaN(min) && val < min) val = min;
    if (!Number.isNaN(max) && val > max) val = max;
    numEl.value = val;
    rangeEl.value = val;
    if (onUpdate) onUpdate(val);
  });
}

function initAllControlBindings() {
  bindSliderAndNumber('start_hz', 'num-start');
  bindSliderAndNumber('end_hz', 'num-end');
  bindSliderAndNumber('kick_punch', 'num-punch');
  bindSliderAndNumber('kick_tail', 'num-tail');
  bindSliderAndNumber('kick_crunch', 'num-crunch');
  bindSliderAndNumber('drive', 'num-drive');
  bindSliderAndNumber('kick_dist', 'num-kick-dist');
  bindSliderAndNumber('kick_cutoff', 'num-kick-cutoff');
  bindSliderAndNumber('dauer', 'num-dauer');

  bindSliderAndNumber('up_start', 'num-up-start');
  bindSliderAndNumber('up_end', 'num-up-end');
  bindSliderAndNumber('up_tone', 'num-up-tone');
  bindSliderAndNumber('up_zaag', 'num-up-zaag');
  bindSliderAndNumber('up_snap', 'num-up-snap');
  bindSliderAndNumber('up_drive', 'num-up-drive');
  bindSliderAndNumber('up_dauer', 'num-up-dauer');

  bindSliderAndNumber('bass_freq', 'num-bass-freq', (val) => updateBassNoteReadout(val));
  bindSliderAndNumber('bass_sub', 'num-bass-sub');
  bindSliderAndNumber('bass_cutoff', 'num-bass-cutoff');
  bindSliderAndNumber('bass_env', 'num-bass-env');
  bindSliderAndNumber('bass_res', 'num-bass-res');
  bindSliderAndNumber('bass_detune', 'num-bass-detune');
  bindSliderAndNumber('bass_punch', 'num-bass-punch');
  bindSliderAndNumber('bass_drive', 'num-bass-drive');
  bindSliderAndNumber('bass_dauer', 'num-bass-dauer');

  bindSliderAndNumber('snare_tone', 'num-snare-tone');
  bindSliderAndNumber('snare_body', 'num-snare-body');
  bindSliderAndNumber('snare_metal', 'num-snare-metal');
  bindSliderAndNumber('snare_snap', 'num-snare-snap');
  bindSliderAndNumber('snare_noise', 'num-snare-noise');
  bindSliderAndNumber('snare_len', 'num-snare-len');
  bindSliderAndNumber('snare_filter', 'num-snare-filter');
  bindSliderAndNumber('snare_cutoff', 'num-snare-cutoff');
  bindSliderAndNumber('snare_drive', 'num-snare-drive');
  bindSliderAndNumber('hat_hits', 'num-hat-hits');

  bindSliderAndNumber('mel_bpm', 'num-mel-bpm', () => updateMelodyDurationUI());
  bindSliderAndNumber('melody_bars', 'num-mel-bars', () => updateMelodyDurationUI());
  bindSliderAndNumber('melody_gate', 'num-mel-gate');
  bindSliderAndNumber('mel_cutoff', 'num-mel-cutoff');
  bindSliderAndNumber('drop_bpm', 'num-drop-bpm');
  bindSliderAndNumber('drop_riser', 'num-drop-riser');
  bindSliderAndNumber('drop_roll', 'num-drop-roll');
  bindSliderAndNumber('drop_gap', 'num-drop-gap');
  bindSliderAndNumber('drop_impact', 'num-drop-impact');
  bindSliderAndNumber('drop_drive', 'num-drop-drive');
  LAB_CONTROLS.forEach(([r, n]) => bindSliderAndNumber(r, n, () => markLabCustom()));

  bindSliderAndNumber('bpm', 'num-bpm', (val) => {
    document.getElementById('header-bpm').innerText = val;
    updateMelodyDurationUI();
  });
  bindSliderAndNumber('master_vol', 'num-master-vol', (val) => {
    setMasterVolume(val);
  });
}

function setControlValue(rangeId, numId, value) {
  const r = document.getElementById(rangeId);
  const n = document.getElementById(numId);
  if (r) r.value = value;
  if (n) n.value = value;
}

function setKickMode(mode) {
  const p = KICK_PRESETS[mode];
  if (!p) return;
  activeKickMode = mode;

  document.querySelectorAll('.style-btn:not(.up-style):not(.bass-style):not(.snare-style):not(.mel-style):not(.lab-style)').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
  document.getElementById('kick-mode-badge').innerText = p.label;

  setControlValue('start_hz', 'num-start', p.start);
  setControlValue('end_hz', 'num-end', p.end);
  setControlValue('kick_punch', 'num-punch', p.punch);
  setControlValue('kick_tail', 'num-tail', p.tail);
  setControlValue('kick_crunch', 'num-crunch', p.crunch);
  setControlValue('drive', 'num-drive', p.drive);
  setControlValue('kick_dist', 'num-kick-dist', p.dist);
  setControlValue('kick_cutoff', 'num-kick-cutoff', p.cutoff);
  setControlValue('dauer', 'num-dauer', p.dauer);
  setStatus(`KICK MODUS: ${p.label}`);
}

function setUptempoMode(mode) {
  const p = UPTEMPO_PRESETS[mode];
  if (!p) return;
  activeUptempoMode = mode;

  document.querySelectorAll('.up-style').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.upmode === mode);
  });
  document.getElementById('uptempo-mode-badge').innerText = p.label;

  setControlValue('up_start', 'num-up-start', p.start);
  setControlValue('up_end', 'num-up-end', p.end);
  setControlValue('up_tone', 'num-up-tone', p.tone ?? 8800);
  setControlValue('up_zaag', 'num-up-zaag', p.zaag);
  setControlValue('up_snap', 'num-up-snap', p.snap);
  setControlValue('up_drive', 'num-up-drive', p.drive);
  setControlValue('up_dauer', 'num-up-dauer', p.dauer);
  setStatus(`UPTEMPO MODUS: ${p.label}`);
}

function setBassMode(mode) {
  const p = BASS_PRESETS[mode];
  if (!p) return;
  activeBassMode = mode;

  document.querySelectorAll('.bass-style').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.bassmode === mode);
  });
  const badge = document.getElementById('bass-mode-badge');
  if (badge) badge.innerText = p.label;

  const waveEl = document.getElementById('bass_wave');
  if (waveEl && p.wave) waveEl.value = p.wave;

  setControlValue('bass_freq', 'num-bass-freq', p.freq);
  setControlValue('bass_sub', 'num-bass-sub', p.sub);
  setControlValue('bass_cutoff', 'num-bass-cutoff', p.cutoff);
  setControlValue('bass_env', 'num-bass-env', p.env ?? 220);
  setControlValue('bass_res', 'num-bass-res', p.res);
  setControlValue('bass_detune', 'num-bass-detune', p.detune ?? 6);
  setControlValue('bass_punch', 'num-bass-punch', p.punch ?? 2);
  setControlValue('bass_drive', 'num-bass-drive', p.drive);
  setControlValue('bass_dauer', 'num-bass-dauer', p.dauer);
  updateBassNoteReadout(p.freq);
  setStatus(`BASS MODUS: ${p.label}`);
}

const BASS_NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function getBassOctave() {
  return Math.max(1, Math.min(3, parseInt(document.getElementById('bass_octave')?.value || '1', 10) || 1));
}

function updateBassNoteReadout(freq) {
  const f = parseFloat(freq) || 55;
  const noteName = freqToNoteName(f);
  const el = document.getElementById('bass-note-readout');
  if (el) el.innerText = `${noteName} · ${f.toFixed(1).replace(/\.0$/, '')} Hz`;

  document.querySelectorAll('#bass-note-grid .bass-note-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.note === noteName);
  });
}

function renderBassNoteGrid() {
  const grid = document.getElementById('bass-note-grid');
  if (!grid) return;
  const oct = getBassOctave();
  const currentFreq = parseFloat(document.getElementById('bass_freq')?.value || '55') || 55;
  const currentNote = freqToNoteName(currentFreq);

  grid.innerHTML = '';
  BASS_NOTE_NAMES.forEach((name, semi) => {
    const midi = (oct + 1) * 12 + semi;
    const freq = Math.round(440 * Math.pow(2, (midi - 69) / 12) * 10) / 10;
    const label = `${name}${oct}`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bass-note-btn' + (name.includes('#') ? ' is-sharp' : '') + (label === currentNote ? ' active' : '');
    btn.dataset.note = label;
    btn.title = `${label} (${freq} Hz)`;
    btn.innerText = label;
    btn.onclick = () => selectBassNote(freq, label);
    grid.appendChild(btn);
  });
}

function selectBassNote(freq, label) {
  const clamped = Math.max(28, Math.min(260, freq));
  setControlValue('bass_freq', 'num-bass-freq', clamped);
  updateSliderFill(document.getElementById('bass_freq'));
  updateBassNoteReadout(clamped);
  playBass();
  setStatus(`BASS TON: ${label} (${clamped} Hz)`);
}

function updateBassWaveChange() {
  const card = document.querySelector('.synth-card[data-help-mod="mod_bass"]');
  if (card && typeof updateModuleWaveForCard === 'function') {
    updateModuleWaveForCard(card);
  }
}

function setSnareMode(mode) {
  const p = SNARE_PRESETS[mode];
  if (!p) return;
  activeSnareMode = mode;

  document.querySelectorAll('.snare-style').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.snaremode === mode);
  });
  const badge = document.getElementById('snare-mode-badge');
  if (badge) badge.innerText = p.label;

  const btEl = document.getElementById('snare_body_type');
  if (btEl && p.bodyType) btEl.value = p.bodyType;

  setControlValue('snare_tone', 'num-snare-tone', p.tone);
  setControlValue('snare_body', 'num-snare-body', p.body ?? 1.1);
  setControlValue('snare_metal', 'num-snare-metal', p.metal ?? 0.15);
  setControlValue('snare_snap', 'num-snare-snap', p.snap);
  setControlValue('snare_noise', 'num-snare-noise', p.noise);
  setControlValue('snare_len', 'num-snare-len', p.len);
  setControlValue('snare_filter', 'num-snare-filter', p.filter);
  setControlValue('snare_cutoff', 'num-snare-cutoff', p.cutoff);
  setControlValue('snare_drive', 'num-snare-drive', p.drive);
  setStatus(`SNARE MODUS: ${p.label}`);
}

function getMelodyBars() {
  const raw = parseInt(document.getElementById('melody_bars')?.value || '4', 10);
  if (Number.isNaN(raw)) return 4;
  return Math.max(1, Math.min(16, raw));
}

function getMelodyPreset() {
  return MELODY_SYNTH_PRESETS[activeMelodySynth] || MELODY_SYNTH_PRESETS.supersaw;
}

function getMelodyBpm() {
  const raw = parseFloat(document.getElementById('mel_bpm')?.value || document.getElementById('bpm')?.value || '180');
  return Math.max(100, Math.min(250, Number.isFinite(raw) ? raw : 180));
}

function updateMelodyDurationUI() {
  const infoEl = document.getElementById('melody-duration-info');
  if (!infoEl) return;
  const bpm = getMelodyBpm();
  const bars = getMelodyBars();
  const stepSec = (60 / bpm) / 2;
  const sec = bars * 8 * stepSec;
  infoEl.innerText = `~${sec.toFixed(1)} s`;
}

function setMelodySynth(mode) {
  const p = MELODY_SYNTH_PRESETS[mode];
  if (!p) return;
  activeMelodySynth = mode;

  document.querySelectorAll('.mel-style').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.melmode === mode);
  });
  const badge = document.getElementById('melody-mode-badge');
  if (badge) badge.innerText = p.label;

  setControlValue('mel_cutoff', 'num-mel-cutoff', p.cutoff);
  setStatus(`MELODIE SOUND: ${p.label}`);
}

/* =========================================================================
   3. SOUND-SYNTHESE (KICKS, UPTEMPO, BASS, DRUMS, MELODIE)
   ========================================================================= */
function buildMelodyNotes() {
  const patternType = document.getElementById('melody_pattern')?.value || 'offbeat';
  if (patternType === 'random') {
    const next = [];
    for (let i = 0; i < 8; i++) next.push(Math.floor(Math.random() * 8));
    currentMelodyIndices = next;
  } else if (MELODY_PATTERNS[patternType]) {
    currentMelodyIndices = [...MELODY_PATTERNS[patternType]];
  }
  renderMelodyNoteGrid();
  return getActiveMelodyFrequencies();
}

function freqToNoteName(freq) {
  if (!freq || freq <= 0) return 'PAUSE';
  const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const midi = Math.round(69 + 12 * Math.log2(freq / 440));
  const oct = Math.floor(midi / 12) - 1;
  return `${names[((midi % 12) + 12) % 12]}${oct}`;
}

function renderMelodyNoteGrid(playingStep = -1) {
  const grid = document.getElementById('melody-note-grid');
  if (!grid) return;
  const scaleKey = document.getElementById('melody_scale')?.value || 'phrygian';
  const octMul = parseFloat(document.getElementById('melody_octave')?.value || '1') || 1;
  const scale = MELODY_SCALES[scaleKey] || MELODY_SCALES.phrygian;

  grid.innerHTML = '';
  for (let i = 0; i < 8; i++) {
    const idx = currentMelodyIndices[i];
    const isRest = idx < 0;
    const freq = isRest ? 0 : scale[idx % scale.length] * octMul;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mel-note-btn' + (isRest ? ' is-rest' : '') + (playingStep === i ? ' is-playing' : '');
    btn.innerText = isRest ? 'PAUSE' : freqToNoteName(freq);
    btn.title = `Step ${i + 1}`;
    btn.onclick = () => cycleMelodyNote(i);
    grid.appendChild(btn);
  }
}

function cycleMelodyNote(stepIndex) {
  let next = currentMelodyIndices[stepIndex] + 1;
  if (next > 7) next = -1;
  currentMelodyIndices[stepIndex] = next;
  renderMelodyNoteGrid();

  // Kurz den neuen Ton vorhören (wenn keine Pause und Audio aktiv)
  if (next >= 0) {
    ensureAudioReady().then((ctx) => {
      const scaleKey = document.getElementById('melody_scale')?.value || 'phrygian';
      const octMul = parseFloat(document.getElementById('melody_octave')?.value || '1') || 1;
      const scale = MELODY_SCALES[scaleKey] || MELODY_SCALES.phrygian;
      const freq = scale[next % scale.length] * octMul;
      triggerLeadNote(ctx, getMasterOut(), freq, 0.18, ctx.currentTime + 0.01);
    }).catch(() => {});
  }
}

function createRaveEchoBus(ctx, dest, stepSec) {
  return getSharedEchoBus(ctx, dest, stepSec);
}

function getActiveMelodyFrequencies() {
  const scaleKey = document.getElementById('melody_scale')?.value || 'phrygian';
  const octMul = parseFloat(document.getElementById('melody_octave')?.value || '1') || 1;
  const bars = getMelodyBars();
  const scale = MELODY_SCALES[scaleKey] || MELODY_SCALES.phrygian;

  const phrase = [];
  for (let b = 0; b < bars; b++) {
    currentMelodyIndices.forEach((idx, pos) => {
      if (idx < 0) {
        phrase.push(0);
        return;
      }
      let freq = scale[idx % scale.length] * octMul;
      if (b === bars - 1 && pos >= 6) freq *= 2;
      phrase.push(freq);
    });
  }
  return phrase;
}

function getHardtekkParams() {
  return {
    mode: activeKickMode,
    startHz: parseFloat(document.getElementById('start_hz').value),
    endHz: parseFloat(document.getElementById('end_hz').value),
    punch: parseFloat(document.getElementById('kick_punch').value),
    tail: parseFloat(document.getElementById('kick_tail').value),
    crunch: parseFloat(document.getElementById('kick_crunch').value),
    drive: parseFloat(document.getElementById('drive').value),
    dist: parseFloat(document.getElementById('kick_dist')?.value ?? 0.45),
    cutoff: parseFloat(document.getElementById('kick_cutoff')?.value ?? 7500),
    duration: parseFloat(document.getElementById('dauer').value)
  };
}

function getUptempoParams() {
  return {
    mode: activeUptempoMode,
    startHz: parseFloat(document.getElementById('up_start').value),
    endHz: parseFloat(document.getElementById('up_end').value),
    toneHz: parseFloat(document.getElementById('up_tone')?.value ?? 8800),
    zaag: parseFloat(document.getElementById('up_zaag').value),
    snapMs: parseFloat(document.getElementById('up_snap').value),
    drive: parseFloat(document.getElementById('up_drive').value),
    duration: parseFloat(document.getElementById('up_dauer').value)
  };
}

function getBassParams() {
  return {
    mode: activeBassMode,
    wave: document.getElementById('bass_wave')?.value || 'sawtooth',
    freq: parseFloat(document.getElementById('bass_freq').value),
    sub: parseFloat(document.getElementById('bass_sub').value),
    cutoff: parseFloat(document.getElementById('bass_cutoff').value),
    env: parseFloat(document.getElementById('bass_env')?.value ?? 220),
    res: parseFloat(document.getElementById('bass_res').value),
    detune: parseFloat(document.getElementById('bass_detune')?.value ?? 6),
    punch: parseFloat(document.getElementById('bass_punch')?.value ?? 2),
    drive: parseFloat(document.getElementById('bass_drive').value),
    duration: parseFloat(document.getElementById('bass_dauer').value)
  };
}

function getSnareParams() {
  return {
    mode: activeSnareMode,
    bodyType: document.getElementById('snare_body_type')?.value || 'drum',
    toneHz: parseFloat(document.getElementById('snare_tone').value),
    bodyMix: parseFloat(document.getElementById('snare_body')?.value ?? 1.1),
    metalMix: parseFloat(document.getElementById('snare_metal')?.value ?? 0.15),
    snap: parseFloat(document.getElementById('snare_snap')?.value ?? 2.2),
    noiseMix: parseFloat(document.getElementById('snare_noise')?.value ?? 0.65),
    duration: parseFloat(document.getElementById('snare_len').value),
    filterHz: parseFloat(document.getElementById('snare_filter')?.value || 1200),
    cutoffHz: parseFloat(document.getElementById('snare_cutoff')?.value || 8500),
    drive: parseFloat(document.getElementById('snare_drive')?.value || 4.0)
  };
}

const distortionCurveCache = new Map();
const sharedNoiseBufferCache = new WeakMap();

function getSharedNoiseBuffer(ctx) {
  let buf = sharedNoiseBufferCache.get(ctx);
  if (buf) return buf;
  const len = Math.floor(ctx.sampleRate * 2.0);
  buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  sharedNoiseBufferCache.set(ctx, buf);
  return buf;
}

function makeDistortionCurve(amount, mode = 'soft') {
  const numAmt = typeof amount === 'number' && Number.isFinite(amount) ? amount : 2.8;
  const key = `${mode}:${numAmt.toFixed(2)}`;
  const cached = distortionCurveCache.get(key);
  if (cached) return cached;

  const k = numAmt * 18;
  const n = 4096;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; ++i) {
    const x = (i * 2) / (n - 1) - 1;
    if (mode === 'piep') {
      const asym = x >= 0 ? x * (1 + k / 10) : x * (1 + k / 15);
      const clipped = Math.max(-0.92, Math.min(0.92, Math.tanh(asym) * 1.35));
      curve[i] = Math.max(-0.96, Math.min(0.96, clipped + Math.sin(clipped * Math.PI * 1.5) * 0.14));
    } else if (mode === 'zaag') {
      const asym = x >= 0 ? x * (1.8 + k / 6) : x * (1.1 + k / 9) - 0.08;
      const hard = Math.max(-0.88, Math.min(0.88, asym));
      const grit = Math.tanh(x * (k / 5)) * 0.65 + hard * 0.55;
      curve[i] = Math.max(-0.98, Math.min(0.98, grit * 1.2));
    } else if (mode === 'terror') {
      const brick = Math.max(-0.82, Math.min(0.82, x * (2.5 + k / 4)));
      curve[i] = Math.max(-0.98, Math.min(0.98, brick * 1.18));
    } else if (mode === 'hardclip') {
      const hc = x * (1.6 + k / 8);
      curve[i] = Math.max(-0.94, Math.min(0.94, hc));
    } else if (mode === 'gabber' || mode === 'square') {
      curve[i] = Math.max(-0.92, Math.min(0.92, Math.tanh(x * (k / 14)) * 1.25));
    } else if (mode === 'industrial' || mode === 'schranz') {
      curve[i] = Math.sin(Math.tanh(x * (k / 20)) * 2.2);
    } else {
      curve[i] = Math.tanh(x * (k / 25));
    }
  }
  if (distortionCurveCache.size > 200) distortionCurveCache.clear();
  distortionCurveCache.set(key, curve);
  return curve;
}

function triggerHiHat(ctx, dest, startTime, open = false, trackIdx = null) {
  const dur = open ? 0.16 : 0.045;
  const buffer = getSharedNoiseBuffer(ctx);
  const maxOffset = Math.max(0, buffer.duration - dur - 0.02);
  const offset = Math.random() * maxOffset;

  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.setValueAtTime(6500, startTime);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.45, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + dur);

  src.connect(filter); filter.connect(gain); gain.connect(dest);
  src.start(startTime, offset, dur);

  registerVoice(trackIdx, (stopAt) => {
    try {
      const cutAt = Math.max(ctx.currentTime, Number.isFinite(stopAt) ? stopAt : ctx.currentTime);
      gain.gain.cancelScheduledValues(cutAt);
      gain.gain.setValueAtTime(0.0001, cutAt);
      src.stop(cutAt + 0.003);
    } catch (e) {}
  }, startTime);
}

function triggerKick(ctx, dest, params, startTime, trackIdx = null) {
  const {
    startHz,
    endHz,
    drive,
    duration,
    mode = 'hard',
    punch = 6,
    tail = 1.0,
    crunch = 0.15,
    dist = 0.45,
    cutoff = (mode === 'soft' ? 1800 : 7500)
  } = params;

  const osc = ctx.createOscillator();
  const subOsc = ctx.createOscillator();
  const gain = ctx.createGain();
  const shaper = ctx.createWaveShaper();
  const postFilter = ctx.createBiquadFilter();

  osc.type = (mode === 'gabber') ? 'triangle' : 'sine';
  osc.frequency.setValueAtTime(startHz, startTime);
  const dropTime = Math.max(0.025, 0.16 / (punch / 4));
  osc.frequency.exponentialRampToValueAtTime(Math.max(25, endHz), startTime + dropTime);
  osc.frequency.exponentialRampToValueAtTime(Math.max(22, endHz * 0.85), startTime + duration);

  subOsc.type = 'sine';
  subOsc.frequency.setValueAtTime(endHz * 1.5, startTime);
  subOsc.frequency.exponentialRampToValueAtTime(endHz, startTime + 0.08);
  const subGain = ctx.createGain();
  subGain.gain.setValueAtTime(Math.min(0.8, tail * 0.45), startTime);
  subGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  let noiseSrc = null;
  if (crunch > 0.02) {
    const nBuf = getSharedNoiseBuffer(ctx);
    noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = nBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(mode === 'schranz' ? 1400 : 950, startTime);
    bp.Q.setValueAtTime(2.5, startTime);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(crunch * 0.45, startTime);
    nGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 0.85);

    noiseSrc.connect(bp); bp.connect(nGain); nGain.connect(shaper);
  }

  shaper.curve = makeDistortionCurve(drive, mode);
  shaper.oversample = getLiveOversample(ctx, '4x');

  postFilter.type = 'lowpass';
  postFilter.frequency.setValueAtTime(Math.max(300, Math.min(14000, cutoff)), startTime);
  postFilter.Q.setValueAtTime(1.1, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.linearRampToValueAtTime(0.95, startTime + 0.005);
  gain.gain.setValueAtTime(0.88, startTime + Math.min(duration * 0.55, 0.28));
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(shaper);
  subOsc.connect(subGain);
  subGain.connect(shaper);
  if (dist > 0.02) {
    const distShaper = ctx.createWaveShaper();
    distShaper.curve = makeLabCurve('clip', Math.max(0, Math.min(1, dist)));
    distShaper.oversample = getLiveOversample(ctx, '4x');
    shaper.connect(distShaper);
    distShaper.connect(postFilter);
  } else {
    shaper.connect(postFilter);
  }
  postFilter.connect(gain);
  gain.connect(dest);

  osc.start(startTime); subOsc.start(startTime);
  if (noiseSrc) noiseSrc.start(startTime);
  osc.stop(startTime + duration + 0.02); subOsc.stop(startTime + duration + 0.02);
  if (noiseSrc) noiseSrc.stop(startTime + duration + 0.02);

  registerVoice(trackIdx, (stopAt) => {
    try {
      const cutAt = Math.max(ctx.currentTime, Number.isFinite(stopAt) ? stopAt : ctx.currentTime);
      gain.gain.cancelScheduledValues(cutAt);
      gain.gain.setValueAtTime(0.0001, cutAt);
      osc.stop(cutAt + 0.003); subOsc.stop(cutAt + 0.003);
      if (noiseSrc) noiseSrc.stop(cutAt + 0.003);
    } catch (e) {}
  }, startTime);
}

function triggerBass(ctx, dest, params, startTime, trackIdx = null) {
  const {
    mode = activeBassMode,
    wave = 'sawtooth',
    freq = 55,
    sub = 1.15,
    cutoff = 240,
    env = 220,
    res = 2.0,
    detune = 6,
    punch = 2,
    drive = 3.5,
    duration = 0.48
  } = params;

  const t0 = Math.max(0, startTime);
  const dur = Math.max(0.1, duration);
  const punchMul = punch > 0 ? Math.pow(2, punch / 12) : 1;
  const punchTime = t0 + Math.min(0.042, dur * 0.25);

  // 1. Sauberer, unverzerrter Mono-Sub-Layer (bleibt immer druckvoll)
  const subOsc = ctx.createOscillator();
  subOsc.type = 'sine';
  subOsc.frequency.setValueAtTime(freq * Math.min(2.0, punchMul), t0);
  if (punch > 0) subOsc.frequency.exponentialRampToValueAtTime(Math.max(24, freq), punchTime);

  const subLp = ctx.createBiquadFilter();
  subLp.type = 'lowpass';
  subLp.frequency.setValueAtTime(Math.max(120, freq * 2.2), t0);

  const subGain = ctx.createGain();
  const subLevel = Math.max(0.0001, Math.min(1.15, sub * 0.65));
  subGain.gain.setValueAtTime(0.0001, t0);
  subGain.gain.linearRampToValueAtTime(subLevel, t0 + (mode === 'offbeat' ? 0.016 : 0.005));
  subGain.gain.setValueAtTime(subLevel * 0.9, t0 + Math.max(0.03, dur * 0.72));
  subGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

  // 2. Top-Bass Oszillatoren (Saw / Square / Triangle / FM Donk)
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  let fmOsc = null;

  if (wave === 'donk' || mode === 'donk') {
    osc1.type = 'sine';
    osc2.type = 'triangle';
    fmOsc = ctx.createOscillator();
    fmOsc.type = 'sine';
    fmOsc.frequency.setValueAtTime(freq * 2.0, t0);
    const fmGain = ctx.createGain();
    fmGain.gain.setValueAtTime(freq * 5.2, t0);
    fmGain.gain.exponentialRampToValueAtTime(Math.max(1, freq * 0.35), t0 + Math.min(0.16, dur * 0.7));
    fmOsc.connect(fmGain);
    fmGain.connect(osc1.frequency);
  } else {
    osc1.type = wave;
    osc2.type = (mode === 'reese' || mode === 'dist') ? 'sawtooth' : (wave === 'square' ? 'sawtooth' : 'triangle');
  }

  osc1.frequency.setValueAtTime(freq * punchMul, t0);
  osc2.frequency.setValueAtTime(freq * punchMul, t0);
  if (punch > 0) {
    osc1.frequency.exponentialRampToValueAtTime(Math.max(24, freq), punchTime);
    osc2.frequency.exponentialRampToValueAtTime(Math.max(24, freq), punchTime);
  }
  if (detune > 0) {
    osc1.detune.setValueAtTime(-detune, t0);
    osc2.detune.setValueAtTime(detune, t0);
  }

  const topGain = ctx.createGain();
  topGain.gain.setValueAtTime(mode === 'sub' ? 0.24 : 0.68, t0);

  // Hochpass auf dem Top-Layer damit sich Sub & Zerre nicht auslöschen
  const topHp = ctx.createBiquadFilter();
  topHp.type = 'highpass';
  topHp.frequency.setValueAtTime(sub > 0.2 ? Math.min(95, freq * 1.15) : 28, t0);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  const envPeak = Math.min(12000, cutoff + Math.max(0, env));
  filter.frequency.setValueAtTime(envPeak, t0);
  filter.frequency.exponentialRampToValueAtTime(Math.max(55, cutoff), t0 + Math.min(dur * 0.85, mode === 'acid' ? 0.18 : 0.32));
  filter.Q.setValueAtTime(Math.max(0.5, res), t0);

  const shaper = ctx.createWaveShaper();
  const distMode = (mode === 'dist' || mode === 'reese') ? 'gabber' : (mode === 'acid' ? 'hardclip' : 'soft');
  shaper.curve = makeDistortionCurve(drive, distMode);
  shaper.oversample = getLiveOversample(ctx, '2x');

  const topEnvGain = ctx.createGain();
  topEnvGain.gain.setValueAtTime(0.0001, t0);
  topEnvGain.gain.linearRampToValueAtTime(0.85, t0 + (mode === 'offbeat' ? 0.018 : 0.005));
  topEnvGain.gain.setValueAtTime(0.76, t0 + Math.max(0.03, dur * 0.68));
  topEnvGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

  subOsc.connect(subLp);
  subLp.connect(subGain);
  subGain.connect(dest);

  osc1.connect(topGain);
  osc2.connect(topGain);
  topGain.connect(topHp);
  topHp.connect(filter);
  filter.connect(shaper);
  shaper.connect(topEnvGain);
  topEnvGain.connect(dest);

  const stopAt = t0 + dur + 0.025;
  subOsc.start(t0);
  osc1.start(t0);
  osc2.start(t0);
  if (fmOsc) fmOsc.start(t0);

  subOsc.stop(stopAt);
  osc1.stop(stopAt);
  osc2.stop(stopAt);
  if (fmOsc) fmOsc.stop(stopAt);

  registerVoice(trackIdx, (stopTime) => {
    try {
      const cutAt = Math.max(ctx.currentTime, Number.isFinite(stopTime) ? stopTime : ctx.currentTime);
      subGain.gain.cancelScheduledValues(cutAt);
      topEnvGain.gain.cancelScheduledValues(cutAt);
      subGain.gain.setValueAtTime(0.0001, cutAt);
      topEnvGain.gain.setValueAtTime(0.0001, cutAt);
      subOsc.stop(cutAt + 0.003);
      osc1.stop(cutAt + 0.003);
      osc2.stop(cutAt + 0.003);
      if (fmOsc) fmOsc.stop(cutAt + 0.003);
    } catch (e) {}
  }, t0);
}

function setMelodyButtonState(playing) {
  isMelodyPlaying = playing;
  const btn = document.getElementById('btn-melody-play');
  if (btn) {
    btn.innerText = playing
      ? (typeof t === 'function' ? t('m5_stop') : '■ Stoppen')
      : (typeof t === 'function' ? t('m5_play') : '▶ Komplette Melodie anhören');
  }
}

function stopMelodyPreview(silent = false) {
  melodySessionId += 1;
  if (melodyLoopTimer) {
    clearTimeout(melodyLoopTimer);
    melodyLoopTimer = null;
  }
  while (activeMelodyPreviewNodes.length > 0) {
    const fn = activeMelodyPreviewNodes.pop();
    try { fn(); } catch (e) {}
  }
  while (activeNodesByTrack[5].length > 0) {
    const fn = activeNodesByTrack[5].pop();
    try { fn(); } catch (e) {}
  }
  setMelodyButtonState(false);
  if (!silent) setStatus('MELODIE GESTOPPT');
}

function triggerLeadNote(ctx, dest, freq, dur, startTime, trackIdx = null, previewBucket = null) {
  if (!freq || freq <= 0) return;
  const preset = getMelodyPreset();
  const synthType = activeMelodySynth;
  const cutoff = parseFloat(document.getElementById('mel_cutoff')?.value || preset.cutoff);
  const detune = preset.detune;
  const rel = preset.release;
  const attackSec = 0.006;

  const noteDur = Math.max(0.03, dur);
  const t0 = Math.max(0, startTime);
  const sustainEnd = Math.max(t0 + attackSec + 0.01, t0 + noteDur);
  const totalEnd = sustainEnd + Math.max(0.04, rel);

  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const osc3 = ctx.createOscillator();

  if (synthType === 'acid303') {
    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc3.type = 'square';
    osc1.frequency.setValueAtTime(freq, t0);
    osc2.frequency.setValueAtTime(freq * 1.005, t0);
    osc3.frequency.setValueAtTime(freq * 0.5, t0);

    filter.type = 'lowpass';
    filter.Q.setValueAtTime(12, t0);
    filter.frequency.setValueAtTime(Math.min(10000, cutoff * 1.4), t0);
    filter.frequency.exponentialRampToValueAtTime(Math.max(140, cutoff * 0.25), totalEnd);
  } else if (synthType === 'screech') {
    osc1.type = 'sawtooth';
    osc2.type = 'square';
    osc3.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq * 1.02, t0);
    osc1.frequency.exponentialRampToValueAtTime(freq, t0 + Math.min(0.04, noteDur * 0.35));
    osc2.frequency.setValueAtTime(freq * 1.5, t0);
    osc3.frequency.setValueAtTime(freq * 2, t0);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(cutoff, t0);
    filter.Q.setValueAtTime(2.5, t0);
  } else if (synthType === 'pluck') {
    osc1.type = 'triangle';
    osc2.type = 'sawtooth';
    osc3.type = 'sine';
    osc1.frequency.setValueAtTime(freq, t0);
    osc2.frequency.setValueAtTime(freq * 2, t0);
    osc3.frequency.setValueAtTime(freq, t0);
    osc2.detune.setValueAtTime(detune, t0);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(12000, cutoff * 1.8), t0);
    filter.frequency.exponentialRampToValueAtTime(Math.max(160, cutoff * 0.25), totalEnd);
  } else if (synthType === 'hoover') {
    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc3.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq * 0.99, t0);
    osc1.frequency.exponentialRampToValueAtTime(freq, t0 + 0.06);
    osc2.frequency.setValueAtTime(freq * 0.5, t0);
    osc3.frequency.setValueAtTime(freq * 1.01, t0);
    osc1.detune.setValueAtTime(-detune, t0);
    osc3.detune.setValueAtTime(detune, t0);

    filter.type = 'lowpass';
    filter.Q.setValueAtTime(3.2, t0);
    filter.frequency.setValueAtTime(cutoff, t0);
  } else if (synthType === 'bell') {
    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc3.type = 'sine';
    osc1.frequency.setValueAtTime(freq, t0);
    osc2.frequency.setValueAtTime(freq * 2.76, t0);
    osc3.frequency.setValueAtTime(freq * 0.5, t0);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(12000, cutoff * 1.6), t0);
    filter.frequency.exponentialRampToValueAtTime(Math.max(220, cutoff * 0.2), totalEnd);
  } else {
    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc3.type = 'square';
    osc1.frequency.setValueAtTime(freq, t0);
    osc2.frequency.setValueAtTime(freq, t0);
    osc3.frequency.setValueAtTime(freq * 0.5, t0);
    osc1.detune.setValueAtTime(-detune, t0);
    osc2.detune.setValueAtTime(detune, t0);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, t0);
    filter.Q.setValueAtTime(3.5, t0);
  }

  gain.gain.setValueAtTime(0.0008, t0);
  gain.gain.linearRampToValueAtTime(0.42, t0 + attackSec);
  gain.gain.linearRampToValueAtTime(0.36, sustainEnd);
  gain.gain.exponentialRampToValueAtTime(0.0008, totalEnd);

  osc1.connect(filter);
  osc2.connect(filter);
  osc3.connect(filter);
  filter.connect(gain);
  gain.connect(dest);

  osc1.start(t0);
  osc2.start(t0);
  osc3.start(t0);
  osc1.stop(totalEnd + 0.02);
  osc2.stop(totalEnd + 0.02);
  osc3.stop(totalEnd + 0.02);

  const stopFn = (stopAt) => {
    try {
      const cutAt = Math.max(ctx.currentTime, Number.isFinite(stopAt) ? stopAt : ctx.currentTime);
      gain.gain.cancelScheduledValues(cutAt);
      gain.gain.setValueAtTime(0.0001, cutAt);
      osc1.stop(cutAt + 0.003);
      osc2.stop(cutAt + 0.003);
      osc3.stop(cutAt + 0.003);
    } catch (e) {}
  };

  if (Array.isArray(previewBucket)) {
    previewBucket.push(stopFn);
  } else {
    registerVoice(trackIdx, stopFn, startTime);
  }
}

function triggerSnare(ctx, dest, params, startTime, trackIdx = null) {
  const {
    mode = activeSnareMode,
    bodyType = 'drum',
    toneHz = 210,
    bodyMix = 1.1,
    metalMix = 0.15,
    snap = 2.2,
    noiseMix = 0.65,
    duration = 0.24,
    filterHz = 1200,
    cutoffHz = 8500,
    drive = 4.0
  } = params;

  const t0 = Math.max(0, startTime);
  const dur = Math.max(0.05, duration);
  const stopAt = t0 + dur + 0.03;
  const activeNodes = [];
  const activeGains = [];

  const shaper = ctx.createWaveShaper();
  const distMode = (mode === 'uptempo' || bodyType === 'metal')
    ? 'industrial'
    : (bodyType === 'hollow' ? 'hardclip' : 'soft');
  shaper.curve = makeDistortionCurve(drive, distMode);
  shaper.oversample = getLiveOversample(ctx, '2x');

  const postLp = ctx.createBiquadFilter();
  postLp.type = 'lowpass';
  postLp.frequency.setValueAtTime(Math.max(800, Math.min(14000, cutoffHz)), t0);
  postLp.Q.setValueAtTime(0.9, t0);

  shaper.connect(postLp);
  postLp.connect(dest);

  // 1. Optionaler Noise-Teppich (nur wenn noiseMix > 0.01 -> sonst 0% Rauschen!)
  if (noiseMix > 0.01) {
    const noiseBuffer = getSharedNoiseBuffer(ctx);
    const noiseOffset = Math.random() * Math.max(0, noiseBuffer.duration - dur - 0.03);
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = mode === 'clap' ? 'bandpass' : 'highpass';
    filter.frequency.setValueAtTime(filterHz, t0);
    if (mode === 'clap') filter.Q.setValueAtTime(2.4, t0);

    const noiseGain = ctx.createGain();
    const nLevel = Math.max(0.001, noiseMix);
    if (mode === 'clap') {
      noiseGain.gain.setValueAtTime(0.001, t0);
      noiseGain.gain.linearRampToValueAtTime(nLevel, t0 + 0.003);
      noiseGain.gain.setValueAtTime(nLevel * 0.12, t0 + 0.011);
      noiseGain.gain.linearRampToValueAtTime(nLevel, t0 + 0.018);
      noiseGain.gain.setValueAtTime(nLevel * 0.14, t0 + 0.026);
      noiseGain.gain.linearRampToValueAtTime(nLevel * 0.95, t0 + 0.033);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    } else {
      noiseGain.gain.setValueAtTime(nLevel, t0);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    }

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(shaper);
    noise.start(t0, noiseOffset, dur + 0.02);
    activeNodes.push(noise);
    activeGains.push(noiseGain);
  }

  // 2. Tonaler Kessel / Body (5 echte Synthese-Typen statt nur 1 Oszillator!)
  if (bodyMix > 0.01) {
    const bodyBus = ctx.createGain();
    bodyBus.gain.setValueAtTime(bodyMix, t0);

    if (bodyType === 'hollow') {
      const hollowBp = ctx.createBiquadFilter();
      hollowBp.type = 'peaking';
      hollowBp.frequency.setValueAtTime(Math.max(260, toneHz * 2.1), t0);
      hollowBp.Q.setValueAtTime(3.6, t0);
      hollowBp.gain.setValueAtTime(11, t0);
      bodyBus.connect(hollowBp);
      hollowBp.connect(shaper);
    } else if (bodyType === 'wood') {
      const woodBp = ctx.createBiquadFilter();
      woodBp.type = 'bandpass';
      woodBp.frequency.setValueAtTime(Math.max(420, toneHz * 2.3), t0);
      woodBp.Q.setValueAtTime(3.2, t0);
      bodyBus.connect(woodBp);
      woodBp.connect(shaper);
    } else {
      bodyBus.connect(shaper);
    }

    // Primär-Membran (Pitch-Sweep)
    const osc1 = ctx.createOscillator();
    osc1.type = bodyType === 'laser' ? 'sawtooth' : (bodyType === 'wood' ? 'square' : 'triangle');
    const startF = Math.max(80, toneHz * snap * 0.72);
    const endF = bodyType === 'laser'
      ? Math.max(40, toneHz * 0.14)
      : (bodyType === 'wood' ? Math.max(120, toneHz * 0.85) : Math.max(65, toneHz * 0.58));
    const sweepDur = bodyType === 'laser' ? dur * 0.85 : Math.min(0.095, dur * 0.55);
    osc1.frequency.setValueAtTime(startF, t0);
    osc1.frequency.exponentialRampToValueAtTime(endF, t0 + sweepDur);

    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.95, t0);
    g1.gain.exponentialRampToValueAtTime(0.001, t0 + Math.min(dur, bodyType === 'wood' ? 0.09 : dur * 0.82));
    osc1.connect(g1);
    g1.connect(bodyBus);
    osc1.start(t0);
    osc1.stop(stopAt);
    activeNodes.push(osc1);
    activeGains.push(g1);

    // Zweite Membran / Oberton-Kessel (808/909/Wood/Hollow)
    const osc2 = ctx.createOscillator();
    osc2.type = bodyType === 'metal' ? 'square' : 'sine';
    const ratio2 = bodyType === 'metal' ? 1.47 : (bodyType === 'wood' ? 1.62 : 1.54);
    osc2.frequency.setValueAtTime(Math.max(110, toneHz * ratio2 * (snap * 0.55)), t0);
    osc2.frequency.exponentialRampToValueAtTime(Math.max(90, toneHz * ratio2 * 0.85), t0 + Math.min(0.07, dur * 0.5));

    const g2 = ctx.createGain();
    const level2 = bodyType === 'metal' ? 0.65 : (bodyType === 'hollow' ? 0.72 : 0.48);
    g2.gain.setValueAtTime(level2, t0);
    g2.gain.exponentialRampToValueAtTime(0.001, t0 + Math.min(dur * 0.75, bodyType === 'wood' ? 0.07 : 0.19));
    osc2.connect(g2);
    g2.connect(bodyBus);
    osc2.start(t0);
    osc2.stop(stopAt);
    activeNodes.push(osc2);
    activeGains.push(g2);

    // 3. Metall / FM-Clang Layer (inharmonische Obertöne ohne weißes Rauschen!)
    if (metalMix > 0.02 || bodyType === 'metal') {
      const mAmt = Math.max(bodyType === 'metal' ? 0.65 : 0, metalMix);
      const fmCarrier = ctx.createOscillator();
      const fmMod = ctx.createOscillator();
      const fmDepth = ctx.createGain();
      const fmOut = ctx.createGain();

      fmCarrier.type = 'triangle';
      fmMod.type = 'square';
      fmCarrier.frequency.setValueAtTime(toneHz * 2.13, t0);
      fmMod.frequency.setValueAtTime(toneHz * 3.41, t0);

      fmDepth.gain.setValueAtTime(toneHz * (4.5 * mAmt), t0);
      fmDepth.gain.exponentialRampToValueAtTime(10, t0 + Math.min(dur * 0.85, 0.22));

      fmOut.gain.setValueAtTime(0.55 * mAmt, t0);
      fmOut.gain.exponentialRampToValueAtTime(0.001, t0 + dur * 0.92);

      fmMod.connect(fmDepth);
      fmDepth.connect(fmCarrier.frequency);
      fmCarrier.connect(fmOut);
      fmOut.connect(bodyBus);

      fmCarrier.start(t0);
      fmMod.start(t0);
      fmCarrier.stop(stopAt);
      fmMod.stop(stopAt);
      activeNodes.push(fmCarrier, fmMod);
      activeGains.push(fmOut);
    }
  }

  registerVoice(trackIdx, (stopTime) => {
    try {
      const cutAt = Math.max(ctx.currentTime, Number.isFinite(stopTime) ? stopTime : ctx.currentTime);
      activeGains.forEach(g => {
        g.gain.cancelScheduledValues(cutAt);
        g.gain.setValueAtTime(0.0001, cutAt);
      });
      activeNodes.forEach(n => {
        try { n.stop(cutAt + 0.003); } catch (e) {}
      });
    } catch (e) {}
  }, t0);
}

function triggerUptempoKick(ctx, dest, params, startTime, trackIdx = null) {
  const {
    mode = activeUptempoMode,
    startHz = 780,
    endHz = 54,
    toneHz = 8800,
    zaag = 1.35,
    snapMs = 24,
    drive = 40,
    duration = 0.28
  } = params;

  const isDeep = mode === 'deep' || mode === 'deepzaag' || startHz < 360;
  const t0 = Math.max(0, startTime);
  const dur = Math.max(0.14, duration);
  const snapSec = Math.max(0.01, Math.min(dur * 0.36, snapMs / 1000));
  const dipTime = t0 + snapSec;
  const tailStart = dipTime + 0.006; // Kurzer Gated-Dip zwischen Tok und Tail!

  // 1. Sub-Body mit schnellem Drop + kurzem Dip hinter dem Tok
  const bodyOsc = ctx.createOscillator();
  bodyOsc.type = mode === 'terror' ? 'triangle' : 'sine';
  const bodyTop = mode === 'piep'
    ? Math.max(1100, startHz * 2.1)
    : mode === 'terror'
      ? Math.max(1300, startHz * 2.0)
      : isDeep
        ? Math.max(120, startHz * 1.45)
        : Math.max(420, startHz * 1.5);
  bodyOsc.frequency.setValueAtTime(bodyTop, t0);
  bodyOsc.frequency.exponentialRampToValueAtTime(Math.max(30, endHz * 1.15), dipTime);
  bodyOsc.frequency.exponentialRampToValueAtTime(Math.max(26, endHz), t0 + dur * 0.75);
  bodyOsc.frequency.setValueAtTime(Math.max(26, endHz), t0 + dur);

  const bodyGain = ctx.createGain();
  bodyGain.gain.setValueAtTime(isDeep ? 1.4 : 1.25, t0);
  bodyGain.gain.setValueAtTime(mode === 'piep' ? 0.35 : 0.48, dipTime);
  bodyGain.gain.linearRampToValueAtTime(isDeep ? 1.28 : 1.15, tailStart + 0.008);
  bodyGain.gain.setValueAtTime(isDeep ? 1.22 : 1.1, t0 + dur - 0.025);
  bodyGain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

  // 2. Resonanter Piep-/Tok-Transient vorne (bei tiefen Kicks auch wirklich tief!)
  const tokOsc = ctx.createOscillator();
  tokOsc.type = mode === 'piep' ? 'sine' : 'triangle';
  const tokStartHz = mode === 'piep'
    ? Math.max(1600, startHz * 2.2)
    : mode === 'terror'
      ? Math.max(1550, startHz * 2.0)
      : isDeep
        ? Math.max(150, startHz * 1.65)
        : Math.max(600, startHz * 1.75);
  const tokEndHz = mode === 'piep'
    ? Math.max(480, startHz * 0.58)
    : isDeep
      ? Math.max(55, startHz * 0.38)
      : Math.max(180, startHz * 0.34);
  const tokLen = Math.min(dur * 0.35, snapSec * (mode === 'piep' ? 1.35 : 1.05));
  tokOsc.frequency.setValueAtTime(tokStartHz, t0);
  tokOsc.frequency.exponentialRampToValueAtTime(tokEndHz, t0 + tokLen);

  const tokFilter = ctx.createBiquadFilter();
  tokFilter.type = mode === 'piep' ? 'bandpass' : 'peaking';
  tokFilter.frequency.setValueAtTime(mode === 'piep' ? 1550 : (isDeep ? Math.max(220, startHz * 1.8) : 1200), t0);
  tokFilter.Q.setValueAtTime(mode === 'piep' ? 5.2 : (isDeep ? 1.8 : 2.2), t0);
  if (tokFilter.type === 'peaking') tokFilter.gain.setValueAtTime(isDeep ? 7.5 : 11, t0);

  const tokGain = ctx.createGain();
  const tokLevel = mode === 'piep' ? 1.85 : mode === 'terror' ? 1.35 : (isDeep ? 0.85 : 1.05);
  tokGain.gain.setValueAtTime(tokLevel, t0);
  tokGain.gain.exponentialRampToValueAtTime(0.001, t0 + tokLen);

  // 3. Echter Uptempo Zaag-Tail (fetter tiefer Sawtooth + 2. Harmonische direkt in den Clipper)
  const zaagOsc1 = ctx.createOscillator();
  const zaagOsc2 = ctx.createOscillator();
  zaagOsc1.type = 'sawtooth';
  zaagOsc2.type = mode === 'terror' ? 'square' : 'sawtooth';

  const zaagBaseHz = Math.max(28, endHz);
  zaagOsc1.frequency.setValueAtTime(zaagBaseHz, t0);
  zaagOsc2.frequency.setValueAtTime(zaagBaseHz * (mode === 'piep' ? 2.0 : 1.0), t0);
  zaagOsc1.detune.setValueAtTime((mode === 'zaag' || mode === 'deepzaag') ? -14 : -6, t0);
  zaagOsc2.detune.setValueAtTime((mode === 'zaag' || mode === 'deepzaag') ? 16 : 9, t0);

  const zaagFilter = ctx.createBiquadFilter();
  if (mode === 'deep') {
    zaagFilter.type = 'lowpass';
    zaagFilter.frequency.setValueAtTime(Math.min(2200, Math.max(380, toneHz * 0.65)), t0);
    zaagFilter.Q.setValueAtTime(1.4, t0);
  } else if (mode === 'deepzaag') {
    zaagFilter.type = 'lowpass';
    zaagFilter.frequency.setValueAtTime(Math.min(3400, Math.max(500, toneHz * 0.8)), t0);
    zaagFilter.Q.setValueAtTime(1.8, t0);
  } else if (mode === 'zaag') {
    zaagFilter.type = 'lowpass';
    zaagFilter.frequency.setValueAtTime(4200, t0);
    zaagFilter.Q.setValueAtTime(1.6, t0);
  } else if (mode === 'piep') {
    zaagFilter.type = 'bandpass';
    zaagFilter.frequency.setValueAtTime(1450, t0);
    zaagFilter.Q.setValueAtTime(2.2, t0);
  } else {
    zaagFilter.type = 'lowpass';
    zaagFilter.frequency.setValueAtTime(5500, t0);
    zaagFilter.Q.setValueAtTime(1.2, t0);
  }

  const zaagGain = ctx.createGain();
  const zaagLevel = Math.max(0.001, zaag * ((mode === 'zaag' || mode === 'deepzaag') ? 1.35 : mode === 'piep' ? 0.85 : 1.15));
  zaagGain.gain.setValueAtTime(0.0001, t0);
  zaagGain.gain.setValueAtTime(0.0001, dipTime);
  zaagGain.gain.linearRampToValueAtTime(zaagLevel, tailStart + 0.008);
  zaagGain.gain.setValueAtTime(zaagLevel, t0 + dur - 0.025);
  zaagGain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

  // 4. Zweistufige Hardcore-Distortion-Kette (Crunch-Boost -> Asym Clip -> Hollow Scoop + Sizzle -> Brickwall)
  const preEq = ctx.createBiquadFilter();
  preEq.type = 'peaking';
  preEq.frequency.setValueAtTime(isDeep ? 115 : (mode === 'piep' ? 1350 : mode === 'zaag' ? 180 : 820), t0);
  preEq.Q.setValueAtTime(mode === 'piep' ? 2.2 : 1.2, t0);
  preEq.gain.setValueAtTime(isDeep ? 13 : (mode === 'piep' ? 11 : 12), t0);

  const shaper1 = ctx.createWaveShaper();
  const curveMode = (mode === 'deep' || mode === 'deepzaag') ? 'zaag' : mode;
  shaper1.curve = makeDistortionCurve(drive, curveMode);
  shaper1.oversample = getLiveOversample(ctx, '4x');

  const midScoop = ctx.createBiquadFilter();
  midScoop.type = 'peaking';
  midScoop.frequency.setValueAtTime(isDeep ? 420 : 340, t0);
  midScoop.Q.setValueAtTime(1.3, t0);
  midScoop.gain.setValueAtTime((mode === 'zaag' || isDeep) ? -7.5 : -6.5, t0);

  const biteEq = ctx.createBiquadFilter();
  biteEq.type = 'peaking';
  biteEq.frequency.setValueAtTime(isDeep ? 1200 : (mode === 'piep' ? 2200 : 2750), t0);
  biteEq.Q.setValueAtTime(1.4, t0);
  biteEq.gain.setValueAtTime(isDeep ? 4.0 : (mode === 'piep' ? 10.5 : 9.5), t0);

  const shaper2 = ctx.createWaveShaper();
  shaper2.curve = makeLabCurve('clip', Math.min(1, 0.55 + drive / 90));
  shaper2.oversample = getLiveOversample(ctx, '4x');

  const subTightHp = ctx.createBiquadFilter();
  subTightHp.type = 'highpass';
  subTightHp.frequency.setValueAtTime(isDeep ? 26 : 36, t0);

  const fizzLp = ctx.createBiquadFilter();
  fizzLp.type = 'lowpass';
  fizzLp.frequency.setValueAtTime(Math.max(550, Math.min(13000, toneHz)), t0);

  // 5. Straffer Sub-Punch-Anker direkt im Tail (bei Deep Uptempo extra fett!)
  const subAnchor = ctx.createOscillator();
  subAnchor.type = 'sine';
  subAnchor.frequency.setValueAtTime(Math.max(32, endHz * 1.25), t0);
  subAnchor.frequency.exponentialRampToValueAtTime(Math.max(28, endHz), dipTime + 0.02);
  const subAnchorGain = ctx.createGain();
  const anchorLvl = isDeep ? 0.85 : (mode === 'zaag' ? 0.55 : 0.45);
  subAnchorGain.gain.setValueAtTime(0.0001, t0);
  subAnchorGain.gain.setValueAtTime(0.0001, dipTime);
  subAnchorGain.gain.linearRampToValueAtTime(anchorLvl, tailStart + 0.008);
  subAnchorGain.gain.setValueAtTime(anchorLvl * 0.94, t0 + dur - 0.025);
  subAnchorGain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

  // 6. Hartes Uptempo-Plateau (voll laut bis zum Ende, dann schneller Cut)
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.001, t0);
  masterGain.gain.linearRampToValueAtTime(0.98, t0 + 0.0015);
  masterGain.gain.setValueAtTime(0.96, t0 + Math.max(0.04, dur - 0.02));
  masterGain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

  bodyOsc.connect(bodyGain);
  bodyGain.connect(preEq);

  tokOsc.connect(tokFilter);
  tokFilter.connect(tokGain);
  tokGain.connect(preEq);

  zaagOsc1.connect(zaagFilter);
  zaagOsc2.connect(zaagFilter);
  zaagFilter.connect(zaagGain);
  zaagGain.connect(preEq);

  preEq.connect(shaper1);
  shaper1.connect(midScoop);
  midScoop.connect(biteEq);
  biteEq.connect(shaper2);
  shaper2.connect(subTightHp);
  subTightHp.connect(fizzLp);
  fizzLp.connect(masterGain);

  subAnchor.connect(subAnchorGain);
  subAnchorGain.connect(masterGain);

  masterGain.connect(dest);

  const stopAt = t0 + dur + 0.02;
  bodyOsc.start(t0);
  tokOsc.start(t0);
  zaagOsc1.start(t0);
  zaagOsc2.start(t0);
  subAnchor.start(t0);

  bodyOsc.stop(stopAt);
  tokOsc.stop(t0 + tokLen + 0.02);
  zaagOsc1.stop(stopAt);
  zaagOsc2.stop(stopAt);
  subAnchor.stop(stopAt);

  registerVoice(trackIdx, (stopAt) => {
    try {
      const cutAt = Math.max(ctx.currentTime, Number.isFinite(stopAt) ? stopAt : ctx.currentTime);
      masterGain.gain.cancelScheduledValues(cutAt);
      masterGain.gain.setValueAtTime(0.0001, cutAt);
      bodyOsc.stop(cutAt + 0.003);
      tokOsc.stop(cutAt + 0.003);
      zaagOsc1.stop(cutAt + 0.003);
      zaagOsc2.stop(cutAt + 0.003);
      subAnchor.stop(cutAt + 0.003);
    } catch (e) {}
  }, t0);
}

/* =========================================================================
   4. ABSPIELEN & .WAV-EXPORT
   ========================================================================= */
function audioBufferToWav(buffer) {
  const numOfChan = buffer.numberOfChannels;
  const length = buffer.length * numOfChan * 2 + 44;
  const out = new ArrayBuffer(length);
  const view = new DataView(out);
  let offset = 0;
  let pos = 0;
  const setUint16 = d => { view.setUint16(pos, d, true); pos += 2; };
  const setUint32 = d => { view.setUint32(pos, d, true); pos += 4; };

  setUint32(0x46464952); setUint32(length - 8); setUint32(0x45564157);
  setUint32(0x20746d66); setUint32(16); setUint16(1); setUint16(numOfChan);
  setUint32(buffer.sampleRate); setUint32(buffer.sampleRate * 2 * numOfChan);
  setUint16(numOfChan * 2); setUint16(16); setUint32(0x61746164); setUint32(length - pos - 4);

  const channels = [];
  for (let i = 0; i < numOfChan; i++) channels.push(buffer.getChannelData(i));
  while (pos < length) {
    for (let i = 0; i < numOfChan; i++) {
      let sample = Math.max(-1, Math.min(1, channels[i][offset]));
      sample = sample < 0 ? sample * 0x8000 : sample * 0x7FFF;
      view.setInt16(pos, sample, true); pos += 2;
    }
    offset++;
  }
  return new Blob([out], { type: 'audio/wav' });
}

function shortTag(map, key, fallback) {
  return map[key] || fallback;
}

function downloadHardtekkKick() {
  const p = getHardtekkParams();
  const tag = shortTag({
    soft: 'SOFT',
    hard: 'HARD',
    industrial: 'IND',
    gabber: 'GAB',
    schranz: 'SCHR',
    hardtechno: 'HTEC'
  }, p.mode, 'KICK');
  renderAndDownload(p.duration + 0.05, `K_${tag}_${Math.round(p.startHz)}.wav`,
    (ctx, dest) => triggerKick(ctx, dest, p, 0));
}

function downloadBass() {
  const p = getBassParams();
  const tag = shortTag({ sub: 'SUB', offbeat: 'SAW', reese: 'REE', donk: 'DNK', acid: 'ACD', dist: 'DST' }, p.mode, 'BAS');
  renderAndDownload(p.duration + 0.05, `B_${tag}_${Math.round(p.freq)}.wav`,
    (ctx, dest) => triggerBass(ctx, dest, p, 0));
}

function downloadHatRoll() {
  const hits = parseInt(document.getElementById('hat_hits').value, 10);
  const bpm = parseFloat(document.getElementById('bpm').value);
  const stepSec = (60 / bpm) / 4;
  renderAndDownload(hits * stepSec + 0.2, `HAT_${hits}X.wav`, (ctx, dest) => {
    for (let i = 0; i < hits; i++) triggerHiHat(ctx, dest, i * stepSec, i === hits - 1);
  });
}

function downloadMelody() {
  const bpm = Math.round(getMelodyBpm());
  const bars = getMelodyBars();
  const stepSec = (60 / bpm) / 2;
  const gate = parseFloat(document.getElementById('melody_gate')?.value || 1.0);
  const rel = getMelodyPreset().release;
  const notes = getActiveMelodyFrequencies();
  const totalDur = notes.length * stepSec + rel + 0.75;

  renderAndDownload(totalDur, `MEL_${bars}T_${bpm}.wav`, (ctx, dest) => {
    const chain = createEchoChain(ctx, dest, stepSec);
    notes.forEach((f, idx) => triggerLeadNote(ctx, chain.input, f, stepSec * gate, idx * stepSec));
  });
}

function writeVarLen(val) {
  const bytes = [val & 0x7f];
  let v = val >> 7;
  while (v > 0) {
    bytes.unshift((v & 0x7f) | 0x80);
    v >>= 7;
  }
  return bytes;
}

function downloadMelodyMidi() {
  const bpm = Math.round(getMelodyBpm());
  const bars = getMelodyBars();
  const gate = parseFloat(document.getElementById('melody_gate')?.value || 1.0);
  const notes = getActiveMelodyFrequencies();
  const ppq = 480;
  const stepTicks = ppq / 2; // 8tel-Note
  const noteTicks = Math.max(40, Math.round(stepTicks * Math.min(0.95, gate)));
  const usPerBeat = Math.round(60000000 / bpm);

  const track = [];
  // Tempo Meta-Event
  track.push(0x00, 0xff, 0x51, 0x03, (usPerBeat >> 16) & 0xff, (usPerBeat >> 8) & 0xff, usPerBeat & 0xff);

  let pendingDelta = 0;
  notes.forEach((freq) => {
    if (!freq || freq <= 0) {
      pendingDelta += stepTicks;
      return;
    }
    const midiNote = Math.max(24, Math.min(108, Math.round(69 + 12 * Math.log2(freq / 440))));
    track.push(...writeVarLen(pendingDelta), 0x90, midiNote, 110);
    track.push(...writeVarLen(noteTicks), 0x80, midiNote, 0);
    pendingDelta = Math.max(0, stepTicks - noteTicks);
  });
  track.push(0x00, 0xff, 0x2f, 0x00); // End of Track

  const header = [
    0x4d, 0x54, 0x68, 0x64, 0x00, 0x00, 0x00, 0x06,
    0x00, 0x00, 0x00, 0x01, (ppq >> 8) & 0xff, ppq & 0xff,
    0x4d, 0x54, 0x72, 0x6b,
    (track.length >> 24) & 0xff, (track.length >> 16) & 0xff, (track.length >> 8) & 0xff, track.length & 0xff
  ];

  const blob = new Blob([new Uint8Array([...header, ...track])], { type: 'audio/midi' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `MEL_${bars}T_${bpm}.mid`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  setStatus(`EXPORTED MIDI: MEL_${bars}T_${bpm}.mid`);
}

function downloadSnare() {
  const p = getSnareParams();
  const tag = shortTag({ snare: 'SNR', punch808: '808', metal: 'MTL', raw: 'RAW', clap: 'CLP', rim: 'RIM', uptempo: 'UPT', laser: 'LSR' }, p.mode, 'SNR');
  renderAndDownload(p.duration + 0.08, `${tag}_${Math.round(p.toneHz)}.wav`,
    (ctx, dest) => triggerSnare(ctx, dest, p, 0));
}

function downloadUptempoKick() {
  const p = getUptempoParams();
  const tag = shortTag({ deep: 'DEEP', deepzaag: 'DZAG', piep: 'PIEP', zaag: 'ZAAG', terror: 'TER' }, p.mode, 'UP');
  renderAndDownload(p.duration + 0.05, `UP_${tag}_${Math.round(p.endHz)}.wav`,
    (ctx, dest) => triggerUptempoKick(ctx, dest, p, 0));
}

function downloadFullSequencer() {
  const bpm = Math.round(parseFloat(document.getElementById('bpm').value) || 180);
  const bars = parseInt(document.getElementById('seq_export_bars')?.value || '4', 10);
  const totalSteps = bars * 16;
  const stepSec = (60 / bpm) / 4;
  const gate = parseFloat(document.getElementById('melody_gate')?.value || 1.0);
  const rel = getMelodyPreset().release;
  const notes = getActiveMelodyFrequencies();
  const hardParams = getHardtekkParams();
  const labSeqParams = getLabParams();
  const upParams = getUptempoParams();
  const bassParams = getBassParams();
  const snareParams = getSnareParams();

  const totalDur = totalSteps * stepSec + Math.max(0.8, rel + 0.6);

  renderAndDownload(totalDur, `LOOP_${bars}T_${bpm}.wav`, (ctx, dest) => {
    const out0 = getTrackOut(ctx, dest, 0);
    const out1 = getTrackOut(ctx, dest, 1);
    const out2 = getTrackOut(ctx, dest, 2);
    const out3 = getTrackOut(ctx, dest, 3);
    const out4 = getTrackOut(ctx, dest, 4);
    const out5 = getTrackOut(ctx, dest, 5);
    const chain5 = createEchoChain(ctx, out5, stepSec);

    for (let s = 0; s < totalSteps; s++) {
      const t = s * stepSec;
      const laneStep = s % 16;

      if (sequenceGrid[0][laneStep]) {
        if (useLabKickInSeq) {
        triggerLabKick(ctx, out0, labSeqParams, t);
      } else {
        triggerKick(ctx, out0, hardParams, t);
      }
      }
      if (sequenceGrid[1][laneStep]) {
        triggerUptempoKick(ctx, out1, upParams, t);
      }
      if (sequenceGrid[2][laneStep]) {
        triggerBass(ctx, out2, bassParams, t);
      }
      if (sequenceGrid[3][laneStep]) {
        triggerSnare(ctx, out3, snareParams, t);
      }
      if (sequenceGrid[4][laneStep]) {
        triggerHiHat(ctx, out4, t, laneStep % 4 === 2);
      }
      if (sequenceGrid[5][laneStep] && notes.length > 0) {
        const freq = notes[s % notes.length];
        triggerLeadNote(ctx, chain5.input, freq, stepSec * 1.4 * gate, t);
      }
    }
  });
}

async function playHardtekkKick() {
  if (!requireLoginOnly()) return;
  const ctx = await ensureAudioReady();
  triggerKick(ctx, getMasterOut(), getHardtekkParams(), ctx.currentTime, 0);
  setStatus(`PLAYING: ${KICK_PRESETS[activeKickMode].label}`);
}

function loadKickFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const mode = params.get('kick');
  if (!mode) return;

  setKickMode(mode);
  if (params.has('start'))  setControlValue('start_hz', 'num-start', params.get('start'));
  if (params.has('end'))    setControlValue('end_hz', 'num-end', params.get('end'));
  if (params.has('punch'))  setControlValue('kick_punch', 'num-punch', params.get('punch'));
  if (params.has('tail'))   setControlValue('kick_tail', 'num-tail', params.get('tail'));
  if (params.has('drive'))  setControlValue('drive', 'num-drive', params.get('drive'));
  if (params.has('cutoff')) setControlValue('kick_cutoff', 'num-kick-cutoff', params.get('cutoff'));
  if (params.has('dur'))    setControlValue('dauer', 'num-dauer', params.get('dur'));

  setStatus('KICK AUS TEIL-LINK GELADEN!');
}

function shareHardtekkKick() {
  const p = getHardtekkParams();
  const url = new URL(window.location.href);

  url.searchParams.set('kick', p.mode);
  url.searchParams.set('start', p.startHz);
  url.searchParams.set('end', p.endHz);
  url.searchParams.set('punch', p.punch);
  url.searchParams.set('tail', p.tail);
  url.searchParams.set('drive', p.drive);
  url.searchParams.set('cutoff', p.cutoff);
  url.searchParams.set('dur', p.duration);

  navigator.clipboard?.writeText(url.toString()).catch(() => {});
  setStatus('KICK-LINK KOPIERT!');
  alert('Kick-Link kopiert:\n' + url.toString());
}

async function playBass() {
  if (!requireLoginOnly()) return;
  const ctx = await ensureAudioReady();
  triggerBass(ctx, getMasterOut(), getBassParams(), ctx.currentTime, 2);
  setStatus(`PLAYING: ${BASS_PRESETS[activeBassMode].label}`);
}

async function playHatRoll() {
  if (!requireLoginOnly()) return;
  const ctx = await ensureAudioReady();
  const hits = parseInt(document.getElementById('hat_hits').value, 10);
  const bpm = parseFloat(document.getElementById('bpm').value);
  const stepSec = (60 / bpm) / 4;
  for (let i = 0; i < hits; i++) {
    triggerHiHat(ctx, getMasterOut(), ctx.currentTime + 0.02 + i * stepSec, i === hits - 1, null);
  }
  setStatus(`PLAYING: ${hits}x HAT ROLL`);
}

function toggleMelodyPreview() {
  if (isMelodyPlaying) {
    stopMelodyPreview();
  } else {
    playMelody();
  }
}

async function playMelody() {
  if (!requireLoginOnly()) return;
  const ctx = await ensureAudioReady();
  stopMelodyPreview(true);

  melodySessionId += 1;
  const currentSession = melodySessionId;
  const dest = getMasterOut();
  const startBase = ctx.currentTime + 0.03;

  const bpm = getMelodyBpm();
  const bars = getMelodyBars();
  const stepSec = (60 / bpm) / 2;
  const gate = parseFloat(document.getElementById('melody_gate')?.value || 1.0);
  const rel = getMelodyPreset().release;
  const notes = getActiveMelodyFrequencies();
  const echoBus = getSharedEchoBus(ctx, dest, stepSec);

  for (let idx = 0; idx < notes.length; idx++) {
    triggerLeadNote(
      ctx,
      echoBus,
      notes[idx],
      stepSec * gate,
      startBase + idx * stepSec,
      null,
      activeMelodyPreviewNodes
    );
    setTimeout(() => {
      if (currentSession === melodySessionId && isMelodyPlaying) {
        renderMelodyNoteGrid(idx % 8);
      }
    }, Math.round(idx * stepSec * 1000));
  }

  const totalSec = notes.length * stepSec + rel + 0.2;
  setMelodyButtonState(true);
  setStatus(`MELODIE LÄUFT: ${bars} TAKTE (${(notes.length * stepSec).toFixed(1)}s)`);

  melodyLoopTimer = setTimeout(() => {
    if (currentSession === melodySessionId) {
      activeMelodyPreviewNodes.length = 0;
      setMelodyButtonState(false);
      renderMelodyNoteGrid(-1);
      setStatus('MELODIE FERTIG');
    }
  }, Math.ceil(totalSec * 1000));
}

async function playSnare() {
  if (!requireLoginOnly()) return;
  const ctx = await ensureAudioReady();
  const p = getSnareParams();
  triggerSnare(ctx, getMasterOut(), p, ctx.currentTime, 3);
  setStatus(`PLAYING: ${SNARE_PRESETS[activeSnareMode].label}`);
}

async function playUptempoKick() {
  if (!requireLoginOnly()) return;
  const ctx = await ensureAudioReady();
  triggerUptempoKick(ctx, getMasterOut(), getUptempoParams(), ctx.currentTime, 1);
  setStatus(`PLAYING: ${UPTEMPO_PRESETS[activeUptempoMode].label}`);
}

function randomizeMelody() {
  const scales = Object.keys(MELODY_SCALES);
  document.getElementById('melody_pattern').value = 'random';
  document.getElementById('melody_scale').value = scales[Math.floor(Math.random() * scales.length)];
  buildMelodyNotes();
  playMelody();
}

function getDownloadCount() {
  try {
    return parseInt(localStorage.getItem(DOWNLOAD_COUNT_KEY) || '0', 10) || 0;
  } catch (e) {
    return 0;
  }
}

function updateDownloadCounterUI() {
  const el = document.getElementById('wav-download-count');
  if (el) el.innerText = String(getDownloadCount());
}

function incrementDownloadCounter() {
  const next = getDownloadCount() + 1;
  try {
    localStorage.setItem(DOWNLOAD_COUNT_KEY, String(next));
  } catch (e) {}
  updateDownloadCounterUI();
  return next;
}

async function renderAndDownload(durationSec, filename, renderFn) {
  if (!(await consumeExportCredit())) return;
  const sampleRate = 44100;
  const offlineCtx = new OfflineAudioContext(1, Math.ceil(sampleRate * durationSec), sampleRate);
  const limiter = offlineCtx.createDynamicsCompressor();
  limiter.threshold.setValueAtTime(-3.0, 0);
  limiter.knee.setValueAtTime(2.0, 0);
  limiter.ratio.setValueAtTime(16.0, 0);
  limiter.attack.setValueAtTime(0.002, 0);
  limiter.release.setValueAtTime(0.08, 0);
  limiter.connect(offlineCtx.destination);
  renderFn(offlineCtx, limiter);
  const renderedBuffer = await offlineCtx.startRendering();
  const wavBlob = audioBufferToWav(renderedBuffer);
  const url = URL.createObjectURL(wavBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  setStatus('EXPORTED: ' + filename);
  incrementDownloadCounter();
}

/* =========================================================================
   5. SEQUENZER, SAMPLE-LIBRARY & START
   ========================================================================= */
function clearSequencer() {
  for (let t = 0; t < sequenceGrid.length; t++) sequenceGrid[t].fill(0);
  renderSequencerUI();
}

function handleAudioUpload(event) {
  const files = Array.from(event.target.files || []);
  const container = document.getElementById('sample-library-list');

  files.forEach(file => {
    if (!file.type.startsWith('audio/')) return;
    const blobUrl = URL.createObjectURL(file);

    const card = document.createElement('div');
    card.className = 'sample-item';

    const top = document.createElement('div');
    top.className = 'sample-top';

    const title = document.createElement('span');
    title.className = 'sample-title';
    title.textContent = file.name.slice(0, 60);

    const chip = document.createElement('span');
    chip.className = 'chip orange';
    chip.textContent = 'UPLOAD';

    top.appendChild(title);
    top.appendChild(chip);

    const audio = document.createElement('audio');
    audio.controls = true;
    audio.preload = 'metadata';
    audio.src = blobUrl;
    audio.style.width = '100%';
    audio.style.height = '36px';

    card.appendChild(top);
    card.appendChild(audio);
    container.prepend(card);
  });
}

function loadPresetPattern(type) {
  if (type === 'hardtekk') {
    setControlValue('bpm', 'num-bpm', 180);
    document.getElementById('header-bpm').innerText = 180;
    setKickMode('hard');
    setBassMode('offbeat');
    setSnareMode('snare');
    sequenceGrid[0] = [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,1,0];
    sequenceGrid[1] = [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0];
    sequenceGrid[2] = [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0];
    sequenceGrid[3] = [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1];
    sequenceGrid[4] = [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,1,1,1];
    sequenceGrid[5] = [1,0,1,1, 0,1,0,1, 1,0,1,1, 0,1,1,0];
  } else {
    setControlValue('bpm', 'num-bpm', 210);
    document.getElementById('header-bpm').innerText = 210;
    setUptempoMode('zaag');
    setBassMode('sub');
    setSnareMode('clap');
    sequenceGrid[0] = [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0];
    sequenceGrid[1] = [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,1,1,1];
    sequenceGrid[2] = [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,0,0];
    sequenceGrid[3] = [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,1,0];
    sequenceGrid[4] = [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,1,1,1];
    sequenceGrid[5] = [1,1,0,1, 1,0,1,0, 1,1,0,1, 1,1,1,0];
  }
  updateMelodyDurationUI();
  renderSequencerUI();
}

function playStepSounds(step, scheduledTime = null) {
  const ctx = getAudioCtx();
  const baseDest = getMasterOut();
  const now = Number.isFinite(scheduledTime) ? scheduledTime : ctx.currentTime;
  const bpm = parseFloat(document.getElementById('bpm').value);
  const stepSec = (60 / bpm) / 4;
  const gate = parseFloat(document.getElementById('melody_gate')?.value || 0.95);
  const notes = getActiveMelodyFrequencies();

  if (sequenceGrid[0][step]) {
    if (useLabKickInSeq) {
      triggerLabKick(ctx, getTrackOut(ctx, baseDest, 0), getLabParams(), now, 0);
    } else {
      triggerKick(ctx, getTrackOut(ctx, baseDest, 0), getHardtekkParams(), now, 0);
    }
  }
  if (sequenceGrid[1][step]) {
    triggerUptempoKick(ctx, getTrackOut(ctx, baseDest, 1), getUptempoParams(), now, 1);
  }
  if (sequenceGrid[2][step]) {
    triggerBass(ctx, getTrackOut(ctx, baseDest, 2), getBassParams(), now, 2);
  }
  if (sequenceGrid[3][step]) {
    triggerSnare(ctx, getTrackOut(ctx, baseDest, 3), getSnareParams(), now, 3);
  }
  if (sequenceGrid[4][step]) {
    triggerHiHat(ctx, getTrackOut(ctx, baseDest, 4), now, step % 4 === 2, 4);
  }
  if (sequenceGrid[5][step] && notes.length > 0) {
    const echoBus = getMelodyTrackEchoBus(ctx, baseDest, stepSec);
    const freq = notes[seqMelodyStepIndex % notes.length];
    triggerLeadNote(ctx, echoBus, freq, stepSec * 1.4 * gate, now, 5);
  }
  seqMelodyStepIndex += 1;
}

function renderSampleLibrary() {
  const container = document.getElementById('sample-library-list');
  container.innerHTML = '';

  presetSamples.forEach(item => {
    const card = document.createElement('div');
    card.className = 'sample-item';

    const top = document.createElement('div');
    top.className = 'sample-top';

    const title = document.createElement('span');
    title.className = 'sample-title';
    title.textContent = item.title;

    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = item.type;

    top.appendChild(title);
    top.appendChild(chip);

    const actions = document.createElement('div');
    actions.className = 'actions';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'btn btn-cyan';
    playBtn.textContent = '▶ Anhören';
    playBtn.onclick = () => {
      if (item.generator === 'hardtekk') { setKickMode('hard'); playHardtekkKick(); }
      else if (item.generator === 'industrial') { setKickMode('industrial'); playHardtekkKick(); }
      else if (item.generator === 'uptempo_zaag') { setUptempoMode('zaag'); playUptempoKick(); }
      else if (item.generator === 'uptempo_piep') { setUptempoMode('piep'); playUptempoKick(); }
      else if (item.generator === 'bass') { setBassMode('sub'); playBass(); }
      else playMelody();
    };

    const dlBtn = document.createElement('button');
    dlBtn.type = 'button';
    dlBtn.className = 'btn btn-ghost';
    dlBtn.textContent = '⬇ .WAV';
    dlBtn.onclick = () => {
      if (item.generator === 'hardtekk') { setKickMode('hard'); downloadHardtekkKick(); }
      else if (item.generator === 'industrial') { setKickMode('industrial'); downloadHardtekkKick(); }
      else if (item.generator === 'uptempo_zaag') { setUptempoMode('zaag'); downloadUptempoKick(); }
      else if (item.generator === 'uptempo_piep') { setUptempoMode('piep'); downloadUptempoKick(); }
      else if (item.generator === 'bass') { setBassMode('sub'); downloadBass(); }
      else downloadMelody();
    };

    actions.appendChild(playBtn);
    actions.appendChild(dlBtn);
    card.appendChild(top);
    card.appendChild(actions);
    container.appendChild(card);
  });
}

function renderSequencerUI() {
  const container = document.getElementById('sequencer-rows');
  container.innerHTML = '';
  const trackNames = ['01 KICK', '02 UPTEMPO', '03 BASS', '04 SNARE', '05 HI-HAT', '06 MELODY'];

  trackNames.forEach((name, tIdx) => {
    const row = document.createElement('div');
    row.className = 'seq-row';

    const controls = document.createElement('div');
    controls.className = 'seq-track-controls';

    const label = document.createElement('div');
    label.className = 'seq-label';
    label.innerText = name;

    const rightControls = document.createElement('div');
    rightControls.className = 'seq-track-meta';

    const volWrap = document.createElement('div');
    volWrap.className = 'seq-vol-wrap';
    volWrap.title = 'Spur-Lautstärke';

    const volSlider = document.createElement('input');
    volSlider.type = 'range';
    volSlider.className = 'seq-vol-slider';
    volSlider.min = '0';
    volSlider.max = '1.3';
    volSlider.step = '0.05';
    volSlider.value = String(trackVolumes[tIdx]);

    const volVal = document.createElement('span');
    volVal.className = 'seq-vol-val';
    volVal.innerText = `${Math.round(trackVolumes[tIdx] * 100)}%`;

    volSlider.oninput = () => {
      const v = parseFloat(volSlider.value);
      trackVolumes[tIdx] = v;
      volVal.innerText = `${Math.round(v * 100)}%`;
      if (tIdx === 5 && melodyEchoBus && melodyEchoBus.trackGain) {
        melodyEchoBus.trackGain.gain.setValueAtTime(Math.max(0, Math.min(1.5, v)), getAudioCtx().currentTime);
      }
    };

    volWrap.appendChild(volSlider);
    volWrap.appendChild(volVal);

    const vBtn = document.createElement('button');
    vBtn.type = 'button';
    const isPoly = trackVoiceModes[tIdx] === 'poly';
    vBtn.className = 'voice-btn' + (isPoly ? ' poly' : '');
    vBtn.innerText = isPoly ? 'POLY' : 'MONO';
    vBtn.onclick = () => {
      trackVoiceModes[tIdx] = trackVoiceModes[tIdx] === 'mono' ? 'poly' : 'mono';
      renderSequencerUI();
    };

    rightControls.appendChild(volWrap);
    rightControls.appendChild(vBtn);

    controls.appendChild(label);
    controls.appendChild(rightControls);
    row.appendChild(controls);

    const stepsWrap = document.createElement('div');
    stepsWrap.className = 'seq-steps';

    for (let s = 0; s < 16; s++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'step-btn';
      btn.id = `step-${tIdx}-${s}`;
      btn.innerText = s + 1;
      if (sequenceGrid[tIdx][s]) {
        btn.classList.add('on');
        if (tIdx === 0 || tIdx === 2) btn.classList.add('cyan');
        if (tIdx === 5) btn.classList.add('purple');
      }
      btn.onclick = () => {
        sequenceGrid[tIdx][s] = sequenceGrid[tIdx][s] ? 0 : 1;
        btn.classList.toggle('on');
        if (tIdx === 0 || tIdx === 2) btn.classList.toggle('cyan', !!sequenceGrid[tIdx][s]);
        if (tIdx === 5) btn.classList.toggle('purple', !!sequenceGrid[tIdx][s]);
      };
      stepsWrap.appendChild(btn);
    }
    row.appendChild(stepsWrap);
    container.appendChild(row);
  });
}

function setActiveStepUI(step) {
  if (step === lastVisualStep) return;
  lastVisualStep = step;
  document.querySelectorAll('.step-btn.now').forEach(el => el.classList.remove('now'));
  if (step < 0) return;
  for (let t = 0; t < sequenceGrid.length; t++) {
    const el = document.getElementById(`step-${t}-${step}`);
    if (el) el.classList.add('now');
  }
}

function drawSequencerPlayhead() {
  if (!isPlaying) return;
  const ctx = getAudioCtx();
  let drawStep = lastVisualStep;
  while (seqVisualQueue.length > 0 && seqVisualQueue[0].time <= ctx.currentTime + 0.015) {
    drawStep = seqVisualQueue.shift().step;
  }
  if (drawStep >= 0 && drawStep !== lastVisualStep) {
    setActiveStepUI(drawStep);
  }
  seqVisualRaf = requestAnimationFrame(drawSequencerPlayhead);
}

function schedulerTick() {
  if (!isPlaying) return;
  const ctx = getAudioCtx();
  const bpm = parseFloat(document.getElementById('bpm')?.value) || 180;
  const stepSec = (60 / bpm) / 4;

  // Prevent burst-catching-up if tab was backgrounded
  if (nextNoteTime < ctx.currentTime - 0.15) {
    nextNoteTime = ctx.currentTime + 0.02;
  }

  while (nextNoteTime < ctx.currentTime + SEQ_SCHEDULE_AHEAD_SEC) {
    playStepSounds(currentStep, nextNoteTime);
    seqVisualQueue.push({ step: currentStep, time: nextNoteTime });
    nextNoteTime += stepSec;
    currentStep = (currentStep + 1) % 16;
  }
}

function startSeqClock() {
  stopSeqClock();
  try {
    const workerSrc = `let id=null;self.onmessage=e=>{if(e.data==='start'){clearInterval(id);id=setInterval(()=>self.postMessage('tick'),${SEQ_LOOKAHEAD_MS});}else if(e.data==='stop'){clearInterval(id);id=null;}};`;
    const blobUrl = URL.createObjectURL(new Blob([workerSrc], { type: 'application/javascript' }));
    seqClockWorker = new Worker(blobUrl);
    URL.revokeObjectURL(blobUrl);
    seqClockWorker.onmessage = () => schedulerTick();
    seqClockWorker.postMessage('start');
    return;
  } catch (e) {}
  stepTimer = setInterval(schedulerTick, SEQ_LOOKAHEAD_MS);
}

function stopSeqClock() {
  if (seqClockWorker) {
    try { seqClockWorker.postMessage('stop'); seqClockWorker.terminate(); } catch (e) {}
    seqClockWorker = null;
  }
  if (stepTimer) {
    clearInterval(stepTimer);
    stepTimer = null;
  }
}

async function toggleSequencer() {
  const btn = document.getElementById('btn-seq-play');
  if (isPlaying) {
    isPlaying = false;
    stopSeqClock();
    if (seqVisualRaf) cancelAnimationFrame(seqVisualRaf);
    seqVisualRaf = null;
    seqVisualQueue.length = 0;
    setActiveStepUI(-1);
    btn.innerText = '▶ START';
    setStatus('SEQUENCER STOPPED');
    if (typeof window.refreshVisibleModuleWaves === 'function') {
      requestAnimationFrame(window.refreshVisibleModuleWaves);
    }
  } else {
    if (!requireLoginOnly()) return;
    stopMelodyPreview();
    const ctx = await ensureAudioReady();
    isPlaying = true;
    currentStep = 0;
    seqMelodyStepIndex = 0;
    lastVisualStep = -1;
    seqVisualQueue.length = 0;
    nextNoteTime = ctx.currentTime + 0.06;
    btn.innerText = '■ STOP';
    setStatus('LIVE LOOPING');
    schedulerTick();
    startSeqClock();
    seqVisualRaf = requestAnimationFrame(drawSequencerPlayhead);
  }
}

/* =========================================================================
   6. OFFENE FIXES / NOTIZBLOCK (LOKAL)
   ========================================================================= */
const FIX_NOTES_STORAGE_KEY = 'sventekk_open_fixes_v1';

function initFixNotesBox() {
  const ta = document.getElementById('dev-fix-notes');
  const statusEl = document.getElementById('fix-notes-status');
  if (!ta) return;

  try {
    const saved = localStorage.getItem(FIX_NOTES_STORAGE_KEY);
    if (saved !== null) ta.value = saved;
  } catch (e) {}

  ta.addEventListener('input', () => {
    try {
      localStorage.setItem(FIX_NOTES_STORAGE_KEY, ta.value);
      if (statusEl) {
        statusEl.style.color = 'var(--text-dim)';
        statusEl.innerText = 'Automatisch gespeichert';
      }
    } catch (e) {}
  });
}

function saveFixNotes() {
  const ta = document.getElementById('dev-fix-notes');
  const statusEl = document.getElementById('fix-notes-status');
  if (!ta) return;
  try {
    localStorage.setItem(FIX_NOTES_STORAGE_KEY, ta.value);
    if (statusEl) {
      statusEl.style.color = '#6ee7b7';
      statusEl.innerText = '✔ Fix-Notizen gespeichert';
    }
  } catch (e) {
    if (statusEl) {
      statusEl.style.color = '#fca5a5';
      statusEl.innerText = 'Speichern im Browser nicht möglich';
    }
  }
}

function clearFixNotes() {
  const ta = document.getElementById('dev-fix-notes');
  const statusEl = document.getElementById('fix-notes-status');
  if (ta) ta.value = '';
  try { localStorage.removeItem(FIX_NOTES_STORAGE_KEY); } catch (e) {}
  if (statusEl) {
    statusEl.style.color = 'var(--text-dim)';
    statusEl.innerText = 'Notizen geleert';
  }
}

/* =========================================================================
   7. LIVE-OSZILLOSKOP, PRESET-SNAP
   ========================================================================= */
function drawLabStyleWaveformData(canvas, data) {
  const c2 = canvas.getContext('2d');
  if (!c2 || !data || !data.length) return;
  const w = canvas.width;
  const h = canvas.height;
  c2.fillStyle = '#07070b';
  c2.fillRect(0, 0, w, h);
  c2.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  c2.lineWidth = 1;
  c2.beginPath();
  c2.moveTo(0, h / 2);
  c2.lineTo(w, h / 2);
  c2.stroke();

  const step = 2;
  const cols = Math.floor(w / step);
  const chunk = Math.max(1, Math.floor(data.length / cols));
  c2.lineWidth = 0.9;
  for (let col = 0; col < cols; col++) {
    let mn = 0;
    let mx = 0;
    const start = col * chunk;
    for (let i = 0; i < chunk && start + i < data.length; i++) {
      const v = data[start + i];
      if (v < mn) mn = v;
      if (v > mx) mx = v;
    }
    const x = col * step + 0.5;
    const hot = Math.max(Math.abs(mn), Math.abs(mx)) > 0.82;
    c2.strokeStyle = hot ? '#ff8c52' : '#00f0ff';
    c2.beginPath();
    c2.moveTo(x, h / 2 - mx * (h * 0.41));
    c2.lineTo(x, h / 2 - mn * (h * 0.41));
    c2.stroke();
  }
}

function buildFallbackWaveBuffer(modId, numSamples) {
  const out = new Float32Array(numSamples);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const detNoise = (i) => {
    const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    return (x - Math.floor(x)) * 2 - 1;
  };
  if (modId === 'mod_drop' && typeof getDropParams === 'function') {
    const p = getDropParams();
    const riserAmt = clamp(p.riser ?? 0.9, 0, 1.2);
    const rollAmt = clamp(p.roll ?? 1.0, 0, 1.2);
    const gapFrac = p.gapBeats > 0 ? clamp(p.gapBeats * 0.07, 0.05, 0.16) : 0;
    const dropPoint = 0.72;
    const gapStart = dropPoint - gapFrac;
    for (let i = 0; i < numSamples; i++) {
      const tNorm = i / numSamples;
      if (tNorm < gapStart) {
        const prog = tNorm / Math.max(0.01, gapStart);
        const riser = Math.sin(tNorm * 2 * Math.PI * (24 + prog * 110)) * prog * 0.55 * riserAmt;
        const rollRate = prog > 0.5 ? 32 : 16;
        const rollEnv = Math.exp(-((tNorm * rollRate) % 1) * 6.0);
        const roll = detNoise(i) * rollEnv * prog * 0.5 * rollAmt;
        out[i] = clamp(riser + roll, -1, 1);
      } else if (tNorm < dropPoint) {
        out[i] = 0;
      } else {
        const dt = (tNorm - dropPoint) / (1 - dropPoint);
        const impEnv = Math.exp(-dt * 2.8) * clamp(p.impact ?? 1.0, 0.3, 1.3);
        out[i] = clamp(Math.tanh(Math.sin(dt * 2 * Math.PI * 36) * (2.6 + (p.drive || 6) * 0.35)) * impEnv, -1, 1);
      }
    }
    return out;
  }
  if (modId === 'mod_melody') {
    for (let i = 0; i < numSamples; i++) {
      const tNorm = i / numSamples;
      const step = Math.floor(tNorm * 8);
      const local = (tNorm * 8) - step;
      const env = Math.exp(-local * 3.4);
      const pitchMul = 1.0 + ((step * 3) % 5) * 0.25;
      const s = Math.sin(tNorm * 2 * Math.PI * 45 * pitchMul) * 0.65 + (2 * ((tNorm * 45 * pitchMul) % 1) - 1) * 0.35;
      out[i] = clamp(s * env, -1, 1);
    }
    return out;
  }
  for (let i = 0; i < numSamples; i++) {
    const tNorm = i / numSamples;
    const env = Math.sin(tNorm * Math.PI);
    out[i] = Math.sin(tNorm * 2 * Math.PI * 32) * env * 0.65;
  }
  return out;
}

const moduleWaveSeqMap = new WeakMap();

async function updateModuleWaveForCard(card) {
  if (!card || isPlaying) return;
  const modId = card.getAttribute('data-help-mod') || '';
  if (modId === 'mod_lab') {
    if (typeof drawLabPreview === 'function') drawLabPreview();
    return;
  }
  const cv = card.querySelector('.module-wave-canvas');
  if (!cv) return;

  const mySeq = (moduleWaveSeqMap.get(card) || 0) + 1;
  moduleWaveSeqMap.set(card, mySeq);

  try {
    if (typeof OfflineAudioContext !== 'undefined') {
      const sr = 24000;
      let dur = 0.4;
      let renderFn = null;

      if (modId === 'mod_kick' && typeof getHardtekkParams === 'function' && typeof triggerKick === 'function') {
        const p = getHardtekkParams();
        dur = Math.max(0.12, Math.min(1.2, (p.duration || 0.38) + 0.04));
        renderFn = (off) => triggerKick(off, off.destination, p, 0);
      } else if (modId === 'mod_uptempo' && typeof getUptempoParams === 'function' && typeof triggerUptempoKick === 'function') {
        const p = getUptempoParams();
        dur = Math.max(0.1, Math.min(1.0, (p.duration || 0.28) + 0.04));
        renderFn = (off) => triggerUptempoKick(off, off.destination, p, 0);
      } else if (modId === 'mod_bass' && typeof getBassParams === 'function' && typeof triggerBass === 'function') {
        const p = getBassParams();
        dur = Math.max(0.15, Math.min(1.2, (p.duration || 0.48) + 0.04));
        renderFn = (off) => triggerBass(off, off.destination, p, 0);
      } else if (modId === 'mod_snare' && typeof getSnareParams === 'function' && typeof triggerSnare === 'function') {
        const p = getSnareParams();
        dur = Math.max(0.08, Math.min(0.8, (p.duration || 0.22) + 0.04));
        renderFn = (off) => triggerSnare(off, off.destination, p, 0);
      } else if (modId === 'mod_melody' && typeof getActiveMelodyFrequencies === 'function' && typeof triggerLeadNote === 'function') {
        const bpm = typeof getMelodyBpm === 'function' ? getMelodyBpm() : 180;
        const stepSec = (60 / bpm) / 2;
        const gate = parseFloat(document.getElementById('melody_gate')?.value || 1.0);
        const rel = typeof getMelodyPreset === 'function' ? (getMelodyPreset().release || 0.2) : 0.2;
        const notes = getActiveMelodyFrequencies().slice(0, 8);
        dur = Math.max(0.4, Math.min(2.8, notes.length * stepSec + rel + 0.2));
        renderFn = (off) => {
          const chain = typeof createEchoChain === 'function' ? createEchoChain(off, off.destination, stepSec) : { input: off.destination };
          notes.forEach((f, idx) => {
            if (f > 0) triggerLeadNote(off, chain.input, f, stepSec * gate, idx * stepSec);
          });
        };
      }

      if (renderFn) {
        const off = new OfflineAudioContext(1, Math.ceil(sr * dur), sr);
        renderFn(off);
        const buf = await off.startRendering();
        if (moduleWaveSeqMap.get(card) !== mySeq) return;
        drawLabStyleWaveformData(cv, buf.getChannelData(0));
        return;
      }
    }
  } catch (e) {}

  if (moduleWaveSeqMap.get(card) !== mySeq) return;
  drawLabStyleWaveformData(cv, buildFallbackWaveBuffer(modId, 2400));
}

function initModuleWaveforms() {
  const cards = document.querySelectorAll('.synth-card');
  cards.forEach((card, idx) => {
    const modId = card.getAttribute('data-help-mod') || '';

    // Beim Hardtekk Kick Lab gibt es #lab-scope schon unten -> nur den Ausblenden-Button daneben setzen!
    if (modId === 'mod_lab') {
      const labScope = card.querySelector('#lab-scope');
      if (labScope && !card.querySelector('.module-wave-toggle')) {
        const prevLabel = labScope.previousElementSibling;
        const headRow = document.createElement('div');
        headRow.className = 'module-wave-head';

        const lbl = document.createElement('span');
        lbl.className = 'lab-pill-label';
        lbl.style.margin = '0';
        lbl.textContent = prevLabel ? prevLabel.textContent : 'Kick-Wellenform (Vorschau, orange = hartes Clipping)';

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'module-wave-toggle active';
        toggleBtn.setAttribute('aria-expanded', 'true');
        toggleBtn.textContent = 'Ausblenden';

        headRow.appendChild(lbl);
        headRow.appendChild(toggleBtn);
        if (prevLabel) prevLabel.replaceWith(headRow);
        else labScope.parentNode.insertBefore(headRow, labScope);

        toggleBtn.addEventListener('click', () => {
          const open = labScope.style.display === 'none';
          labScope.style.display = open ? 'block' : 'none';
          toggleBtn.classList.toggle('active', open);
          toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
          toggleBtn.textContent = open ? 'Ausblenden' : 'Wellenform anzeigen';
          if (open && typeof drawLabPreview === 'function') drawLabPreview();
        });
      }
      return;
    }

    if (card.querySelector('.module-wave-wrap')) return;
    const actionsEl = card.querySelector('.actions');
    const contentDiv = card.firstElementChild;
    const targetParent = (contentDiv && contentDiv !== actionsEl) ? contentDiv : card;

    const wrap = document.createElement('div');
    wrap.className = 'module-wave-wrap';

    const headRow = document.createElement('div');
    headRow.className = 'module-wave-head';

    const lbl = document.createElement('span');
    lbl.className = 'lab-pill-label';
    lbl.style.margin = '0';
    lbl.textContent = 'Wellenform (Vorschau, orange = hartes Clipping)';

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'module-wave-toggle active';
    toggleBtn.setAttribute('aria-expanded', 'true');
    toggleBtn.textContent = 'Ausblenden';

    headRow.appendChild(lbl);
    headRow.appendChild(toggleBtn);

    const cv = document.createElement('canvas');
    cv.className = 'lab-scope module-wave-canvas';
    cv.width = 720;
    cv.height = 96;
    cv.setAttribute('aria-label', 'Wellenform Vorschau Modul ' + (idx + 1));

    wrap.appendChild(headRow);
    wrap.appendChild(cv);

    if (targetParent === card && actionsEl) {
      card.insertBefore(wrap, actionsEl);
    } else {
      targetParent.appendChild(wrap);
    }

    toggleBtn.addEventListener('click', () => {
      const open = cv.style.display === 'none';
      cv.style.display = open ? 'block' : 'none';
      toggleBtn.classList.toggle('active', open);
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggleBtn.textContent = open ? 'Ausblenden' : 'Wellenform anzeigen';
      if (open) updateModuleWaveForCard(card);
    });

    let debounceTimer = null;
    const scheduleRefresh = () => {
      if (cv.style.display === 'none' || card.offsetParent === null) return;
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => updateModuleWaveForCard(card), isPlaying ? 260 : 75);
    };

    card.addEventListener('input', scheduleRefresh);
    card.addEventListener('change', scheduleRefresh);
    card.addEventListener('click', (e) => {
      if (e.target && e.target.closest('button') && !e.target.closest('.module-wave-toggle')) {
        setTimeout(() => {
          card.querySelectorAll('input[type="range"]').forEach(updateSliderFill);
          scheduleRefresh();
        }, 35);
      }
    });

    // Lazy-Render: nur aktuell sichtbare Karten direkt beim Start berechnen!
    if (card.offsetParent !== null) {
      updateModuleWaveForCard(card);
    }
  });
}

window.refreshVisibleModuleWaves = function () {
  document.querySelectorAll('.synth-card').forEach((card) => {
    const cv = card.querySelector('.module-wave-canvas');
    if (card.offsetParent !== null && (!cv || cv.style.display !== 'none')) {
      card.querySelectorAll('input[type="range"]').forEach(updateSliderFill);
      updateModuleWaveForCard(card);
    }
  });
};

function drawWaveformOnCanvas(canvas, data, peak, running) {
  const ctx2d = canvas.getContext('2d');
  if (!ctx2d) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx2d.fillStyle = '#07070b';
  ctx2d.fillRect(0, 0, w, h);

  ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx2d.lineWidth = 1;
  ctx2d.beginPath();
  ctx2d.moveTo(0, h / 2);
  ctx2d.lineTo(w, h / 2);
  ctx2d.stroke();

  if (running && data) {
    const grad = ctx2d.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#00f0ff');
    grad.addColorStop(0.55, peak > 0.72 ? '#ff5500' : '#00f0ff');
    grad.addColorStop(1, '#a855f7');

    ctx2d.strokeStyle = grad;
    ctx2d.lineWidth = peak > 0.04 ? 2.2 : 1.4;
    ctx2d.beginPath();

    const sliceW = w / data.length;
    for (let i = 0; i < data.length; i++) {
      const v = (data[i] - 128) / 128;
      const y = (h / 2) + v * (h * 0.44);
      const x = i * sliceW;
      if (i === 0) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
  } else {
    ctx2d.strokeStyle = 'rgba(0, 240, 255, 0.45)';
    ctx2d.lineWidth = 1.5;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h / 2);
    ctx2d.lineTo(w, h / 2);
    ctx2d.stroke();
  }
}

function updateSliderFill(el) {
  if (!el) return;
  const min = parseFloat(el.min || '0');
  const max = parseFloat(el.max || '100');
  const val = parseFloat(el.value || '0');
  const pct = max > min ? Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100)) : 0;
  el.style.setProperty('--slider-pct', pct.toFixed(1) + '%');
}

function initSliderProgressFills() {
  const sliders = document.querySelectorAll('input[type="range"]');
  sliders.forEach((s) => {
    updateSliderFill(s);
    s.addEventListener('input', () => updateSliderFill(s), { passive: true });
    s.addEventListener('change', () => updateSliderFill(s), { passive: true });
  });
}

function initDawShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) return;

    if (e.code === 'Space') {
      if (tag === 'button') return;
      e.preventDefault();
      if (typeof toggleSequencer === 'function') toggleSequencer();
      return;
    }
    const key = (e.key || '').toLowerCase();
    if (key === 'k' && typeof playHardtekkKick === 'function') playHardtekkKick();
    else if (key === 'u' && typeof playUptempoKick === 'function') playUptempoKick();
    else if (key === 'l' && typeof playLabKick === 'function') playLabKick();
    else if (key === 'b' && typeof playBass === 'function') playBass();
    else if (key === 's' && typeof playSnare === 'function') playSnare();
  });
}

function initOscilloscope() {
  initModuleWaveforms();
  initSliderProgressFills();
  initDawShortcuts();
  const mainCanvas = document.getElementById('studio-scope');
  const statusBox = document.querySelector('.studio-status-box');
  let silentFrames = 0;
  let drewIdleOnce = false;
  let lastGlowActive = false;

  function drawScope() {
    if (document.hidden) {
      setTimeout(() => requestAnimationFrame(drawScope), 250);
      return;
    }

    let peak = 0;
    const running = Boolean(masterAnalyser && scopeData && audioCtx && audioCtx.state === 'running');
    if (running) {
      masterAnalyser.getByteTimeDomainData(scopeData);
      for (let i = 0; i < scopeData.length; i++) {
        const amp = Math.abs((scopeData[i] - 128) / 128);
        if (amp > peak) peak = amp;
      }
    }

    if (peak > 0.002) {
      silentFrames = 0;
      drewIdleOnce = false;
    } else {
      silentFrames++;
    }

    if (statusBox) {
      if (peak > 0.05) {
        const glowAlpha = Math.min(0.65, peak * 0.72).toFixed(2);
        const spread = Math.round(8 + peak * 18);
        const rgb = peak > 0.72 ? '255, 85, 0' : '0, 240, 255';
        statusBox.style.borderColor = `rgba(${rgb}, ${glowAlpha})`;
        statusBox.style.boxShadow = `0 0 ${spread}px rgba(${rgb}, ${(peak * 0.35).toFixed(2)})`;
        lastGlowActive = true;
      } else if (lastGlowActive) {
        statusBox.style.borderColor = '';
        statusBox.style.boxShadow = '';
        lastGlowActive = false;
      }
    }

    // Im Ruhezustand nur 1x die Nulllinie zeichnen und auf ~6 FPS drosseln (0% Idle-CPU/GPU!)
    if (!running || silentFrames > 35) {
      if (!drewIdleOnce && mainCanvas) {
        drawWaveformOnCanvas(mainCanvas, scopeData, 0, false);
        drewIdleOnce = true;
      }
      setTimeout(() => requestAnimationFrame(drawScope), 160);
      return;
    }

    if (mainCanvas) {
      drawWaveformOnCanvas(mainCanvas, scopeData, peak, running);
    }

    requestAnimationFrame(drawScope);
  }
  drawScope();
}

function captureModulePreset(mod) {
  if (mod === 'uptempo') return getUptempoParams();
  if (mod === 'bass') return getBassParams();
  return getHardtekkParams();
}

function applyModulePreset(mod, params) {
  if (!params || typeof params !== 'object') return;
  if (mod === 'uptempo') {
    if (params.mode && UPTEMPO_PRESETS[params.mode]) setUptempoMode(params.mode);
    if (params.startHz !== undefined) setControlValue('up_start', 'num-up-start', params.startHz);
    if (params.endHz !== undefined) setControlValue('up_end', 'num-up-end', params.endHz);
    if (params.toneHz !== undefined) setControlValue('up_tone', 'num-up-tone', params.toneHz);
    if (params.zaag !== undefined) setControlValue('up_zaag', 'num-up-zaag', params.zaag);
    if (params.snapMs !== undefined) setControlValue('up_snap', 'num-up-snap', params.snapMs);
    if (params.drive !== undefined) setControlValue('up_drive', 'num-up-drive', params.drive);
    if (params.duration !== undefined) setControlValue('up_dauer', 'num-up-dauer', params.duration);
    playUptempoKick();
  } else if (mod === 'bass') {
    if (params.mode && BASS_PRESETS[params.mode]) setBassMode(params.mode);
    if (params.wave && document.getElementById('bass_wave')) document.getElementById('bass_wave').value = params.wave;
    if (params.freq !== undefined) setControlValue('bass_freq', 'num-bass-freq', params.freq);
    if (params.sub !== undefined) setControlValue('bass_sub', 'num-bass-sub', params.sub);
    if (params.cutoff !== undefined) setControlValue('bass_cutoff', 'num-bass-cutoff', params.cutoff);
    if (params.env !== undefined) setControlValue('bass_env', 'num-bass-env', params.env);
    if (params.res !== undefined) setControlValue('bass_res', 'num-bass-res', params.res);
    if (params.detune !== undefined) setControlValue('bass_detune', 'num-bass-detune', params.detune);
    if (params.punch !== undefined) setControlValue('bass_punch', 'num-bass-punch', params.punch);
    if (params.drive !== undefined) setControlValue('bass_drive', 'num-bass-drive', params.drive);
    if (params.duration !== undefined) setControlValue('bass_dauer', 'num-bass-dauer', params.duration);
    updateBassNoteReadout(document.getElementById('bass_freq')?.value || 55);
    playBass();
  } else {
    if (params.mode && KICK_PRESETS[params.mode]) setKickMode(params.mode);
    if (params.startHz !== undefined) setControlValue('start_hz', 'num-start', params.startHz);
    if (params.endHz !== undefined) setControlValue('end_hz', 'num-end', params.endHz);
    if (params.punch !== undefined) setControlValue('kick_punch', 'num-punch', params.punch);
    if (params.tail !== undefined) setControlValue('kick_tail', 'num-tail', params.tail);
    if (params.crunch !== undefined) setControlValue('kick_crunch', 'num-crunch', params.crunch);
    if (params.drive !== undefined) setControlValue('drive', 'num-drive', params.drive);
    if (params.dist !== undefined) setControlValue('kick_dist', 'num-kick-dist', params.dist);
    if (params.cutoff !== undefined) setControlValue('kick_cutoff', 'num-kick-cutoff', params.cutoff);
    if (params.duration !== undefined) setControlValue('dauer', 'num-dauer', params.duration);
    playHardtekkKick();
  }
}

/* =========================================================================
   8. HARDTEKK KICK LAB (DISTORTION NUR FÜR KICKS)
   ========================================================================= */
const LAB_PRESETS = {
  tekk:    { label: 'TEKK PUNCH',     tag: 'TEKK', base: 'sine',     start: 260, end: 48, dauer: 0.42, sat: 0.55, clip: 0.50, fold: 0.15, crush: 0.00, sub: 0.40, mid: 5, bite: 4, cutoff: 8800 },
  schranz: { label: 'SCHRANZ RUMBLE', tag: 'SCHR', base: 'triangle', start: 220, end: 44, dauer: 0.55, sat: 0.70, clip: 0.60, fold: 0.25, crush: 0.10, sub: 0.50, mid: 7, bite: 3, cutoff: 7600 },
  gabber:  { label: 'GABBER CRUNCH',  tag: 'GAB',  base: 'triangle', start: 420, end: 52, dauer: 0.38, sat: 0.85, clip: 0.85, fold: 0.10, crush: 0.25, sub: 0.30, mid: 3, bite: 6, cutoff: 10200 },
  terror:  { label: 'TERROR CLIP',    tag: 'TER',  base: 'click',    start: 520, end: 56, dauer: 0.30, sat: 0.90, clip: 0.95, fold: 0.55, crush: 0.45, sub: 0.25, mid: 4, bite: 9, cutoff: 11500 }
};

const LAB_CONTROLS = [
  ['lab_start', 'num-lab-start', 'start'],
  ['lab_end', 'num-lab-end', 'end'],
  ['lab_dauer', 'num-lab-dauer', 'dauer'],
  ['lab_sat', 'num-lab-sat', 'sat'],
  ['lab_clip', 'num-lab-clip', 'clip'],
  ['lab_fold', 'num-lab-fold', 'fold'],
  ['lab_crush', 'num-lab-crush', 'crush'],
  ['lab_sub', 'num-lab-sub', 'sub'],
  ['lab_mid', 'num-lab-mid', 'mid'],
  ['lab_bite', 'num-lab-bite', 'bite'],
  ['lab_cutoff', 'num-lab-cutoff', 'cutoff']
];

let activeLabPreset = 'tekk';
let activeLabBase = 'sine';
let useLabKickInSeq = false;
let labPreviewTimer = null;
let labPreviewSeq = 0;
const labCurveCache = new Map();

function makeLabCurve(kind, amount) {
  const key = `${kind}:${amount.toFixed(2)}`;
  if (labCurveCache.has(key)) return labCurveCache.get(key);

  const n = 8192;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / (n - 1) - 1;
    let y;
    if (kind === 'sat') {
      const k = 1 + amount * 9;
      y = Math.tanh(x * k) / Math.tanh(k);
    } else if (kind === 'clip') {
      const g = 1 + amount * 7;
      const thr = 1 - amount * 0.45;
      y = Math.max(-thr, Math.min(thr, x * g)) / thr;
    } else if (kind === 'fold') {
      const g = 1 + amount * 3.2;
      y = Math.sin(x * g * Math.PI / 2);
    } else {
      const bits = 16 - amount * 13;
      const lv = Math.pow(2, bits) / 2;
      y = Math.round(x * lv) / lv;
    }
    curve[i] = Math.max(-1, Math.min(1, y));
  }
  labCurveCache.set(key, curve);
  return curve;
}

function getLabParams() {
  const num = (id, def) => {
    const v = parseFloat(document.getElementById(id)?.value);
    return Number.isNaN(v) ? def : v;
  };
  return {
    base: activeLabBase,
    tag: activeLabPreset === 'custom' ? 'LAB' : (LAB_PRESETS[activeLabPreset]?.tag || 'LAB'),
    startHz: num('lab_start', 260),
    endHz: num('lab_end', 48),
    duration: num('lab_dauer', 0.42),
    sat: num('lab_sat', 0.55),
    clip: num('lab_clip', 0.5),
    fold: num('lab_fold', 0.15),
    crush: num('lab_crush', 0),
    sub: num('lab_sub', 0.4),
    midCut: num('lab_mid', 5),
    bite: num('lab_bite', 4),
    cutoff: num('lab_cutoff', 8800)
  };
}

function triggerLabKick(ctx, dest, params, startTime, trackIdx = null) {
  const {
    base = 'sine', startHz = 260, endHz = 48, duration = 0.42,
    sat = 0.55, clip = 0.5, fold = 0.15, crush = 0,
    sub = 0.4, midCut = 5, bite = 4, cutoff = 8800
  } = params;

  const t0 = Math.max(0, startTime);
  const dur = Math.max(0.15, duration);
  const dropT = base === 'triangle' ? 0.05 : base === 'click' ? 0.04 : 0.07;
  const stopAt = t0 + dur + 0.03;

  // 1. Basis-Kick (Pitch-Drop)
  const osc = ctx.createOscillator();
  osc.type = base === 'triangle' ? 'triangle' : 'sine';
  osc.frequency.setValueAtTime(startHz, t0);
  osc.frequency.exponentialRampToValueAtTime(Math.max(30, endHz * 1.15), t0 + dropT);
  osc.frequency.exponentialRampToValueAtTime(Math.max(28, endHz * 0.9), t0 + dur);

  const bodyGain = ctx.createGain();
  bodyGain.gain.setValueAtTime(0.0001, t0);
  bodyGain.gain.linearRampToValueAtTime(1.0, t0 + 0.002);
  bodyGain.gain.setValueAtTime(0.92, t0 + Math.min(dur * 0.55, 0.26));
  bodyGain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

  const preBus = ctx.createGain();
  osc.connect(bodyGain);
  bodyGain.connect(preBus);

  let clickSrc = null;
  if (base === 'click') {
    const len = Math.max(1, Math.floor(ctx.sampleRate * 0.012));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    clickSrc = ctx.createBufferSource();
    clickSrc.buffer = buf;
    const clickHp = ctx.createBiquadFilter();
    clickHp.type = 'highpass';
    clickHp.frequency.setValueAtTime(1800, t0);
    const clickGain = ctx.createGain();
    clickGain.gain.setValueAtTime(0.55, t0);
    clickSrc.connect(clickHp);
    clickHp.connect(clickGain);
    clickGain.connect(preBus);
  }

  // 2. Distortion-Kette (Saturation -> Hard-Clip -> Wavefold -> Bitcrush)
  let node = preBus;
  const chain = (next) => { node.connect(next); node = next; };
  const addShaper = (kind, amount, oversample) => {
    if (amount <= 0.02) return;
    const sh = ctx.createWaveShaper();
    sh.curve = makeLabCurve(kind, amount);
    sh.oversample = getLiveOversample(ctx, oversample);
    chain(sh);
  };
  addShaper('sat', sat, '4x');
  addShaper('clip', clip, '4x');
  addShaper('fold', fold, '4x');
  addShaper('crush', crush, 'none');

  // 3. Entzerrung nach der Verzerrung
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.setValueAtTime(28, t0);
  chain(hp);

  const mid = ctx.createBiquadFilter();
  mid.type = 'peaking';
  mid.frequency.setValueAtTime(380, t0);
  mid.Q.setValueAtTime(1.1, t0);
  mid.gain.setValueAtTime(-Math.abs(midCut), t0);
  chain(mid);

  const biteEq = ctx.createBiquadFilter();
  biteEq.type = 'peaking';
  biteEq.frequency.setValueAtTime(2400, t0);
  biteEq.Q.setValueAtTime(1.2, t0);
  biteEq.gain.setValueAtTime(Math.abs(bite), t0);
  chain(biteEq);

  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(Math.max(300, Math.min(14000, cutoff)), t0);
  chain(lp);

  const outGain = ctx.createGain();
  outGain.gain.setValueAtTime(0.85, t0);
  outGain.gain.setValueAtTime(0.85, t0 + Math.max(0.05, dur - 0.03));
  outGain.gain.linearRampToValueAtTime(0.0001, t0 + dur);
  chain(outGain);
  outGain.connect(dest);

  // 4. Sauberer Sub-Layer (unverzerrt, für Druck)
  const subOsc = ctx.createOscillator();
  subOsc.type = 'sine';
  subOsc.frequency.setValueAtTime(Math.max(30, Math.min(90, endHz)), t0);
  const subGain = ctx.createGain();
  subGain.gain.setValueAtTime(0.0001, t0);
  subGain.gain.linearRampToValueAtTime(Math.max(0.0001, sub * 0.75), t0 + 0.012);
  subGain.gain.setValueAtTime(Math.max(0.0001, sub * 0.7), t0 + dur * 0.65);
  subGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  subOsc.connect(subGain);
  subGain.connect(dest);

  osc.start(t0);
  subOsc.start(t0);
  if (clickSrc) clickSrc.start(t0);
  osc.stop(stopAt);
  subOsc.stop(stopAt);
  if (clickSrc) clickSrc.stop(t0 + 0.02);

  registerVoice(trackIdx, (stopAt) => {
    try {
      const cutAt = Math.max(ctx.currentTime, Number.isFinite(stopAt) ? stopAt : ctx.currentTime);
      outGain.gain.cancelScheduledValues(cutAt);
      outGain.gain.setValueAtTime(0.0001, cutAt);
      subGain.gain.cancelScheduledValues(cutAt);
      subGain.gain.setValueAtTime(0.0001, cutAt);
      osc.stop(cutAt + 0.003);
      subOsc.stop(cutAt + 0.003);
      if (clickSrc) clickSrc.stop(cutAt + 0.003);
    } catch (e) {}
  }, t0);
}

function setLabPreset(key, silent = false) {
  const p = LAB_PRESETS[key];
  if (!p) return;
  activeLabPreset = key;
  activeLabBase = p.base;
  LAB_CONTROLS.forEach(([r, n, k]) => setControlValue(r, n, p[k]));

  document.querySelectorAll('.lab-preset-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.labpreset === key);
  });
  document.querySelectorAll('.lab-base-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.labbase === p.base);
  });
  const badge = document.getElementById('lab-badge');
  if (badge) badge.innerText = p.label;

  scheduleLabPreview();
  if (!silent) setStatus(`KICK LAB: ${p.label}`);
}

function setLabBase(base) {
  activeLabBase = base;
  document.querySelectorAll('.lab-base-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.labbase === base);
  });
  markLabCustom();
}

function markLabCustom() {
  if (activeLabPreset !== 'custom') {
    activeLabPreset = 'custom';
    document.querySelectorAll('.lab-preset-btn').forEach(b => b.classList.remove('active'));
    const badge = document.getElementById('lab-badge');
    if (badge) badge.innerText = 'CUSTOM';
  }
  scheduleLabPreview();
}

function scheduleLabPreview() {
  if (labPreviewTimer) clearTimeout(labPreviewTimer);
  labPreviewTimer = setTimeout(drawLabPreview, isPlaying ? 260 : 90);
}

async function drawLabPreview() {
  if (isPlaying) return;
  const canvas = document.getElementById('lab-scope');
  if (!canvas || typeof OfflineAudioContext === 'undefined') return;
  const c2 = canvas.getContext('2d');
  if (!c2) return;

  const mySeq = ++labPreviewSeq;
  try {
    const p = getLabParams();
    const sr = 32000;
    const off = new OfflineAudioContext(1, Math.ceil(sr * (p.duration + 0.05)), sr);
    triggerLabKick(off, off.destination, p, 0);
    const buffer = await off.startRendering();
    if (mySeq !== labPreviewSeq) return;

    const data = buffer.getChannelData(0);
    drawLabStyleWaveformData(canvas, data);
  } catch (e) {}
}

async function playLabKick() {
  if (!requireLoginOnly()) return;
  const ctx = await ensureAudioReady();
  const p = getLabParams();
  triggerLabKick(ctx, getMasterOut(), p, ctx.currentTime + 0.01, 0);
  setStatus(`PLAYING: KICK LAB ${p.tag}`);
}

function downloadLabKick() {
  const p = getLabParams();
  renderAndDownload(p.duration + 0.12, `KL_${p.tag}_${Math.round(p.startHz)}.wav`,
    (ctx, dest) => triggerLabKick(ctx, dest, p, 0));
}

function updateLabSeqButton() {
  const btn = document.getElementById('btn-lab-seq');
  if (!btn) return;
  btn.className = useLabKickInSeq ? 'btn btn-orange' : 'btn btn-ghost';
  btn.innerText = (typeof t === 'function')
    ? t(useLabKickInSeq ? 'lab_seq_on' : 'lab_seq_off')
    : (useLabKickInSeq ? 'Kick im Sequenzer: AN' : 'Kick im Sequenzer: AUS');
}

function toggleLabSeq() {
  useLabKickInSeq = !useLabKickInSeq;
  updateLabSeqButton();
  setStatus(useLabKickInSeq ? 'SEQUENZER-KICK: KICK LAB' : 'SEQUENZER-KICK: HARDTEKK KICK');
}

function initLabKick() {
  setLabPreset('tekk', true);
  updateLabSeqButton();
}

/* =========================================================================
   8. DROP & BUILDUP GENERATOR (RISER + SNARE-ROLL + FAKE-DROP + STEMS)
   ========================================================================= */
const DROP_PRESETS = {
  hardtekk:   { label: 'HARDTEKK',   bpm: 185, bars: '4', fake: 'tease',   riser: 0.95, roll: 1.00, gap: 1.00, impact: 1.05, drive: 7 },
  uptempo:    { label: 'UPTEMPO',    bpm: 210, bars: '4', fake: 'tease',   riser: 1.15, roll: 1.15, gap: 0.50, impact: 1.25, drive: 12 },
  fakedrop:   { label: 'FAKE-DROP',  bpm: 188, bars: '4', fake: 'silence', riser: 1.05, roll: 1.00, gap: 1.50, impact: 1.35, drive: 8 },
  industrial: { label: 'INDUSTRIAL', bpm: 165, bars: '4', fake: 'tease',   riser: 0.90, roll: 0.95, gap: 1.00, impact: 1.20, drive: 14 }
};

let activeDropMode = 'hardtekk';
let dropPreviewState = { playing: false, bus: null, timers: [] };

function setDropMode(mode) {
  const p = DROP_PRESETS[mode];
  if (!p) return;
  activeDropMode = mode;
  document.querySelectorAll('.drop-style').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.dropmode === mode);
  });
  const badge = document.getElementById('drop-mode-badge');
  if (badge) badge.innerText = p.label;

  const barsEl = document.getElementById('drop-bars');
  const fakeEl = document.getElementById('drop-fake-type');
  if (barsEl) barsEl.value = p.bars;
  if (fakeEl) fakeEl.value = p.fake;

  setControlValue('drop_bpm', 'num-drop-bpm', p.bpm);
  setControlValue('drop_riser', 'num-drop-riser', p.riser);
  setControlValue('drop_roll', 'num-drop-roll', p.roll);
  setControlValue('drop_gap', 'num-drop-gap', p.gap);
  setControlValue('drop_impact', 'num-drop-impact', p.impact);
  setControlValue('drop_drive', 'num-drop-drive', p.drive);
  setStatus(`DROP MODUS: ${p.label}`);
}

function getDropParams() {
  const bpm = Math.max(130, Math.min(230, parseFloat(document.getElementById('drop_bpm')?.value || 185)));
  const bars = parseInt(document.getElementById('drop-bars')?.value || '4', 10) || 4;
  const fakeType = document.getElementById('drop-fake-type')?.value || 'tease';
  const riser = parseFloat(document.getElementById('drop_riser')?.value ?? 0.95);
  const roll = parseFloat(document.getElementById('drop_roll')?.value ?? 1.0);
  const gapBeats = fakeType === 'none' ? 0 : parseFloat(document.getElementById('drop_gap')?.value ?? 1.0);
  const impact = parseFloat(document.getElementById('drop_impact')?.value ?? 1.0);
  const drive = parseFloat(document.getElementById('drop_drive')?.value ?? 6);
  const beatSec = 60 / bpm;
  const buildupDur = bars * 4 * beatSec;
  const dropBars = 2;
  const dropDur = dropBars * 4 * beatSec;
  const gapSec = Math.min(buildupDur * 0.4, gapBeats * beatSec);
  const cutStart = Math.max(beatSec, buildupDur - gapSec);
  return {
    mode: activeDropMode,
    bpm,
    bars,
    fakeType,
    riser,
    roll,
    gapBeats,
    impact,
    drive,
    beatSec,
    buildupDur,
    cutStart,
    dropStart: buildupDur,
    dropBars,
    totalDur: buildupDur + dropDur
  };
}

function createWhiteNoiseBuffer(ctx, durationSec) {
  const len = Math.max(1, Math.ceil(ctx.sampleRate * durationSec));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

function createReverseNoiseSuck(ctx, dest, peakTime, dur, gainVal) {
  const src = ctx.createBufferSource();
  src.buffer = createWhiteNoiseBuffer(ctx, dur + 0.02);
  const f = ctx.createBiquadFilter();
  f.type = 'bandpass';
  f.Q.setValueAtTime(1.6, peakTime - dur);
  f.frequency.setValueAtTime(350, peakTime - dur);
  f.frequency.exponentialRampToValueAtTime(6800, peakTime);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, peakTime - dur);
  g.gain.exponentialRampToValueAtTime(gainVal, peakTime - 0.01);
  g.gain.linearRampToValueAtTime(0.0001, peakTime + 0.015);
  src.connect(f);
  f.connect(g);
  g.connect(dest);
  src.start(peakTime - dur);
  src.stop(peakTime + 0.02);
}

function renderDropRiserStem(ctx, dest, p, t0) {
  if (p.riser <= 0.01) return;
  const endT = t0 + p.cutStart;
  const dur = Math.max(0.2, endT - t0);

  // Sidechain-Pumpen (4tel-Takt) auf dem kompletten Riser-Bus
  const pumpBus = ctx.createGain();
  pumpBus.gain.setValueAtTime(1.0, t0);
  const totalBeats = Math.floor(p.cutStart / p.beatSec);
  for (let b = 0; b < totalBeats; b++) {
    const bt = t0 + b * p.beatSec;
    pumpBus.gain.setValueAtTime(0.35, bt);
    pumpBus.gain.linearRampToValueAtTime(1.0, bt + Math.min(0.14, p.beatSec * 0.45));
  }

  // Riser-Sättigung für fetten Analogsynth-Charakter
  const riserDrive = ctx.createWaveShaper();
  riserDrive.curve = makeDistortionCurve(4.5, 'soft');
  pumpBus.connect(riserDrive);
  riserDrive.connect(dest);

  // 1) Breiter Noise-Sweep (Highpass -> öffnet nach oben)
  const noiseSrc = ctx.createBufferSource();
  noiseSrc.buffer = createWhiteNoiseBuffer(ctx, dur + 0.25);
  const hp = ctx.createBiquadFilter();
  hp.type = 'bandpass';
  hp.Q.setValueAtTime(p.mode === 'industrial' ? 3.5 : 1.5, t0);
  hp.frequency.setValueAtTime(220, t0);
  hp.frequency.exponentialRampToValueAtTime(p.mode === 'uptempo' ? 12000 : 8800, endT);

  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.001, t0);
  nGain.gain.exponentialRampToValueAtTime(0.36 * p.riser, endT - 0.03);
  nGain.gain.exponentialRampToValueAtTime(0.0001, endT + 0.16); // weicher Hall-Ausklang in die Stille

  noiseSrc.connect(hp);
  hp.connect(nGain);
  nGain.connect(pumpBus);
  noiseSrc.start(t0);
  noiseSrc.stop(endT + 0.18);

  // 2) 3-fach verstimmter SuperSaw Riser + Sub-Layer
  const detunes = [-22, 0, 22];
  const startFreq = p.mode === 'industrial' ? 68 : 98;
  const topFreq = p.mode === 'uptempo' ? 1560 : 1040;

  const oFilter = ctx.createBiquadFilter();
  oFilter.type = 'lowpass';
  oFilter.Q.setValueAtTime(3.2, t0);
  oFilter.frequency.setValueAtTime(380, t0);
  oFilter.frequency.exponentialRampToValueAtTime(10500, endT);

  const oGain = ctx.createGain();
  oGain.gain.setValueAtTime(0.001, t0);
  oGain.gain.exponentialRampToValueAtTime(0.18 * p.riser, endT - 0.02);
  oGain.gain.exponentialRampToValueAtTime(0.0001, endT + 0.14);

  detunes.forEach((cents) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.detune.setValueAtTime(cents, t0);
    osc.frequency.setValueAtTime(startFreq, t0);
    osc.frequency.exponentialRampToValueAtTime(topFreq, endT);
    osc.connect(oFilter);
    osc.start(t0);
    osc.stop(endT + 0.16);
  });

  oFilter.connect(oGain);
  oGain.connect(pumpBus);

  // 3) Reverse-Suck direkt auf den Drop-Start (zieht den Drop rein!)
  const suckDur = Math.min(0.45, Math.max(0.16, p.dropStart - p.cutStart));
  if (p.dropStart - p.cutStart >= 0.12) {
    createReverseNoiseSuck(ctx, dest, t0 + p.dropStart, suckDur, 0.34 * p.riser);
  }
}

function renderDropSnareRollStem(ctx, dest, p, t0) {
  if (p.roll <= 0.01) return;
  const isOffline = (typeof OfflineAudioContext !== 'undefined') && (ctx instanceof OfflineAudioContext);

  const rollBus = ctx.createGain();
  rollBus.gain.setValueAtTime(0.82 * p.roll, t0);

  const rollHp = ctx.createBiquadFilter();
  rollHp.type = 'highpass';
  rollHp.frequency.setValueAtTime(110, t0);
  rollHp.frequency.exponentialRampToValueAtTime(1150, t0 + p.cutStart);

  const rollShaper = ctx.createWaveShaper();
  rollShaper.curve = makeDistortionCurve(Math.min(20, 4 + p.drive * 0.6), p.mode === 'uptempo' ? 'industrial' : 'soft');
  rollShaper.oversample = isOffline ? '2x' : 'none';

  const rollLp = ctx.createBiquadFilter();
  rollLp.type = 'lowpass';
  rollLp.frequency.setValueAtTime(10200, t0);

  rollBus.connect(rollShaper);
  rollShaper.connect(rollHp);
  rollHp.connect(rollLp);
  rollLp.connect(dest);

  // 1x gemeinsamer Noise-Buffer für alle Roll-Schläge (spart massiv CPU beim Scrollen)
  const sharedNoiseBuf = createWhiteNoiseBuffer(ctx, 0.2);

  // Treibende Highpass-Buildup-Kicks auf den Beats in den ersten 68% des Buildups
  const buildupKickEnd = t0 + p.cutStart * 0.68;
  const kickHp = ctx.createBiquadFilter();
  kickHp.type = 'highpass';
  kickHp.frequency.setValueAtTime(135, t0);
  kickHp.frequency.exponentialRampToValueAtTime(340, buildupKickEnd);
  const kickHpGain = ctx.createGain();
  kickHpGain.gain.setValueAtTime(0.58 * p.roll, t0);
  kickHp.connect(kickHpGain);
  kickHpGain.connect(dest);

  for (let b = 0; t0 + b * p.beatSec < buildupKickEnd - 0.02; b++) {
    const kt = t0 + b * p.beatSec;
    triggerKick(ctx, kickHp, {
      mode: 'hard',
      startHz: 190,
      endHz: 58,
      punch: 16,
      tail: 0.45,
      crunch: 0.25,
      drive: 8,
      dist: 1.8,
      cutoff: 5500,
      duration: Math.min(0.24, p.beatSec * 0.75)
    }, kt);
  }

  // Beschleunigender Snare-Roll über den gemeinsamen Bus
  const baseTone = p.mode === 'uptempo' ? 275 : (p.mode === 'industrial' ? 235 : 205);
  const snapMul = p.mode === 'uptempo' ? 3.1 : 2.4;
  const totalBeats = p.bars * 4;
  let curBeat = 0;

  while (curBeat < totalBeats) {
    const t = t0 + curBeat * p.beatSec;
    if (t >= t0 + p.cutStart - 0.012) break;

    const progress = curBeat / totalBeats;
    const isDownbeat = Math.abs(curBeat - Math.round(curBeat)) < 0.01;
    const hitLevel = (isDownbeat ? 0.62 : 0.38) + 0.55 * progress;
    const hitDur = Math.max(0.055, 0.16 - progress * 0.095);
    const tone = baseTone * (1 + progress * 0.42);

    // Noise-Anteil (shared buffer)
    const nSrc = ctx.createBufferSource();
    nSrc.buffer = sharedNoiseBuf;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.85 * hitLevel, t);
    nGain.gain.exponentialRampToValueAtTime(0.001, t + hitDur);
    nSrc.connect(nGain);
    nGain.connect(rollBus);
    nSrc.start(t);
    nSrc.stop(t + hitDur + 0.01);

    // Kessel-Punch (Triangle/Square)
    const osc = ctx.createOscillator();
    osc.type = p.mode === 'industrial' ? 'square' : 'triangle';
    osc.frequency.setValueAtTime(Math.max(85, tone * snapMul * 0.55), t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(48, tone * 0.35), t + Math.min(0.09, hitDur * 0.7));
    const oGain = ctx.createGain();
    oGain.gain.setValueAtTime(0.78 * hitLevel, t);
    oGain.gain.exponentialRampToValueAtTime(0.001, t + Math.min(0.12, hitDur * 0.85));
    osc.connect(oGain);
    oGain.connect(rollBus);
    osc.start(t);
    osc.stop(t + hitDur + 0.01);

    if (progress < 0.42) curBeat += 0.5;        // 8tel
    else if (progress < 0.76) curBeat += 0.25;  // 16tel
    else curBeat += 0.125;                      // 32tel Roll
  }

  // Fake-Drop Tease: knackiger Kick + kurze Pause vor dem Drop
  if (p.fakeType === 'tease' && p.gapBeats >= 0.5) {
    const teaseTime = t0 + p.cutStart + Math.min(0.16, p.beatSec * 0.32);
    if (teaseTime < t0 + p.dropStart - 0.14) {
      const teaseGain = ctx.createGain();
      teaseGain.gain.setValueAtTime(0.95, teaseTime);
      teaseGain.connect(dest);
      triggerKick(ctx, teaseGain, {
        mode: 'hard',
        startHz: 210,
        endHz: 54,
        punch: 18,
        tail: 0.25,
        crunch: 0.35,
        drive: 11,
        dist: 2.2,
        cutoff: 6200,
        duration: 0.16
      }, teaseTime);
    }
  }
}

function renderDropImpactStem(ctx, dest, p, t0) {
  if (p.impact <= 0.01) return;
  const dropT = t0 + p.dropStart;

  // Fetter Sub-Drop Boom
  const subOsc = ctx.createOscillator();
  subOsc.type = 'sine';
  subOsc.frequency.setValueAtTime(125, dropT);
  subOsc.frequency.exponentialRampToValueAtTime(34, dropT + 0.85);
  const subGain = ctx.createGain();
  subGain.gain.setValueAtTime(0.75 * p.impact, dropT);
  subGain.gain.exponentialRampToValueAtTime(0.0001, dropT + 0.95);
  subOsc.connect(subGain);
  subGain.connect(dest);
  subOsc.start(dropT);
  subOsc.stop(dropT + 0.98);

  // Stereo-artiger Crash / Downlifter (Highpass -> Lowpass Sweep)
  const crashSrc = ctx.createBufferSource();
  crashSrc.buffer = createWhiteNoiseBuffer(ctx, 1.5);
  const crashHp = ctx.createBiquadFilter();
  crashHp.type = 'highpass';
  crashHp.frequency.setValueAtTime(1800, dropT);
  const crashLp = ctx.createBiquadFilter();
  crashLp.type = 'lowpass';
  crashLp.frequency.setValueAtTime(11500, dropT);
  crashLp.frequency.exponentialRampToValueAtTime(900, dropT + 1.35);

  const crashGain = ctx.createGain();
  crashGain.gain.setValueAtTime(0.48 * p.impact, dropT);
  crashGain.gain.exponentialRampToValueAtTime(0.0001, dropT + 1.4);

  crashSrc.connect(crashHp);
  crashHp.connect(crashLp);
  crashLp.connect(crashGain);
  crashGain.connect(dest);
  crashSrc.start(dropT);
  crashSrc.stop(dropT + 1.42);

  // Rave-Stab / Screech Akzent exakt auf Beat 1 des Drops
  const stabFilter = ctx.createBiquadFilter();
  stabFilter.type = 'lowpass';
  stabFilter.Q.setValueAtTime(4.0, dropT);
  stabFilter.frequency.setValueAtTime(6500, dropT);
  stabFilter.frequency.exponentialRampToValueAtTime(480, dropT + 0.55);

  const stabGain = ctx.createGain();
  stabGain.gain.setValueAtTime(0.24 * p.impact, dropT);
  stabGain.gain.exponentialRampToValueAtTime(0.0001, dropT + 0.6);

  [-14, 0, 14].forEach((c) => {
    const sOsc = ctx.createOscillator();
    sOsc.type = 'sawtooth';
    sOsc.detune.setValueAtTime(c, dropT);
    sOsc.frequency.setValueAtTime(p.mode === 'uptempo' ? 220 : 146.8, dropT);
    sOsc.frequency.exponentialRampToValueAtTime(p.mode === 'uptempo' ? 196 : 130.8, dropT + 0.5);
    sOsc.connect(stabFilter);
    sOsc.start(dropT);
    sOsc.stop(dropT + 0.62);
  });
  stabFilter.connect(stabGain);
  stabGain.connect(dest);
}

function renderDropKicksStem(ctx, dest, p, t0) {
  const dropT = t0 + p.dropStart;
  const dropBeats = p.dropBars * 4;
  const kickLen = Math.min(0.42, p.beatSec * 0.98);

  const kickBus = ctx.createGain();
  kickBus.gain.setValueAtTime(1.08, dropT);
  kickBus.connect(dest);

  const hatBus = ctx.createGain();
  hatBus.gain.setValueAtTime(0.48, dropT);
  hatBus.connect(dest);

  for (let b = 0; b < dropBeats; b++) {
    const hitT = dropT + b * p.beatSec;
    if (p.mode === 'uptempo') {
      triggerUptempoKick(ctx, kickBus, {
        mode: 'zaag',
        startHz: 340,
        endHz: 54,
        zaagMix: 0.78,
        snapMs: 26,
        drive: Math.min(35, 16 + p.drive),
        duration: kickLen
      }, hitT);
    } else {
      const isInd = p.mode === 'industrial';
      triggerKick(ctx, kickBus, {
        mode: isInd ? 'industrial' : 'hard',
        startHz: isInd ? 175 : 210,
        endHz: isInd ? 45 : 48,
        punch: isInd ? 15 : 19,
        tail: isInd ? 0.78 : 0.72,
        crunch: isInd ? 0.52 : 0.28,
        drive: Math.min(26, 9 + p.drive),
        dist: isInd ? 2.8 : 2.3,
        cutoff: isInd ? 4600 : 6800,
        duration: kickLen
      }, hitT);
    }

    // Treibende Offbeat-HiHat & Open-Hat Groove im Drop
    const offT = hitT + p.beatSec * 0.5;
    triggerHiHat(ctx, hatBus, offT, b % 2 === 1);
  }
}

function renderDropComposition(ctx, dest, p, t0, stem = 'all') {
  const bus = ctx.createGain();
  bus.gain.setValueAtTime(1.0, t0);

  if (p.drive > 1.5 && stem === 'all') {
    const isOffline = (typeof OfflineAudioContext !== 'undefined') && (ctx instanceof OfflineAudioContext);
    const shaper = ctx.createWaveShaper();
    shaper.curve = makeDistortionCurve(p.drive * 1.1, 'soft');
    shaper.oversample = isOffline ? '2x' : 'none';
    bus.connect(shaper);
    shaper.connect(dest);
  } else {
    bus.connect(dest);
  }

  if (stem === 'all' || stem === 'riser') renderDropRiserStem(ctx, bus, p, t0);
  if (stem === 'all' || stem === 'roll') renderDropSnareRollStem(ctx, bus, p, t0);
  if (stem === 'all' || stem === 'impact') renderDropImpactStem(ctx, bus, p, t0);
  if (stem === 'all' || stem === 'drop') renderDropKicksStem(ctx, bus, p, t0);
}

function stopDropPreview(silent = false) {
  dropPreviewState.timers.forEach(id => clearTimeout(id));
  dropPreviewState.timers = [];
  if (dropPreviewState.bus) {
    try { dropPreviewState.bus.disconnect(); } catch (e) {}
    dropPreviewState.bus = null;
  }
  dropPreviewState.playing = false;

  const btn = document.getElementById('btn-drop-play');
  if (btn) {
    btn.className = 'btn btn-cyan';
    btn.innerText = (typeof t === 'function') ? t('drop_btn_play') : '▶ Drop anhören';
  }
  const phaseEl = document.getElementById('drop-phase-status');
  if (phaseEl && !silent) phaseEl.innerText = '';
}

async function toggleDropPreview() {
  if (dropPreviewState.playing) {
    stopDropPreview(false);
    setStatus('DROP PREVIEW STOPPED');
    return;
  }
  if (!requireLoginOnly()) return;

  const phaseEl = document.getElementById('drop-phase-status');
  try {
    const ctx = await ensureAudioReady();
    const p = getDropParams();
    const t0 = ctx.currentTime + 0.03;

    const previewBus = ctx.createGain();
    previewBus.gain.setValueAtTime(0.95, t0);
    previewBus.connect(getMasterOut());

    renderDropComposition(ctx, previewBus, p, t0, 'all');

    dropPreviewState.playing = true;
    dropPreviewState.bus = previewBus;

    const btn = document.getElementById('btn-drop-play');
    if (btn) {
      btn.className = 'btn btn-orange';
      btn.innerText = (typeof t === 'function') ? t('drop_btn_stop') : '■ Stop';
    }

    if (phaseEl) phaseEl.innerText = `🔥 BUILDUP (${p.bars} Bars · ${p.bpm} BPM)...`;

    const cutMs = Math.max(50, p.cutStart * 1000);
    const dropMs = Math.max(100, p.dropStart * 1000);
    const endMs = Math.max(200, p.totalDur * 1000 + 120);

    if (p.fakeType !== 'none' && p.gapBeats > 0) {
      dropPreviewState.timers.push(setTimeout(() => {
        if (dropPreviewState.playing && phaseEl) {
          phaseEl.innerText = p.fakeType === 'tease' ? '⚡ FAKE-DROP TEASE + CUT!' : '🔇 SILENCE CUT...';
        }
      }, cutMs));
    }

    dropPreviewState.timers.push(setTimeout(() => {
      if (dropPreviewState.playing && phaseEl) phaseEl.innerText = '💥 DROP!!';
    }, dropMs));

    dropPreviewState.timers.push(setTimeout(() => {
      stopDropPreview(false);
      setStatus(`READY: DROP ${p.mode.toUpperCase()}`);
    }, endMs));

    setStatus(`PLAYING: DROP (${p.bars} BARS · ${p.bpm} BPM)`);
  } catch (err) {
    console.error('Drop Preview Error:', err);
    stopDropPreview(true);
    if (phaseEl) phaseEl.innerText = '⚠️ Fehler: ' + (err?.message || err);
    setStatus('DROP ERROR');
  }
}

function downloadDropMix() {
  const p = getDropParams();
  const tag = p.mode.slice(0, 4).toUpperCase();
  renderAndDownload(p.totalDur + 0.15, `DROP_${tag}_${p.bpm}BPM.wav`,
    (ctx, dest) => renderDropComposition(ctx, dest, p, 0, 'all'));
}

async function downloadDropStems() {
  if (!(await consumeExportCredit())) return;
  const p = getDropParams();
  const sampleRate = 44100;
  const totalSec = p.totalDur + 0.15;
  const stems = [
    { id: 'riser',  name: `STEM_1_RISER_${p.bpm}.wav` },
    { id: 'roll',   name: `STEM_2_SNARE_ROLL_${p.bpm}.wav` },
    { id: 'impact', name: `STEM_3_IMPACT_${p.bpm}.wav` },
    { id: 'drop',   name: `STEM_4_DROP_KICKS_${p.bpm}.wav` }
  ];

  setStatus('RENDERING 4 DROP STEMS...');
  for (let i = 0; i < stems.length; i++) {
    const s = stems[i];
    const offlineCtx = new OfflineAudioContext(1, Math.ceil(sampleRate * totalSec), sampleRate);
    const limiter = offlineCtx.createDynamicsCompressor();
    limiter.threshold.setValueAtTime(-3.0, 0);
    limiter.knee.setValueAtTime(2.0, 0);
    limiter.ratio.setValueAtTime(16.0, 0);
    limiter.attack.setValueAtTime(0.002, 0);
    limiter.release.setValueAtTime(0.08, 0);
    limiter.connect(offlineCtx.destination);

    renderDropComposition(offlineCtx, limiter, p, 0, s.id);
    const buf = await offlineCtx.startRendering();
    const blob = audioBufferToWav(buf);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = s.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    if (i < stems.length - 1) await new Promise(r => setTimeout(r, 260));
  }
  incrementDownloadCounter();
  setStatus(`EXPORTED 4 STEMS (${p.bpm} BPM)`);
}

/* =========================================================================
   9. BPM, TONART (KEY / CAMELOT) & SUB-KICK FINDER (100% LOKAL)
   ========================================================================= */
const analyzerState = { buffer: null, source: null, playing: false, result: null, filename: '' };

function extractMonoSlice(audioBuffer, maxSec, targetRate) {
  const sr = audioBuffer.sampleRate;
  const totalSamples = audioBuffer.length;
  const sliceSamples = Math.min(totalSamples, Math.floor(sr * maxSec));
  const startOffset = totalSamples > sliceSamples ? Math.floor((totalSamples - sliceSamples) / 2) : 0;

  const ch0 = audioBuffer.getChannelData(0);
  const ch1 = audioBuffer.numberOfChannels > 1 ? audioBuffer.getChannelData(1) : null;
  const step = Math.max(1, Math.floor(sr / targetRate));
  const outLen = Math.max(1, Math.floor(sliceSamples / step));
  const out = new Float32Array(outLen);

  for (let i = 0; i < outLen; i++) {
    let sum = 0;
    const base = startOffset + i * step;
    for (let k = 0; k < step; k++) {
      const idx = base + k;
      const v = ch1 ? (ch0[idx] + ch1[idx]) * 0.5 : ch0[idx];
      sum += v;
    }
    out[i] = sum / step;
  }
  return { samples: out, sampleRate: sr / step };
}

function goertzelPower(samples, sampleRate, freq) {
  const N = samples.length;
  if (N < 16 || freq <= 0 || freq >= sampleRate * 0.49) return 0;
  const omega = (2 * Math.PI * freq) / sampleRate;
  const coeff = 2 * Math.cos(omega);
  let s0 = 0;
  let s1 = 0;
  let s2 = 0;
  for (let i = 0; i < N; i++) {
    s0 = samples[i] + coeff * s1 - s2;
    s2 = s1;
    s1 = s0;
  }
  return Math.max(0, (s1 * s1 + s2 * s2 - coeff * s1 * s2) / (N * N));
}

function detectBpmFromBuffer(audioBuffer) {
  if (!audioBuffer || audioBuffer.duration < 1.8) {
    return { bpm: null, alt: 'One-Shot (< 1.8 s)' };
  }
  const { samples, sampleRate } = extractMonoSlice(audioBuffer, 45, 8000);
  const hop = Math.max(1, Math.round(sampleRate * 0.01)); // 10 ms Frames (~100 Hz)
  const envRate = sampleRate / hop;
  const frames = Math.floor(samples.length / hop);
  if (frames < 120) return { bpm: null, alt: `${audioBuffer.duration.toFixed(1)} s` };

  const env = new Float32Array(frames);
  for (let f = 0; f < frames; f++) {
    let sumSq = 0;
    const base = f * hop;
    for (let k = 0; k < hop; k++) {
      const v = samples[base + k];
      sumSq += v * v;
    }
    env[f] = Math.sqrt(sumSq / hop);
  }

  const flux = new Float32Array(frames);
  for (let f = 1; f < frames; f++) {
    flux[f] = Math.max(0, env[f] - env[f - 1]);
  }
  // Lokalen Durchschnitt abziehen, um klare Onsets hervorzuheben
  const win = 8;
  const cleanFlux = new Float32Array(frames);
  for (let f = 0; f < frames; f++) {
    let mean = 0;
    let cnt = 0;
    const lo = Math.max(0, f - win);
    const hi = Math.min(frames - 1, f + win);
    for (let j = lo; j <= hi; j++) { mean += flux[j]; cnt++; }
    cleanFlux[f] = Math.max(0, flux[f] - (mean / Math.max(1, cnt)) * 1.15);
  }

  let bestBpm = 140;
  let bestScore = -1;
  for (let bpm = 70; bpm <= 220; bpm++) {
    const lag = Math.round((60 * envRate) / bpm);
    const lag2 = lag * 2;
    if (lag < 2 || lag >= frames - 4) continue;
    let s1 = 0;
    let s2 = 0;
    const lim = frames - lag;
    for (let i = 0; i < lim; i++) {
      s1 += cleanFlux[i] * cleanFlux[i + lag];
    }
    s1 /= lim;
    if (lag2 < frames - 4) {
      const lim2 = frames - lag2;
      for (let i = 0; i < lim2; i++) {
        s2 += cleanFlux[i] * cleanFlux[i + lag2];
      }
      s2 /= lim2;
    }
    // Leichter Bias zugunsten von 130–205 BPM bei gleichem Raster
    const tekkBias = (bpm >= 130 && bpm <= 205) ? 1.06 : 1.0;
    const score = (s1 + 0.35 * s2) * tekkBias;
    if (score > bestScore) {
      bestScore = score;
      bestBpm = bpm;
    }
  }

  let alt = `Länge: ${audioBuffer.duration.toFixed(1)} s`;
  if (bestBpm < 115) alt = `Doubletime: ${bestBpm * 2} BPM`;
  else if (bestBpm > 155) alt = `Halftime: ${Math.round(bestBpm / 2)} BPM`;

  return { bpm: bestBpm, alt };
}

function detectKeyAndSubFromBuffer(audioBuffer) {
  const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const CAMELOT_MAJ = ['8B', '3B', '10B', '5B', '12B', '7B', '2B', '9B', '4B', '11B', '6B', '1B'];
  const CAMELOT_MIN = ['5A', '12A', '7A', '2A', '9A', '4A', '11A', '6A', '1A', '8A', '3A', '10A'];
  const KS_MAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
  const KS_MIN = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];

  const { samples, sampleRate } = extractMonoSlice(audioBuffer, 16, 6000);
  const chroma = new Float64Array(12);
  for (let midi = 36; midi <= 83; midi++) {
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    chroma[midi % 12] += Math.sqrt(goertzelPower(samples, sampleRate, freq));
  }

  const correlate = (profile, shift) => {
    let meanX = 0;
    let meanY = 0;
    for (let i = 0; i < 12; i++) {
      meanX += chroma[(i + shift) % 12];
      meanY += profile[i];
    }
    meanX /= 12;
    meanY /= 12;
    let num = 0;
    let dx2 = 0;
    let dy2 = 0;
    for (let i = 0; i < 12; i++) {
      const dx = chroma[(i + shift) % 12] - meanX;
      const dy = profile[i] - meanY;
      num += dx * dy;
      dx2 += dx * dx;
      dy2 += dy * dy;
    }
    const den = Math.sqrt(dx2 * dy2);
    return den > 0 ? num / den : -1;
  };

  let bestKey = 'C Minor';
  let bestCamelot = '5A';
  let bestMode = 'minor';
  let bestRoot = 0;
  let bestCorr = -Infinity;

  for (let root = 0; root < 12; root++) {
    const cMaj = correlate(KS_MAJ, root);
    if (cMaj > bestCorr) {
      bestCorr = cMaj;
      bestMode = 'major';
      bestRoot = root;
      bestKey = `${NOTE_NAMES[root]} Major`;
      bestCamelot = CAMELOT_MAJ[root];
    }
    const cMin = correlate(KS_MIN, root);
    if (cMin > bestCorr) {
      bestCorr = cMin;
      bestMode = 'minor';
      bestRoot = root;
      bestKey = `${NOTE_NAMES[root]} Minor`;
      bestCamelot = CAMELOT_MIN[root];
    }
  }

  // Sub-Kick Grundfrequenz (36–92 Hz in 0.5 Hz Schritten)
  const subSlice = extractMonoSlice(audioBuffer, 10, 1000);
  let bestSubHz = 48;
  let bestSubPower = -1;
  for (let hz = 36; hz <= 92; hz += 0.5) {
    const pwr = goertzelPower(subSlice.samples, subSlice.sampleRate, hz);
    if (pwr > bestSubPower) {
      bestSubPower = pwr;
      bestSubHz = hz;
    }
  }

  const subHzRounded = Math.round(bestSubHz * 10) / 10;
  const subNote = freqToNoteName(subHzRounded);
  const labSubHz = Math.round(Math.max(38, Math.min(75, subHzRounded)));

  return {
    keyLabel: bestKey,
    camelot: bestCamelot,
    mode: bestMode,
    rootName: NOTE_NAMES[bestRoot],
    subHz: subHzRounded,
    subNote,
    labSubHz
  };
}

async function analyzeAudioFile(file) {
  if (!file) return;
  const labelEl = document.getElementById('analyzer-file-label');
  const statusEl = document.getElementById('analyzer-status-text');
  const extraEl = document.getElementById('kf-extra-info');
  const playBtn = document.getElementById('btn-kf-play');
  const applyBtn = document.getElementById('btn-kf-apply');

  stopAnalyzerPreview(true);
  if (labelEl) labelEl.innerText = `⏳ ${file.name}`;
  if (statusEl) statusEl.innerText = 'Analysiere Tempo, Tonart & Sub-Frequenz...';
  if (playBtn) playBtn.disabled = true;
  if (applyBtn) applyBtn.disabled = true;

  try {
    const arrBuf = await file.arrayBuffer();
    const ctx = getAudioCtx();
    const decoded = await ctx.decodeAudioData(arrBuf.slice(0));
    analyzerState.buffer = decoded;
    analyzerState.filename = file.name;

    const bpmRes = detectBpmFromBuffer(decoded);
    const keyRes = detectKeyAndSubFromBuffer(decoded);

    let peak = 0;
    const ch0 = decoded.getChannelData(0);
    const step = Math.max(1, Math.floor(ch0.length / 20000));
    for (let i = 0; i < ch0.length; i += step) {
      const a = Math.abs(ch0[i]);
      if (a > peak) peak = a;
    }
    const peakDb = peak > 0.0001 ? (20 * Math.log10(peak)).toFixed(1) : '-∞';

    analyzerState.result = { ...bpmRes, ...keyRes, peakDb, duration: decoded.duration };

    const bpmEl = document.getElementById('kf-out-bpm');
    const bpmAltEl = document.getElementById('kf-out-bpm-alt');
    const keyEl = document.getElementById('kf-out-key');
    const camEl = document.getElementById('kf-out-camelot');
    const subEl = document.getElementById('kf-out-sub');
    const subNoteEl = document.getElementById('kf-out-sub-note');

    if (bpmEl) bpmEl.innerText = bpmRes.bpm ? `${bpmRes.bpm}` : 'ONE-SHOT';
    if (bpmAltEl) bpmAltEl.innerText = bpmRes.alt;
    if (keyEl) keyEl.innerText = keyRes.keyLabel;
    if (camEl) camEl.innerText = `Camelot: ${keyRes.camelot}`;
    if (subEl) subEl.innerText = `${keyRes.subHz} Hz`;
    if (subNoteEl) subNoteEl.innerText = `Note: ${keyRes.subNote}`;

    if (labelEl) labelEl.innerText = `🎵 ${file.name}`;
    if (statusEl) statusEl.innerText = `Fertig · ${decoded.duration.toFixed(1)} s · ${decoded.sampleRate} Hz`;
    if (extraEl) extraEl.innerText = `Max Peak: ${peakDb} dBFS · Lab-Empfehlung: Sub ${keyRes.labSubHz} Hz`;

    if (playBtn) playBtn.disabled = false;
    if (applyBtn) applyBtn.disabled = false;
    setStatus(`ANALYSE: ${bpmRes.bpm ? bpmRes.bpm + ' BPM · ' : ''}${keyRes.keyLabel} (${keyRes.subHz} Hz)`);
  } catch (err) {
    console.error('Analyzer error:', err);
    if (labelEl) labelEl.innerText = '⚠️ Datei konnte nicht dekodiert werden';
    if (statusEl) statusEl.innerText = err?.message || 'Bitte gültige .WAV oder .MP3 wählen';
  }
}

function openAnalyzerFilePicker() {
  document.getElementById('analyzer-file-input')?.click();
}

function handleAnalyzerFileInput(event) {
  const file = event?.target?.files?.[0];
  if (file) analyzeAudioFile(file);
}

function initAnalyzerDropzone() {
  const dz = document.getElementById('analyzer-dropzone');
  if (!dz) return;
  dz.addEventListener('dragover', (e) => {
    e.preventDefault();
    dz.classList.add('drag-over');
  });
  dz.addEventListener('dragleave', () => {
    dz.classList.remove('drag-over');
  });
  dz.addEventListener('drop', (e) => {
    e.preventDefault();
    dz.classList.remove('drag-over');
    const file = e.dataTransfer?.files?.[0];
    if (file) analyzeAudioFile(file);
  });
}

function stopAnalyzerPreview(silent = false) {
  if (analyzerState.source) {
    try { analyzerState.source.stop(); } catch (e) {}
    try { analyzerState.source.disconnect(); } catch (e) {}
    analyzerState.source = null;
  }
  analyzerState.playing = false;
  const btn = document.getElementById('btn-kf-play');
  if (btn) {
    btn.className = 'btn btn-ghost';
    btn.innerText = (typeof t === 'function') ? t('kf_btn_play') : '▶ Anhören';
  }
  if (!silent) setStatus('ANALYZER PREVIEW STOPPED');
}

async function toggleAnalyzerPreview() {
  if (analyzerState.playing) {
    stopAnalyzerPreview(false);
    return;
  }
  if (!analyzerState.buffer) return;
  const ctx = await ensureAudioReady();
  const src = ctx.createBufferSource();
  src.buffer = analyzerState.buffer;
  src.connect(getMasterOut());
  src.onended = () => {
    if (analyzerState.source === src) stopAnalyzerPreview(true);
  };
  src.start(0);
  analyzerState.source = src;
  analyzerState.playing = true;
  const btn = document.getElementById('btn-kf-play');
  if (btn) {
    btn.className = 'btn btn-cyan';
    btn.innerText = (typeof t === 'function') ? t('kf_btn_stop') : '■ Stop';
  }
  setStatus(`PLAYING: ${analyzerState.filename}`);
}

function applyDetectedKeyToLab() {
  const res = analyzerState.result;
  if (!res) return;

  setControlValue('end_hz', 'num-end', res.labSubHz);
  setControlValue('up_end', 'num-up-end', res.labSubHz);
  setControlValue('lab_end', 'num-lab-end', res.labSubHz);
  setControlValue('bass_freq', 'num-bass-freq', res.labSubHz);

  const scaleMap = {
    'E Minor': 'phrygian',
    'A Minor': 'aminor',
    'F Minor': 'fminor',
    'D Minor': 'dminor',
    'G Minor': 'harmonic',
    'C Minor': 'cminor',
    'C Major': 'major'
  };
  const scaleSel = document.getElementById('melody_scale');
  let scaleMsg = '';
  if (scaleSel && scaleMap[res.keyLabel]) {
    scaleSel.value = scaleMap[res.keyLabel];
    buildMelodyNotes();
    scaleMsg = ` + Tonart ${res.keyLabel}`;
  }

  let bpmMsg = '';
  if (res.bpm) {
    const usable = res.bpm < 115 ? res.bpm * 2 : res.bpm;
    const clamped = Math.round(Math.max(130, Math.min(230, usable)));
    setControlValue('bpm', 'num-bpm', clamped);
    const hBpm = document.getElementById('header-bpm');
    if (hBpm) hBpm.innerText = String(clamped);
    setControlValue('drop_bpm', 'num-drop-bpm', clamped);
    setControlValue('mel_bpm', 'num-mel-bpm', clamped);
    updateMelodyDurationUI();
    bpmMsg = ` + ${clamped} BPM`;
  }

  const extraEl = document.getElementById('kf-extra-info');
  if (extraEl) extraEl.innerText = `✅ Übernommen: Kick/Bass ${res.labSubHz} Hz${bpmMsg}${scaleMsg}!`;
  setStatus(`LAB GESTIMMT: ${res.labSubHz} Hz${bpmMsg}`);
}

applyVersionTags();
initAllControlBindings();
renderBassNoteGrid();
updateBassNoteReadout(document.getElementById('bass_freq')?.value || 55);
buildMelodyNotes();
updateMelodyDurationUI();
renderSequencerUI();
renderSampleLibrary();
initFixNotesBox();
initOscilloscope();
initLabKick();
initAnalyzerDropzone();
updateDownloadCounterUI();
if (typeof initLanguage === 'function') initLanguage();
loadSession();
loadKickFromUrl();
