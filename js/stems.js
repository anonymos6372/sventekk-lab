// =========================================================================
// SVENTEKK VOCAL & MELODIE SPLITTER
// WebGPU + SIMD WASM + 10x Mixed-Radix FFT + Non-Blocking UI + Auto-Save
// =========================================================================
(function () {
  'use strict';

  const MODEL_URLS = [
    'https://huggingface.co/seanghay/uvr_models/resolve/main/Kim_Vocal_2.onnx',
    'https://huggingface.co/Derur/UVR-models/resolve/main/Kim_Vocal_2.onnx',
    'https://huggingface.co/Blane187/all_public_uvr_models/resolve/main/Kim_Vocal_2.onnx'
  ];
  const CACHE_NAME = 'sventekk-splitter-engine-v1';
  const CACHE_KEY  = 'kim-vocal-2-model';

  const IDB_NAME  = 'sventekk_stems_db_v1';
  const IDB_STORE = 'session';
  const IDB_KEY   = 'latest';

  const N_FFT    = 7680;
  const HOP      = 1024;
  const DIM_F    = 3072;
  const DIM_T    = 256;
  const MODEL_SR = 44100;

  // --- Ultra-Fast Direct Mixed-Radix FFT for N = 7680 = 15 x 512 ---
  const R_RADIX = 15;
  const P_FFT   = 512;
  const bitRev512 = new Uint16Array(P_FFT);
  for (let i = 0; i < P_FFT; i++) {
    let x = i, r = 0;
    for (let b = 0; b < 9; b++) { r = (r << 1) | (x & 1); x >>= 1; }
    bitRev512[i] = r;
  }

  const cos512 = new Float32Array(P_FFT >> 1);
  const sin512 = new Float32Array(P_FFT >> 1);
  for (let i = 0; i < (P_FFT >> 1); i++) {
    const ang = -2 * Math.PI * i / P_FFT;
    cos512[i] = Math.cos(ang);
    sin512[i] = Math.sin(ang);
  }

  function fft512(re, im, inverse) {
    for (let i = 0; i < P_FFT; i++) {
      const j = bitRev512[i];
      if (j > i) {
        let t = re[i]; re[i] = re[j]; re[j] = t;
        t = im[i]; im[i] = im[j]; im[j] = t;
      }
    }
    for (let len = 2; len <= P_FFT; len <<= 1) {
      const half = len >> 1;
      const step = P_FFT / len;
      for (let i = 0; i < P_FFT; i += len) {
        for (let k = 0; k < half; k++) {
          const idx = k * step;
          const wr = cos512[idx];
          const wi = inverse ? -sin512[idx] : sin512[idx];
          const uRe = re[i + k];
          const uIm = im[i + k];
          const vRe = re[i + k + half] * wr - im[i + k + half] * wi;
          const vIm = re[i + k + half] * wi + im[i + k + half] * wr;
          re[i + k]        = uRe + vRe;
          im[i + k]        = uIm + vIm;
          re[i + k + half] = uRe - vRe;
          im[i + k + half] = uIm - vIm;
        }
      }
    }
    if (inverse) {
      const invP = 1 / P_FFT;
      for (let i = 0; i < P_FFT; i++) { re[i] *= invP; im[i] *= invP; }
    }
  }

  const twFwdRe = new Float32Array(R_RADIX * P_FFT);
  const twFwdIm = new Float32Array(R_RADIX * P_FFT);
  const twInvRe = new Float32Array(R_RADIX * P_FFT);
  const twInvIm = new Float32Array(R_RADIX * P_FFT);
  for (let r = 0; r < R_RADIX; r++) {
    for (let p = 0; p < P_FFT; p++) {
      const ang = (2 * Math.PI * r * p) / N_FFT;
      const c = Math.cos(ang), s = Math.sin(ang);
      const off = r * P_FFT + p;
      twFwdRe[off] = c; twFwdIm[off] = -s;
      twInvRe[off] = c; twInvIm[off] =  s;
    }
  }

  const w15FwdRe = new Float32Array(6 * R_RADIX);
  const w15FwdIm = new Float32Array(6 * R_RADIX);
  for (let q = 0; q < 6; q++) {
    for (let r = 0; r < R_RADIX; r++) {
      const ang = (-2 * Math.PI * q * r) / R_RADIX;
      w15FwdRe[q * R_RADIX + r] = Math.cos(ang);
      w15FwdIm[q * R_RADIX + r] = Math.sin(ang);
    }
  }

  const w15InvRe = new Float32Array(R_RADIX * 6);
  const w15InvIm = new Float32Array(R_RADIX * 6);
  for (let r = 0; r < R_RADIX; r++) {
    for (let q = 0; q < 6; q++) {
      const ang = (2 * Math.PI * r * q) / R_RADIX;
      w15InvRe[r * 6 + q] = Math.cos(ang);
      w15InvIm[r * 6 + q] = Math.sin(ang);
    }
  }

  const subRe   = new Float32Array(P_FFT);
  const subIm   = new Float32Array(P_FFT);
  const stageRe = new Float32Array(R_RADIX * P_FFT);
  const stageIm = new Float32Array(R_RADIX * P_FFT);

  function fft7680ForwardReal(inReal, outRe, outIm) {
    for (let r = 0; r < R_RADIX; r++) {
      for (let m = 0; m < P_FFT; m++) {
        subRe[m] = inReal[m * R_RADIX + r];
        subIm[m] = 0;
      }
      fft512(subRe, subIm, false);
      const base = r * P_FFT;
      for (let p = 0; p < P_FFT; p++) {
        const off = base + p;
        const sr = subRe[p], si = subIm[p];
        const cr = twFwdRe[off], ci = twFwdIm[off];
        stageRe[off] = sr * cr - si * ci;
        stageIm[off] = sr * ci + si * cr;
      }
    }
    for (let q = 0; q < 6; q++) {
      const qBase = q * P_FFT;
      const wBase = q * R_RADIX;
      for (let p = 0; p < P_FFT; p++) {
        let sumR = stageRe[p];
        let sumI = stageIm[p];
        for (let r = 1; r < R_RADIX; r++) {
          const off = r * P_FFT + p;
          const wr = w15FwdRe[wBase + r];
          const wi = w15FwdIm[wBase + r];
          const a = stageRe[off], b = stageIm[off];
          sumR += a * wr - b * wi;
          sumI += a * wi + b * wr;
        }
        outRe[qBase + p] = sumR;
        outIm[qBase + p] = sumI;
      }
    }
  }

  function fft7680InverseToReal(inRe, inIm, outReal) {
    const inv15 = 1 / R_RADIX;
    for (let r = 0; r < R_RADIX; r++) {
      const wBase = r * 6;
      const twBase = r * P_FFT;
      for (let p = 0; p < P_FFT; p++) {
        const s0 = (p === 0) ? 1.0 : 2.0;
        let sumR = inRe[p] * s0;
        let sumI = inIm[p] * s0;
        for (let q = 1; q < 6; q++) {
          const k = q * P_FFT + p;
          const xr = inRe[k] * 2.0;
          const xi = inIm[k] * 2.0;
          const wr = w15InvRe[wBase + q];
          const wi = w15InvIm[wBase + q];
          sumR += xr * wr - xi * wi;
          sumI += xr * wi + xi * wr;
        }
        const cr = twInvRe[twBase + p];
        const ci = twInvIm[twBase + p];
        subRe[p] = sumR * cr - sumI * ci;
        subIm[p] = sumR * ci + sumI * cr;
      }
      fft512(subRe, subIm, true);
      for (let m = 0; m < P_FFT; m++) {
        outReal[m * R_RADIX + r] = subRe[m] * inv15;
      }
    }
  }

  // --- Fast 2048-pt FFT for Schnell-Modus ---
  const F_FAST = 2048;
  const bitRev2048 = new Uint16Array(F_FAST);
  for (let i = 0; i < F_FAST; i++) {
    let x = i, r = 0;
    for (let b = 0; b < 11; b++) { r = (r << 1) | (x & 1); x >>= 1; }
    bitRev2048[i] = r;
  }
  const cos2048 = new Float32Array(F_FAST >> 1);
  const sin2048 = new Float32Array(F_FAST >> 1);
  for (let i = 0; i < (F_FAST >> 1); i++) {
    const ang = -2 * Math.PI * i / F_FAST;
    cos2048[i] = Math.cos(ang);
    sin2048[i] = Math.sin(ang);
  }
  function fft2048(re, im, inverse) {
    for (let i = 0; i < F_FAST; i++) {
      const j = bitRev2048[i];
      if (j > i) {
        let t = re[i]; re[i] = re[j]; re[j] = t;
        t = im[i]; im[i] = im[j]; im[j] = t;
      }
    }
    for (let len = 2; len <= F_FAST; len <<= 1) {
      const half = len >> 1;
      const step = F_FAST / len;
      for (let i = 0; i < F_FAST; i += len) {
        for (let k = 0; k < half; k++) {
          const idx = k * step;
          const wr = cos2048[idx];
          const wi = inverse ? -sin2048[idx] : sin2048[idx];
          const uRe = re[i + k], uIm = im[i + k];
          const vRe = re[i + k + half] * wr - im[i + k + half] * wi;
          const vIm = re[i + k + half] * wi + im[i + k + half] * wr;
          re[i + k]        = uRe + vRe;
          im[i + k]        = uIm + vIm;
          re[i + k + half] = uRe - vRe;
          im[i + k + half] = uIm - vIm;
        }
      }
    }
    if (inverse) {
      const invF = 1 / F_FAST;
      for (let i = 0; i < F_FAST; i++) { re[i] *= invF; im[i] *= invF; }
    }
  }

  const hannWin = new Float32Array(N_FFT);
  for (let i = 0; i < N_FFT; i++) {
    hannWin[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / N_FFT));
  }

  // --- App State ---
  let audioCtx = null;
  let ortSession = null;
  let activeProvider = 'wasm';

  let origL = null, origR = null;
  let vocalL = null, vocalR = null;
  let instL = null, instR = null;
  let separatedRange = null;
  let trackFileName = '';

  let viewStart = 0.0, viewEnd = 1.0;
  let selStart = 0.0, selEnd = 0.35;
  let activeStem = 'original';
  let splitMode = 'vocals';
  let qualityMode = 'studio';

  let isPlaying = false;
  let loopPlayback = false;
  let playSource = null;
  let playStartCtxTime = 0;
  let playOffsetSec = 0;
  let playDurationSec = 0;

  let korgBpm = 160;
  let korgBars = 4;
  let korgGridActive = false;

  let isBusy = false;
  let cancelRequested = false;
  let saveDebounceTimer = null;

  const $ = (id) => document.getElementById(id);
  const yieldUI = () => new Promise((r) => setTimeout(r, 0));

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    const t = Math.floor((sec * 10) % 10);
    return `${m}:${String(s).padStart(2, '0')}.${t}`;
  }

  function totalSec() {
    return origL ? origL.length / MODEL_SR : 0;
  }

  function setStatus(msg, pct = null) {
    const st = $('stems-status');
    const barWrap = $('stems-progress-wrap');
    const bar = $('stems-progress-bar');
    if (st) st.textContent = msg;
    if (barWrap && bar) {
      if (pct === null) {
        barWrap.style.display = 'none';
      } else {
        barWrap.style.display = 'block';
        bar.style.width = `${Math.max(2, Math.min(100, Math.round(pct * 100)))}%`;
      }
    }
  }

  // --- IndexedDB Auto-Save & Restore ---
  function openStemsDB() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') return reject(new Error('No IndexedDB'));
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveSessionToDB() {
    if (!origL || !origR) return;
    try {
      const db = await openStemsDB();
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put({
        trackFileName,
        origL, origR,
        vocalL, vocalR,
        instL, instR,
        separatedRange,
        selStart, selEnd,
        splitMode, qualityMode, activeStem,
        savedAt: Date.now()
      }, IDB_KEY);
    } catch (_) {}
  }

  function scheduleSaveSession() {
    if (saveDebounceTimer) clearTimeout(saveDebounceTimer);
    saveDebounceTimer = setTimeout(() => { saveSessionToDB(); }, 450);
  }

  async function clearSessionDB() {
    try {
      const db = await openStemsDB();
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(IDB_KEY);
    } catch (_) {}
  }

  async function restoreSessionFromDB() {
    try {
      const db = await openStemsDB();
      const data = await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
      if (!data || !data.origL || !data.origR) return;

      origL = data.origL;
      origR = data.origR;
      vocalL = data.vocalL || null;
      vocalR = data.vocalR || null;
      instL  = data.instL  || null;
      instR  = data.instR  || null;
      separatedRange = data.separatedRange || null;
      trackFileName = data.trackFileName || 'Gespeicherter_Song';
      selStart = Number.isFinite(data.selStart) ? data.selStart : 0;
      selEnd   = Number.isFinite(data.selEnd)   ? data.selEnd   : 1;
      viewStart = 0; viewEnd = 1;

      if (data.splitMode) setSplitMode(data.splitMode);
      if (data.qualityMode) setQualityMode(data.qualityMode);
      activeStem = (data.activeStem === 'vocals' && vocalL)
        ? 'vocals'
        : ((data.activeStem === 'instrumental' && instL) ? 'instrumental' : 'original');

      $('stems-file-info').textContent = `${trackFileName}  ·  ${fmtTime(totalSec())}  (gespeichert)`;
      $('stems-editor-area').style.display = 'block';
      updateResultsVisibility();
      updateSelLabels();
      updateStemButtons();
      drawWaveform();

      if (vocalL || instL) {
        setStatus('Gespeicherter Song & bearbeitete Spur wiederhergestellt — direkt zwischen Original & neuer Version umschalten!', null);
      } else {
        setStatus('Gespeicherter Song wiederhergestellt. Markiere deinen Bereich und starte die Trennung.', null);
      }
    } catch (_) {}
  }

  function setBackgroundBrowseMode(running) {
    const links = document.querySelectorAll('a.mainbar-link, a.mainbar-logo-link, a.stems-back-link');
    links.forEach((a) => {
      if (running) {
        if (!a.dataset.origTarget) a.dataset.origTarget = a.getAttribute('target') || '';
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      } else {
        const orig = a.dataset.origTarget || '';
        if (orig) a.setAttribute('target', orig);
        else a.removeAttribute('target');
      }
    });
    const bgHint = $('stems-bg-hint');
    if (bgHint) bgHint.style.display = running ? 'block' : 'none';
  }

  // --- Auth Gate (Nur Beta-Tester, Creator & Entwickler!) ---
  const ALLOWED_ROLES = ['tester', 'creator', 'entwickler'];
  let restoredOnce = false;

  function hasBetaAccess() {
    if (typeof currentUser === 'undefined' || !currentUser || !currentUser.username) return false;
    const role = String(currentUser.role || 'free').toLowerCase();
    return ALLOWED_ROLES.includes(role);
  }

  function updateAuthGate() {
    const locked = $('stems-locked-view');
    const unlocked = $('stems-unlocked-view');
    const userBadge = $('stems-user-badge');
    const lockedMsg = $('stems-locked-msg');
    const loggedIn = typeof currentUser !== 'undefined' && currentUser && currentUser.username;
    const allowed = hasBetaAccess();

    if (locked) locked.style.display = allowed ? 'none' : 'flex';
    if (unlocked) unlocked.style.display = allowed ? 'block' : 'none';

    if (userBadge) {
      if (allowed) {
        const roleLabel = currentUser.role === 'entwickler' ? 'Entwickler' : (currentUser.role === 'creator' ? 'Creator' : 'Beta-Tester');
        userBadge.textContent = `${currentUser.username} · ${roleLabel}`;
      } else if (loggedIn) {
        userBadge.textContent = `${currentUser.username} · Kein Beta-Zugang`;
      } else {
        userBadge.textContent = 'NUR FÜR BETA-TESTER';
      }
    }

    if (lockedMsg && !allowed) {
      lockedMsg.textContent = '';
      if (loggedIn) {
        lockedMsg.appendChild(document.createTextNode('🔒 Angemeldet als '));
        const uStrong = document.createElement('strong');
        uStrong.textContent = String(currentUser.username);
        lockedMsg.appendChild(uStrong);
        lockedMsg.appendChild(document.createTextNode(' (Rang: Free). Der Vocal & Melodie Splitter ist exklusiv für Beta-Tester (und Creator/Entwickler). Bewirb dich auf unserem Discord als Beta-Tester!'));
      } else {
        lockedMsg.textContent = '🔒 Der Vocal & Melodie Splitter ist exklusiv für angemeldete Beta-Tester (und Creator/Entwickler). Melde dich auf der Hauptseite an oder bewirb dich auf unserem Discord als Beta-Tester.';
      }
    }

    if (allowed && !restoredOnce) {
      restoredOnce = true;
      restoreSessionFromDB();
    }
  }

  function extractStereo44k(audioBuf) {
    const srcSr = audioBuf.sampleRate;
    const ch0 = audioBuf.getChannelData(0);
    const ch1 = audioBuf.numberOfChannels > 1 ? audioBuf.getChannelData(1) : ch0;

    if (Math.abs(srcSr - MODEL_SR) < 1) {
      return { L: new Float32Array(ch0), R: new Float32Array(ch1) };
    }
    const ratio = srcSr / MODEL_SR;
    const outLen = Math.max(1, Math.round(ch0.length / ratio));
    const L = new Float32Array(outLen);
    const R = new Float32Array(outLen);
    const maxI = ch0.length - 2;
    for (let i = 0; i < outLen; i++) {
      const p = i * ratio;
      const i0 = Math.min(maxI, Math.max(0, p | 0));
      const f = p - i0;
      L[i] = ch0[i0] * (1 - f) + ch0[i0 + 1] * f;
      R[i] = ch1[i0] * (1 - f) + ch1[i0 + 1] * f;
    }
    return { L, R };
  }

  // --- Auto-BPM Detection (Onset Envelope + Autocorrelation, 80-220 BPM) ---
  function detectTrackBpm(L, R) {
    if (!L || L.length < MODEL_SR * 3) return null;
    const total = L.length;
    // Analyze up to 45 seconds from the most energetic part (skip quiet intro if > 25s)
    const maxWin = Math.min(total, MODEL_SR * 45);
    const startIdx = total > MODEL_SR * 60 ? Math.floor(total * 0.22) : 0;
    const endIdx = Math.min(total, startIdx + maxWin);
    const len = endIdx - startIdx;

    const hop = 441; // 100 Hz envelope (10 ms per frame)
    const envRate = MODEL_SR / hop;
    const numFrames = Math.floor(len / hop);
    if (numFrames < 300) return null;

    // Low-pass filtered bass/kick energy + full-band energy onset envelope
    const env = new Float32Array(numFrames);
    let lp = 0;
    const alpha = 0.06; // ~400 Hz low-pass for strong kick/beat detection
    for (let f = 0; f < numFrames; f++) {
      const base = startIdx + f * hop;
      let bassE = 0, fullE = 0;
      for (let i = 0; i < hop; i++) {
        const m = 0.5 * (L[base + i] + R[base + i]);
        lp += alpha * (m - lp);
        bassE += lp * lp;
        fullE += m * m;
      }
      env[f] = Math.sqrt(bassE / hop) * 0.72 + Math.sqrt(fullE / hop) * 0.28;
    }

    // Half-wave rectified onset strength
    const onset = new Float32Array(numFrames);
    for (let f = 1; f < numFrames; f++) {
      const d = env[f] - env[f - 1];
      onset[f] = d > 0 ? d : 0;
    }

    // Subtract local moving average to sharpen beat peaks
    const normOnset = new Float32Array(numFrames);
    const winHalf = 12;
    for (let f = 0; f < numFrames; f++) {
      let sum = 0, cnt = 0;
      const a = Math.max(0, f - winHalf);
      const b = Math.min(numFrames - 1, f + winHalf);
      for (let j = a; j <= b; j++) { sum += onset[j]; cnt++; }
      const v = onset[f] - (sum / Math.max(1, cnt));
      normOnset[f] = v > 0 ? v : 0;
    }

    // Autocorrelation across 80 - 220 BPM
    const minLag = Math.floor((60 * envRate) / 225); // ~26
    const maxLag = Math.ceil((60 * envRate) / 78);   // ~77
    const corr = new Float32Array(maxLag + 1);
    for (let lag = minLag; lag <= maxLag; lag++) {
      let s = 0;
      const lim = numFrames - lag;
      for (let i = 0; i < lim; i++) s += normOnset[i] * normOnset[i + lag];
      corr[lag] = s / Math.max(1, lim);
    }

    let bestBpm = 160;
    let bestScore = -1;
    for (let bpm = 80; bpm <= 220; bpm++) {
      const lagF = (60 * envRate) / bpm;
      const l0 = Math.floor(lagF);
      const frac = lagF - l0;
      const c1 = (l0 + 1 <= maxLag) ? (corr[l0] * (1 - frac) + corr[l0 + 1] * frac) : corr[l0];

      // Check 2x beat lag (bar/half-bar reinforcement)
      const lag2 = Math.round(lagF * 2);
      let c2 = 0;
      if (lag2 < numFrames / 2) {
        let s2 = 0;
        const lim2 = Math.min(numFrames - lag2, 1800);
        for (let i = 0; i < lim2; i++) s2 += normOnset[i] * normOnset[i + lag2];
        c2 = s2 / Math.max(1, lim2);
      }

      // Slight preference for common EDM/Hardtekk/Uptempo range (115-205 BPM) to avoid half-time errors
      const prior = (bpm >= 115 && bpm <= 205) ? 1.12 : 1.0;
      const score = (c1 + 0.55 * c2) * prior;
      if (score > bestScore) {
        bestScore = score;
        bestBpm = bpm;
      }
    }
    return bestBpm;
  }

  function runAutoBpm(applySelection = false) {
    if (!origL || !origR) return null;
    const detected = detectTrackBpm(origL, origR);
    if (!detected) return null;
    korgBpm = detected;
    const bpmInput = $('korg-bpm');
    if (bpmInput) bpmInput.value = String(detected);
    updateKorgReadout(true);
    if (applySelection) applyKorgSelection();
    return detected;
  }

  async function loadAudioFile(file) {
    if (!file || !hasBetaAccess()) return;
    stopPlayback();
    setStatus(`Lade "${file.name}"...`, 0.12);
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const arrBuf = await file.arrayBuffer();
      const decoded = await audioCtx.decodeAudioData(arrBuf);

      const maxSec = 600;
      const st = extractStereo44k(decoded);
      const capSamples = Math.min(st.L.length, MODEL_SR * maxSec);
      origL = st.L.slice(0, capSamples);
      origR = st.R.slice(0, capSamples);
      vocalL = vocalR = instL = instR = null;
      separatedRange = null;
      activeStem = 'original';
      trackFileName = file.name.replace(/\.[^.]+$/, '');

      viewStart = 0.0;
      viewEnd = 1.0;
      const dur = totalSec();
      selStart = 0.0;
      selEnd = Math.min(1.0, dur > 25 ? (20 / dur) : 1.0);

      const detectedBpm = runAutoBpm(false);
      $('stems-file-info').textContent = `${file.name}  ·  ${fmtTime(dur)}${detectedBpm ? `  ·  ~${detectedBpm} BPM` : ''}`;
      $('stems-editor-area').style.display = 'block';
      $('stems-results-bar').style.display = 'none';
      updateSelLabels();
      updateStemButtons();
      drawWaveform();
      setStatus(detectedBpm
        ? `Bereit! Erkannte BPM: ~${detectedBpm} BPM. Wähle deine Takte für die Korg oder markiere deinen Bereich.`
        : 'Bereit! Markiere deinen gewünschten Bereich oder trenne den ganzen Song.', null);
      saveSessionToDB();
    } catch (err) {
      setStatus('Datei konnte nicht gelesen werden. Bitte WAV, MP3, FLAC, OGG oder M4A wählen.', null);
    }
  }

  // --- Load & Cache ONNX Engine (WebGPU + SIMD WASM) ---
  async function ensureModelSession() {
    if (ortSession) return ortSession;
    if (typeof ort === 'undefined') {
      throw new Error('Splitter-Engine konnte nicht geladen werden (CDN blockiert?).');
    }

    ort.env.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/';
    ort.env.wasm.simd = true;
    ort.env.wasm.numThreads = 1;

    let modelBytes = null;
    if ('caches' in window) {
      try {
        const cache = await caches.open(CACHE_NAME);
        const hit = await cache.match(CACHE_KEY);
        if (hit) {
          setStatus('Lade gespeicherte Audio-Engine aus Browser-Cache...', 0.12);
          modelBytes = new Uint8Array(await hit.arrayBuffer());
        }
      } catch (_) {}
    }

    if (!modelBytes) {
      let lastErr = null;
      for (const url of MODEL_URLS) {
        try {
          setStatus('Lade Audio-Trenn-Engine (einmalig ~64 MB, wird im Browser gecacht)...', 0.05);
          const resp = await fetch(url);
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const total = parseInt(resp.headers.get('Content-Length') || '66759214', 10);
          const reader = resp.body.getReader();
          const chunks = [];
          let received = 0;
          while (true) {
            if (cancelRequested) throw new Error('Abgebrochen.');
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            received += value.length;
            setStatus(`Lade Audio-Engine (einmalig): ${(received / 1048576).toFixed(1)} / ${(total / 1048576).toFixed(1)} MB`, Math.min(0.95, received / total));
          }
          const full = new Uint8Array(received);
          let off = 0;
          for (const c of chunks) { full.set(c, off); off += c.length; }
          modelBytes = full;

          if ('caches' in window) {
            try {
              const cache = await caches.open(CACHE_NAME);
              await cache.put(CACHE_KEY, new Response(full, { headers: { 'Content-Type': 'application/octet-stream' } }));
            } catch (_) {}
          }
          break;
        } catch (e) {
          lastErr = e;
          if (cancelRequested) throw e;
        }
      }
      if (!modelBytes) throw lastErr || new Error('Engine-Download fehlgeschlagen.');
    }

    setStatus('Starte Audio-Engine (prüfe GPU-Beschleunigung)...', 0.96);
    await yieldUI();
    if (typeof navigator !== 'undefined' && navigator.gpu) {
      try {
        ortSession = await ort.InferenceSession.create(modelBytes, {
          executionProviders: ['webgpu'],
          graphOptimizationLevel: 'all'
        });
        activeProvider = 'webgpu';
        return ortSession;
      } catch (_) {}
    }
    ortSession = await ort.InferenceSession.create(modelBytes, {
      executionProviders: ['wasm'],
      graphOptimizationLevel: 'all'
    });
    activeProvider = 'wasm';
    return ortSession;
  }

  // --- Schnell-Modus (~1 Sek.) with live progress & non-blocking yields ---
  async function runFastSpectralSplit(startSample, endSample, wantVocals, wantInst, modeLabel) {
    const segLen = endSample - startSample;
    const outVocL = wantVocals ? new Float32Array(segLen) : null;
    const outVocR = wantVocals ? new Float32Array(segLen) : null;
    const outInsL = wantInst ? new Float32Array(segLen) : null;
    const outInsR = wantInst ? new Float32Array(segLen) : null;

    const F = F_FAST;
    const H = 512;
    const win = new Float32Array(F);
    for (let i = 0; i < F; i++) win[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / F));

    const lRe = new Float32Array(F), lIm = new Float32Array(F);
    const rRe = new Float32Array(F), rIm = new Float32Array(F);
    const vRe = new Float32Array(F), vIm = new Float32Array(F);
    const wSum = new Float32Array(segLen);
    const vAcc = new Float32Array(segLen);

    const binHz = MODEL_SR / F;
    let frameCount = 0;
    for (let pos = 0; pos < segLen; pos += H) {
      if (cancelRequested) throw new Error('Abgebrochen.');
      for (let i = 0; i < F; i++) {
        const idx = startSample + pos + i;
        const w = win[i];
        lRe[i] = (idx < endSample ? origL[idx] : 0) * w; lIm[i] = 0;
        rRe[i] = (idx < endSample ? origR[idx] : 0) * w; rIm[i] = 0;
      }
      fft2048(lRe, lIm, false);
      fft2048(rRe, rIm, false);

      vRe.fill(0); vIm.fill(0);
      for (let k = 0; k <= (F >> 1); k++) {
        const hz = k * binHz;
        const mRe = 0.5 * (lRe[k] + rRe[k]);
        const mIm = 0.5 * (lIm[k] + rIm[k]);
        const sRe = 0.5 * (lRe[k] - rRe[k]);
        const sIm = 0.5 * (lIm[k] - rIm[k]);
        const mMag = Math.hypot(mRe, mIm);
        const sMag = Math.hypot(sRe, sIm);

        let band = 1.0;
        if (hz < 170) band = Math.max(0, (hz - 105) / 65);
        else if (hz > 8000) band = Math.max(0, 1 - (hz - 8000) / 4500);

        const ratio = mMag / (mMag + sMag * 1.5 + 1e-7);
        const mask = Math.pow(Math.max(0, Math.min(1, (ratio - 0.30) / 0.54)), 1.5) * band;
        vRe[k] = mRe * mask;
        vIm[k] = mIm * mask;
        if (k > 0 && k < (F >> 1)) {
          vRe[F - k] = vRe[k];
          vIm[F - k] = -vIm[k];
        }
      }
      fft2048(vRe, vIm, true);
      for (let i = 0; i < F; i++) {
        const p = pos + i;
        if (p < segLen) {
          const w = win[i];
          vAcc[p] += vRe[i] * w;
          wSum[p] += w * w;
        }
      }
      frameCount++;
      if ((frameCount & 31) === 0) {
        const pct = Math.min(0.95, pos / Math.max(1, segLen));
        setStatus(`⚡ Schnell-Modus: ${modeLabel}... ${Math.round(pct * 100)}%`, pct);
        await yieldUI();
      }
    }

    for (let i = 0; i < segLen; i++) {
      const v = vAcc[i] / Math.max(1e-5, wSum[i]);
      if (wantVocals) {
        outVocL[i] = Math.max(-0.99, Math.min(0.99, v));
        outVocR[i] = Math.max(-0.99, Math.min(0.99, v));
      }
      if (wantInst) {
        outInsL[i] = Math.max(-0.99, Math.min(0.99, origL[startSample + i] - v));
        outInsR[i] = Math.max(-0.99, Math.min(0.99, origR[startSample + i] - v));
      }
    }
    return { outVocL, outVocR, outInsL, outInsR };
  }

  function updateResultsVisibility() {
    const hasAny = !!(vocalL || instL);
    const bar = $('stems-results-bar');
    if (bar) bar.style.display = hasAny ? 'block' : 'none';
    if (!hasAny) return;
    const cardVoc = $('stems-dl-card-voc');
    const cardInst = $('stems-dl-card-inst');
    const dlGrid = $('stems-dl-grid');
    if (cardVoc) cardVoc.style.display = vocalL ? 'flex' : 'none';
    if (cardInst) cardInst.style.display = instL ? 'flex' : 'none';
    if (dlGrid) dlGrid.style.gridTemplateColumns = (vocalL && instL) ? '' : '1fr';
  }

  // --- Main Separation with smooth live progress & non-blocking UI ---
  async function runSeparation(selectionOnly) {
    if (isBusy || !origL || !hasBetaAccess()) return;
    stopPlayback();
    isBusy = true;
    cancelRequested = false;
    setBusyUI(true);
    setBackgroundBrowseMode(true);

    try {
      const totalSamples = origL.length;
      const startSample = selectionOnly ? Math.max(0, Math.floor(selStart * totalSamples)) : 0;
      const endSample   = selectionOnly ? Math.min(totalSamples, Math.max(startSample + 1024, Math.floor(selEnd * totalSamples))) : totalSamples;
      const segLen      = endSample - startSample;

      const wantVocals = splitMode === 'vocals' || splitMode === 'both';
      const wantInst   = splitMode === 'instrumental' || splitMode === 'both';
      const modeLabel  = splitMode === 'vocals'
        ? 'Extrahiere Nur Vocals (Stimme)'
        : (splitMode === 'instrumental' ? 'Extrahiere Nur Melodie (Instrumental)' : 'Trenne Vocals & Melodie');

      let outVocL = null, outVocR = null, outInsL = null, outInsR = null;

      if (qualityMode === 'fast') {
        setStatus(`⚡ Schnell-Modus: ${modeLabel}... 5%`, 0.05);
        await yieldUI();
        const res = await runFastSpectralSplit(startSample, endSample, wantVocals, wantInst, modeLabel);
        outVocL = res.outVocL; outVocR = res.outVocR;
        outInsL = res.outInsL; outInsR = res.outInsR;
        setStatus(`⚡ Schnell-Modus: Fertig (100%)`, 1.0);
      } else {
        const session = await ensureModelSession();
        const accelTag = activeProvider === 'webgpu' ? '⚡ GPU' : 'CPU';

        const chunkSamples = HOP * (DIM_T - 1);
        const trim         = N_FFT >> 1;
        const genSize      = chunkSamples - 2 * trim;
        const numChunks    = Math.max(1, Math.ceil(segLen / genSize));
        const paddedLen    = trim + numChunks * genSize + trim;

        const padL = new Float32Array(paddedLen);
        const padR = new Float32Array(paddedLen);
        padL.set(origL.subarray(startSample, endSample), trim);
        padR.set(origR.subarray(startSample, endSample), trim);

        outVocL = wantVocals ? new Float32Array(segLen) : null;
        outVocR = wantVocals ? new Float32Array(segLen) : null;
        outInsL = wantInst ? new Float32Array(segLen) : null;
        outInsR = wantInst ? new Float32Array(segLen) : null;

        const tensorData = new Float32Array(4 * DIM_F * DIM_T);
        const frameBuf   = new Float32Array(N_FFT);
        const specRe     = new Float32Array(DIM_F);
        const specIm     = new Float32Array(DIM_F);
        const outChunkL  = new Float32Array(chunkSamples + N_FFT);
        const outChunkR  = new Float32Array(chunkSamples + N_FFT);
        const winNorm    = new Float32Array(chunkSamples + N_FFT);

        const inName  = session.inputNames[0];
        const outName = session.outputNames[0];
        const compensate = 1.009;

        for (let c = 0; c < numChunks; c++) {
          if (cancelRequested) throw new Error('Abgebrochen.');
          const basePct = c / numChunks;
          const spanPct = 1 / numChunks;
          setStatus(`[${accelTag}] ${modeLabel}... Abschnitt ${c + 1}/${numChunks} (${Math.round(basePct * 100)}%)`, Math.max(0.03, basePct));
          await yieldUI();

          const chunkStart = c * genSize;
          tensorData.fill(0);

          // 1. Forward STFT with frequent yields so the page never freezes!
          for (let ch = 0; ch < 2; ch++) {
            const src = ch === 0 ? padL : padR;
            const rePlane = (ch * 2) * DIM_F * DIM_T;
            const imPlane = (ch * 2 + 1) * DIM_F * DIM_T;
            for (let t = 0; t < DIM_T; t++) {
              const origin = chunkStart + t * HOP - trim;
              for (let n = 0; n < N_FFT; n++) {
                const idx = origin + n;
                frameBuf[n] = (idx >= 0 && idx < paddedLen) ? src[idx] * hannWin[n] : 0;
              }
              fft7680ForwardReal(frameBuf, specRe, specIm);
              for (let f = 0; f < DIM_F; f++) {
                const off = f * DIM_T + t;
                tensorData[rePlane + off] = specRe[f];
                tensorData[imPlane + off] = specIm[f];
              }
              if ((t & 15) === 15) {
                if (cancelRequested) throw new Error('Abgebrochen.');
                const p = basePct + spanPct * (0.30 * ((ch * DIM_T + t) / (2 * DIM_T)));
                setStatus(`[${accelTag}] ${modeLabel}... Abschnitt ${c + 1}/${numChunks} (${Math.round(p * 100)}%)`, p);
                await yieldUI();
              }
            }
          }

          if (cancelRequested) throw new Error('Abgebrochen.');
          const midPct = basePct + spanPct * 0.45;
          setStatus(`[${accelTag}] ${modeLabel}... Abschnitt ${c + 1}/${numChunks} (${Math.round(midPct * 100)}%)`, midPct);
          await yieldUI();

          // 2. ONNX Inference (WebGPU GPU or SIMD WASM)
          const inTensor = new ort.Tensor('float32', tensorData, [1, 4, DIM_F, DIM_T]);
          const feeds = {};
          feeds[inName] = inTensor;
          const results = await session.run(feeds);
          const outData = results[outName].data;

          // 3. Inverse STFT with frequent yields
          outChunkL.fill(0);
          outChunkR.fill(0);
          winNorm.fill(0);

          for (let t = 0; t < DIM_T; t++) {
            const outOrigin = t * HOP;
            for (let ch = 0; ch < 2; ch++) {
              const rePlane = (ch * 2) * DIM_F * DIM_T;
              const imPlane = (ch * 2 + 1) * DIM_F * DIM_T;
              for (let f = 0; f < DIM_F; f++) {
                const off = f * DIM_T + t;
                specRe[f] = outData[rePlane + off];
                specIm[f] = outData[imPlane + off];
              }
              fft7680InverseToReal(specRe, specIm, frameBuf);
              const dstVec = ch === 0 ? outChunkL : outChunkR;
              for (let n = 0; n < N_FFT; n++) {
                const idx = outOrigin + n;
                const w = hannWin[n];
                dstVec[idx] += frameBuf[n] * w;
                if (ch === 0) winNorm[idx] += w * w;
              }
            }
            if ((t & 15) === 15) {
              if (cancelRequested) throw new Error('Abgebrochen.');
              const p = basePct + spanPct * (0.70 + 0.28 * (t / DIM_T));
              setStatus(`[${accelTag}] ${modeLabel}... Abschnitt ${c + 1}/${numChunks} (${Math.round(p * 100)}%)`, p);
              await yieldUI();
            }
          }

          // 4. Write valid center
          const dstOffset = c * genSize;
          const toCopy = Math.min(genSize, segLen - dstOffset);
          for (let i = 0; i < toCopy; i++) {
            const srcIdx = trim + trim + i;
            const norm = Math.max(1e-5, winNorm[srcIdx]);
            const vL = (outChunkL[srcIdx] / norm) * compensate;
            const vR = (outChunkR[srcIdx] / norm) * compensate;
            if (wantVocals) {
              outVocL[dstOffset + i] = Math.max(-0.99, Math.min(0.99, vL));
              outVocR[dstOffset + i] = Math.max(-0.99, Math.min(0.99, vR));
            }
            if (wantInst) {
              const oL = origL[startSample + dstOffset + i];
              const oR = origR[startSample + dstOffset + i];
              outInsL[dstOffset + i] = Math.max(-0.99, Math.min(0.99, oL - vL));
              outInsR[dstOffset + i] = Math.max(-0.99, Math.min(0.99, oR - vR));
            }
          }

          setStatus(`[${accelTag}] ${modeLabel}... ${Math.round(((c + 1) / numChunks) * 100)}%`, (c + 1) / numChunks);
        }
      }

      vocalL = vocalR = instL = instR = null;
      if (wantVocals && outVocL) {
        vocalL = new Float32Array(totalSamples);
        vocalR = new Float32Array(totalSamples);
        vocalL.set(outVocL, startSample);
        vocalR.set(outVocR, startSample);
      }
      if (wantInst && outInsL) {
        instL = new Float32Array(totalSamples);
        instR = new Float32Array(totalSamples);
        instL.set(outInsL, startSample);
        instR.set(outInsR, startSample);
      }
      separatedRange = { startSample, endSample };

      activeStem = vocalL ? 'vocals' : 'instrumental';
      updateResultsVisibility();
      updateStemButtons();
      drawWaveform();

      const doneText = splitMode === 'vocals'
        ? 'Fertig & gespeichert! Schalte unten direkt zwischen Original & Nur Vocals um oder lade als .WAV herunter.'
        : (splitMode === 'instrumental'
          ? 'Fertig & gespeichert! Schalte unten direkt zwischen Original & Nur Melodie um oder lade als .WAV herunter.'
          : 'Fertig & gespeichert! Schalte unten live zwischen Original, Nur Vocals & Nur Melodie um oder lade als .WAV herunter.');
      setStatus(doneText, null);
      saveSessionToDB();
    } catch (err) {
      setStatus(err && err.message ? err.message : 'Fehler beim Trennen.', null);
    } finally {
      isBusy = false;
      setBusyUI(false);
      setBackgroundBrowseMode(false);
    }
  }

  function setBusyUI(busy) {
    const bSel = $('btn-split-sel');
    const bAll = $('btn-split-all');
    const bCan = $('btn-split-cancel');
    if (bSel) bSel.disabled = busy;
    if (bAll) bAll.disabled = busy;
    if (bCan) bCan.style.display = busy ? 'inline-flex' : 'none';
  }

  // --- Playback (Seamless Live Switching between Original & Processed!) ---
  function getActiveBuffers() {
    if (activeStem === 'vocals' && vocalL) return { L: vocalL, R: vocalR };
    if (activeStem === 'instrumental' && instL) return { L: instL, R: instR };
    return { L: origL, R: origR };
  }

  function stopPlayback() {
    if (playSource) {
      try { playSource.stop(); } catch (_) {}
      playSource.disconnect();
      playSource = null;
    }
    isPlaying = false;
    const pBtn = $('btn-stem-play');
    if (pBtn) pBtn.textContent = '▶ Auswahl abspielen';
  }

  function startPlayback(fromSec, durSec, initialOffsetInClip = 0) {
    stopPlayback();
    if (!origL) return;
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const { L, R } = getActiveBuffers();
    const startIdx = Math.max(0, Math.min(L.length - 1, Math.floor(fromSec * MODEL_SR)));
    const len = Math.max(64, Math.min(L.length - startIdx, Math.floor(durSec * MODEL_SR)));

    const buf = audioCtx.createBuffer(2, len, MODEL_SR);
    buf.getChannelData(0).set(L.subarray(startIdx, startIdx + len));
    buf.getChannelData(1).set(R.subarray(startIdx, startIdx + len));

    const clipDur = len / MODEL_SR;
    const offset = Math.max(0, Math.min(clipDur - 0.02, initialOffsetInClip));

    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    src.loop = loopPlayback;
    src.loopStart = 0;
    src.loopEnd = clipDur;
    src.connect(audioCtx.destination);
    src.onended = () => {
      if (playSource === src) {
        isPlaying = false;
        playSource = null;
        const pBtn = $('btn-stem-play');
        if (pBtn) pBtn.textContent = '▶ Auswahl abspielen';
        drawWaveform();
      }
    };
    playSource = src;
    playOffsetSec = startIdx / MODEL_SR;
    playDurationSec = clipDur;
    playStartCtxTime = audioCtx.currentTime - offset;
    isPlaying = true;
    src.start(0, offset);

    const pBtn = $('btn-stem-play');
    if (pBtn) pBtn.textContent = '■ Stopp';
    requestAnimationFrame(animatePlayhead);
  }

  function animatePlayhead() {
    if (!isPlaying) return;
    drawWaveform();
    requestAnimationFrame(animatePlayhead);
  }

  function switchActiveStem(stem, autoPlay = true) {
    activeStem = stem;
    updateStemButtons();
    if (isPlaying && audioCtx) {
      const elapsed = audioCtx.currentTime - playStartCtxTime;
      const posInClip = loopPlayback && playDurationSec > 0 ? (elapsed % playDurationSec) : elapsed;
      startPlayback(playOffsetSec, playDurationSec, posInClip);
    } else if (autoPlay && origL) {
      const dur = totalSec();
      const from = loopPlayback ? 0 : selStart * dur;
      const playLen = loopPlayback ? Math.max(0.2, (selEnd - selStart) * dur) : Math.max(0.2, (selEnd - selStart) * dur);
      startPlayback(loopPlayback ? selStart * dur : from, playLen, 0);
    }
    drawWaveform();
    scheduleSaveSession();
  }

  function setSplitMode(mode) {
    splitMode = mode;
    const modeMap = { vocals: 'btn-mode-voc', instrumental: 'btn-mode-inst', both: 'btn-mode-both' };
    Object.entries(modeMap).forEach(([k, id]) => {
      const el = $(id);
      if (el) el.classList.toggle('is-active', k === splitMode);
    });
    const bSel = $('btn-split-sel');
    const bAll = $('btn-split-all');
    if (bSel && bAll) {
      if (splitMode === 'vocals') {
        bSel.textContent = '🎤 Auswahl → Nur Vocals';
        bAll.textContent = '🎤 Ganzen Song → Nur Vocals';
      } else if (splitMode === 'instrumental') {
        bSel.textContent = '🎹 Auswahl → Nur Melodie';
        bAll.textContent = '🎹 Ganzen Song → Nur Melodie';
      } else {
        bSel.textContent = '✂️ Auswahl trennen (Beides)';
        bAll.textContent = '🎵 Ganzen Song trennen (Beides)';
      }
    }
  }

  function setQualityMode(q) {
    qualityMode = q;
    $('btn-qual-studio')?.classList.toggle('is-active', q === 'studio');
    $('btn-qual-fast')?.classList.toggle('is-active', q === 'fast');
  }

  function updateStemButtons() {
    const map = { original: 'btn-hear-orig', vocals: 'btn-hear-voc', instrumental: 'btn-hear-inst' };
    Object.entries(map).forEach(([k, id]) => {
      const el = $(id);
      if (!el) return;
      el.classList.toggle('is-active', activeStem === k);
      if (k === 'vocals') {
        el.disabled = !vocalL;
        el.style.display = vocalL ? 'inline-flex' : 'none';
      } else if (k === 'instrumental') {
        el.disabled = !instL;
        el.style.display = instL ? 'inline-flex' : 'none';
      }
    });
  }

  // --- Korg Electribe 2S BPM & Bar Length Helper ---
  function getKorgTargetSec() {
    const bpm = Math.max(60, Math.min(300, Number(korgBpm) || 160));
    const bars = Math.max(0.25, Math.min(32, Number(korgBars) || 4));
    return bars * 4 * (60 / bpm);
  }

  function updateKorgReadout(autoDetected = false) {
    const el = $('korg-len-readout');
    if (!el) return;
    const sec = getKorgTargetSec();
    const prefix = autoDetected ? '🎯 Erkannt: ' : '';
    el.textContent = `${prefix}${korgBars} Takt${korgBars === 1 ? '' : 'e'} @ ${korgBpm} BPM = ${sec.toFixed(2)} s`;
  }

  function applyKorgSelection() {
    if (!origL) return;
    const dur = totalSec();
    if (dur <= 0.01) return;
    const targetSec = getKorgTargetSec();
    let startSec = selStart * dur;
    if (startSec + targetSec > dur) {
      startSec = Math.max(0, dur - targetSec);
    }
    selStart = startSec / dur;
    selEnd = Math.min(1.0, (startSec + targetSec) / dur);
    korgGridActive = true;
    updateSelLabels();
    drawWaveform();
    scheduleSaveSession();
  }

  // --- WAV Export (supports 44.1 kHz or native Korg 48 kHz, exact bar length & optional Mono) ---
  function encodeWav16(L, R, startIdx, endIdx, opts = {}) {
    const targetSr = opts.sampleRate || MODEL_SR;
    const mono = !!opts.mono;
    const srcLen = Math.max(16, endIdx - startIdx);
    const outLen = opts.exactOutSamples
      ? Math.max(16, opts.exactOutSamples)
      : Math.max(16, Math.round(srcLen * (targetSr / MODEL_SR)));
    const numCh = mono ? 1 : 2;
    const blockAlign = numCh * 2;
    const dataBytes = outLen * blockAlign;
    const buf = new ArrayBuffer(44 + dataBytes);
    const view = new DataView(buf);
    const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + dataBytes, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numCh, true);
    view.setUint32(24, targetSr, true);
    view.setUint32(28, targetSr * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, dataBytes, true);

    const ratio = MODEL_SR / targetSr;
    const fade = Math.min(120, Math.floor(outLen / 16));
    let pos = 44;
    for (let i = 0; i < outLen; i++) {
      const p = i * ratio;
      const i0 = p | 0;
      const f = p - i0;
      let sL = 0, sR = 0;
      if (i0 < srcLen) {
        const aL = L[startIdx + i0];
        const bL = (i0 + 1 < srcLen) ? L[startIdx + i0 + 1] : aL;
        const aR = R[startIdx + i0];
        const bR = (i0 + 1 < srcLen) ? R[startIdx + i0 + 1] : aR;
        sL = aL + (bL - aL) * f;
        sR = aR + (bR - aR) * f;
      }
      let g = 1.0;
      if (i < fade) g = i / fade;
      else if (i >= outLen - fade) g = (outLen - 1 - i) / fade;

      if (mono) {
        const m = Math.max(-1, Math.min(1, 0.5 * (sL + sR) * g));
        view.setInt16(pos, m < 0 ? m * 0x8000 : m * 0x7FFF, true);
        pos += 2;
      } else {
        sL = Math.max(-1, Math.min(1, sL * g));
        sR = Math.max(-1, Math.min(1, sR * g));
        view.setInt16(pos, sL < 0 ? sL * 0x8000 : sL * 0x7FFF, true); pos += 2;
        view.setInt16(pos, sR < 0 ? sR * 0x8000 : sR * 0x7FFF, true); pos += 2;
      }
    }
    return new Blob([buf], { type: 'audio/wav' });
  }

  function downloadStemWav(type, selectionOnly) {
    const L = type === 'vocals' ? vocalL : instL;
    const R = type === 'vocals' ? vocalR : instR;
    if (!L || !R) return;

    const useKorg48k = !!($('korg-fmt-48k') && $('korg-fmt-48k').checked);
    const useMono    = !!($('korg-fmt-mono') && $('korg-fmt-mono').checked);
    const targetSr   = useKorg48k ? 48000 : MODEL_SR;

    const total = L.length;
    let s0 = 0, s1 = total;
    let exactOutSamples = null;
    if (selectionOnly) {
      s0 = Math.max(0, Math.floor(selStart * total));
      if (useKorg48k && korgGridActive) {
        const targetSec = getKorgTargetSec();
        s1 = Math.min(total, Math.max(s0 + 64, Math.round(s0 + targetSec * MODEL_SR)));
        exactOutSamples = Math.round(targetSec * targetSr);
      } else {
        s1 = Math.min(total, Math.max(s0 + 64, Math.floor(selEnd * total)));
      }
    } else if (separatedRange) {
      s0 = separatedRange.startSample;
      s1 = separatedRange.endSample;
    }

    const blob = encodeWav16(L, R, s0, s1, { sampleRate: targetSr, mono: useMono, exactOutSamples });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const tag = type === 'vocals' ? 'Nur_Vocals' : 'Nur_Melodie';
    const korgTag = (selectionOnly && useKorg48k && korgGridActive)
      ? `_${korgBpm}BPM_${korgBars}T_Korg48k`
      : (selectionOnly ? (useKorg48k ? '_Ausschnitt_Korg48k' : '_Ausschnitt') : (useKorg48k ? '_Korg48k' : ''));
    a.href = url;
    a.download = `${trackFileName || 'SVENTEKK'}_${tag}${korgTag}.wav`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  // --- Waveform Rendering ---
  function screenXToNorm(x, width) {
    const u = Math.max(0, Math.min(1, x / Math.max(1, width)));
    return viewStart + u * (viewEnd - viewStart);
  }

  function normToScreenX(norm, width) {
    return ((norm - viewStart) / Math.max(0.0001, viewEnd - viewStart)) * width;
  }

  function updateSelLabels() {
    const dur = totalSec();
    const s0 = selStart * dur;
    const s1 = selEnd * dur;
    const el = $('stems-sel-readout');
    if (el) el.textContent = `Auswahl: ${fmtTime(s0)} – ${fmtTime(s1)}  (${fmtTime(Math.max(0, s1 - s0))})`;
  }

  function drawWaveform() {
    const canvas = $('stems-wave');
    if (!canvas || !origL) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(300, Math.round(rect.width));
    const h = Math.max(120, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = '#070d1c';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.5);
    ctx.lineTo(w, h * 0.5);
    ctx.stroke();

    const { L, R } = getActiveBuffers();
    const total = L.length;
    const v0 = Math.floor(viewStart * total);
    const v1 = Math.max(v0 + 1, Math.floor(viewEnd * total));
    const vLen = v1 - v0;
    const bars = Math.min(w, 600);
    const colW = w / bars;
    const spp = vLen / bars;
    const stride = Math.max(1, Math.floor(spp / 64));
    const midY = h * 0.5;

    for (let i = 0; i < bars; i++) {
      const a = v0 + Math.floor(i * spp);
      const b = Math.min(v1, Math.max(a + 1, v0 + Math.floor((i + 1) * spp)));
      let pk = 0;
      for (let s = a; s < b; s += stride) {
        const v = Math.max(Math.abs(L[s]), Math.abs(R[s]));
        if (v > pk) pk = v;
      }
      const norm = viewStart + (i / bars) * (viewEnd - viewStart);
      const inSel = norm >= selStart && norm <= selEnd;
      const barH = Math.max(1.5, pk * (h * 0.44));
      ctx.fillStyle = inSel
        ? (activeStem === 'vocals' ? '#ec4899' : activeStem === 'instrumental' ? '#38bdf8' : '#00f0ff')
        : 'rgba(159, 176, 199, 0.38)';
      ctx.fillRect(i * colW, midY - barH, Math.max(1.2, colW - 0.5), barH * 2);
    }

    const sx0 = normToScreenX(selStart, w);
    const sx1 = normToScreenX(selEnd, w);
    ctx.fillStyle = 'rgba(255, 85, 0, 0.14)';
    ctx.fillRect(sx0, 0, Math.max(4, sx1 - sx0), h);
    ctx.strokeStyle = '#ff6b00';
    ctx.lineWidth = 2;
    ctx.strokeRect(sx0, 1, Math.max(4, sx1 - sx0), h - 2);

    ctx.fillStyle = '#ff6b00';
    ctx.fillRect(sx0 - 3, midY - 18, 6, 36);
    ctx.fillRect(sx1 - 3, midY - 18, 6, 36);

    // Takt-Raster innerhalb der Auswahl wenn Korg-Takte aktiv sind
    if (korgGridActive && korgBars >= 1 && sx1 - sx0 > 24) {
      const barsInt = Math.min(32, Math.floor(korgBars));
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
      ctx.lineWidth = 1;
      for (let b = 1; b < barsInt; b++) {
        const gx = sx0 + (b / korgBars) * (sx1 - sx0);
        ctx.beginPath();
        ctx.moveTo(gx, 2);
        ctx.lineTo(gx, h - 2);
        ctx.stroke();
      }
    }

    if (isPlaying && audioCtx) {
      const elapsed = audioCtx.currentTime - playStartCtxTime;
      const posInBuf = loopPlayback && playDurationSec > 0 ? (elapsed % playDurationSec) : elapsed;
      const curSec = playOffsetSec + posInBuf;
      const phX = normToScreenX(curSec / Math.max(0.01, totalSec()), w);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(phX, 0);
      ctx.lineTo(phX, h);
      ctx.stroke();
    }
  }

  function zoomAround(anchorView, factor) {
    const span = viewEnd - viewStart;
    const anchorNorm = viewStart + anchorView * span;
    const newSpan = Math.max(0.02, Math.min(1.0, span * factor));
    viewStart = Math.max(0, Math.min(1 - newSpan, anchorNorm - anchorView * newSpan));
    viewEnd = viewStart + newSpan;
    drawWaveform();
  }

  // --- Wire UI ---
  function init() {
    if (typeof loadSession === 'function') {
      Promise.resolve(loadSession()).finally(() => updateAuthGate());
    }
    setTimeout(updateAuthGate, 300);
    setTimeout(updateAuthGate, 1200);

    const drop = $('stems-dropzone');
    const fileInput = $('stems-file-input');
    if (drop && fileInput) {
      drop.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) loadAudioFile(e.target.files[0]);
      });
      drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('is-over'); });
      drop.addEventListener('dragleave', () => drop.classList.remove('is-over'));
      drop.addEventListener('drop', (e) => {
        e.preventDefault();
        drop.classList.remove('is-over');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) loadAudioFile(e.dataTransfer.files[0]);
      });
    }

    const canvas = $('stems-wave');
    if (canvas) {
      let dragMode = 0;
      let anchorNorm = 0, initA = 0, initB = 0;

      canvas.addEventListener('mousedown', (e) => {
        if (!origL) return;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const norm = screenXToNorm(x, rect.width);
        const sx0 = normToScreenX(selStart, rect.width);
        const sx1 = normToScreenX(selEnd, rect.width);

        if (Math.abs(x - sx0) <= 12) dragMode = 1;
        else if (Math.abs(x - sx1) <= 12) dragMode = 2;
        else if (norm >= selStart && norm <= selEnd) {
          dragMode = 4; anchorNorm = norm; initA = selStart; initB = selEnd;
        } else {
          dragMode = 3; anchorNorm = norm; selStart = norm; selEnd = Math.min(1, norm + 0.02);
        }
        updateSelLabels();
        drawWaveform();
      });

      window.addEventListener('mousemove', (e) => {
        if (!dragMode || !origL) return;
        const rect = canvas.getBoundingClientRect();
        const norm = screenXToNorm(e.clientX - rect.left, rect.width);
        const minGap = Math.max(0.004, (viewEnd - viewStart) * 0.01);

        if (dragMode === 1) selStart = Math.max(0, Math.min(selEnd - minGap, norm));
        else if (dragMode === 2) selEnd = Math.min(1, Math.max(selStart + minGap, norm));
        else if (dragMode === 3) {
          selStart = Math.min(anchorNorm, norm);
          selEnd = Math.max(selStart + minGap, Math.max(anchorNorm, norm));
        } else if (dragMode === 4) {
          const d = norm - anchorNorm;
          const w = initB - initA;
          selStart = Math.max(0, Math.min(1 - w, initA + d));
          selEnd = selStart + w;
        }
        updateSelLabels();
        drawWaveform();
      });

      window.addEventListener('mouseup', () => {
        if (dragMode) {
          dragMode = 0;
          scheduleSaveSession();
        }
      });

      canvas.addEventListener('wheel', (e) => {
        if (!origL) return;
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const anchor = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
        zoomAround(anchor, e.deltaY < 0 ? 0.75 : 1.35);
      }, { passive: false });
    }

    $('btn-zoom-in')?.addEventListener('click', () => zoomAround(0.5, 0.6));
    $('btn-zoom-out')?.addEventListener('click', () => zoomAround(0.5, 1.6));
    $('btn-zoom-fit')?.addEventListener('click', () => { viewStart = 0; viewEnd = 1; drawWaveform(); });
    $('btn-sel-all')?.addEventListener('click', () => { selStart = 0; selEnd = 1; updateSelLabels(); drawWaveform(); scheduleSaveSession(); });

    $('btn-clear-saved')?.addEventListener('click', async () => {
      cancelRequested = true;
      stopPlayback();
      origL = origR = vocalL = vocalR = instL = instR = null;
      separatedRange = null;
      trackFileName = '';
      $('stems-editor-area').style.display = 'none';
      $('stems-results-bar').style.display = 'none';
      setStatus('', null);
      await clearSessionDB();
    });

    $('btn-stem-play')?.addEventListener('click', () => {
      if (isPlaying) {
        stopPlayback();
        drawWaveform();
      } else {
        const dur = totalSec();
        startPlayback(selStart * dur, Math.max(0.2, (selEnd - selStart) * dur));
      }
    });

    $('btn-stem-loop')?.addEventListener('click', () => {
      loopPlayback = !loopPlayback;
      const lb = $('btn-stem-loop');
      if (lb) {
        lb.classList.toggle('is-active', loopPlayback);
        lb.textContent = loopPlayback ? '🔁 Loop: AN' : '🔁 Loop: AUS';
      }
      if (loopPlayback && origL) {
        // Loop direkt von vorne starten (Anfang der Auswahl / des Songs)
        const dur = totalSec();
        startPlayback(selStart * dur, Math.max(0.2, (selEnd - selStart) * dur), 0);
      } else if (playSource) {
        playSource.loop = false;
      }
    });

    $('btn-detect-bpm')?.addEventListener('click', () => {
      const bpm = runAutoBpm(true);
      if (bpm) setStatus(`🎯 Song-BPM automatisch erkannt: ${bpm} BPM (Auswahl auf ${korgBars} Takte angepasst).`, null);
    });

    const bpmInput = $('korg-bpm');
    const barsInput = $('korg-bars');
    const syncBarPresets = () => {
      document.querySelectorAll('.korg-bar-preset').forEach((btn) => {
        btn.classList.toggle('is-active', Number(btn.dataset.bars) === Number(korgBars));
      });
    };
    bpmInput?.addEventListener('input', () => {
      korgBpm = Math.max(60, Math.min(300, Number(bpmInput.value) || 160));
      updateKorgReadout();
      if (korgGridActive && origL) applyKorgSelection();
    });
    barsInput?.addEventListener('input', () => {
      korgBars = Math.max(0.25, Math.min(32, Number(barsInput.value) || 4));
      syncBarPresets();
      updateKorgReadout();
      if (korgGridActive && origL) applyKorgSelection();
    });
    document.querySelectorAll('.korg-bar-preset').forEach((btn) => {
      btn.addEventListener('click', () => {
        korgBars = Number(btn.dataset.bars) || 4;
        if (barsInput) barsInput.value = String(korgBars);
        syncBarPresets();
        updateKorgReadout();
        if (origL) applyKorgSelection();
      });
    });
    $('btn-apply-korg-bars')?.addEventListener('click', () => applyKorgSelection());
    updateKorgReadout();

    $('btn-mode-voc')?.addEventListener('click', () => setSplitMode('vocals'));
    $('btn-mode-inst')?.addEventListener('click', () => setSplitMode('instrumental'));
    $('btn-mode-both')?.addEventListener('click', () => setSplitMode('both'));
    setSplitMode('vocals');

    $('btn-qual-studio')?.addEventListener('click', () => setQualityMode('studio'));
    $('btn-qual-fast')?.addEventListener('click', () => setQualityMode('fast'));
    setQualityMode('studio');

    $('btn-split-sel')?.addEventListener('click', () => runSeparation(true));
    $('btn-split-all')?.addEventListener('click', () => runSeparation(false));
    $('btn-split-cancel')?.addEventListener('click', () => { cancelRequested = true; });

    $('btn-hear-orig')?.addEventListener('click', () => switchActiveStem('original', true));
    $('btn-hear-voc')?.addEventListener('click', () => switchActiveStem('vocals', true));
    $('btn-hear-inst')?.addEventListener('click', () => switchActiveStem('instrumental', true));
    $('btn-hear-stop')?.addEventListener('click', () => { stopPlayback(); drawWaveform(); });

    $('btn-dl-voc-sel')?.addEventListener('click', () => downloadStemWav('vocals', true));
    $('btn-dl-inst-sel')?.addEventListener('click', () => downloadStemWav('instrumental', true));
    $('btn-dl-voc-all')?.addEventListener('click', () => downloadStemWav('vocals', false));
    $('btn-dl-inst-all')?.addEventListener('click', () => downloadStemWav('instrumental', false));

    window.addEventListener('resize', () => { if (origL) drawWaveform(); }, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
