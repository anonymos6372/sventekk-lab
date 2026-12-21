/* =========================================================================
   1. KONSTANTEN, SPRACHE (DE / EN) & STATUSVARIABLEN
   ========================================================================= */
const APP_VERSION = '0.9';

const SUPABASE_URL = 'https://zrdturntjcdvazyrrskk.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyZHR1cm50amNkdmF6eXJyc2trIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU0Njc2NTEsImV4cCI6MjExMTA0MzY1MX0.-mhnNpMM096PZeo-Xxf0zrjycnCyP0V9sKLjMExIofI';

const AUTH_EMAIL_DOMAIN = 'users.sventekk.app';
const STORAGE_AUTH_KEY = 'sventekk_auth_session_v2';
const LEGACY_SESSION_KEY = 'sventekk_cloud_session_v1';
const STORAGE_LANG_KEY = 'sventekk_lang_v1';

const FREE_CREDITS_MAX = 5;
const RESET_WINDOW_MS = 24 * 60 * 60 * 1000;

let authMode = 'login';
let authSession = null;
let currentUser = null;
let selectedRating = 5;
let currentLang = 'de';
let chatMessages = [];
let lastKnownChatMsgId = null;
let hasUnreadChat = false;
let creatorPresets = [];
let chatPollTimer = null;
let chatPollTicks = 0;
let presenceTimer = null;

function getPresenceSessionId() {
  const key = 'sventekk_presence_sid_v1';
  try {
    let sid = sessionStorage.getItem(key);
    if (!sid || sid.length < 8) {
      sid = (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function')
        ? crypto.randomUUID()
        : ('sid-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12));
      sessionStorage.setItem(key, sid);
    }
    return sid;
  } catch (e) {
    return 'sid-' + Math.random().toString(36).slice(2, 14);
  }
}

async function pingStudioPresence() {
  const countEl = document.getElementById('ui-active-users');
  if (!countEl) return;
  try {
    let token = null;
    try { token = await getValidAccessToken(); } catch (e) {}
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/ping_studio_presence`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${token || SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ p_session_id: getPresenceSessionId() })
    });
    if (!res.ok) {
      console.warn('Presence RPC error:', res.status, await res.text());
      return;
    }
    const data = await res.json();
    if (data && typeof data.active_users === 'number') {
      countEl.textContent = String(data.active_users);
    }
  } catch (e) {
    console.warn('Presence fetch failed:', e);
  }
}

function leaveStudioPresence() {
  try {
    fetch(`${SUPABASE_URL}/rest/v1/rpc/leave_studio_presence`, {
      method: 'POST',
      keepalive: true,
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ p_session_id: getPresenceSessionId() })
    }).catch(() => {});
  } catch (e) {}
}

function startPresenceHeartbeat() {
  if (presenceTimer) clearInterval(presenceTimer);
  pingStudioPresence();
  presenceTimer = setInterval(() => {
    if (document.visibilityState === 'visible') {
      pingStudioPresence();
    }
  }, 15000);
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    pingStudioPresence();
  }
});
window.addEventListener('pagehide', leaveStudioPresence);
setTimeout(() => { startPresenceHeartbeat(); }, 300);

/* =========================================================================
   2. ÜBERSETZUNGEN (DEUTSCH / ENGLISH)
   ========================================================================= */
const I18N = {
  de: {
    auth_badge: 'SVENTEKK CLOUD ACCOUNT',
    auth_title_login: 'Anmelden & Sounds bauen',
    auth_title_register: 'Neuen SVENTEKK Account erstellen',
    auth_sub_html: 'Kostenloses Konto: <strong>5 Gratis-.WAV Exporte</strong> alle 24 Stunden.',
    auth_tab_login: 'Anmelden',
    auth_tab_register: 'Registrieren',
    auth_label_user: 'BENUTZERNAME',
    auth_ph_user: 'z.B. sventekk07',
    auth_label_pass: 'PASSWORT',
    auth_label_code: 'TESTER-CODE (OPTIONAL)',
    auth_ph_code: 'Leer lassen für Free-Account',
    auth_security_html: '🔒 <strong>Sicherer Cloud-Login:</strong> Verschlüsselte Session &amp; Passwortschutz über Supabase Auth.',
    rules_title: '📜 SVENTEKK Studio-Regelwerk',
    rules_list_html: '<li><strong>Keine verfassungsfeindlichen, extremistischen oder strafbaren Benutzernamen &amp; Inhalte</strong> (führt zum sofortigen Ban).</li><li>Respektvoller Umgang im Live-Chat &amp; Feedback (kein Hass, keine Beleidigungen).</li><li>Kein Spam, keine Fremdwerbung und keine Fake-/Mehrfach-Accounts.</li><li>Kein Ausnutzen von Bugs oder Umgehen des 24h-Export-Limits.</li><li>Verstöße können zu Stummschaltung, Kick oder dauerhaftem Ban führen.</li>',
    rules_accept: 'Ich habe das Regelwerk gelesen und akzeptiere es.',
    err_rules: 'Bitte akzeptiere zuerst das Studio-Regelwerk.',
    auth_submit: 'Weiter ins Studio',
    auth_connecting: 'Verbinde...',

    role_modal_badge: 'TESTER AKTIVIEREN',
    role_modal_title: 'Tester-Code eingeben',
    role_modal_sub: 'Schalte deinen Account als Tester für unbegrenzte .WAV-Exporte frei.',
    role_modal_label: 'TESTER-CODE',
    role_modal_ph: 'Code eingeben...',
    role_modal_hint_html: 'Noch keinen Code? Melde dich auf unserem <strong>Discord</strong> an und bewirb dich in <code>#tester-anmeldung</code>: <a href="https://discord.gg/jubxwavZa" target="_blank" rel="noopener noreferrer" style="color: #c7d2fe; font-weight: 700; text-decoration: underline; margin-left: 4px;">Discord öffnen &rarr;</a>',
    btn_cancel: 'Abbrechen',
    btn_activate: 'Aktivieren',
    btn_checking: 'Prüfe...',

    limit_badge: 'FREE LIMIT ERREICHT',
    limit_title: 'Keine Gratis-.WAV Downloads mehr übrig',
    limit_sub_html: 'Deine 5 Gratis-Exporte sind aufgebraucht. Du willst <strong>Tester</strong> (unbegrenzte Downloads) oder <strong>Creator</strong> werden? Melde dich auf unserem Discord an und bewirb dich direkt dort:',
    limit_btn_discord: 'Discord (Tester / Creator)',
    limit_btn_write: 'Mir schreiben',
    btn_close: 'Schließen',

    top_dev_exports: 'DEV .WAV EXPORTE:',
    top_online: 'ONLINE',
    top_tester_code: 'Tester-Code',
    top_login_btn: 'Anmelden / Registrieren',
    top_logout_btn: 'Abmelden',
    guest_name: 'Nicht angemeldet (Gast)',
    guest_role: 'GAST',
    guest_timer: 'Anmelden für 5 Gratis-.WAV Exporte / 24h',
    badge_login_needed: 'LOGIN NÖTIG',
    unlimited_timer: 'Rang "{role}" aktiv – unbegrenzte Studio-Exporte',
    reset_timer: 'Reset der 5 Gratis-Exporte in: {time}',
    full_quota_timer: 'Volles 24h-Guthaben verfügbar (5 .WAV Exporte)',
    fb_hint_guest: 'Wird gesendet als: Gast',
    fb_hint_user: 'Wird gesendet als: {user} ({role})',

    hero_beginner_tag: 'FÜR ANFÄNGER',
    hero_title_html: 'Hardtekk &amp; <span class="accent">Uptempo</span> Sample Studio',
    hero_desc: 'Bau dir eigene Hardtekk- & Uptempo-Kicks, Bässe, Snares und Loops per Echtzeit-Synthese – 100% Synthese, keine KI. Exportiere deine Sounds direkt als .WAV-Samples für FL Studio oder deine Korg Electribe 2 (mit ?-Hilfe an jedem Regler).',
    hero_notice_html: '<strong>100% Synthese, keine KI:</strong> Exportiere deine Samples direkt für <strong>FL Studio</strong> oder deine <strong>Korg Electribe 2</strong>.',
    hero_tester_notice_html: '<strong>Du willst Tester werden?</strong> Dann folge mir auf <a href="https://www.tiktok.com/@sventekk07" target="_blank" rel="noopener noreferrer" style="color: var(--cyan); font-weight: 700;">TikTok (@sventekk07)</a> und auf <a href="https://www.instagram.com/sventekk07/" target="_blank" rel="noopener noreferrer" style="color: var(--orange); font-weight: 700;">Instagram (@sventekk07)</a>!',
    hero_status_right: 'KEINE KI · 100% SYNTHESE',
    hero_status_ready: 'BEREIT ZUM SCHRAUBEN',
    hero_discord_pill: 'Discord Server',

    cl_title: 'Neu in Version 0.9',
    cl_korg_btn: 'Korg Live öffnen →',
    cl_1_title: 'Dark-Chrome Frosted Glass &amp; Studio-Tabs',
    cl_1_html: 'Komplett neues <strong>Dark-Chrome Rauchglas-Design</strong>, neues Korg-Electribe-Logo, vereinte Mainbar und aufgeräumte <strong>Studio-Tabs</strong> statt Regler-Wand.',
    cl_2_title: 'Echte Wellenform in jedem Modul',
    cl_2_html: 'Jedes Synth-Modul zeigt jetzt live seine <strong>eigene Offline-Wellenform</strong> (inkl. Clipping-Anzeige in Orange) — einzeln ein- und ausblendbar.',
    cl_3_title: 'Eigene Unterseiten &amp; 60-FPS Performance',
    cl_3_html: 'Eigene Seiten für <strong>Feedback + Bug-Report, Kontakt, SozialMedia, Discord, Updates &amp; FL Studio Plugin</strong> sowie GPU-optimiertes Scrollen &amp; Lazy-Rendering.',

    dc_pill: 'DISCORD COMMUNITY · SVENTEKK-LAB',
    dc_title: 'Du willst Tester oder Creator werden?',
    dc_sub_html: 'Melde dich auf unserem <strong>SVENTEKK-Lab Discord</strong> an und bewirb dich direkt dort für deine Rolle – jede Bewerbung wird persönlich geprüft und freigeschaltet.',
    dc_cta: 'Auf Discord anmelden & bewerben →',
    dc_tester_title: 'Beta Tester werden',
    dc_tester_html: 'Unbegrenzte <strong>.WAV-Exporte</strong>, neue Synthesizer-Module &amp; Updates vorab testen. Auf Discord anmelden und direkt im Kanal <code>#tester-anmeldung</code> bewerben.',
    dc_creator_title: 'Creator werden',
    dc_creator_html: 'Eigene Hardtekk-/Uptempo-Kicks, Presets, Tracks oder Content rund um SVENTEKK teilen. Auf Discord anmelden und direkt im Kanal <code>#creator-anmeldung</code> bewerben.',

    vst3_badge: 'EARLY ACCESS v0.3 · NUR FÜR TESTER · FL STUDIO VST3',
    vst3_title: 'SVENTEKK Kick Builder Pro v0.3 (Early Access)',
    vst3_sub: 'Early-Access-Version (v0.3) unseres eigenen Uptempo & Hardtekk VST3-Plugins direkt für FL Studio: NEU mit CHOP & STUTTER Modul inkl. Offline-KI-Stimmen-Trennung (KI NUR STIMME), FL SYNC, RUSH, TAPE STOP, ARP, OCTAVE, PHONE/CRUSH/PAN/WIDE FX, 7 Presets, Live-Mixer-Aufnahme & 1-Klick Drag & Drop — plus 10 Punch- & 10 Tail-Styles, 6 Distortion-Modi, 3-Band EQ, OTT-Punch & FL BOT.',
    vst3_locked_html: '🔒 Exklusiver Download nur für angemeldete <strong>Tester</strong> (und Creator/Entwickler).',
    vst3_btn_code: 'Tester-Code eingeben',
    vst3_btn_dc: 'Tester werden (Discord)',
    vst3_unlocked_html: '✅ <strong>Für deinen Tester-Account freigeschaltet!</strong> ZIP entpacken → <code>Install_VST3_Admin.bat</code> starten → in FL Studio scannen &amp; anmelden (alle 7 Tage 1× Internet-Check nötig).',
    vst3_btn_dl: '⬇ VST3-Plugin herunterladen (.ZIP)',

    sec_01: 'Multi-Genre Sound-Synthese Module',
    sec_02: '16-Step Live Groovebox & Kompletter Loop-Export',
    sec_03: 'Creator Preset-Wall & Sample-Library',
    sec_04: 'Korg Electribe 2 & FL Studio Workflow',
    sec_05: 'Studio Live-Chat & Community Lounge',
    sec_06: 'Feedback & Offene Fixes',


    lab_title: 'Hardtekk Kick Lab (Distortion)',
    lab_sub: 'Baue deinen eigenen Hardtekk-Kick: Basis wählen, dann in 3 Stufen verzerren und per EQ ausformen.',
    lab_preset_label: 'PRESETS',
    lab_base_label: 'BASIS-KICK',
    lab_start: 'Start-Frequenz (Klick)',
    lab_end: 'End-Frequenz (Sub)',
    lab_sat: 'Saturation (warm)',
    lab_clip: 'Hard-Clip (Biss)',
    lab_fold: 'Wavefold (Obertöne)',
    lab_crush: 'Bitcrush (Rauheit)',
    lab_sub: 'Sauberer Sub-Layer',
    lab_mid: 'Mitten-Cut (Hohlheit)',
    lab_bite: 'Bite (Höhen-Punch)',
    lab_cutoff: 'Filter-Cutoff (Klangfarbe)',
    lab_preview_label: 'Kick-Wellenform (Vorschau, orange = hartes Clipping)',
    lab_seq_off: 'Kick im Sequenzer: AUS',
    lab_seq_on: 'Kick im Sequenzer: AN',

    nav_synth: 'Synth-Module',
    nav_lab: 'Kick Lab',
    nav_seq: 'Sequenzer',
    nav_presets: 'Presets',
    nav_feedback: 'Feedback',
    dc_more: 'Was bringen Tester & Creator?',
    lib_fold: 'Sample-Library: eigene Clips vorhören',

    preset_wall_title: 'Creator Preset-Wall',
    preset_wall_badge: 'COMMUNITY PRESETS',
    preset_wall_sub: 'Lade geprüfte Kick-, Uptempo- & Bass-Presets unserer Creator mit 1 Klick direkt in dein Studio.',
    preset_ph_title: 'Preset-Name (z.B. Zaag Abriss 210)...',
    preset_mod_kick: 'Hardtekk Kick',
    preset_mod_uptempo: 'Uptempo Kick',
    preset_mod_bass: 'Sub & Rave Bass',
    preset_btn_share: '+ Aktuelle Regler teilen',
    preset_btn_load: '▶ Laden & Anhören',
    preset_empty: 'Noch keine Creator-Presets geteilt.',
    preset_saved: '✔ Preset veröffentlicht!',
    preset_confirm_del: 'Dieses Preset wirklich löschen?',

    m1_title: 'Hardtekk & Rave Kick',
    m1_sub: 'Wähle den Kick-Stil oder tippe exakte Werte direkt in die Zahlenfelder.',
    m1_start: 'Start-Frequenz (Klick)',
    m1_end: 'End-Frequenz (Subbass)',
    m1_punch: 'Punch-Kurve (Knackigkeit)',
    m1_tail: 'Sub-Tail / Rumble-Dicke',
    m1_crunch: 'Crunch / Metall-Anteil',
    m1_drive: 'Drive (Verzerrung)',
    m1_dist: 'Distortion (Hardtekk Clip)',
    m1_cutoff: 'Filter-Cutoff (Klangfarbe)',
    m1_len: 'Länge',

    m2_title: 'Uptempo Piep / Zaag Kick',
    m2_sub: '2-stufige Uptempo-Engine mit Piep-Tok, Sägezahn-Zaag & Terror-Clipper.',
    m2_start: 'Piep-Punch (Tok)',
    m2_end: 'Bass-Bauch (Body)',
    m2_zaag: 'Zaag-Säge (Oberton)',
    m2_snap: 'Tok-Snap (Geschwindigkeit)',
    m2_drive: 'Clip-Drive (Härte)',

    m3_title: 'Sub & Rave Bass',
    m3_sub: '6 Bass-Styles (Sub, Offbeat, Reese, Donk, Acid & Distorted) + 12-Töne-Tastatur & sauberer Sub-Layer.',
    m3_freq: 'Grundton (Frequenz)',
    m3_subamt: 'Sauberer Sub-Layer',
    m3_cutoff: 'Filter-Cutoff (Knurren)',
    m3_res: 'Resonanz (Filter-Q)',
    m3_drive: 'Bass-Drive (Sättigung)',
    m3_len: 'Länge (Decay)',

    m4_title: 'Snares, Claps & Hat-Rolls',
    m4_sub: '8 Snare-Styles (808/909 Kessel, Metal/Clang, Rawstyle Hollow, Wood-Rim, Clap & Laser) + 16tel-Hat-Rolls.',
    m4_tone: 'Snare-Ton (Pitch)',
    m4_snap: 'Punch / Pitch-Sweep',
    m4_noise: 'Noise-Anteil (0 = kein Rauschen)',
    m4_len: 'Snare-Länge (Decay)',
    m4_filter: 'Noise-Filter (Hochpass)',
    m4_cutoff: 'Filter-Cutoff (Helligkeit)',
    m4_drive: 'Snare-Drive (Härte)',
    m4_hits: 'Roll-Schläge',

    m5_title: 'Melodie Generator',
    m5_sub: 'Einfach Sound, Stil & Länge wählen – die komplette Melodie direkt anhören und als .WAV exportieren.',
    m5_style: 'MELODIE-STIL',
    m5_scale: 'TONART',
    m5_octave: 'OKTAVE',
    m5_grid_label: 'EIGENE NOTEN (KLICK = TON ÄNDERN)',
    m5_bpm: 'Melodie-Tempo (BPM)',
    m5_midi: '⬇ MIDI (.MID)',
    m5_bars: 'Melodie-Länge',
    m5_bars_unit: 'Takte',
    m5_gate: 'Ton-Länge (Noten-Dauer)',
    m5_cutoff: 'Helligkeit (Filter)',
    m5_play: '▶ Komplette Melodie anhören',
    m5_stop: '■ Stoppen',
    m5_random: '🎲 Neue Melodie',
    m5_dl: '⬇ Melodie .WAV',

    btn_listen: 'Anhören',
    btn_wav: '.WAV Export',

    drop_title: 'Drop & Buildup Generator',
    drop_sub: 'Komplette Buildups mit Riser, Snare-Roll, Fake-Drop & hartem Drop als Mix oder 4 Einzel-Stems (.WAV).',
    drop_label_bars: 'BUILDUP LÄNGE',
    drop_bars_2: '2 Takte (Kurz)',
    drop_bars_4: '4 Takte (Standard)',
    drop_bars_8: '8 Takte (Lang)',
    drop_label_fake: 'FAKE-DROP ART',
    drop_fake_none: 'Kein Fake-Drop',
    drop_fake_silence: 'Silence-Cut',
    drop_fake_tease: '1-Kick Tease + Cut',
    drop_bpm: 'Drop Tempo (BPM)',
    drop_riser: 'Riser-Druck',
    drop_roll: 'Snare-Roll Härte',
    drop_gap: 'Fake-Drop Stille',
    drop_impact: 'Drop-Impact & Boom',
    drop_drive: 'Master-Drive',
    drop_btn_play: '▶ Drop anhören',
    drop_btn_stop: '■ Stop',
    drop_btn_mix: '⬇ MIX .WAV',
    drop_btn_stems: '⬇ 4× STEMS .WAV',

    kf_title: 'BPM & Tonart (Key) Finder',
    kf_badge: '100% LOKAL · GRATIS',
    kf_sub: 'Zieh eine .WAV oder .MP3 rein (Track, Acapella oder Kick) – erkennt sofort BPM, Tonart (Camelot) & Sub-Bass-Hz ohne Upload.',
    kf_drop_hint: '📂 .WAV / .MP3 hier reinziehen oder klicken',
    kf_drop_sub: 'Kein Server-Upload · Sofort-Analyse im Browser',
    kf_stat_bpm: 'TEMPO (BPM)',
    kf_stat_key: 'TONART (KEY)',
    kf_stat_sub: 'SUB-KICK FREQUENZ',
    kf_btn_play: '▶ Anhören',
    kf_btn_stop: '■ Stop',
    kf_btn_apply: '⚡ Kick & BPM ins Lab laden',

    seq_title: 'Pattern Sequenzer & Voice Mode',
    seq_sub_html: 'Klicke auf <strong>MONO / POLY</strong> pro Spur, um Überlappungen zu steuern, oder exportiere den kompletten Loop am Stück.',
    seq_start: '▶ START',
    seq_stop: '■ STOP',
    seq_bar1: '1 Takt (16 Steps)',
    seq_bar2: '2 Takte (32 Steps)',
    seq_bar4: '4 Takte (64 Steps / Komplett)',
    seq_bar8: '8 Takte (128 Steps / Full Drop)',
    seq_dl: '⬇ Kompletter Loop (.WAV)',
    seq_clear: 'Leeren',
    seq_bpm: 'Master Tempo',
    seq_master_vol: 'Master Lautstärke',

    lib_title: 'Eigene Audio-Clips & Kicks vorhören',
    lib_sub: 'Lade eigene .WAV oder .MP3 Dateien direkt im Browser zum Gegenhören.',
    lib_upload: '+ Eigene WAV/MP3 laden',

    wf_1_title: '1. Synthese statt KI',
    wf_1_sub: 'Hier werden keine KI-Tracks generiert – du formst eigene Kicks, Bässe, Snares/Claps, Melodie-Phrasen und komplette Loops per Synthesizer.',
    wf_2_title: '2. Kurze Korg-.WAV exportieren',
    wf_2_sub: 'Exportiere einzelne Sounds oder komplette Loops mit ultrakurzen Namen direkt als 16-Bit .WAV.',
    wf_3_title: '3. Korg Electribe 2 & FL Studio',
    wf_3_sub: 'Lade die Samples in deine Korg Electribe 2 oder in FL Studio, um sie dort weiter zu arrangieren, zu verzerren und auszuarbeiten.',

    chat_title: 'Studio Live-Chat',
    chat_sub: 'Tausche dich mit anderen Produzenten, Testern & Creatorn aus. Rollen sind live sichtbar.',
    chat_badge: 'NUR ANGEMELDET',
    chat_locked_title: 'Chat nur für angemeldete Nutzer',
    chat_locked_sub: 'Melde dich kostenlos an, um im Studio-Chat mitzulesen und mitzuschreiben.',
    chat_locked_btn: 'Jetzt anmelden / registrieren',
    chat_ph: 'Nachricht an die Community schreiben (max. 250 Zeichen)...',
    chat_send: 'Senden',
    chat_empty: 'Noch keine Nachrichten. Schreib die erste Nachricht!',
    chat_loading: 'Lade Chat...',
    chat_muted_perm: 'Du bist dauerhaft im Chat stummgeschaltet.',
    chat_muted_temp: 'Du bist noch {time} im Chat stummgeschaltet.',
    chat_mod_del: 'Nachricht löschen',
    chat_mod_mute: '10 Min stummen',
    chat_mod_kick: '5 Min kicken',
    chat_mod_ban: 'Account bannen',
    chat_confirm_ban: 'Account "{user}" wirklich dauerhaft bannen?',
    chat_confirm_kick: 'Account "{user}" für 5 Minuten kicken?',
    chat_confirm_del: 'Diese Nachricht wirklich löschen?',

    fix_title: 'Offene Fixes & Bug-Notizen',
    fix_badge: 'NUR ENTWICKLER',
    fix_sub: 'Schreib hier alles rein, was noch gefixt oder geändert werden muss – bleibt automatisch im Browser gespeichert.',
    fix_label: 'NOCH ZU FIXEN / ÄNDERN',
    fix_save: 'Notizen speichern',

    fb_title: 'Feedback & Ideen-Kasten',
    fb_sub: 'Wie knallt der Sound? Schreib deine Meinung, Bug-Meldungen oder Wünsche direkt ins Studio:',
    fb_rating: 'BEWERTUNG',
    fb_5star: '5 ★ Abriss!',
    fb_label: 'DEIN FEEDBACK / WUNSCH-FEATURE',
    fb_ph: 'z.B. Geiler Kick! Bau noch einen Rumble-Effekt oder mehr Presets ein...',
    fb_send: 'Feedback absenden',
    fb_sending: 'Sende...',
    fb_thanks: '✔ Danke! Dein Feedback wurde gespeichert.',
    fb_min_chars: 'Bitte schreibe mindestens 3 Zeichen Feedback.',

    admin_title: 'Nutzer-Ränge, Moderation & Feedback-Eingang',
    admin_stat_total_label: 'REGISTRIERTE ACCOUNTS',
    admin_stat_24h_label: 'HEUTE ANGEMELDET (24H)',
    admin_stat_team_label: 'TESTER / CREATOR / DEV',
    admin_refresh: '↻ Aktualisieren',
    admin_users_title_html: 'Registrierte Accounts, Ränge &amp; Moderation (<code>studio_profiles</code>)',
    admin_users_sub_html: 'Als <strong>Entwickler</strong> kannst du Ränge (<code>free</code>, <code>tester</code>, <code>creator</code>, <code>entwickler</code>) vergeben sowie Nutzer stummen, kicken oder bannen.',
    admin_col_user: 'Benutzername',
    admin_col_role: 'Rang',
    admin_col_change: 'Rang ändern',
    admin_col_mod: 'Moderation',
    admin_col_exports: 'Exports',
    admin_col_login: 'Letzter Login',
    admin_fb_title_html: 'Eingegangenes Feedback (<code>studio_feedback</code>)',
    admin_save: 'Speichern',
    admin_apply: 'OK',
    admin_status_active: 'Aktiv',
    admin_status_muted: 'Stumm',
    admin_status_kicked: 'Gekickt',
    admin_status_banned: 'Gebannt',
    mod_opt_none: 'Aktion wählen...',
    mod_opt_m10: 'Stumm (10m)',
    mod_opt_m60: 'Stumm (1h)',
    mod_opt_mperm: 'Dauer-Stumm',
    mod_opt_unmute: 'Entstummen',
    mod_opt_kick: 'Kick (5m)',
    mod_opt_ban: 'Bannen',
    mod_opt_unban: 'Entbannen',

    footer_suffix: 'Modular Web Audio Synthesizer (Keine KI-Songs)',

    err_username: 'Benutzername: 3–24 Zeichen (Buchstaben/Zahlen am Rand, sonst _ . - erlaubt).',
    err_password: 'Passwort muss mindestens 6 Zeichen lang sein.',
    err_exists: 'Dieser Benutzername existiert bereits. Bitte anmelden.',
    err_wrong_login: 'Benutzername oder Passwort falsch.',
    err_banned: 'Dein Account wurde von einem Entwickler gesperrt (gebannt).',
    err_kicked: 'Du wurdest vorübergehend gekickt. Bitte warte {sec} Sekunden.',
    err_muted_perm: 'Du bist dauerhaft im Chat stummgeschaltet.',
    err_muted: 'Du bist noch {sec} Sekunden im Chat stummgeschaltet.',
    err_cooldown: 'Bitte warte kurz (3 Sekunden) vor der nächsten Nachricht.',
    err_invalid_code: 'Ungültiger Tester-Code.',
    err_msg_len: 'Nachricht muss zwischen 1 und 250 Zeichen lang sein.',
    err_cannot_mod_dev: 'Entwickler können nicht moderiert werden.',
    err_dev_only: 'Nur Entwickler haben Zugriff auf diese Aktion.',
    err_creator_only: 'Nur Creator & Entwickler dürfen Presets veröffentlichen.',
    err_preset_title: 'Preset-Name muss 2–40 Zeichen lang sein.',
    err_session: 'Session abgelaufen. Bitte neu anmelden.',
    auth_forgot_btn: 'Passwort vergessen?',
    auth_title_reset: 'Neues Passwort festlegen',
    reset_info_html: '🔑 <strong>Passwort vergessen?</strong> Schreib <strong>SVENTEKK</strong> auf <a href="https://discord.gg/jubxwavZa" target="_blank" rel="noopener noreferrer" style="color: #c7d2fe; font-weight: 700; text-decoration: underline;">Discord</a> (oder Instagram) deinen Benutzernamen. Sobald dein Reset freigeschaltet ist, gib hier deinen Einmal-Code und dein neues Passwort ein.',
    reset_label_code: 'FREISCHALTCODE (VON SVENTEKK)',
    reset_label_pass1: 'NEUES PASSWORT',
    reset_label_pass2: 'NEUES PASSWORT WIEDERHOLEN',
    reset_submit: 'Neues Passwort speichern',
    reset_back_login: '← Zurück zum Login',
    reset_success: '✔ Neues Passwort gespeichert! Du kannst dich jetzt anmelden.',
    err_reset_code_empty: 'Bitte gib deinen Freischaltcode ein.',
    err_pass_mismatch: 'Die beiden Passwörter stimmen nicht überein.',
    err_reset_invalid: 'Ungültiger Freischaltcode oder Benutzername.',
    err_reset_not_unlocked: 'Kein aktiver Reset freigeschaltet. Schreib SVENTEKK auf Discord.',
    err_reset_expired: 'Der Freischaltcode ist abgelaufen (30 Min.). Bitte SVENTEKK um einen neuen Code.',
    err_reset_locked: 'Zu viele Fehlversuche. Bitte SVENTEKK um einen neuen Freischaltcode.'
  },
  en: {
    auth_badge: 'SVENTEKK CLOUD ACCOUNT',
    auth_title_login: 'Sign in & build sounds',
    auth_title_register: 'Create a SVENTEKK Account',
    auth_sub_html: 'Free account: <strong>5 free .WAV exports</strong> every 24 hours.',
    auth_tab_login: 'Sign In',
    auth_tab_register: 'Register',
    auth_label_user: 'USERNAME',
    auth_ph_user: 'e.g. sventekk07',
    auth_label_pass: 'PASSWORD',
    auth_label_code: 'TESTER CODE (OPTIONAL)',
    auth_ph_code: 'Leave empty for Free account',
    auth_security_html: '🔒 <strong>Secure Cloud Login:</strong> Encrypted session &amp; password protection via Supabase Auth.',
    rules_title: '📜 SVENTEKK Studio Rules',
    rules_list_html: '<li><strong>No unconstitutional, extremist, hate-promoting or illegal usernames &amp; content</strong> (results in an immediate ban).</li><li>Be respectful in Live Chat &amp; Feedback (no hate speech or insults).</li><li>No spam, no unauthorized ads and no fake or multi-accounts.</li><li>No exploiting bugs or bypassing the 24h export limit.</li><li>Violations may result in a mute, kick or permanent ban.</li>',
    rules_accept: 'I have read and accept the Studio Rules.',
    err_rules: 'Please accept the Studio Rules first.',
    auth_submit: 'Enter Studio',
    auth_connecting: 'Connecting...',

    role_modal_badge: 'ACTIVATE TESTER',
    role_modal_title: 'Enter Tester Code',
    role_modal_sub: 'Unlock unlimited .WAV exports for your Tester account.',
    role_modal_label: 'TESTER CODE',
    role_modal_ph: 'Enter code...',
    role_modal_hint_html: 'No code yet? Join our <strong>Discord</strong> and apply in <code>#tester-anmeldung</code>: <a href="https://discord.gg/jubxwavZa" target="_blank" rel="noopener noreferrer" style="color: #c7d2fe; font-weight: 700; text-decoration: underline; margin-left: 4px;">Open Discord &rarr;</a>',
    btn_cancel: 'Cancel',
    btn_activate: 'Activate',
    btn_checking: 'Checking...',

    limit_badge: 'FREE LIMIT REACHED',
    limit_title: 'No free .WAV downloads left',
    limit_sub_html: 'Your 5 free exports are used up. Want to become a <strong>Tester</strong> (unlimited downloads) or <strong>Creator</strong>? Join our Discord and apply directly there:',
    limit_btn_discord: 'Discord (Tester / Creator)',
    limit_btn_write: 'Write to me',
    btn_close: 'Close',

    top_dev_exports: 'DEV .WAV EXPORTS:',
    top_online: 'ONLINE',
    top_tester_code: 'Tester Code',
    top_login_btn: 'Sign In / Register',
    top_logout_btn: 'Sign Out',
    guest_name: 'Not signed in (Guest)',
    guest_role: 'GUEST',
    guest_timer: 'Sign in for 5 free .WAV exports / 24h',
    badge_login_needed: 'LOGIN NEEDED',
    unlimited_timer: 'Role "{role}" active – unlimited studio exports',
    reset_timer: '5 free exports reset in: {time}',
    full_quota_timer: 'Full 24h quota available (5 .WAV exports)',
    fb_hint_guest: 'Sending as: Guest',
    fb_hint_user: 'Sending as: {user} ({role})',

    hero_beginner_tag: 'BEGINNER FRIENDLY',
    hero_title_html: 'Hardtekk &amp; <span class="accent">Uptempo</span> Sample Studio',
    hero_desc: 'Synthesize your own Hardtekk & Uptempo kicks, basses, snares and loops in real time – 100% synthesis, no AI. Export your sounds straight as .WAV samples for FL Studio or your Korg Electribe 2 (with ? help on every knob).',
    hero_notice_html: '<strong>100% synthesis, no AI:</strong> Export your samples straight for <strong>FL Studio</strong> or your <strong>Korg Electribe 2</strong>.',
    hero_tester_notice_html: '<strong>Want to become a tester?</strong> Follow me on <a href="https://www.tiktok.com/@sventekk07" target="_blank" rel="noopener noreferrer" style="color: var(--cyan); font-weight: 700;">TikTok (@sventekk07)</a> and <a href="https://www.instagram.com/sventekk07/" target="_blank" rel="noopener noreferrer" style="color: var(--orange); font-weight: 700;">Instagram (@sventekk07)</a>!',
    hero_status_right: 'NO AI · 100% SYNTHESIS',
    hero_status_ready: 'READY TO SYNTHESIZE',
    hero_discord_pill: 'Discord Server',

    cl_title: 'New in Version 0.9',
    cl_korg_btn: 'Open Korg Live →',
    cl_1_title: 'Dark-Chrome Frosted Glass &amp; Studio Tabs',
    cl_1_html: 'Brand-new <strong>Dark-Chrome smoked glass UI</strong>, custom Korg Electribe logo, unified mainbar and clean <strong>Studio Tabs</strong> for instant workflow.',
    cl_2_title: 'Real Waveform Preview in Every Module',
    cl_2_html: 'Every synth module now renders its <strong>own live offline waveform</strong> (with orange hard-clipping highlights) — toggleable per module.',
    cl_3_title: 'Dedicated Pages &amp; 60-FPS Performance',
    cl_3_html: 'Dedicated pages for <strong>Feedback + Bug Reports, Contact, Social Media, Discord, Updates &amp; FL Studio Plugin</strong> plus GPU-optimized scrolling &amp; lazy rendering.',

    dc_pill: 'DISCORD COMMUNITY · SVENTEKK-LAB',
    dc_title: 'Want to become a Tester or Creator?',
    dc_sub_html: 'Join our <strong>SVENTEKK-Lab Discord</strong> and apply directly there for your role – every application is personally reviewed and approved.',
    dc_cta: 'Join Discord & Apply →',
    dc_tester_title: 'Become a Beta Tester',
    dc_tester_html: 'Unlimited <strong>.WAV exports</strong>, early access to new synth modules &amp; updates. Join Discord and apply in <code>#tester-anmeldung</code>.',
    dc_creator_title: 'Become a Creator',
    dc_creator_html: 'Share your own Hardtekk/Uptempo kicks, presets, tracks or SVENTEKK content. Join Discord and apply in <code>#creator-anmeldung</code>.',

    vst3_badge: 'EARLY ACCESS v0.3 · TESTERS ONLY · FL STUDIO VST3',
    vst3_title: 'SVENTEKK Kick Builder Pro v0.3 (Early Access)',
    vst3_sub: 'Early Access version (v0.3) of our own Uptempo & Hardtekk VST3 plugin for FL Studio: NEW CHOP & STUTTER module with offline AI vocal isolation (KI NUR STIMME), FL SYNC, RUSH, TAPE STOP, ARP, OCTAVE, PHONE/CRUSH/PAN/WIDE FX, 7 presets, live mixer recording & 1-click Drag & Drop — plus 10 Punch & 10 Tail styles, 6 distortion modes, 3-band EQ, OTT punch & FL BOT.',
    vst3_locked_html: '🔒 Exclusive download for logged-in <strong>Testers</strong> (and Creators/Developers) only.',
    vst3_btn_code: 'Enter Tester Code',
    vst3_btn_dc: 'Become a Tester (Discord)',
    vst3_unlocked_html: '✅ <strong>Unlocked for your Tester account!</strong> Unzip → run <code>Install_VST3_Admin.bat</code> → scan in FL Studio &amp; log in (requires internet check once every 7 days).',
    vst3_btn_dl: '⬇ Download VST3 Plugin (.ZIP)',

    sec_01: 'Multi-Genre Sound Synthesis Modules',
    sec_02: '16-Step Live Groovebox & Full Loop Export',
    sec_03: 'Creator Preset Wall & Sample Library',
    sec_04: 'Korg Electribe 2 & FL Studio Workflow',
    sec_05: 'Studio Live Chat & Community Lounge',
    sec_06: 'Feedback & Open Fixes',


    lab_title: 'Hardtekk Kick Lab (Distortion)',
    lab_sub: 'Build your own Hardtekk kick: pick a base, distort it in 3 stages and shape it with EQ.',
    lab_preset_label: 'PRESETS',
    lab_base_label: 'BASE KICK',
    lab_start: 'Start Frequency (Click)',
    lab_end: 'End Frequency (Sub)',
    lab_sat: 'Saturation (Warm)',
    lab_clip: 'Hard Clip (Bite)',
    lab_fold: 'Wavefold (Harmonics)',
    lab_crush: 'Bitcrush (Grit)',
    lab_sub: 'Clean Sub Layer',
    lab_mid: 'Mid Cut (Hollow)',
    lab_bite: 'Bite (High Punch)',
    lab_cutoff: 'Filter Cutoff (Tone)',
    lab_preview_label: 'Kick waveform (preview, orange = hard clipping)',
    lab_seq_off: 'Sequencer kick: OFF',
    lab_seq_on: 'Sequencer kick: ON',

    nav_synth: 'Synth Modules',
    nav_lab: 'Kick Lab',
    nav_seq: 'Sequencer',
    nav_presets: 'Presets',
    nav_feedback: 'Feedback',
    dc_more: 'What do Testers & Creators get?',
    lib_fold: 'Sample Library: preview your own clips',

    preset_wall_title: 'Creator Preset Wall',
    preset_wall_badge: 'COMMUNITY PRESETS',
    preset_wall_sub: 'Load curated Kick, Uptempo & Bass presets from our Creators straight into your studio in 1 click.',
    preset_ph_title: 'Preset name (e.g. Zaag Madness 210)...',
    preset_mod_kick: 'Hardtekk Kick',
    preset_mod_uptempo: 'Uptempo Kick',
    preset_mod_bass: 'Sub & Rave Bass',
    preset_btn_share: '+ Share Current Knobs',
    preset_btn_load: '▶ Load & Play',
    preset_empty: 'No Creator presets shared yet.',
    preset_saved: '✔ Preset published!',
    preset_confirm_del: 'Delete this preset?',

    m1_title: 'Hardtekk & Rave Kick',
    m1_sub: 'Pick a kick style or type exact values directly into the number boxes.',
    m1_start: 'Start Frequency (Click)',
    m1_end: 'End Frequency (Sub Bass)',
    m1_punch: 'Punch Curve (Snappiness)',
    m1_tail: 'Sub Tail / Rumble Weight',
    m1_crunch: 'Crunch / Metallic Grit',
    m1_drive: 'Drive (Distortion)',
    m1_dist: 'Distortion (Hardtekk Clip)',
    m1_cutoff: 'Filter Cutoff (Tone)',
    m1_len: 'Length',

    m2_title: 'Uptempo Piep / Zaag Kick',
    m2_sub: '2-stage Uptempo engine with Piep tok, sawtooth Zaag tail & Terror brickwall clipper.',
    m2_start: 'Piep Punch (Tok)',
    m2_end: 'Bass Body',
    m2_zaag: 'Zaag Saw (Harmonics)',
    m2_snap: 'Tok Snap (Speed)',
    m2_drive: 'Clip Drive (Hardness)',

    m3_title: 'Sub & Rave Bass',
    m3_sub: '6 Bass Styles (Sub, Offbeat, Reese, Donk, Acid & Distorted) + 12-note keyboard & clean sub layer.',
    m3_freq: 'Root Pitch (Frequency)',
    m3_subamt: 'Clean Sub Layer',
    m3_cutoff: 'Filter Cutoff (Growl)',
    m3_res: 'Resonance (Filter Q)',
    m3_drive: 'Bass Drive (Saturation)',
    m3_len: 'Length (Decay)',

    m4_title: 'Snares, Claps & Hat Rolls',
    m4_sub: '8 Snare styles (808/909 Body, Metal Clang, Raw Hollow, Wood Rim, Clap & Laser) + 16th hi-hat rolls.',
    m4_tone: 'Snare Pitch (Tone)',
    m4_snap: 'Punch / Pitch Sweep',
    m4_noise: 'Noise Level (0 = no hiss)',
    m4_len: 'Snare Length (Decay)',
    m4_filter: 'Noise Filter (Highpass)',
    m4_cutoff: 'Filter Cutoff (Brightness)',
    m4_drive: 'Snare Drive (Punch)',
    m4_hits: 'Roll Hits',

    m5_title: 'Melody Generator',
    m5_sub: 'Simply pick sound, style & length – preview the complete melody and export as .WAV.',
    m5_style: 'MELODY STYLE',
    m5_scale: 'KEY / SCALE',
    m5_octave: 'OCTAVE',
    m5_grid_label: 'CUSTOM NOTES (CLICK = CHANGE PITCH)',
    m5_bpm: 'Melody Tempo (BPM)',
    m5_midi: '⬇ MIDI (.MID)',
    m5_bars: 'Melody Length',
    m5_bars_unit: 'Bars',
    m5_gate: 'Note Length (Duration)',
    m5_cutoff: 'Brightness (Filter)',
    m5_play: '▶ Play Full Melody',
    m5_stop: '■ Stop',
    m5_random: '🎲 Random Melody',
    m5_dl: '⬇ Melody .WAV',

    btn_listen: 'Preview',
    btn_wav: '.WAV Export',

    drop_title: 'Drop & Buildup Generator',
    drop_sub: 'Full buildups with riser, snare roll, fake drop & heavy drop as full mix or 4 separate stems (.WAV).',
    drop_label_bars: 'BUILDUP LENGTH',
    drop_bars_2: '2 Bars (Short)',
    drop_bars_4: '4 Bars (Standard)',
    drop_bars_8: '8 Bars (Long)',
    drop_label_fake: 'FAKE-DROP TYPE',
    drop_fake_none: 'No Fake Drop',
    drop_fake_silence: 'Silence Cut',
    drop_fake_tease: '1-Kick Tease + Cut',
    drop_bpm: 'Drop Tempo (BPM)',
    drop_riser: 'Riser Intensity',
    drop_roll: 'Snare Roll Punch',
    drop_gap: 'Fake-Drop Silence',
    drop_impact: 'Drop Impact & Boom',
    drop_drive: 'Master Drive',
    drop_btn_play: '▶ Preview Drop',
    drop_btn_stop: '■ Stop',
    drop_btn_mix: '⬇ MIX .WAV',
    drop_btn_stems: '⬇ 4× STEMS .WAV',

    kf_title: 'BPM & Key Finder',
    kf_badge: '100% LOCAL · FREE',
    kf_sub: 'Drop any .WAV or .MP3 (track, acapella or kick) – detects BPM, musical key (Camelot) & sub-bass Hz instantly without upload.',
    kf_drop_hint: '📂 Drop .WAV / .MP3 here or click to pick',
    kf_drop_sub: 'No server upload · Instant browser analysis',
    kf_stat_bpm: 'TEMPO (BPM)',
    kf_stat_key: 'MUSICAL KEY',
    kf_stat_sub: 'SUB-KICK FREQ',
    kf_btn_play: '▶ Preview',
    kf_btn_stop: '■ Stop',
    kf_btn_apply: '⚡ Load Kick & BPM into Lab',

    seq_title: 'Pattern Sequencer & Voice Mode',
    seq_sub_html: 'Click <strong>MONO / POLY</strong> per track to control voice overlap, or export the complete multi-bar loop.',
    seq_start: '▶ START',
    seq_stop: '■ STOP',
    seq_bar1: '1 Bar (16 Steps)',
    seq_bar2: '2 Bars (32 Steps)',
    seq_bar4: '4 Bars (64 Steps / Full)',
    seq_bar8: '8 Bars (128 Steps / Drop)',
    seq_dl: '⬇ Full Loop (.WAV)',
    seq_clear: 'Clear',
    seq_bpm: 'Master Tempo',
    seq_master_vol: 'Master Volume',

    lib_title: 'Preview Custom Audio Clips & Kicks',
    lib_sub: 'Load your own .WAV or .MP3 files directly in the browser to compare.',
    lib_upload: '+ Load WAV/MP3',

    wf_1_title: '1. Synthesis instead of AI',
    wf_1_sub: 'No AI tracks here – sculpt your own kicks, basses, snares/claps, melody hooks and full loops via real-time synth.',
    wf_2_title: '2. Short Korg-ready .WAV Export',
    wf_2_sub: 'Export single shots or full loops with ultra-short filenames directly as 16-bit .WAV.',
    wf_3_title: '3. Korg Electribe 2 & FL Studio',
    wf_3_sub: 'Load your samples straight into your Korg Electribe 2 or FL Studio to arrange, distort and finish your track.',

    chat_title: 'Studio Live Chat',
    chat_sub: 'Hang out with fellow producers, testers & creators. Roles are shown live.',
    chat_badge: 'MEMBERS ONLY',
    chat_locked_title: 'Chat for signed-in users only',
    chat_locked_sub: 'Sign in for free to read and post in the Studio Live Chat.',
    chat_locked_btn: 'Sign In / Register now',
    chat_ph: 'Write a message to the community (max 250 chars)...',
    chat_send: 'Send',
    chat_empty: 'No messages yet. Say hi!',
    chat_loading: 'Loading chat...',
    chat_muted_perm: 'You are permanently muted in chat.',
    chat_muted_temp: 'You are muted in chat for {time}.',
    chat_mod_del: 'Delete message',
    chat_mod_mute: 'Mute 10m',
    chat_mod_kick: 'Kick 5m',
    chat_mod_ban: 'Ban account',
    chat_confirm_ban: 'Permanently ban account "{user}"?',
    chat_confirm_kick: 'Kick account "{user}" for 5 minutes?',
    chat_confirm_del: 'Delete this message?',

    fix_title: 'Open Fixes & Bug Notes',
    fix_badge: 'DEV ONLY',
    fix_sub: 'Write down bugs and todos here – saved automatically in your browser.',
    fix_label: 'TO FIX / CHANGE',
    fix_save: 'Save notes',

    fb_title: 'Feedback & Feature Box',
    fb_sub: 'How hard does it hit? Send your feedback, bug reports or feature ideas straight to the studio:',
    fb_rating: 'RATING',
    fb_5star: '5 ★ Banger!',
    fb_label: 'YOUR FEEDBACK / FEATURE IDEA',
    fb_ph: 'e.g. Sick kick! Add a rumble effect or more presets...',
    fb_send: 'Send Feedback',
    fb_sending: 'Sending...',
    fb_thanks: '✔ Thanks! Your feedback has been saved.',
    fb_min_chars: 'Please write at least 3 characters of feedback.',

    admin_title: 'User Roles, Moderation & Feedback Inbox',
    admin_stat_total_label: 'REGISTERED ACCOUNTS',
    admin_stat_24h_label: 'SIGNED IN TODAY (24H)',
    admin_stat_team_label: 'TESTER / CREATOR / DEV',
    admin_refresh: '↻ Refresh',
    admin_users_title_html: 'Registered Accounts, Roles &amp; Moderation (<code>studio_profiles</code>)',
    admin_users_sub_html: 'As <strong>Developer</strong> you can assign roles (<code>free</code>, <code>tester</code>, <code>creator</code>, <code>entwickler</code>) and mute, kick or ban users.',
    admin_col_user: 'Username',
    admin_col_role: 'Role',
    admin_col_change: 'Change Role',
    admin_col_mod: 'Moderation',
    admin_col_exports: 'Exports',
    admin_col_login: 'Last Login',
    admin_fb_title_html: 'Incoming Feedback (<code>studio_feedback</code>)',
    admin_save: 'Save',
    admin_apply: 'Go',
    admin_status_active: 'Active',
    admin_status_muted: 'Muted',
    admin_status_kicked: 'Kicked',
    admin_status_banned: 'Banned',
    mod_opt_none: 'Action...',
    mod_opt_m10: 'Mute (10m)',
    mod_opt_m60: 'Mute (1h)',
    mod_opt_mperm: 'Perm Mute',
    mod_opt_unmute: 'Unmute',
    mod_opt_kick: 'Kick (5m)',
    mod_opt_ban: 'Ban',
    mod_opt_unban: 'Unban',

    footer_suffix: 'Modular Web Audio Synthesizer (No AI Songs)',

    err_username: 'Username: 3–24 chars (letters/numbers at start & end, _ . - allowed).',
    err_password: 'Password must be at least 6 characters long.',
    err_exists: 'This username already exists. Please sign in.',
    err_wrong_login: 'Wrong username or password.',
    err_banned: 'Your account has been banned by a developer.',
    err_kicked: 'You were temporarily kicked. Please wait {sec} seconds.',
    err_muted_perm: 'You are permanently muted in chat.',
    err_muted: 'You are muted in chat for another {sec} seconds.',
    err_cooldown: 'Please wait 3 seconds before sending the next message.',
    err_invalid_code: 'Invalid tester code.',
    err_msg_len: 'Message must be between 1 and 250 characters.',
    err_cannot_mod_dev: 'Developers cannot be moderated.',
    err_dev_only: 'Only developers can perform this action.',
    err_creator_only: 'Only Creators & Developers can publish presets.',
    err_preset_title: 'Preset name must be 2–40 characters.',
    err_session: 'Session expired. Please sign in again.',
    auth_forgot_btn: 'Forgot password?',
    auth_title_reset: 'Set a New Password',
    reset_info_html: '🔑 <strong>Forgot your password?</strong> Message <strong>SVENTEKK</strong> on <a href="https://discord.gg/jubxwavZa" target="_blank" rel="noopener noreferrer" style="color: #c7d2fe; font-weight: 700; text-decoration: underline;">Discord</a> (or Instagram) with your username. Once unlocked, enter your one-time code and new password here.',
    reset_label_code: 'UNLOCK CODE (FROM SVENTEKK)',
    reset_label_pass1: 'NEW PASSWORD',
    reset_label_pass2: 'CONFIRM NEW PASSWORD',
    reset_submit: 'Save New Password',
    reset_back_login: '← Back to Sign In',
    reset_success: '✔ New password saved! You can now sign in.',
    err_reset_code_empty: 'Please enter your unlock code.',
    err_pass_mismatch: 'Passwords do not match.',
    err_reset_invalid: 'Invalid unlock code or username.',
    err_reset_not_unlocked: 'No active reset unlocked. Message SVENTEKK on Discord.',
    err_reset_expired: 'Your unlock code has expired (30 min). Ask SVENTEKK for a new code.',
    err_reset_locked: 'Too many failed attempts. Ask SVENTEKK for a new unlock code.'
  }
};

function t(key, vars = null) {
  const dict = I18N[currentLang] || I18N.de;
  let str = dict[key] !== undefined ? dict[key] : (I18N.de[key] || key);
  if (vars) {
    Object.keys(vars).forEach(k => {
      str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(vars[k]));
    });
  }
  return str;
}

function getRoleDisplayLabel(role) {
  const r = String(role || 'free').toLowerCase();
  if (r === 'entwickler') return currentLang === 'en' ? 'DEV' : 'ENTWICKLER';
  if (r === 'creator') return 'CREATOR';
  if (r === 'tester') return 'TESTER';
  return 'FREE';
}

function translateServerError(rawMsg) {
  const msg = String(rawMsg || '');
  if (msg.includes('ACCOUNT_BANNED')) return t('err_banned');
  const kickMatch = msg.match(/ACCOUNT_KICKED:(\d+)/);
  if (kickMatch) return t('err_kicked', { sec: kickMatch[1] });
  if (msg.includes('ACCOUNT_KICKED')) return t('err_kicked', { sec: 300 });
  if (msg.includes('CHAT_MUTED_PERM')) return t('err_muted_perm');
  const muteMatch = msg.match(/CHAT_MUTED:(\d+)/);
  if (muteMatch) return t('err_muted', { sec: muteMatch[1] });
  if (msg.includes('CHAT_COOLDOWN')) return t('err_cooldown');
  if (msg.includes('INVALID_TESTER_CODE')) return t('err_invalid_code');
  if (msg.includes('INVALID_RESET_CODE')) return t('err_reset_invalid');
  if (msg.includes('RESET_NOT_UNLOCKED')) return t('err_reset_not_unlocked');
  if (msg.includes('RESET_EXPIRED')) return t('err_reset_expired');
  if (msg.includes('RESET_LOCKED')) return t('err_reset_locked');
  if (msg.includes('INVALID_PASSWORD')) return t('err_password');
  if (msg.includes('INVALID_MESSAGE_LENGTH')) return t('err_msg_len');
  if (msg.includes('CANNOT_MOD_DEV')) return t('err_cannot_mod_dev');
  if (msg.includes('CREATOR_ONLY')) return t('err_creator_only');
  if (msg.includes('INVALID_PRESET_TITLE')) return t('err_preset_title');
  if (msg.includes('DEV_ONLY')) return t('err_dev_only');
  if (msg.includes('NOT_LOGGED_IN')) return t('err_session');
  return msg;
}

function initLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'en' || saved === 'de') currentLang = saved;
  } catch (e) {}
  applyTranslations();
}

function setLanguage(lang) {
  if (lang !== 'de' && lang !== 'en') return;
  currentLang = lang;
  try { localStorage.setItem(STORAGE_LANG_KEY, lang); } catch (e) {}
  applyTranslations();
}

function applyTranslations() {
  document.documentElement.lang = currentLang;

  const btnDe = document.getElementById('lang-btn-de');
  const btnEn = document.getElementById('lang-btn-en');
  if (btnDe) btnDe.classList.toggle('active', currentLang === 'de');
  if (btnEn) btnEn.classList.toggle('active', currentLang === 'en');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (key) el.innerHTML = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.placeholder = t(key);
  });

  const authTitle = document.getElementById('auth-modal-title');
  if (authTitle) {
    authTitle.textContent = authMode === 'login'
      ? t('auth_title_login')
      : (authMode === 'reset' ? t('auth_title_reset') : t('auth_title_register'));
  }

  if (typeof updateLabSeqButton === 'function') updateLabSeqButton();
  if (typeof setMelodyButtonState === 'function' && typeof isMelodyPlaying !== 'undefined') {
    setMelodyButtonState(isMelodyPlaying);
  }
  const seqBtn = document.getElementById('btn-seq-play');
  if (seqBtn && typeof isPlaying !== 'undefined') {
    seqBtn.innerText = isPlaying ? t('seq_stop') : t('seq_start');
  }

  updateAccountUI();
  renderChatUI();
  renderCreatorPresetsUI();
  initHelpToggles();
  updateHelpTexts();
  if (currentUser && canViewAdminPanel(currentUser)) {
    loadAdminData();
  }
}

const HELP_TEXTS = {
  de: {
    mod_kick: 'Erzeugt klassische Hardtekk-, Gabber-, Industrial-, Schranz- & Hard-Techno-Kicks per Pitch-Sweep und Verzerrer.',
    mod_uptempo: '2-stufige Uptempo-Engine: Trennt den harten Piep-/Tok-Anschlag vorne vom sägenden, hart geclippten Tail.',
    mod_bass: 'Baut Sub-Bässe, Offbeat-Saws und Dark Reese Bässe mit Tiefpass-Filter, Resonanz und Sättigung.',
    mod_lab: 'Distortion-Labor nur für Kicks: Erst Basis-Kick wählen, dann in 3 Stufen verzerren und mit sauberem Sub + EQ formen.',
    mod_snare: 'Synthetisiert Tekk-Snares, Rave-Claps, Industrial-Rims sowie schnelle 16tel-Hi-Hat Rolls.',
    mod_melody: 'Erzeugt komplette Rave- & Hardtekk-Melodie-Phrasen über 1–16 Takte in verschiedenen Tonarten.',
    mod_drop: 'Erzeugt komplette Übergänge aus Riser, beschleunigendem Snare-Roll, Fake-Drop-Stille und Drop – als Mix oder 4 Einzel-Stems (.WAV).',
    mod_analyzer: 'Analysiert jede eigene .WAV/.MP3 lokal im Browser auf Tempo (BPM), Tonart/Camelot und Sub-Bass-Frequenz (Hz) und stimmt die Kicks auf Wunsch direkt passend.',

    start_hz: 'Bestimmt, wie hoch der Klick ganz am Anfang der Kick startet – höher = mehr Knack.',
    end_hz: 'Ziel-Frequenz des Sub-Basses (ca. 40–55 Hz für tiefen Club-Druck).',
    kick_punch: 'Wie schnell der Ton von hoch nach tief fällt – höher = knackigerer Punch.',
    kick_tail: 'Lautstärke und Dicke des tiefen Sub-Ausklangs (Rumble).',
    kick_crunch: 'Mischt gefiltertes Rauschen in die Zerre – ideal für Schranz & Industrial.',
    drive: 'Stärke der Verzerrung (WaveShaper) – je höher, desto härter und rauer der Kick.',
    kick_dist: 'Zweite Hardtekk-Clip-Stufe – schneidet die Spitzen hart ab für direkten Tekk-Biss.',
    kick_cutoff: 'Tiefpass-Filter nach der Verzerrung – tiefer = dumpfer Sub-Tekk, höher = aggressiver Hardtekk-Biss.',
    dauer: 'Gesamtlänge des Kicks in Sekunden (kürzer für schnelles Tempo, länger für Rumble).',

    up_start: 'Tonhöhe des vorderen Punch-/Tok-Anschlags – tief (75–300 Hz) für Deep Uptempo, hoch für Piep-Kick.',
    up_end: 'Grundton des Bass-Bauchs nach dem Anschlag (28–45 Hz für richtig tiefen Sub-Uptempo).',
    up_tone: 'Tiefpass-Filter für die Klangfarbe – tiefer (600–3000 Hz) = dunkler Deep Uptempo, höher = hell & schneidend.',
    up_zaag: 'Lautstärke der sägenden Zaag-Oszillatoren im Tail nach dem Tok.',
    up_snap: 'Wie schnell der Anschlag in den Bass abfällt (in ms) – kürzer = aggressiver.',
    up_drive: 'Härte der 2-stufigen Hardcore-Distortion & Brickwall-Clipper.',
    up_dauer: 'Länge der Uptempo-Kick (bei 210+ BPM meist kurz um 0.22–0.32 s).',

    bass_freq: 'Grundton-Frequenz des Basses (28–260 Hz) – oder direkt über die 12-Töne-Tastatur anklicken.',
    bass_sub: 'Sauberer, unverzerrter Mono-Sinus-Sub unter dem Top-Bass für maximalen Club-Druck.',
    bass_cutoff: 'Öffnet den Tiefpass-Filter – höher = mehr Knurren und Präsenz.',
    bass_env: 'Filter-Hüllkurve: Wie stark der Filter am Anschlag aufreißt und wieder zufällt (perfekt für Acid 303 & Offbeat).',
    bass_res: 'Betonung an der Filter-Grenze – macht den Bass säureartiger und bissiger.',
    bass_detune: 'Verstimmt die beiden Oszillatoren gegeneinander für breiten Reese-/Rave-Sound.',
    bass_punch: 'Kurzer Pitch-Drop am Anfang (in Halbtönen) für knackigen Hardtekk- & Donk-Anschlag.',
    bass_drive: 'Verzerrung und Sättigung des Top-Basses (der Sub-Layer bleibt dabei sauber).',
    bass_dauer: 'Ausklang-Länge des Bass-Tons (kurz für Offbeat/Donk, lang für Reese).',

    lab_start: 'Start-Frequenz des Klicks am Anfang des Basis-Kicks.',
    lab_end: 'Tiefe Grundfrequenz des Kicks (Sub-Fundament).',
    lab_dauer: 'Gesamtlänge des erzeugten Kicks in Sekunden.',
    lab_sat: 'Weiche Röhren-/Band-Sättigung – macht den Kick warm und dicht.',
    lab_clip: 'Hartes Abschneiden der Spitzen – sorgt für den direkten Hardtekk-Biss.',
    lab_fold: 'Faltet die Welle bei Übersteuerung um – erzeugt aggressive metallische Obertöne.',
    lab_crush: 'Senkt die digitale Auflösung für rauen Lo-Fi- / Oldschool-Sampler-Charakter.',
    lab_sub: 'Mischt einen unverzerrten Sinus-Sub darunter, damit der Druck nicht verloren geht.',
    lab_mid: 'Senkt matschige Mitten bei 380 Hz ab – sorgt für den hohlen Tekk-Charakter.',
    lab_bite: 'Hebt Präsenz-Höhen bei 2.4 kHz an, damit der Kick sich im Mix durchsetzt.',
    lab_cutoff: 'Tiefpass-Filter am Ende der Distortion – macht den Kick von dumpfem Sub bis grell abstimmbar.',

    snare_tone: 'Grundton-Höhe des Snare-/Rim-/Laser-Kessels.',
    snare_body: 'Lautstärke des tonalen Drum-Kessels (2-Membran / Hollow / Wood / Metal) — komplett ohne Rauschen nutzbar.',
    snare_metal: 'Mischt inharmonische FM-Metall-Obertöne hinzu (ideal für Industrial, Schranz & Rawstyle Clangs).',
    snare_snap: 'Wie stark der Anschlag von hoch nach tief fällt – höher = mehr Knack oder Laser-Zap.',
    snare_noise: 'Lautstärke des Rausch-Teppichs — auf 0 drehen für 100% rauschfreie Kessel-/Metall-/Rim-Snares.',
    snare_len: 'Wie lange die Snare/Clap ausklingt.',
    snare_filter: 'Hochpass-Filter für das Rauschen – höher = dünner/schärfer, tiefer = bauchiger.',
    snare_cutoff: 'Tiefpass-Filter nach der Zerre – nimmt zu grelle Höhen raus oder öffnet sie voll.',
    snare_drive: 'Verzerrung für härtere, druckvollere Snares und Rims.',
    hat_hits: 'Anzahl der Hi-Hat-Schläge im Roll (im aktuellen Master-Tempo).',

    mel_bpm: 'Eigene Geschwindigkeit (BPM) für Melodie-Vorschau, .WAV- und .MID-Export.',
    melody_bars: 'Länge der Melodie in Takten (1 Takt = 8 Noten) für Vorschau und .WAV-Export.',
    melody_gate: 'Wie lang jede einzelne Note gespielt wird – kurz = staccato, hoch = voll.',
    mel_cutoff: 'Helligkeit des Synthesizers (Tiefpass-Filter) von dumpf bis grell.',


    drop_bpm: 'Tempo des kompletten Buildups & Drops in BPM (z. B. 185 für Hardtekk, 210 für Uptempo).',
    drop_riser: 'Lautstärke und Druck des ansteigenden Noise- & Pitch-Risers vor dem Drop.',
    drop_roll: 'Lautstärke des beschleunigenden Snare-Rolls (8tel → 16tel → 32tel).',
    drop_gap: 'Wie viele Beats komplette Stille (bzw. Fake-Drop-Pause) direkt vor dem Drop entsteht.',
    drop_impact: 'Stärke des tiefen Sub-Booms und Crash-Impacts auf der 1 des Drops.',
    drop_drive: 'Master-Sättigung über dem kompletten Drop-Mix.',

    bpm: 'Master-Geschwindigkeit in Beats Pro Minute für Sequenzer, Hat-Rolls & Melodien.',
    master_vol: 'Gesamtlautstärke für das komplette Live-Studio (Sequenzer, Synths, Vorschau).'
  },
  en: {
    mod_kick: 'Generates classic Hardtekk, Gabber, Industrial, Schranz & Hard Techno kicks via pitch sweep and distortion.',
    mod_uptempo: '2-stage Uptempo engine: separates the sharp Piep/Tok transient up front from the sawtooth clipped tail.',
    mod_bass: 'Builds Sub basses, Offbeat saws and Dark Reese basses with lowpass filter, resonance and saturation.',
    mod_lab: 'Distortion lab for kicks only: pick a base kick, distort in 3 stages, then shape with clean sub + EQ.',
    mod_snare: 'Synthesizes Tekk snares, Rave claps, Industrial rims and 16th-note hi-hat rolls.',
    mod_melody: 'Creates complete Rave & Hardtekk melody phrases across 1–16 bars in different scales.',
    mod_drop: 'Generates full transitions with riser, accelerating snare roll, fake-drop silence and heavy drop – as mix or 4 separate stems (.WAV).',
    mod_analyzer: 'Analyzes any local .WAV/.MP3 right in your browser for tempo (BPM), musical key/Camelot and sub-bass frequency (Hz), and tunes your lab kicks to match in 1 click.',

    start_hz: 'Starting pitch of the click right at the beginning of the kick – higher = sharper snap.',
    end_hz: 'Target sub-bass frequency (around 40–55 Hz for deep club weight).',
    kick_punch: 'How fast the pitch drops from high to low – higher = punchier attack.',
    kick_tail: 'Volume and thickness of the low sub-bass tail / rumble.',
    kick_crunch: 'Blends filtered noise into the distortion – great for Schranz & Industrial.',
    drive: 'Distortion intensity (WaveShaper) – higher values make the kick harder and grittier.',
    kick_dist: 'Second Hardtekk clip stage – hard-clips peaks for raw Tekk punch and bite.',
    kick_cutoff: 'Lowpass filter after distortion – lower = darker sub-tekk, higher = aggressive Hardtekk bite.',
    dauer: 'Total kick length in seconds (shorter for fast BPM, longer for rumble).',

    up_start: 'Pitch of the front punch/tok transient – low (75–300 Hz) for Deep Uptempo, high for Piep kicks.',
    up_end: 'Fundamental frequency of the bass body after the transient (28–45 Hz for heavy deep sub Uptempo).',
    up_tone: 'Lowpass tone filter – lower (600–3000 Hz) = dark Deep Uptempo, higher = bright & aggressive.',
    up_zaag: 'Level of the sawtooth Zaag oscillators in the tail behind the tok.',
    up_snap: 'How fast the transient drops into the bass (in ms) – shorter = more aggressive.',
    up_drive: 'Hardness of the 2-stage hardcore distortion & brickwall clipper.',
    up_dauer: 'Length of the Uptempo kick (keep short ~0.22–0.32 s at 210+ BPM).',

    drop_bpm: 'Tempo of the full buildup & drop in BPM (e.g. 185 for Hardtekk, 210 for Uptempo).',
    drop_riser: 'Level and intensity of the rising noise & pitch sweep before the drop.',
    drop_roll: 'Punch and volume of the accelerating snare roll (8ths → 16ths → 32nds).',
    drop_gap: 'How many beats of silence / fake-drop pause happen right before the drop.',
    drop_impact: 'Strength of the deep sub boom and crash impact right on beat 1 of the drop.',
    drop_drive: 'Master saturation applied across the full drop mix.',

    bass_freq: 'Root pitch of the bassline (28–260 Hz) – or click any note on the 12-note keyboard.',
    bass_sub: 'Clean, undistorted mono sine sub underneath the distorted top bass for solid low-end.',
    bass_cutoff: 'Opens the lowpass filter – higher = more growl and presence.',
    bass_env: 'Filter envelope: how much the filter opens on attack and sweeps down (key for Acid 303 & Offbeat).',
    bass_res: 'Resonance peak at the filter cutoff – adds acid-like bite.',
    bass_detune: 'Detunes the two oscillators against each other for wide Reese/Rave thickness.',
    bass_punch: 'Fast pitch drop at the start (in semitones) for punchy Hardtekk & Donk attack.',
    bass_drive: 'Saturation and distortion on the top layer (while keeping the sub clean).',
    bass_dauer: 'Decay length of the bass note (short for Offbeat/Donk, long for Reese).',

    lab_start: 'Starting click frequency at the beginning of the base kick.',
    lab_end: 'Deep root frequency of the kick sub foundation.',
    lab_dauer: 'Total duration of the generated kick in seconds.',
    lab_sat: 'Soft saturation – adds warmth and density before hard clipping.',
    lab_clip: 'Hard clipping – cuts peaks flat for classic Hardtekk punch and bite.',
    lab_fold: 'Wavefolding – folds peaks back to create aggressive metallic harmonics.',
    lab_crush: 'Reduces bit depth for gritty lo-fi / oldschool sampler texture.',
    lab_sub: 'Blends a clean, undistorted sine sub underneath to keep low-end weight.',
    lab_mid: 'Cuts boxy mids around 380 Hz for that hollow Tekk tone.',
    lab_bite: 'Boosts presence around 2.4 kHz so the kick cuts through the mix.',
    lab_cutoff: 'Lowpass filter at the end of the distortion chain – shapes the kick from dark sub to bright bite.',

    snare_tone: 'Fundamental pitch of the snare, rim or laser body.',
    snare_body: 'Volume of the tonal drum shell (dual-membrane / hollow / wood / metal) — works completely without noise.',
    snare_metal: 'Blends inharmonic FM metallic overtones (great for Industrial, Schranz & Rawstyle clangs).',
    snare_snap: 'How strongly the pitch drops on impact – higher = snappier punch or laser zap.',
    snare_noise: 'Level of the noise layer — set to 0 for 100% noise-free tonal, metallic or rim snares.',
    snare_len: 'How long the snare or clap rings out.',
    snare_filter: 'Highpass filter for the noise layer – higher = thinner/crisper, lower = fuller.',
    snare_cutoff: 'Lowpass filter after distortion – tames harsh highs or opens up full brightness.',
    snare_drive: 'Distortion for harder, punchier snares and rims.',
    hat_hits: 'Number of hi-hat hits in the roll (synced to master BPM).',

    mel_bpm: 'Dedicated tempo (BPM) for melody preview, .WAV and .MID export.',
    melody_bars: 'Length of the melody in bars (1 bar = 8 notes) for preview and .WAV export.',
    melody_gate: 'Duration of each individual note – short = staccato, high = full.',
    mel_cutoff: 'Synth brightness (lowpass filter) from dark to bright.',


    bpm: 'Master tempo in Beats Per Minute for sequencer, hat rolls & melodies.',
    master_vol: 'Overall output volume for the entire live studio (sequencer, synths).'
  }
};

function getHelpText(key) {
  const dict = HELP_TEXTS[currentLang] || HELP_TEXTS.de;
  return dict[key] || (HELP_TEXTS.de && HELP_TEXTS.de[key]) || '';
}

function initHelpToggles() {
  if (document.body.dataset.helpReady === '1') return;
  document.body.dataset.helpReady = '1';

  // 1. Modul-Erklärungen auf jeder .synth-card[data-help-mod]
  document.querySelectorAll('.synth-card[data-help-mod]').forEach(card => {
    const modKey = card.getAttribute('data-help-mod');
    const top = card.querySelector('.card-top');
    const titleEl = top ? top.querySelector('h3') : null;
    if (!top || !titleEl || !modKey) return;

    const wrap = document.createElement('div');
    wrap.className = 'help-label-group';
    titleEl.parentNode.insertBefore(wrap, titleEl);
    wrap.appendChild(titleEl);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'help-btn';
    btn.textContent = '?';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Info');

    const box = document.createElement('div');
    box.className = 'help-box mod-help';
    box.setAttribute('data-help-key', modKey);

    btn.addEventListener('click', () => {
      const open = box.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    wrap.appendChild(btn);
    top.insertAdjacentElement('afterend', box);
  });

  // 2. Regler-Erklärungen auf jedem .slider-item
  document.querySelectorAll('.slider-item').forEach(item => {
    const range = item.querySelector('input[type="range"]');
    const label = item.querySelector('label');
    if (!range || !range.id || !label) return;
    const titleSpan = label.firstElementChild;
    if (!titleSpan) return;

    const wrap = document.createElement('span');
    wrap.className = 'help-label-group';
    label.insertBefore(wrap, titleSpan);
    wrap.appendChild(titleSpan);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'help-btn';
    btn.textContent = '?';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Info');

    const box = document.createElement('div');
    box.className = 'help-box';
    box.setAttribute('data-help-key', range.id);

    btn.addEventListener('click', () => {
      const open = box.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    wrap.appendChild(btn);
    item.appendChild(box);
  });
}

function updateHelpTexts() {
  document.querySelectorAll('.help-box[data-help-key]').forEach(box => {
    const key = box.getAttribute('data-help-key');
    box.textContent = getHelpText(key);
  });
}

/* =========================================================================
   3. HILFSFUNKTIONEN & AUTH-SESSION (JWT)
   ========================================================================= */
function applyVersionTags() {
  const hb = document.getElementById('header-version-badge');
  const fc = document.getElementById('feedback-version-chip');
  const ft = document.getElementById('footer-version-text');
  if (hb) hb.innerText = `VERSION ${APP_VERSION}`;
  if (fc) fc.innerText = `V ${APP_VERSION}`;
  if (ft) ft.innerText = `Version ${APP_VERSION}`;
}

function usernameToAuthEmail(username) {
  return `${username.toLowerCase()}@${AUTH_EMAIL_DOMAIN}`;
}

function isValidUsername(raw) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_.-]{1,22}[a-zA-Z0-9]$/.test(raw)) return false;
  if (raw.includes('..')) return false;
  return true;
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatTimeLeft(ms) {
  if (ms <= 0) return '00:00:00';
  const totalSec = Math.floor(ms / 1000);
  const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const s = String(totalSec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function readStoredAuthSession() {
  try {
    const raw = localStorage.getItem(STORAGE_AUTH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.access_token || !parsed.refresh_token) return null;
    return parsed;
  } catch (e) {
    return null;
  }
}

function saveAuthSession(tokenPayload) {
  const expiresInSec = Number(tokenPayload.expires_in) || 3600;
  authSession = {
    access_token: tokenPayload.access_token,
    refresh_token: tokenPayload.refresh_token,
    expires_at: Date.now() + (expiresInSec * 1000)
  };
  try {
    localStorage.setItem(STORAGE_AUTH_KEY, JSON.stringify(authSession));
  } catch (e) {}
}

function clearAuthSession() {
  authSession = null;
  try {
    localStorage.removeItem(STORAGE_AUTH_KEY);
    localStorage.removeItem(LEGACY_SESSION_KEY);
  } catch (e) {}
  document.cookie = `${LEGACY_SESSION_KEY}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
}

async function parseErrorMessage(res) {
  try {
    const data = await res.json();
    return data.msg || data.message || data.error_description || data.error || `HTTP ${res.status}`;
  } catch (e) {
    return `HTTP ${res.status}`;
  }
}

/* =========================================================================
   4. SUPABASE AUTH & RPC-FUNKTIONEN
   ========================================================================= */
async function sbAuthSignUp(username, password) {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: usernameToAuthEmail(username),
      password,
      data: { username }
    })
  });
  if (!res.ok) {
    const msg = await parseErrorMessage(res);
    if (/already registered|already exists/i.test(msg)) {
      throw new Error(t('err_exists'));
    }
    throw new Error(msg);
  }
  const data = await res.json();
  if (!data.access_token || !data.refresh_token) {
    throw new Error('Confirm email in Supabase Auth -> Providers -> Email must be OFF.');
  }
  saveAuthSession(data);
  return data;
}

async function sbAuthSignIn(username, password) {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: usernameToAuthEmail(username),
      password
    })
  });
  if (!res.ok) {
    const msg = await parseErrorMessage(res);
    if (/invalid login credentials/i.test(msg)) {
      throw new Error(t('err_wrong_login'));
    }
    throw new Error(msg);
  }
  const data = await res.json();
  if (!data.access_token || !data.refresh_token) {
    throw new Error(t('err_wrong_login'));
  }
  saveAuthSession(data);
  return data;
}

async function sbAuthRefresh() {
  if (!authSession || !authSession.refresh_token) return null;
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ refresh_token: authSession.refresh_token })
  });
  if (!res.ok) {
    clearAuthSession();
    return null;
  }
  const data = await res.json();
  if (!data.access_token || !data.refresh_token) {
    clearAuthSession();
    return null;
  }
  saveAuthSession(data);
  return authSession.access_token;
}

async function getValidAccessToken() {
  if (!authSession) authSession = readStoredAuthSession();
  if (!authSession) return null;
  if (Date.now() < Number(authSession.expires_at || 0) - 60000) {
    return authSession.access_token;
  }
  return await sbAuthRefresh();
}

async function sbRpc(fnName, params = {}) {
  const token = await getValidAccessToken();
  if (!token) throw new Error('NOT_LOGGED_IN');

  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(params)
  });

  if (res.status === 401) {
    const refreshed = await sbAuthRefresh();
    if (!refreshed) throw new Error('NOT_LOGGED_IN');
    const retry = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${refreshed}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(params)
    });
    if (!retry.ok) throw new Error(await parseErrorMessage(retry));
    return await retry.json();
  }

  if (!res.ok) throw new Error(await parseErrorMessage(res));
  return await res.json();
}

/* =========================================================================
   5. RÄNGE, LOGIN & MODERATIONS-SCHUTZ
   ========================================================================= */
function canEditUserRoles(user) {
  if (!user) return false;
  return getEffectiveRole(user) === 'entwickler';
}

function canViewAdminPanel(user) {
  if (!user) return false;
  return getEffectiveRole(user) === 'entwickler';
}

function canPublishPresets(user) {
  if (!user) return false;
  const r = getEffectiveRole(user);
  return r === 'creator' || r === 'entwickler';
}

function closeAuthModal() { document.getElementById('auth-modal').classList.remove('open'); }
function closeLimitModal() { document.getElementById('limit-modal').classList.remove('open'); }
function closeRoleModal() { document.getElementById('role-modal').classList.remove('open'); }

function jumpToFeedbackFromLimit() {
  closeLimitModal();
  const msgEl = document.getElementById('feedback-message');
  if (msgEl) {
    msgEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => msgEl.focus(), 300);
  } else {
    window.location.href = 'feedback.html';
  }
}

function handleForcedLogoutIfModerated(rawErrMsg) {
  const msg = String(rawErrMsg || '');
  if (msg.includes('ACCOUNT_BANNED') || msg.includes('ACCOUNT_KICKED')) {
    stopChatPolling();
    clearAuthSession();
    currentUser = null;
    chatMessages = [];
    updateAccountUI();
    renderChatUI();
    const readable = translateServerError(msg);
    setStatus(readable.toUpperCase());
    alert(readable);
    return true;
  }
  return false;
}

async function consumeExportCredit() {
  if (!requireLoginOnly()) return false;

  try {
    const result = await sbRpc('consume_export_credit');
    if (result && result.profile) {
      currentUser = Object.freeze(result.profile);
    }
    updateAccountUI();

    if (!result || !result.allowed) {
      document.getElementById('limit-modal').classList.add('open');
      setStatus('24H EXPORT-LIMIT (0/5)');
      return false;
    }
    return true;
  } catch (e) {
    if (!handleForcedLogoutIfModerated(e.message)) {
      setStatus('EXPORT ERROR');
      alert(translateServerError(e.message));
    }
    return false;
  }
}

function updateDevDownloadCounterVisibility() {
  const box = document.getElementById('dev-download-counter-box');
  const fixCard = document.getElementById('dev-fix-notes-card');
  const isDev = Boolean(currentUser && getEffectiveRole(currentUser) === 'entwickler');

  if (box) box.style.display = isDev ? 'inline-flex' : 'none';
  if (fixCard) fixCard.style.display = isDev ? 'block' : 'none';

  if (isDev && typeof updateDownloadCounterUI === 'function') {
    updateDownloadCounterUI();
  }
}

function getEffectiveRole(user) {
  if (!user) return 'free';
  if (user.role === 'entwickler' || user.role === 'creator' || user.role === 'tester' || user.role === 'free') {
    return user.role;
  }
  return 'free';
}

function hasUnlimitedExports(user) {
  if (!user) return false;
  const r = getEffectiveRole(user);
  return r === 'tester' || r === 'creator' || r === 'entwickler';
}

async function loadSession() {
  localStorage.removeItem('sventekk_local_dev_mode');
  sessionStorage.removeItem('sventekk_owner_dev_v1');

  const token = await getValidAccessToken();
  if (!token) {
    currentUser = null;
    stopChatPolling();
    updateAccountUI();
    renderChatUI();
    return;
  }

  try {
    const profile = await sbRpc('touch_login');
    currentUser = profile || null;
  } catch (e) {
    const msg = String(e.message || '');
    clearAuthSession();
    currentUser = null;
    if (msg.includes('ACCOUNT_BANNED') || msg.includes('ACCOUNT_KICKED')) {
      setTimeout(() => alert(translateServerError(msg)), 150);
    }
  }

  updateAccountUI();
  loadCreatorPresets();
  startPresenceHeartbeat();
  if (currentUser) {
    startChatPolling();
  } else {
    stopChatPolling();
    renderChatUI();
  }
}

async function logoutUser() {
  const token = authSession ? authSession.access_token : null;
  if (token) {
    fetch(`${SUPABASE_URL}/auth/v1/logout`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${token}`
      }
    }).catch(() => {});
  }
  stopChatPolling();
  clearAuthSession();
  currentUser = null;
  chatMessages = [];
  updateAccountUI();
  renderChatUI();
  setStatus(currentLang === 'en' ? 'SIGNED OUT' : 'ABGEMELDET');
}

function openAuthModal(mode = 'login') {
  switchAuthTab(mode);
  document.getElementById('auth-error').innerText = '';
  document.getElementById('auth-modal').classList.add('open');
}

function openRoleModal() {
  closeLimitModal();
  if (!currentUser) { openAuthModal('login'); return; }
  document.getElementById('role-code-input').value = '';
  document.getElementById('role-modal-msg').innerText = '';
  document.getElementById('role-modal').classList.add('open');
}

function requireLoginOnly() {
  if (!currentUser) {
    openAuthModal('register');
    setStatus(currentLang === 'en' ? 'PLEASE SIGN IN FIRST' : 'BITTE ZUERST ANMELDEN');
    return false;
  }
  return true;
}

async function submitAuth() {
  const rawUser = document.getElementById('auth-username').value.trim();
  const pass = document.getElementById('auth-password').value;
  const errEl = document.getElementById('auth-error');
  const submitBtn = document.getElementById('btn-auth-submit');

  errEl.style.color = '';
  if (!isValidUsername(rawUser)) {
    errEl.innerText = t('err_username');
    return;
  }
  if (pass.length < 6) {
    errEl.innerText = t('err_password');
    return;
  }
  if (authMode === 'register' && !document.getElementById('auth-rules-check')?.checked) {
    errEl.innerText = t('err_rules');
    return;
  }
  if (authMode === 'reset') {
    const code = (document.getElementById('auth-reset-code')?.value || '').trim().toUpperCase();
    const pass2 = document.getElementById('auth-password-confirm')?.value || '';
    if (!code) {
      errEl.innerText = t('err_reset_code_empty');
      return;
    }
    if (pass !== pass2) {
      errEl.innerText = t('err_pass_mismatch');
      return;
    }
  }

  submitBtn.disabled = true;
  submitBtn.innerText = t('auth_connecting');
  errEl.innerText = '';

  try {
    const username = rawUser.toLowerCase();

    if (authMode === 'reset') {
      const code = (document.getElementById('auth-reset-code')?.value || '').trim().toUpperCase();
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/complete_password_reset`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          p_username: username,
          p_code: code,
          p_new_password: pass
        })
      });
      if (!res.ok) throw new Error(await parseErrorMessage(res));

      const codeEl = document.getElementById('auth-reset-code');
      const passEl = document.getElementById('auth-password');
      const pass2El = document.getElementById('auth-password-confirm');
      if (codeEl) codeEl.value = '';
      if (passEl) passEl.value = '';
      if (pass2El) pass2El.value = '';

      switchAuthTab('login');
      errEl.style.color = '#6ee7b7';
      errEl.innerText = t('reset_success');
      setStatus(currentLang === 'en' ? 'PASSWORD UPDATED' : 'PASSWORT GEÄNDERT');
    } else if (authMode === 'register') {
      await sbAuthSignUp(username, pass);
      const profile = await sbRpc('touch_login');

      currentUser = profile;
      closeAuthModal();
      updateAccountUI();
      startChatPolling();
      setStatus(`WELCOME ${username.toUpperCase()} (${getRoleDisplayLabel(getEffectiveRole(currentUser))})`);
    } else {
      await sbAuthSignIn(username, pass);
      try {
        currentUser = await sbRpc('touch_login');
      } catch (loginErr) {
        clearAuthSession();
        throw loginErr;
      }
      closeAuthModal();
      updateAccountUI();
      startChatPolling();
      setStatus(`LOGIN: ${username.toUpperCase()}`);
    }
  } catch (e) {
    errEl.style.color = '#fca5a5';
    errEl.innerText = translateServerError(e.message || 'Cloud error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerText = authMode === 'reset' ? t('reset_submit') : t('auth_submit');
  }
}

async function submitRoleCode() {
  const inputEl = document.getElementById('role-code-input');
  const msgEl = document.getElementById('role-modal-msg');
  const btn = document.getElementById('btn-role-submit');
  const entered = inputEl.value.trim().toUpperCase();

  if (!currentUser) { closeRoleModal(); openAuthModal('login'); return; }
  if (!entered) {
    msgEl.style.color = '#fca5a5';
    msgEl.innerText = t('err_invalid_code');
    return;
  }

  btn.disabled = true;
  btn.innerText = t('btn_checking');
  msgEl.innerText = '';

  try {
    const updated = await sbRpc('redeem_tester_code', { p_code: entered });
    currentUser = updated || currentUser;
    closeRoleModal();
    updateAccountUI();
    setStatus(`ROLE "${getRoleDisplayLabel(getEffectiveRole(currentUser))}" ACTIVE!`);
  } catch (e) {
    if (!handleForcedLogoutIfModerated(e.message)) {
      msgEl.style.color = '#fca5a5';
      msgEl.innerText = translateServerError(e.message);
    }
  } finally {
    btn.disabled = false;
    btn.innerText = t('btn_activate');
  }
}

function switchAuthTab(mode) {
  authMode = mode;
  const isReset = mode === 'reset';
  document.getElementById('tab-login').classList.toggle('active', mode === 'login');
  document.getElementById('tab-register').classList.toggle('active', mode === 'register');
  document.getElementById('auth-modal-title').innerText =
    mode === 'login' ? t('auth_title_login') : (isReset ? t('auth_title_reset') : t('auth_title_register'));

  const rulesBox = document.getElementById('register-rules-box');
  if (rulesBox) rulesBox.style.display = mode === 'register' ? 'block' : 'none';
  const rulesCheck = document.getElementById('auth-rules-check');
  if (rulesCheck && mode !== 'register') rulesCheck.checked = false;

  const resetInfo = document.getElementById('reset-info-box');
  const resetCodeField = document.getElementById('reset-code-field');
  const resetPass2Field = document.getElementById('reset-pass2-field');
  const forgotRow = document.getElementById('forgot-pass-row');
  const backBtn = document.getElementById('btn-back-to-login');
  const passLabel = document.getElementById('auth-pass-label');
  const submitBtn = document.getElementById('btn-auth-submit');

  if (resetInfo) resetInfo.style.display = isReset ? 'block' : 'none';
  if (resetCodeField) resetCodeField.style.display = isReset ? 'block' : 'none';
  if (resetPass2Field) resetPass2Field.style.display = isReset ? 'block' : 'none';
  if (forgotRow) forgotRow.style.display = mode === 'login' ? 'block' : 'none';
  if (backBtn) backBtn.style.display = isReset ? 'block' : 'none';
  if (passLabel) passLabel.innerText = isReset ? t('reset_label_pass1') : t('auth_label_pass');
  if (submitBtn) submitBtn.innerText = isReset ? t('reset_submit') : t('auth_submit');

  const errEl = document.getElementById('auth-error');
  if (errEl) {
    errEl.style.color = '';
    errEl.innerText = '';
  }
}

function updateAccountUI() {
  const avatarEl = document.getElementById('ui-avatar');
  const nameEl = document.getElementById('ui-username');
  const roleBadgeEl = document.getElementById('ui-role-badge');
  const timerEl = document.getElementById('ui-reset-timer');
  const badgeEl = document.getElementById('ui-credits-badge');
  const roleCodeBtn = document.getElementById('btn-role-code');
  const loginBtn = document.getElementById('btn-open-login');
  const logoutBtn = document.getElementById('btn-logout');
  const adminPanel = document.getElementById('admin-panel');
  const fbUserHint = document.getElementById('feedback-user-hint');

  if (!avatarEl) {
    const vst3Locked = document.getElementById('vst3-locked-view');
    const vst3Unlocked = document.getElementById('vst3-unlocked-view');
    if (vst3Locked || vst3Unlocked) {
      const role = currentUser ? getEffectiveRole(currentUser) : 'free';
      const isVst3Unlocked = Boolean(currentUser) && ((role === 'entwickler') || Boolean(currentUser.plugin_unlocked));
      if (vst3Locked) vst3Locked.style.display = isVst3Unlocked ? 'none' : 'flex';
      if (vst3Unlocked) vst3Unlocked.style.display = isVst3Unlocked ? 'flex' : 'none';
    }
    return;
  }

  if (!currentUser) {
    avatarEl.innerText = '?';
    nameEl.innerText = t('guest_name');
    roleBadgeEl.innerText = t('guest_role');
    roleBadgeEl.className = 'role-tag role-free';
    timerEl.innerText = t('guest_timer');
    badgeEl.innerText = t('badge_login_needed');
    badgeEl.className = 'credit-badge empty';
    if (roleCodeBtn) roleCodeBtn.style.display = 'none';
    loginBtn.style.display = 'inline-block';
    logoutBtn.style.display = 'none';
    adminPanel.style.display = 'none';
    const presetForm = document.getElementById('creator-preset-composer');
    if (presetForm) presetForm.style.display = 'none';
    const vst3Locked = document.getElementById('vst3-locked-view');
    const vst3Unlocked = document.getElementById('vst3-unlocked-view');
    if (vst3Locked) vst3Locked.style.display = 'flex';
    if (vst3Unlocked) vst3Unlocked.style.display = 'none';
    updateDevDownloadCounterVisibility();
    if (fbUserHint) fbUserHint.innerText = t('fb_hint_guest');
    return;
  }

  const role = getEffectiveRole(currentUser);
  const roleLabel = getRoleDisplayLabel(role);
  avatarEl.innerText = (currentUser.username || '?').charAt(0).toUpperCase();
  nameEl.innerText = currentUser.username || 'User';
  roleBadgeEl.innerText = roleLabel;
  roleBadgeEl.className = `role-tag role-${role}`;

  const isTesterOrHigher = (role === 'tester' || role === 'creator' || role === 'entwickler');
  if (roleCodeBtn) roleCodeBtn.style.display = isTesterOrHigher ? 'none' : 'inline-block';
  const isVst3Unlocked = (role === 'entwickler') || Boolean(currentUser.plugin_unlocked);
  const vst3Locked = document.getElementById('vst3-locked-view');
  const vst3Unlocked = document.getElementById('vst3-unlocked-view');
  if (vst3Locked) vst3Locked.style.display = isVst3Unlocked ? 'none' : 'flex';
  if (vst3Unlocked) vst3Unlocked.style.display = isVst3Unlocked ? 'flex' : 'none';
  loginBtn.style.display = 'none';
  logoutBtn.style.display = 'inline-block';
  if (fbUserHint) fbUserHint.innerText = t('fb_hint_user', { user: currentUser.username, role: roleLabel });

  if (canViewAdminPanel(currentUser)) {
    if (adminPanel.style.display === 'none') {
      adminPanel.style.display = 'block';
      loadAdminData();
    }
  } else {
    adminPanel.style.display = 'none';
  }
  updateDevDownloadCounterVisibility();
  const presetForm = document.getElementById('creator-preset-composer');
  if (presetForm) presetForm.style.display = canPublishPresets(currentUser) ? 'flex' : 'none';
  updateChatMuteNotice();

  if (hasUnlimitedExports(currentUser)) {
    badgeEl.innerText = `∞ ${roleLabel}`;
    badgeEl.className = `credit-badge unlimited role-credit-${role}`;
    timerEl.innerText = t('unlimited_timer', { role: roleLabel });
    return;
  }

  const now = Date.now();
  const winStart = Number(currentUser.window_start || now);
  const expired = now - winStart >= RESET_WINDOW_MS;
  const used = expired ? 0 : Number(currentUser.credits_used || 0);
  const remaining = Math.max(0, FREE_CREDITS_MAX - used);
  const msLeft = (winStart + RESET_WINDOW_MS) - now;
  const timeStr = formatTimeLeft(msLeft);

  badgeEl.innerText = `${remaining} / ${FREE_CREDITS_MAX} FREE`;
  badgeEl.className = remaining === 0 ? 'credit-badge empty' : 'credit-badge';
  timerEl.innerText = remaining < FREE_CREDITS_MAX
    ? t('reset_timer', { time: timeStr })
    : t('full_quota_timer');

  const modalCd = document.getElementById('modal-countdown');
  if (modalCd) modalCd.innerText = timeStr;
}

setInterval(updateAccountUI, 1000);

/* =========================================================================
   6. STUDIO LIVE-CHAT & ENTWICKLER-MODERATION
   ========================================================================= */
function updateChatUnreadDot() {
  const dot = document.getElementById('chat-unread-dot');
  const btn = document.getElementById('chat-dock-btn');
  if (dot) dot.hidden = !hasUnreadChat;
  if (btn) btn.classList.toggle('has-unread', hasUnreadChat);
}

function toggleChatDrawer(forceState = null) {
  const drawer = document.getElementById('chat-drawer');
  if (!drawer) return;
  const shouldOpen = forceState === null ? !drawer.classList.contains('open') : Boolean(forceState);
  drawer.classList.toggle('open', shouldOpen);
  document.body.classList.toggle('chat-open', shouldOpen);

  if (shouldOpen) {
    hasUnreadChat = false;
    updateChatUnreadDot();
  }

  if (shouldOpen && currentUser) {
    loadChatMessages(true);
    setTimeout(() => {
      const inputEl = document.getElementById('chat-input');
      if (inputEl && !inputEl.disabled) inputEl.focus();
    }, 220);
  }
}

document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape') {
    const drawer = document.getElementById('chat-drawer');
    if (drawer && drawer.classList.contains('open')) {
      toggleChatDrawer(false);
    }
  }
});

function stopChatPolling() {
  if (chatPollTimer) {
    clearInterval(chatPollTimer);
    chatPollTimer = null;
  }
}

function startChatPolling() {
  stopChatPolling();
  chatPollTicks = 0;
  renderChatUI();
  loadChatMessages(true);
  chatPollTimer = setInterval(() => {
    if (!currentUser || document.visibilityState !== 'visible') return;
    chatPollTicks += 1;
    loadChatMessages(false);
    // Alle ~15s serverseitig prüfen, ob User gekickt/gebannt/gemutet/befördert wurde
    if (chatPollTicks % 3 === 0) {
      sbRpc('touch_login')
        .then(profile => {
          if (profile) {
            currentUser = profile;
            updateAccountUI();
          }
        })
        .catch(err => handleForcedLogoutIfModerated(err.message));
    }
  }, 5000);
}

function updateChatMuteNotice() {
  const noticeEl = document.getElementById('chat-mute-notice');
  const inputEl = document.getElementById('chat-input');
  const sendBtn = document.getElementById('btn-chat-send');
  if (!noticeEl || !inputEl || !sendBtn || !currentUser) return;

  if (currentUser.is_muted_perm) {
    noticeEl.style.display = 'block';
    noticeEl.textContent = t('chat_muted_perm');
    inputEl.disabled = true;
    sendBtn.disabled = true;
    return;
  }

  const mutedUntilMs = currentUser.muted_until ? new Date(currentUser.muted_until).getTime() : 0;
  if (mutedUntilMs > Date.now()) {
    noticeEl.style.display = 'block';
    noticeEl.textContent = t('chat_muted_temp', { time: formatTimeLeft(mutedUntilMs - Date.now()) });
    inputEl.disabled = true;
    sendBtn.disabled = true;
    return;
  }

  noticeEl.style.display = 'none';
  inputEl.disabled = false;
  sendBtn.disabled = false;
}

async function loadChatMessages(scrollToEnd = false) {
  if (!currentUser) {
    lastKnownChatMsgId = null;
    hasUnreadChat = false;
    updateChatUnreadDot();
    renderChatUI();
    return;
  }
  const token = await getValidAccessToken();
  if (!token) return;

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/studio_chat?select=id,username,role,message,created_at&order=created_at.desc&limit=45`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${token}`
      }
    });
    if (!res.ok) return;
    const rows = await res.json();
    const listEl = document.getElementById('chat-messages');
    const wasNearBottom = listEl ? (listEl.scrollHeight - listEl.scrollTop - listEl.clientHeight < 60) : true;
    chatMessages = Array.isArray(rows) ? rows.reverse() : [];

    const latestMsg = chatMessages.length ? chatMessages[chatMessages.length - 1] : null;
    const latestId = latestMsg && latestMsg.id !== undefined ? String(latestMsg.id) : null;
    if (latestId) {
      const drawer = document.getElementById('chat-drawer');
      const isDrawerOpen = Boolean(drawer && drawer.classList.contains('open'));
      if (lastKnownChatMsgId === null) {
        lastKnownChatMsgId = latestId;
      } else if (latestId !== lastKnownChatMsgId) {
        lastKnownChatMsgId = latestId;
        if (!isDrawerOpen && latestMsg.username !== currentUser.username) {
          hasUnreadChat = true;
          updateChatUnreadDot();
        }
      }
    }

    renderChatUI();
    if (listEl && (scrollToEnd || wasNearBottom)) {
      listEl.scrollTop = listEl.scrollHeight;
    }
  } catch (e) {}
}

function renderChatUI() {
  const lockedEl = document.getElementById('chat-locked-view');
  const activeEl = document.getElementById('chat-logged-in-view');
  const listEl = document.getElementById('chat-messages');
  if (!lockedEl || !activeEl || !listEl) return;

  if (!currentUser) {
    lockedEl.style.display = 'flex';
    activeEl.style.display = 'none';
    return;
  }

  lockedEl.style.display = 'none';
  activeEl.style.display = 'flex';
  updateChatMuteNotice();

  listEl.innerHTML = '';
  if (!chatMessages.length) {
    const empty = document.createElement('div');
    empty.className = 'chat-empty';
    empty.textContent = t('chat_empty');
    listEl.appendChild(empty);
    return;
  }

  const isDev = canEditUserRoles(currentUser);

  chatMessages.forEach(m => {
    const role = (m.role === 'entwickler' || m.role === 'creator' || m.role === 'tester') ? m.role : 'free';
    const item = document.createElement('div');
    item.className = 'chat-msg';

    const meta = document.createElement('div');
    meta.className = 'chat-msg-meta';

    const left = document.createElement('div');
    left.className = 'chat-msg-author';

    const roleTag = document.createElement('span');
    roleTag.className = `role-tag role-${role}`;
    roleTag.textContent = getRoleDisplayLabel(role);

    const nameSpan = document.createElement('strong');
    nameSpan.className = 'chat-username';
    nameSpan.textContent = m.username || 'User';

    const timeSpan = document.createElement('span');
    timeSpan.className = 'chat-time';
    timeSpan.textContent = m.created_at
      ? new Date(m.created_at).toLocaleTimeString(currentLang === 'en' ? 'en-GB' : 'de-DE', { hour: '2-digit', minute: '2-digit' })
      : '';

    left.append(roleTag, nameSpan, timeSpan);
    meta.appendChild(left);

    if (isDev) {
      const modBar = document.createElement('div');
      modBar.className = 'chat-mod-bar';

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'chat-mod-btn';
      delBtn.title = t('chat_mod_del');
      delBtn.textContent = '×';
      delBtn.addEventListener('click', () => deleteChatMessage(m.id));
      modBar.appendChild(delBtn);

      if (role !== 'entwickler') {
        const muteBtn = document.createElement('button');
        muteBtn.type = 'button';
        muteBtn.className = 'chat-mod-btn';
        muteBtn.title = t('chat_mod_mute');
        muteBtn.textContent = '🔇';
        muteBtn.addEventListener('click', () => moderateUserFromUI(m.username, 'mute_10m'));

        const kickBtn = document.createElement('button');
        kickBtn.type = 'button';
        kickBtn.className = 'chat-mod-btn warn';
        kickBtn.title = t('chat_mod_kick');
        kickBtn.textContent = '👢';
        kickBtn.addEventListener('click', () => moderateUserFromUI(m.username, 'kick'));

        const banBtn = document.createElement('button');
        banBtn.type = 'button';
        banBtn.className = 'chat-mod-btn danger';
        banBtn.title = t('chat_mod_ban');
        banBtn.textContent = '⛔';
        banBtn.addEventListener('click', () => moderateUserFromUI(m.username, 'ban'));

        modBar.append(muteBtn, kickBtn, banBtn);
      }

      meta.appendChild(modBar);
    }

    const body = document.createElement('div');
    body.className = 'chat-msg-text';
    body.textContent = m.message || '';

    item.append(meta, body);
    listEl.appendChild(item);
  });
}

async function sendChatMessage() {
  if (!requireLoginOnly()) return;
  const inputEl = document.getElementById('chat-input');
  const statusEl = document.getElementById('chat-status');
  const sendBtn = document.getElementById('btn-chat-send');
  if (!inputEl) return;

  const text = inputEl.value.trim();
  if (!text) return;

  sendBtn.disabled = true;
  if (statusEl) statusEl.textContent = '';

  try {
    await sbRpc('send_chat_message', { p_message: text });
    inputEl.value = '';
    await loadChatMessages(true);
  } catch (e) {
    if (!handleForcedLogoutIfModerated(e.message)) {
      if (statusEl) {
        statusEl.style.color = '#fca5a5';
        statusEl.textContent = translateServerError(e.message);
      }
    }
  } finally {
    sendBtn.disabled = false;
    updateChatMuteNotice();
  }
}

async function deleteChatMessage(messageId) {
  if (!canEditUserRoles(currentUser)) return;
  if (!confirm(t('chat_confirm_del'))) return;
  try {
    await sbRpc('delete_chat_message', { p_message_id: messageId });
    await loadChatMessages(false);
  } catch (e) {
    alert(translateServerError(e.message));
  }
}

async function moderateUserFromUI(targetUsername, action) {
  if (!canEditUserRoles(currentUser) || !action) return;
  if (action === 'ban' && !confirm(t('chat_confirm_ban', { user: targetUsername }))) return;
  if (action === 'kick' && !confirm(t('chat_confirm_kick', { user: targetUsername }))) return;

  try {
    await sbRpc('moderate_user', {
      p_target_username: targetUsername,
      p_action: action
    });
    setStatus(`MOD ${action.toUpperCase()} -> ${String(targetUsername).toUpperCase()}`);
    await loadAdminData();
    await loadChatMessages(false);
  } catch (e) {
    alert(translateServerError(e.message));
  }
}

/* =========================================================================
   6B. CREATOR PRESET-WALL
   ========================================================================= */
async function loadCreatorPresets() {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/studio_presets?select=id,user_id,username,role,title,module,params,created_at&order=created_at.desc&limit=24`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
      }
    });
    if (!res.ok) return;
    const rows = await res.json();
    creatorPresets = Array.isArray(rows) ? rows : [];
    renderCreatorPresetsUI();
  } catch (e) {}
}

function renderCreatorPresetsUI() {
  const listEl = document.getElementById('creator-presets-list');
  if (!listEl) return;
  listEl.innerHTML = '';

  if (!creatorPresets.length) {
    const empty = document.createElement('div');
    empty.className = 'chat-empty';
    empty.style.gridColumn = '1 / -1';
    empty.style.padding = '12px 0';
    empty.textContent = t('preset_empty');
    listEl.appendChild(empty);
    return;
  }

  const isDev = Boolean(currentUser && canEditUserRoles(currentUser));
  const myId = currentUser ? currentUser.id : null;

  creatorPresets.forEach(p => {
    const card = document.createElement('div');
    card.className = 'sample-item preset-card';

    const top = document.createElement('div');
    top.className = 'sample-top';

    const title = document.createElement('span');
    title.className = 'sample-title';
    title.textContent = p.title || 'Preset';

    const modChip = document.createElement('span');
    modChip.className = p.module === 'uptempo' ? 'chip orange' : 'chip';
    modChip.textContent = String(p.module || 'kick').toUpperCase();

    top.append(title, modChip);

    const byLine = document.createElement('div');
    byLine.className = 'preset-author-row';
    const r = (p.role === 'entwickler' || p.role === 'creator') ? p.role : 'creator';
    const roleTag = document.createElement('span');
    roleTag.className = `role-tag role-${r}`;
    roleTag.textContent = getRoleDisplayLabel(r);

    const author = document.createElement('span');
    author.className = 'timer-text';
    author.textContent = p.username || 'Creator';
    byLine.append(roleTag, author);

    const actions = document.createElement('div');
    actions.className = 'actions';

    const loadBtn = document.createElement('button');
    loadBtn.type = 'button';
    loadBtn.className = p.module === 'uptempo' ? 'btn btn-orange' : 'btn btn-cyan';
    loadBtn.textContent = t('preset_btn_load');
    loadBtn.addEventListener('click', () => {
      if (typeof applyModulePreset === 'function') {
        applyModulePreset(p.module, p.params);
      }
    });
    actions.appendChild(loadBtn);

    if (isDev || (myId && p.user_id === myId)) {
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-ghost';
      delBtn.style.flex = '0 0 auto';
      delBtn.textContent = '×';
      delBtn.addEventListener('click', () => deleteCreatorPreset(p.id));
      actions.appendChild(delBtn);
    }

    card.append(top, byLine, actions);
    listEl.appendChild(card);
  });
}

async function publishCreatorPreset() {
  if (!canPublishPresets(currentUser)) return;
  const titleEl = document.getElementById('preset-title-input');
  const modEl = document.getElementById('preset-module-select');
  const statusEl = document.getElementById('preset-publish-status');
  const btn = document.getElementById('btn-publish-preset');
  if (!titleEl || !modEl) return;

  const title = titleEl.value.trim();
  const mod = modEl.value || 'kick';
  if (title.length < 2) {
    if (statusEl) {
      statusEl.style.color = '#fca5a5';
      statusEl.textContent = t('err_preset_title');
    }
    return;
  }

  const params = typeof captureModulePreset === 'function' ? captureModulePreset(mod) : {};
  if (btn) btn.disabled = true;
  if (statusEl) statusEl.textContent = '';

  try {
    await sbRpc('publish_creator_preset', {
      p_title: title,
      p_module: mod,
      p_params: params
    });
    titleEl.value = '';
    if (statusEl) {
      statusEl.style.color = '#6ee7b7';
      statusEl.textContent = t('preset_saved');
    }
    await loadCreatorPresets();
  } catch (e) {
    if (statusEl) {
      statusEl.style.color = '#fca5a5';
      statusEl.textContent = translateServerError(e.message);
    }
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function deleteCreatorPreset(presetId) {
  if (!confirm(t('preset_confirm_del'))) return;
  try {
    await sbRpc('delete_creator_preset', { p_preset_id: presetId });
    await loadCreatorPresets();
  } catch (e) {
    alert(translateServerError(e.message));
  }
}

/* =========================================================================
   7. FEEDBACK & ADMIN-PANEL
   ========================================================================= */
async function assignUserRole(targetUsername, newRole) {
  if (!canEditUserRoles(currentUser)) return;
  if (!newRole) return;

  try {
    const updated = await sbRpc('set_user_role', {
      p_target_username: targetUsername,
      p_new_role: newRole
    });
    if (currentUser && currentUser.username === targetUsername && updated) {
      currentUser = updated;
      updateAccountUI();
    }
    setStatus(`ROLE ${String(targetUsername).toUpperCase()} -> ${newRole.toUpperCase()}`);
    await loadAdminData();
    await loadChatMessages(false);
  } catch (e) {
    alert(translateServerError(e.message));
  }
}

async function savePluginUpdateInfo() {
  if (!canEditUserRoles(currentUser)) return;
  const verEl = document.getElementById('admin-vst3-version');
  const urlEl = document.getElementById('admin-vst3-url');
  const ver = (verEl ? verEl.value : '0.1').trim() || '0.1';
  let dlUrl = (urlEl ? urlEl.value : '').trim();
  if (!dlUrl && window.location && /^https?:\/\//i.test(window.location.href)) {
    dlUrl = window.location.origin + window.location.pathname;
  }
  try {
    const res = await sbRpc('set_plugin_update_info', {
      p_latest_version: ver,
      p_download_url: dlUrl
    });
    if (verEl && res?.latest_version) verEl.value = res.latest_version;
    if (urlEl && res?.download_url) urlEl.value = res.download_url;
    setStatus(`VST3 UPDATE INFO -> v${ver}`);
  } catch (e) {
    alert(translateServerError(e.message));
  }
}

async function toggleUserPluginAccess(targetUsername, nextUnlocked) {
  if (!canEditUserRoles(currentUser)) return;
  try {
    const updated = await sbRpc('set_user_plugin_access', {
      p_target_username: targetUsername,
      p_unlocked: Boolean(nextUnlocked)
    });
    if (currentUser && currentUser.username === targetUsername && updated) {
      currentUser = updated;
      updateAccountUI();
    }
    setStatus(`VST3 ${String(targetUsername).toUpperCase()} -> ${nextUnlocked ? 'FREIGESCHALTET' : 'GESPERRT'}`);
    await loadAdminData();
  } catch (e) {
    alert(translateServerError(e.message));
  }
}

async function createPasswordResetForUser(targetUsername) {
  if (!canEditUserRoles(currentUser)) return;
  if (!confirm(`Passwort-Reset für "${targetUsername}" freischalten?\n\nEs wird ein 30 Min. gültiger Einmal-Code erzeugt.`)) return;
  try {
    const res = await sbRpc('admin_create_password_reset', {
      p_target_username: targetUsername
    });
    const code = res && res.reset_code ? res.reset_code : '';
    if (!code) throw new Error('Kein Reset-Code erhalten.');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setStatus(`PW-RESET FREI: ${String(targetUsername).toUpperCase()}`);
    alert(
      `✅ Passwort-Reset für "${targetUsername}" freigeschaltet!\n\n` +
      `Einmal-Code (30 Min. gültig):\n${code}\n\n` +
      `Der Code wurde in deine Zwischenablage kopiert — schick ihn dem Nutzer auf Discord, damit er sich unter "Passwort vergessen?" ein neues Passwort setzen kann.`
    );
  } catch (e) {
    alert(translateServerError(e.message));
  }
}

function getUserModStatusLabel(u) {
  if (u.is_banned) return { text: t('admin_status_banned'), cls: 'mod-tag danger' };
  const kickedMs = u.kicked_until ? new Date(u.kicked_until).getTime() : 0;
  if (kickedMs > Date.now()) return { text: t('admin_status_kicked'), cls: 'mod-tag warn' };
  const mutedMs = u.muted_until ? new Date(u.muted_until).getTime() : 0;
  if (u.is_muted_perm || mutedMs > Date.now()) return { text: t('admin_status_muted'), cls: 'mod-tag warn' };
  return { text: t('admin_status_active'), cls: 'mod-tag ok' };
}

let adminUsersCache = [];

function renderAdminUsersTable() {
  const tbodyUsers = document.getElementById('admin-users-tbody');
  if (!tbodyUsers) return;

  const allowRoleEdit = canEditUserRoles(currentUser);
  const query = (document.getElementById('admin-user-search')?.value || '').trim().toLowerCase();
  const roleFilter = document.getElementById('admin-role-filter')?.value || 'all';
  const countEl = document.getElementById('admin-search-count');

  const filtered = adminUsersCache.filter(u => {
    const uname = String(u.username || '').toLowerCase();
    if (query && !uname.includes(query)) return false;

    const r = getEffectiveRole(u);
    if (roleFilter === 'vst3') return Boolean(u.plugin_unlocked) || r === 'entwickler';
    if (roleFilter === 'moderated') {
      const kickedMs = u.kicked_until ? new Date(u.kicked_until).getTime() : 0;
      const mutedMs = u.muted_until ? new Date(u.muted_until).getTime() : 0;
      return Boolean(u.is_banned || u.is_muted_perm || kickedMs > Date.now() || mutedMs > Date.now());
    }
    if (roleFilter !== 'all' && r !== roleFilter) return false;
    return true;
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} / ${adminUsersCache.length}`;
  }

  tbodyUsers.innerHTML = filtered.length
    ? ''
    : `<tr><td colspan="6" style="color: var(--text-dim);">${query || roleFilter !== 'all' ? 'Keine passenden Nutzer gefunden.' : '-'}</td></tr>`;

  filtered.forEach(u => {
    const r = getEffectiveRole(u);
    const tr = document.createElement('tr');
    const dateStr = u.last_login
      ? new Date(u.last_login).toLocaleString(currentLang === 'en' ? 'en-GB' : 'de-DE')
      : '-';

    const tdUser = document.createElement('td');
    const strongUser = document.createElement('strong');
    strongUser.textContent = u.username || '-';
    tdUser.appendChild(strongUser);

    const modState = getUserModStatusLabel(u);
    const stateBadge = document.createElement('span');
    stateBadge.className = modState.cls;
    stateBadge.textContent = modState.text;
    tdUser.appendChild(document.createTextNode(' '));
    tdUser.appendChild(stateBadge);

    const tdRole = document.createElement('td');
    const roleSpan = document.createElement('span');
    roleSpan.className = `role-tag role-${r}`;
    roleSpan.textContent = getRoleDisplayLabel(r);
    tdRole.appendChild(roleSpan);

    const tdControl = document.createElement('td');
    if (allowRoleEdit) {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'display:flex; gap:6px; align-items:center;';

      const select = document.createElement('select');
      select.className = 'role-select';
      ['free', 'tester', 'creator', 'entwickler'].forEach(optVal => {
        const opt = document.createElement('option');
        opt.value = optVal;
        opt.textContent = optVal;
        if (r === optVal) opt.selected = true;
        select.appendChild(opt);
      });

      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'btn btn-cyan';
      saveBtn.style.cssText = 'padding:4px 9px; font-size:0.74rem; flex:0 0 auto;';
      saveBtn.textContent = t('admin_save');
      saveBtn.addEventListener('click', () => assignUserRole(u.username, select.value));

      wrap.append(select, saveBtn);

      if (r !== 'entwickler') {
        const isUnlocked = Boolean(u.plugin_unlocked);
        const vstBtn = document.createElement('button');
        vstBtn.type = 'button';
        vstBtn.className = isUnlocked ? 'btn btn-cyan' : 'btn btn-ghost';
        vstBtn.style.cssText = 'padding:4px 9px; font-size:0.74rem; flex:0 0 auto;';
        vstBtn.textContent = isUnlocked ? 'VST3: FREI' : 'VST3: SPERRE';
        vstBtn.title = isUnlocked ? 'VST3-Plugin für diesen User sperren' : 'VST3-Plugin für diesen User freischalten';
        vstBtn.addEventListener('click', () => toggleUserPluginAccess(u.username, !isUnlocked));
        wrap.appendChild(vstBtn);

        const pwBtn = document.createElement('button');
        pwBtn.type = 'button';
        pwBtn.className = 'btn btn-purple';
        pwBtn.style.cssText = 'padding:4px 9px; font-size:0.74rem; flex:0 0 auto;';
        pwBtn.textContent = '🔑 PW-Reset';
        pwBtn.title = 'Passwort-Reset für diesen Nutzer freischalten (Einmal-Code erzeugen)';
        pwBtn.addEventListener('click', () => createPasswordResetForUser(u.username));
        wrap.appendChild(pwBtn);
      }

      tdControl.appendChild(wrap);
    } else {
      tdControl.textContent = '-';
    }

    const tdMod = document.createElement('td');
    if (allowRoleEdit && r !== 'entwickler') {
      const modWrap = document.createElement('div');
      modWrap.style.cssText = 'display:flex; gap:6px; align-items:center;';

      const modSel = document.createElement('select');
      modSel.className = 'role-select';
      const actions = [
        ['', t('mod_opt_none')],
        ['mute_10m', t('mod_opt_m10')],
        ['mute_60m', t('mod_opt_m60')],
        ['mute_perm', t('mod_opt_mperm')],
        ['unmute', t('mod_opt_unmute')],
        ['kick', t('mod_opt_kick')],
        ['ban', t('mod_opt_ban')],
        ['unban', t('mod_opt_unban')]
      ];
      actions.forEach(([val, label]) => {
        const opt = document.createElement('option');
        opt.value = val;
        opt.textContent = label;
        modSel.appendChild(opt);
      });

      const modBtn = document.createElement('button');
      modBtn.type = 'button';
      modBtn.className = 'btn btn-orange';
      modBtn.style.cssText = 'padding:4px 8px; font-size:0.74rem; flex:0 0 auto;';
      modBtn.textContent = t('admin_apply');
      modBtn.addEventListener('click', () => {
        if (modSel.value) moderateUserFromUI(u.username, modSel.value);
      });

      modWrap.append(modSel, modBtn);
      tdMod.appendChild(modWrap);
    } else {
      const span = document.createElement('span');
      span.style.color = 'var(--text-dim)';
      span.textContent = r === 'entwickler' ? 'Geschützt' : '-';
      tdMod.appendChild(span);
    }

    const tdCredits = document.createElement('td');
    tdCredits.textContent = r !== 'free' ? '∞' : `${Number(u.credits_used) || 0} / ${FREE_CREDITS_MAX}`;

    const tdDate = document.createElement('td');
    tdDate.textContent = dateStr;

    tr.append(tdUser, tdRole, tdControl, tdMod, tdCredits, tdDate);
    tbodyUsers.appendChild(tr);
  });
}

async function loadAdminData() {
  if (!canViewAdminPanel(currentUser)) return;
  const tbodyUsers = document.getElementById('admin-users-tbody');
  const tbodyFb = document.getElementById('admin-feedback-tbody');
  const allowRoleEdit = canEditUserRoles(currentUser);
  const token = await getValidAccessToken();

  if (!token || !tbodyUsers || !tbodyFb) return;

  try {
    const resU = await fetch(`${SUPABASE_URL}/rest/v1/studio_profiles?select=username,role,credits_used,last_login,muted_until,is_muted_perm,kicked_until,is_banned,plugin_unlocked&order=last_login.desc`, {
      headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}` }
    });
    if (!resU.ok) throw new Error(`HTTP ${resU.status}`);
    const users = await resU.json();

    try {
      const updInfo = await sbRpc('get_plugin_update_info');
      const verEl = document.getElementById('admin-vst3-version');
      const urlEl = document.getElementById('admin-vst3-url');
      if (verEl && updInfo?.latest_version) verEl.value = updInfo.latest_version;
      if (urlEl) {
        const storedUrl = updInfo?.download_url || '';
        const livePage = (window.location && /^https?:\/\//i.test(window.location.href))
          ? (window.location.origin + window.location.pathname)
          : '';
        urlEl.value = (storedUrl.includes('discord.gg') && livePage) ? livePage : (storedUrl || livePage);
      }
    } catch (e) {}

    const totalEl = document.getElementById('admin-stat-total');
    const dayEl = document.getElementById('admin-stat-24h');
    const teamEl = document.getElementById('admin-stat-team');
    if (totalEl) totalEl.textContent = String(users.length);
    if (dayEl) {
      const cutoff = Date.now() - 24 * 60 * 60 * 1000;
      const last24h = users.filter(u => u.last_login && new Date(u.last_login).getTime() >= cutoff).length;
      dayEl.textContent = String(last24h);
    }
    if (teamEl) {
      const tCount = users.filter(u => getEffectiveRole(u) === 'tester').length;
      const cCount = users.filter(u => getEffectiveRole(u) === 'creator').length;
      const dCount = users.filter(u => getEffectiveRole(u) === 'entwickler').length;
      teamEl.textContent = `${tCount} / ${cCount} / ${dCount}`;
    }

    adminUsersCache = Array.isArray(users) ? users : [];
    renderAdminUsersTable();
  } catch (e) {
    tbodyUsers.innerHTML = '<tr><td colspan="6">Offline / Cloud error.</td></tr>';
  }

  try {
    const resF = await fetch(`${SUPABASE_URL}/rest/v1/studio_feedback?select=*&order=created_at.desc&limit=30`, {
      headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}` }
    });
    if (!resF.ok) throw new Error(`HTTP ${resF.status}`);
    const fbs = await resF.json();
    tbodyFb.innerHTML = fbs.length ? '' : '<tr><td colspan="5">-</td></tr>';
    fbs.forEach(f => {
      const tr = document.createElement('tr');
      const dateStr = f.created_at
        ? new Date(f.created_at).toLocaleString(currentLang === 'en' ? 'en-GB' : 'de-DE')
        : '-';
      const starsCount = Math.max(1, Math.min(5, Number(f.rating) || 5));

      const tdUser = document.createElement('td');
      const st = document.createElement('strong');
      st.textContent = f.username || 'Gast';
      tdUser.appendChild(st);

      const tdRate = document.createElement('td');
      tdRate.textContent = '★'.repeat(starsCount);

      const tdVer = document.createElement('td');
      tdVer.textContent = f.app_version || '-';

      const tdMsg = document.createElement('td');
      tdMsg.textContent = f.message || '';

      const tdDate = document.createElement('td');
      tdDate.textContent = dateStr;

      tr.append(tdUser, tdRate, tdVer, tdMsg, tdDate);
      tbodyFb.appendChild(tr);
    });
  } catch (e) {
    tbodyFb.innerHTML = '<tr><td colspan="5">Error loading feedback.</td></tr>';
  }
}

function selectRating(stars) {
  selectedRating = stars;
  document.querySelectorAll('#rating-buttons .rate-btn').forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.rate) === stars);
  });
}

async function submitFeedback() {
  const msgEl = document.getElementById('feedback-message');
  const statusEl = document.getElementById('feedback-status');
  const btn = document.getElementById('btn-send-feedback');
  const text = msgEl.value.trim();

  if (text.length < 3) {
    statusEl.style.color = '#fca5a5';
    statusEl.innerText = t('fb_min_chars');
    return;
  }

  btn.disabled = true;
  btn.innerText = t('fb_sending');
  statusEl.innerText = '';

  const payload = {
    username: currentUser ? currentUser.username : 'Gast',
    rating: selectedRating,
    message: text,
    app_version: 'V ' + APP_VERSION,
    created_at: new Date().toISOString()
  };

  try {
    const token = await getValidAccessToken();
    const res = await fetch(`${SUPABASE_URL}/rest/v1/studio_feedback`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${token || SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(await parseErrorMessage(res));

    msgEl.value = '';
    statusEl.style.color = '#6ee7b7';
    statusEl.innerText = t('fb_thanks');
    if (canViewAdminPanel(currentUser)) loadAdminData();
  } catch (e) {
    statusEl.style.color = '#fca5a5';
    statusEl.innerText = translateServerError(e.message);
  } finally {
    btn.disabled = false;
    btn.innerText = t('fb_send');
  }
}


// =========================================================================
// SVENTEKK WINTER / WEIHNACHTS-SCHNEEFALL (leichtgewichtig, 0 Audio-Lag)
// =========================================================================
(function initSventekkChristmasSnow() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__sventekkXmasInit) return;
  window.__sventekkXmasInit = true;

  const STORAGE_KEY = 'sventekk_xmas_off';
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function applyState(off) {
    document.body.classList.toggle('xmas-off', off);
    const btn = document.getElementById('xmas-toggle-btn');
    if (btn) btn.textContent = off ? '❄️ Schnee AUS' : '❄️ Winter AN';
  }

  function start() {
    if (!document.body) return;

    const savedOff = localStorage.getItem(STORAGE_KEY) === '1';
    const btn = document.createElement('button');
    btn.id = 'xmas-toggle-btn';
    btn.type = 'button';
    btn.className = 'xmas-toggle-btn';
    btn.title = 'Weihnachts-Schnee ein/ausschalten';
    btn.addEventListener('click', () => {
      const nextOff = !document.body.classList.contains('xmas-off');
      localStorage.setItem(STORAGE_KEY, nextOff ? '1' : '0');
      applyState(nextOff);
    });
    document.body.appendChild(btn);
    applyState(savedOff);

    if (reducedMotion) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'xmas-snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0;
    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = Math.min(78, Math.max(40, Math.floor(window.innerWidth / 20)));
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 2.6,
      vy: 0.45 + Math.random() * 1.15,
      vx: -0.25 + Math.random() * 0.5,
      pushX: 0,
      pushY: 0,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.38 + Math.random() * 0.55
    }));

    // Weggewischte Schnee-Partikel von den Modul-Raendern
    const puffs = [];

    // Interaktive Schneehauben direkt als eigenes Canvas IN jedem Modul (100% scroll-synchron!)
    const BIN_W = 14;
    const ledges = new Map(); // el -> { canvas, ctx, bins, maxBins, dirty }

    function drawLedge(data) {
      const { canvas, ctx: lctx, bins } = data;
      const cw = canvas.width;
      const ch = canvas.height;
      const n = bins.length;
      if (cw <= 0 || n < 2) return;

      lctx.clearRect(0, 0, cw, ch);
      const baseY = ch - 3;
      const stepX = cw / Math.max(1, n - 1);

      lctx.beginPath();
      lctx.moveTo(0, baseY + 2);
      for (let i = 0; i < n; i++) {
        const x = i * stepX;
        const y = baseY - bins[i];
        if (i === 0) {
          lctx.lineTo(x, y);
        } else {
          const prevX = (i - 1) * stepX;
          const prevY = baseY - bins[i - 1];
          lctx.quadraticCurveTo(prevX, prevY, (prevX + x) * 0.5, (prevY + y) * 0.5);
        }
      }
      lctx.lineTo(cw, baseY + 2);
      lctx.closePath();

      const grad = lctx.createLinearGradient(0, 0, 0, ch);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      grad.addColorStop(0.68, 'rgba(220, 243, 255, 0.88)');
      grad.addColorStop(1, 'rgba(160, 218, 255, 0.0)');
      lctx.fillStyle = grad;
      lctx.fill();
      data.dirty = false;
    }

    function syncLedges() {
      const els = document.querySelectorAll('.mainbar, .synth-card, .panel-box, .subpage-card');
      els.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        const usableW = Math.max(40, Math.round(rect.width - 20));
        const binCount = Math.max(5, Math.floor(usableW / BIN_W));
        let data = ledges.get(el);
        if (!data) {
          const lc = document.createElement('canvas');
          lc.className = 'xmas-ledge-canvas';
          lc.setAttribute('aria-hidden', 'true');
          lc.width = usableW;
          lc.height = 16;
          el.appendChild(lc);
          const lctx = lc.getContext('2d');
          const bins = new Float32Array(binCount);
          const maxBins = new Float32Array(binCount);
          for (let i = 0; i < binCount; i++) {
            const edgeFade = Math.min(1, Math.min(i + 1, binCount - i) / 2.2);
            const wave = 0.65 + 0.35 * Math.sin(i * 0.65 + idx * 1.7);
            maxBins[i] = (6.5 + 4.5 * wave) * edgeFade;
            bins[i] = maxBins[i] * 0.55;
          }
          data = { canvas: lc, ctx: lctx, bins, maxBins, dirty: true };
          ledges.set(el, data);
          if (lctx) drawLedge(data);
        } else if (Math.abs(data.canvas.width - usableW) > 6) {
          data.canvas.width = usableW;
          const bins = new Float32Array(binCount);
          const maxBins = new Float32Array(binCount);
          for (let i = 0; i < binCount; i++) {
            const edgeFade = Math.min(1, Math.min(i + 1, binCount - i) / 2.2);
            const wave = 0.65 + 0.35 * Math.sin(i * 0.65 + idx * 1.7);
            maxBins[i] = (6.5 + 4.5 * wave) * edgeFade;
            bins[i] = maxBins[i] * 0.75;
          }
          data.bins = bins;
          data.maxBins = maxBins;
          data.dirty = true;
          if (data.ctx) drawLedge(data);
        }
      });
    }
    syncLedges();
    window.addEventListener('resize', syncLedges, { passive: true });

    // Maus-Position & Wisch-Geschwindigkeit tracken
    let mouseX = -9999, mouseY = -9999;
    let mouseVx = 0, mouseVy = 0;
    let mouseActiveUntil = 0;

    window.addEventListener('mousemove', (e) => {
      if (mouseX > -9000) {
        mouseVx = Math.max(-24, Math.min(24, (e.clientX - mouseX) * 0.55));
        mouseVy = Math.max(-24, Math.min(24, (e.clientY - mouseY) * 0.55));
      }
      mouseX = e.clientX;
      mouseY = e.clientY;
      mouseActiveUntil = performance.now() + 220;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      mouseX = -9999;
      mouseY = -9999;
      mouseVx = 0;
      mouseVy = 0;
    }, { passive: true });

    let lastFrame = 0;
    function tick(ts) {
      requestAnimationFrame(tick);
      if (document.hidden || document.body.classList.contains('xmas-off')) return;
      if (ts - lastFrame < 30) return; // ~33 FPS -> butterweich & 0 Sequencer-Lag
      lastFrame = ts;

      const mouseMoving = ts < mouseActiveUntil;
      if (!mouseMoving) {
        mouseVx *= 0.8;
        mouseVy *= 0.8;
      }

      ctx.clearRect(0, 0, w, h);

      // 1. Interaktive Modul-Schneehauben nachwachsen lassen & per Maus wegwischen (100% scroll-fest im DOM!)
      ledges.forEach((data, el) => {
        if (!el.isConnected) { ledges.delete(el); return; }
        const rect = data.canvas.getBoundingClientRect();
        if (rect.bottom < -10 || rect.top > h + 10) return;

        const bins = data.bins;
        const maxBins = data.maxBins;
        const n = bins.length;
        const stepX = rect.width / Math.max(1, n - 1);
        const mouseNearY = mouseMoving && mouseY >= rect.top - 26 && mouseY <= rect.bottom + 24;

        for (let i = 0; i < n; i++) {
          if (bins[i] < maxBins[i]) {
            bins[i] = Math.min(maxBins[i], bins[i] + 0.024);
            data.dirty = true;
          }
          if (mouseNearY) {
            const bx = rect.left + i * stepX;
            const dx = bx - mouseX;
            const dy = (rect.bottom - 3 - bins[i] * 0.5) - mouseY;
            if (dx * dx + dy * dy < 1450 && bins[i] > 0.4) {
              const cleared = bins[i];
              bins[i] *= 0.10;
              data.dirty = true;
              if (puffs.length < 140) {
                for (let k = 0; k < 2; k++) {
                  puffs.push({
                    x: bx + (Math.random() - 0.5) * 8,
                    y: rect.bottom - 3 - Math.random() * cleared,
                    vx: mouseVx * 0.42 + (dx >= 0 ? 1 : -1) * (1.2 + Math.random() * 2.2),
                    vy: mouseVy * 0.32 - (1.0 + Math.random() * 2.4),
                    r: 1.4 + Math.random() * 2.4,
                    alpha: 0.92
                  });
                }
              }
            }
          }
        }

        if (data.dirty && data.ctx) {
          drawLedge(data);
        }
      });

      // 2. Fallende Schneeflocken (werden von der Maus weggeschoben / verwirbelt)
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.025;

        const dx = f.x - mouseX;
        const dy = f.y - mouseY;
        const distSq = dx * dx + dy * dy;
        const repelR = 95;
        if (distSq < repelR * repelR && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / repelR);
          f.pushX += (dx / dist) * force * 2.4 + mouseVx * force * 0.28;
          f.pushY += (dy / dist) * force * 2.0 + mouseVy * force * 0.24;
        }

        f.pushX *= 0.91;
        f.pushY *= 0.91;

        f.y += f.vy + f.pushY;
        f.x += f.vx + Math.sin(f.phase) * 0.42 + f.pushX;

        if (f.y > h + 8) {
          f.y = -8;
          f.x = Math.random() * w;
          f.pushX = 0;
          f.pushY = 0;
        } else if (f.y < -20) {
          f.y = h + 6;
        }
        if (f.x < -10) f.x = w + 10;
        if (f.x > w + 10) f.x = -10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(234, 248, 255, ${f.alpha.toFixed(2)})`;
        ctx.fill();
      }

      // 3. Weggewischte Schnee-Woelkchen animieren
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy = p.vy * 0.94 + 0.14; // leichte Schwerkraft
        p.alpha -= 0.032;
        if (p.alpha <= 0.02) {
          puffs.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 252, 255, ${p.alpha.toFixed(2)})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();


// =========================================================================
// PASSWORT SICHTBAR / VERBERGEN TOGGLE (Anmelden, Registrieren & Reset)
// =========================================================================
(function initPasswordVisibilityToggles() {
  if (typeof document === 'undefined') return;
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.password-toggle-btn');
    if (!btn) return;
    const targetId = btn.getAttribute('data-pw-target');
    const input = targetId ? document.getElementById(targetId) : null;
    if (!input) return;
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.classList.toggle('is-visible', show);
    btn.textContent = show ? '🙈' : '👁';
    btn.setAttribute('aria-label', show ? 'Passwort verbergen' : 'Passwort anzeigen');
  });
})();
