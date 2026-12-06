/* global window, document, navigator, fetch, localStorage, sessionStorage, requestAnimationFrame, ResizeObserver */
(function () {
  'use strict';

  var COLS = 13, ROWS = 400, MPR = 10, TILE = 44;
  var GATE_M = [250, 650, 1150, 1650, 2200, 2750, 3350];
  var CP_M = [700, 1500, 2300, 3200];
  var SKEY = 'bda_dbd_state_v2';
  var $ = function (id) { return document.getElementById(id); };

  var STRATA = [
    { min: 0, max: 700, id: 'qumran', name: 'Qumran Caves & Judea Earth', bg0: '#241812', bg1: '#170e09', d: ['#8c5e3c', '#b47f57', '#583721'], r: ['#696059', '#8a8077', '#443d38'] },
    { min: 700, max: 1500, id: 'jericho', name: "Walls of Jericho & Hezekiah's Tunnel", bg0: '#291716', bg1: '#1a0d0e', d: ['#9e513b', '#c6735b', '#632c1d'], r: ['#78635a', '#988177', '#4d3e37'] },
    { min: 1500, max: 2300, id: 'sinai', name: "Pharaoh's Egypt & Sinai Sandstone", bg0: '#2b1e0f', bg1: '#1a1107', d: ['#c48c41', '#e4b36a', '#85581f'], r: ['#876846', '#a78660', '#584129'] },
    { min: 2300, max: 3200, id: 'redsea', name: "The Red Sea & Paul's Shipwreck", bg0: '#083344', bg1: '#051c28', d: ['#1e6b7b', '#3897a8', '#114450'], r: ['#2b5369', '#457690', '#193545'] },
    { min: 3200, max: 4001, id: 'berean', name: "Jonah's Deep & The Berean Scroll Vault", bg0: '#0b1026', bg1: '#050814', d: ['#29335c', '#45548b', '#171d38'], r: ['#3f3852', '#645b7d', '#241f31'] }
  ];

  var RELICS = [
    [140, 'Great Isaiah Scroll (1QIsa-a)', 'Isaiah 40:8', 'Qumran Cave 1 limestone scroll jar'],
    [320, 'Qumran Linen Scroll Jar', '2 Timothy 3:16', 'Clay amphora sealing ancient manuscripts'],
    [510, 'Ketef Hinnom Silver Scroll', 'Numbers 6:24', 'Earliest Priestly Blessing silver amulet'],
    [660, 'Judean Limestone Oil Lamp', 'Psalm 119:105', 'Herodian nozzle lamp for cave study'],
    [820, 'Jericho Mudbrick Rampart', 'Joshua 1:9', 'Fallen red-brick wall foundation'],
    [980, 'Siloam Tunnel Inscription', 'Isaiah 55:8', 'Carved by Hezekiah’s stonecutters'],
    [1190, 'Tel Dan "House of David" Stele', '2 Samuel 7:16', 'Aramaic stele citing Davidic dynasty'],
    [1380, 'King Hezekiah Royal Bulla', '2 Chronicles 7:14', 'Winged-sun clay seal impression'],
    [1620, 'Merneptah Israel Stele', 'Exodus 15:2', 'Egyptian granite monument naming Israel'],
    [1810, 'Sinai Proto-Alphabetic Tablet', 'Exodus 34:28', 'Early Semitic inscription at Serabit'],
    [2020, 'Cyrus Cylinder Decree', 'Ezra 7:10', 'Persian clay cylinder on temple return'],
    [2210, 'Lachish Relief Ostracon', 'Jeremiah 29:11', 'Ink-inscribed potsherd from Judah'],
    [2460, 'Red Sea Bronze Wheel Rim', 'Exodus 14:14', 'Submerged chariot rim on coral shelf'],
    [2690, 'Sea of Galilee 1st-C. Boat', 'Mark 10:45', 'Cedar-and-oak hull from Kinneret'],
    [2930, 'Alexandrian Ship Lead Anchor', 'Acts 20:24', 'Roman grain-vessel anchor off Malta'],
    [3120, 'Pilate Caesarea Inscription', 'John 19:30', 'Limestone block naming Pontius Pilate'],
    [3480, 'Joppa Mariner Brass Compass', 'Jonah 2:9', 'Deep-sea artifact honoring Jonah’s vow'],
    [3890, 'Berean Golden Codex Seal', 'Acts 17:11', 'Seal of daily Scripture examiners']
  ];

  var EXPLORERS = [
    { id: 'berean', name: 'Berean Digger', perk: 'Balanced headlamp & pick', unl: 'Starter', coat: '#b45309', hat: '#fde047', om: 1, lm: 1, pow: 1, ok: function () { return true; } },
    { id: 'ezra', name: 'Ezra the Scribe', perk: '+25% Lamp Oil efficiency', unl: '3 Scrolls or 1 Gate', coat: '#1d4ed8', hat: '#e0f2fe', om: 0.75, lm: 1.05, pow: 1, ok: function (s) { return s.totalScrolls >= 3 || s.gatesCleared >= 1; } },
    { id: 'deborah', name: 'Deborah the Judge', perk: '+30% Lantern light cone', unl: '700m or 4 Relics', coat: '#991b1b', hat: '#fbbf24', om: 0.9, lm: 1.3, pow: 1, ok: function (s) { return s.bestDepth >= 700 || s.relics.length >= 4; } },
    { id: 'paul', name: 'Apostle Paul', perk: 'Breaks rock in 1 swing', unl: '1,500m or 8 Relics', coat: '#7f1d1d', hat: '#cbd5e1', om: 0.9, lm: 1.1, pow: 2, ok: function (s) { return s.bestDepth >= 1500 || s.relics.length >= 8; } },
    { id: 'luke', name: 'Luke the Physician', perk: 'Bright underwater sunbeam', unl: '2,300m Red Sea', coat: '#047857', hat: '#67e8f9', om: 0.85, lm: 1.35, pow: 1.5, ok: function (s) { return s.bestDepth >= 2300; } },
    { id: 'priscilla', name: 'Priscilla the Scholar', perk: '+25% Score & gilded aura', unl: '3,200m or 12 Relics', coat: '#6d28d9', hat: '#fde68a', om: 0.8, lm: 1.35, pow: 2, ok: function (s) { return s.bestDepth >= 3200 || s.relics.length >= 12; } }
  ];

  var RARITIES = [
    { key: 'doctor', name: 'Doctor of Doctrine', m: 1000, col: '#fde047', pts: 400 },
    { key: 'scholar', name: 'Scholar', m: 850, col: '#c084fc', pts: 300 },
    { key: 'scribe', name: 'Scribe', m: 600, col: '#60a5fa', pts: 200 },
    { key: 'berean', name: 'Berean', m: 300, col: '#4ade80', pts: 120 },
    { key: 'common', name: 'Common', m: 100, col: '#94a3b8', pts: 60 }
  ];

  var TILE_POINTS = { 1: 5, 2: 10, 3: 20, 4: 40, 5: 65, 6: 25, 7: 15, 8: 150, 10: 50 };
  var TILE_COLORS = {
    1: '#e2c7a8', 2: '#cbd5e1', 3: '#c4b5fd', 4: '#fde047',
    5: '#93c5fd', 6: '#fb923c', 7: '#fca5a5', 8: '#fde047', 10: '#67e8f9'
  };

  function sparkPalette(t, dm) {
    var s = stratum(dm);
    if (t === 1) return s.d;
    if (t === 2) return [s.r[1], '#cbd5e1', '#94a3b8'];
    if (t === 3) return ['#a78bfa', '#e2e8f0', '#64748b'];
    if (t === 4) return ['#fef08a', '#facc15', '#f59e0b', '#ffffff'];
    if (t === 5) return ['#93c5fd', '#dbeafe', '#fde68a', '#38bdf8'];
    if (t === 6) return ['#fb923c', '#fdba74', '#fde047'];
    if (t === 7) return ['#94a3b8', '#d4d4d8', '#78716c'];
    if (t === 8) return ['#fde047', '#fef9c3', '#f59e0b', '#38bdf8', '#ffffff'];
    if (t === 10) return ['#67e8f9', '#bae6fd', '#fde047'];
    return [s.d[1]];
  }

  var TEACH_CAT_META = [
    { key: 'earth', title: 'Biblical Geography & Context (+5 pts)' },
    { key: 'rock', title: 'Cornerstone & Foundation (+10 pts)' },
    { key: 'bedrock', title: 'Covenant & Perseverance (+20 pts)' },
    { key: 'boulder', title: 'Discernment & Watchfulness (+15 pts)' },
    { key: 'oil', title: 'Holy Spirit Illumination (+25 pts)' },
    { key: 'gold', title: 'Wisdom & Kingdom Treasure (+40 pts)' },
    { key: 'checkpoint', title: 'Sabbath Rest & Selah (+50 pts)' },
    { key: 'scroll', title: 'Canon & Languages (+65 pts)' },
    { key: 'relic', title: 'Biblical Archaeology (+150 pts)' }
  ];

  var ALIAS = {
    gen:0,ge:0,genesis:0,ex:1,exo:1,exod:1,exodus:1,lev:2,le:2,num:3,nu:3,deut:4,dt:4,de:4,josh:5,jos:5,judg:6,jdg:6,ruth:7,ru:7,
    '1sam':8,'1sa':8,'2sam':9,'2sa':9,'1kgs':10,'1ki':10,'2kgs':11,'2ki':11,'1chr':12,'1ch':12,'2chr':13,'2ch':13,
    ezra:14,ezr:14,neh:15,ne:15,esth:16,est:16,job:17,ps:18,psa:18,psalm:18,psalms:18,prov:19,pro:19,pr:19,eccl:20,ecc:20,
    song:21,sos:21,songofsongs:21,songofsolomon:21,isa:22,is:22,jer:23,je:23,lam:24,la:24,ezek:25,eze:25,dan:26,da:26,
    hos:27,ho:27,joel:28,amos:29,am:29,obad:30,ob:30,jonah:31,jon:31,mic:32,nah:33,hab:34,zeph:35,hag:36,zech:37,mal:38,
    mt:39,mat:39,matt:39,matthew:39,mk:40,mar:40,mark:40,lk:41,luk:41,luke:41,jn:42,joh:42,john:42,acts:43,ac:43,rom:44,ro:44,
    '1cor':45,'1co':45,'2cor':46,'2co':46,gal:47,ga:47,eph:48,phil:49,php:49,col:50,'1th':51,'1thess':51,'2th':52,'2thess':52,
    '1tim':53,'1ti':53,'2tim':54,'2ti':54,titus:55,tit:55,phlm:56,phm:56,heb:57,jas:58,jam:58,james:58,'1pet':59,'1pe':59,
    '2pet':60,'2pe':60,'1jn':61,'1jo':61,'1john':61,'2jn':62,'2jo':62,'3jn':63,'3jo':63,jude:64,rev:65,re:65
  };

  var I18N = {
    en: { t: 'Daily Bible Dig', subtitle: 'Dig for verses', d: 'DEPTH', sc: 'SCORE', o: 'OIL', mn: 'Menu', ex: 'Explorer', se: 'Season/Sky', dr: 'MEGA-DRILL', dv: 'DIVE', sf: 'Surface', gt: 'Vault Gate', m: ['Daily UTC Quest', 'Christmas Nativity Pack', 'Unlimited Mode'], h: 'Hint', sub: 'Submit Drill', ph: 'Book Ch:V (e.g. John 3:16)...', ch: 'Or quick-tap scholarly reference:', cm: 'Did you mean', ok: 'Confirm', rf: 'Relic Discovered!', cp: 'Checkpoint! Lamp Oil Refilled', vic: 'Berean Scroll Vault Reached (4,000m)!', sh: 'Share Dig Grid', nr: 'New Excavation', co: 'Dig summary copied!' },
    es: { t: 'Excavación Bíblica', d: 'PROF.', sc: 'PUNTOS', o: 'ACEITE', mn: 'Menú', ex: 'Explorador', se: 'Estación/Cielo', dr: 'MEGAPRUEBA', dv: 'BUCEAR', sf: 'Superficie', gt: 'Sello', m: ['Misión Diaria UTC', 'Pack Navidad', 'Modo Ilimitado'], h: 'Pista', sub: 'Enviar', ph: 'Libro Cap:V (ej. Juan 3:16)...', ch: 'O toca una referencia:', cm: '¿Quisiste decir', ok: 'Confirmar', rf: '¡Reliquia Hallada!', cp: '¡Punto de Control! Aceite lleno', vic: '¡Bóveda Bereana Alcanzada!', sh: 'Compartir', nr: 'Nueva Excavación', co: '¡Resumen copiado!' },
    pt: { t: 'Escavação Bíblica', d: 'PROF.', sc: 'PONTOS', o: 'ÓLEO', mn: 'Menu', ex: 'Explorador', se: 'Estação/Céu', dr: 'MEGABROCA', dv: 'MERGULHAR', sf: 'Superfície', gt: 'Portal', m: ['Missão Diária UTC', 'Pack Natal', 'Modo Ilimitado'], h: 'Dica', sub: 'Enviar', ph: 'Livro Cap:V (ex. João 3:16)...', ch: 'Ou toque na referência:', cm: 'Você quis dizer', ok: 'Confirmar', rf: 'Relíquia Descoberta!', cp: 'Marco! Óleo recarregado', vic: 'Cofre Bereano Alcançado!', sh: 'Compartilhar', nr: 'Nova Escavação', co: 'Resumo copiado!' },
    fr: { t: 'Fouille Biblique', d: 'PROF.', sc: 'SCORE', o: 'HUILE', mn: 'Menu', ex: 'Explorateur', se: 'Saison/Ciel', dr: 'MÉGA-FORAGE', dv: 'PLONGER', sf: 'Surface', gt: 'Sceau', m: ['Quête UTC', 'Pack Noël', 'Mode Illimité'], h: 'Indice', sub: 'Valider', ph: 'Livre Ch:V (ex. Jean 3:16)...', ch: 'Ou touchez une référence :', cm: 'Voulez-vous dire', ok: 'Confirmer', rf: 'Relique Découverte !', cp: 'Palier atteint ! Huile pleine', vic: 'Coffre Béréen atteint !', sh: 'Partager', nr: 'Nouvelle Fouille', co: 'Résumé copié !' },
    id: { t: 'Gali Alkitab Harian', d: 'DALAM', sc: 'SKOR', o: 'MINYAK', mn: 'Menu', ex: 'Penjelajah', se: 'Musim/Langit', dr: 'BOR MEGA', dv: 'SELAM', sf: 'Permukaan', gt: 'Gerbang', m: ['Misi Harian UTC', 'Paket Natal', 'Mode Bebas'], h: 'Petunjuk', sub: 'Kirim', ph: 'Kitab Psl:Ay (mis. Yohanes 3:16)...', ch: 'Atau ketuk referensi:', cm: 'Maksud Anda', ok: 'Konfirmasi', rf: 'Relik Ditemukan!', cp: 'Pos Lapisan! Minyak penuh', vic: 'Ruang Berea Tercapai!', sh: 'Bagikan', nr: 'Gali Baru', co: 'Ringkasan disalin!' },
    tl: { t: 'Hukay sa Kasulatan', d: 'LALIM', sc: 'PUNTOS', o: 'LANGIS', mn: 'Menu', ex: 'Manlalakbay', se: 'Panahon/Langit', dr: 'MEGA-DRILL', dv: 'SISID', sf: 'Ibabaw', gt: 'Tarangkahan', m: ['Araw-araw UTC', 'Pakete ng Pasko', 'Walang Hanggan'], h: 'Pahiwatig', sub: 'Ipasa', ph: 'Aklat Kab:Tal...', ch: 'O pindutin ang talata:', cm: 'Ibig mo bang sabihin', ok: 'Kumpirmahin', rf: 'Relikya Natagpuan!', cp: 'Himpilan! Puno ang langis', vic: 'Naabot ang Berean Vault!', sh: 'Ibahagi', nr: 'Bagong Hukay', co: 'Nakopya ang buod!' },
    he: { t: 'חפירה מקראית יומית', d: 'עומק', sc: 'ניקוד', o: 'שמן', mn: 'תפריט', ex: 'חוקר', se: 'עונה/שמיים', dr: 'מקדח-על', dv: 'צלילה', sf: 'פני השטח', gt: 'שער', m: ['משימה יומית', 'חבילת חג המולד', 'מצב חופשי'], h: 'רמז', sub: 'שלח', ph: 'ספר פרק:פסוק...', ch: 'או בחר מראה מקום:', cm: 'האם התכוונת ל', ok: 'אישור', rf: 'ממצא ארכיאולוגי!', cp: 'תחנת עומק! השמן מולא', vic: 'הגעת לכספת המגילות!', sh: 'שתף', nr: 'חפירה חדשה', co: 'הסיכום הועתק!' },
    ar: { t: 'التنقيب الكتابي', d: 'العمق', sc: 'النقاط', o: 'زيت', mn: 'القائمة', ex: 'مستكشف', se: 'الموسم/السماء', dr: 'حفر خارق', dv: 'غوص', sf: 'السطح', gt: 'بوابة', m: ['تحدي اليوم', 'حزمة الميلاد', 'وضع مفتوح'], h: 'تلميح', sub: 'إرسال', ph: 'السفر الإصحاح:الآية...', ch: 'أو اختر مرجعًا:', cm: 'هل تقصد', ok: 'تأكيد', rf: 'تم اكتشاف أثر!', cp: 'نقطة حفظ! الزيت ممتلئ', vic: 'بلغت خزينة بيرية!', sh: 'مشاركة', nr: 'تنقيب جديد', co: 'تم نسخ الملخص!' },
    fa: { t: 'کاوش روزانه کتاب', d: 'عمق', sc: 'امتیاز', o: 'روغن', mn: 'منو', ex: 'کاوشگر', se: 'فصل/آسمان', dr: 'مته ویژه', dv: 'غوص', sf: 'سطح', gt: 'دروازه', m: ['چالش روزانه', 'بسته میلاد', 'حالت آزاد'], h: 'راهنما', sub: 'ثبت', ph: 'کتاب فصل:آیه...', ch: 'یا لمس مرجع:', cm: 'منظور شما', ok: 'تایید', rf: 'اثر باستانی یافت شد!', cp: 'ایستگاه! روغن پر شد', vic: 'به خزانه بريه رسیدید!', sh: 'اشتراک', nr: 'کاوش جدید', co: 'خلاصه کپی شد!' }
  };

  var wc, gc, fc, wC, gC, fC, ds = null, grid = [], hp = [], wob = {}, pts = [], pops = [], drops = [], fish = [], ac = null;
  var camX = 0, camY = 0, shake = 0, lastT = 0, vw = 600, vh = 500, dpr = 1, hDir = null, hTim = 0, unlSeen = {}, menuTab = 'expedition';
  var st = { lang: document.documentElement.lang || 'en', mode: 'daily', sky: 'auto', sfx: true, dpad: true, untimed: false, rm: false, exp: 'berean', bestDepth: 0, totalScrolls: 0, gatesCleared: 0, relics: [], gates: [], teachLog: [] };
  var run = { seed: 1, px: 6, py: 0, vx: 264, vy: 0, dir: 1, sw: 0, m: 0, maxM: 0, sc: 0, scr: 0, oil: 100, chg: 0, gIdx: 0, qIdx: 0, cp: 0, done: false, anim: null, pr: null, drillReason: null, tm: 25, iv: null, deck: [], lastSt: '', streak: 1, streakCount: 0, streakTimer: 0, camLeadY: 0 };

  function tr() { return I18N[st.lang] || I18N.en; }
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function clp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function expObj() { return EXPLORERS.find(function (e) { return e.id === st.exp; }) || EXPLORERS[0]; }
  function utcKey() { var d = new Date(); return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); }
  function stratum(m) { for (var i = 0; i < STRATA.length; i++) if (m < STRATA[i].max) return STRATA[i]; return STRATA[4]; }
  function hash(s) { for (var h = 2166136261, i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng32(a) { return function () { var t = a += 0x6D2B79F5; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function isInAppMode() { return document.documentElement.getAttribute('data-bda-in-app') === '1'; }

  function getWorldOriginX() {
    var ww = COLS * TILE;
    return vw >= ww ? Math.floor((vw - ww) / 2) : Math.floor(-camX);
  }

  function sfx(tp) {
    if (!st.sfx) return;
    try {
      if (!ac) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = new AC(); }
      if (ac.state === 'suspended') ac.resume();
      var t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      if (tp === 'dig') { var baseF = 185 + (run.streak - 1) * 28; o.type = 'triangle'; o.frequency.setValueAtTime(baseF, t); o.frequency.exponentialRampToValueAtTime(Math.max(70, baseF * 0.42), t + 0.08); g.gain.setValueAtTime(0.13, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.09); o.start(t); o.stop(t + 0.09); }
      else if (tp === 'splash') { o.type = 'sine'; o.frequency.setValueAtTime(320, t); o.frequency.exponentialRampToValueAtTime(520, t + 0.1); g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.11); o.start(t); o.stop(t + 0.11); }
      else if (tp === 'pick') { o.type = 'sine'; o.frequency.setValueAtTime(523, t); o.frequency.setValueAtTime(659, t + 0.06); o.frequency.setValueAtTime(784, t + 0.12); g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.24); o.start(t); o.stop(t + 0.24); }
      else if (tp === 'relic') { o.type = 'triangle'; [523, 659, 784, 1046].forEach(function (f, i) { o.frequency.setValueAtTime(f, t + i * 0.07); }); g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.36); o.start(t); o.stop(t + 0.36); }
      else if (tp === 'drill') { o.type = 'sawtooth'; o.frequency.setValueAtTime(110, t); o.frequency.linearRampToValueAtTime(240, t + 0.4); o.frequency.linearRampToValueAtTime(90, t + 0.9); g.gain.setValueAtTime(0.13, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.95); o.start(t); o.stop(t + 0.95); }
      else { o.type = 'square'; o.frequency.setValueAtTime(150, t); o.frequency.setValueAtTime(120, t + 0.09); g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18); o.start(t); o.stop(t + 0.18); }
    } catch (e) {}
  }

  function save() { try { localStorage.setItem(SKEY, JSON.stringify(st)); } catch (e) {} }
  function load() {
    try {
      var raw = localStorage.getItem(SKEY);
      if (raw) { var p = JSON.parse(raw); Object.keys(st).forEach(function (k) { if (p[k] !== undefined) st[k] = p[k]; }); }
      if (!Array.isArray(st.teachLog)) st.teachLog = [];
      var q = new URLSearchParams(location.search).get('mode') || new URLSearchParams(location.search).get('pack');
      if (q === 'daily' || q === 'christmas' || q === 'practice') st.mode = q;
    } catch (e) {}
    st.rm = st.rm || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    EXPLORERS.forEach(function (ex) { if (ex.ok(st)) unlSeen[ex.id] = true; });
  }

  function passport() {
    if (typeof window.bdaReportProgress !== 'function') return;
    var m = Math.min(30, st.relics.length + st.gatesCleared + Math.min(5, st.totalScrolls));
    var pct = Math.min(100, Math.round((run.maxM / 4000) * 60 + (run.gIdx / 7) * 40));
    window.bdaReportProgress('daily-scripture-quest', m, 30, pct);
  }

  function toast(msg) {
    var el = $('dbd-toast'); if (!el) return;
    el.textContent = msg; el.classList.add('show');
    clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  function banner(msg, ms) {
    var el = $('dbd-banner'); if (!el) return;
    el.textContent = msg; el.hidden = false;
    clearTimeout(el._t); el._t = setTimeout(function () { el.hidden = true; }, ms || 3200);
  }

  function getTeachingsPool(t, r, c) {
    var lib = window.DBD_TEACHINGS;
    if (!lib) return [];
    if (t === 1) return (lib.earth && lib.earth[stratum(r * MPR).id]) || [];
    if (t === 2) return lib.rock || [];
    if (t === 3) return lib.bedrock || [];
    if (t === 4) return lib.gold || [];
    if (t === 5) return lib.scroll || [];
    if (t === 6) return lib.oil || [];
    if (t === 7) return lib.boulder || [];
    if (t === 8) {
      var id = wob['rel_' + r + '_' + c];
      return lib.relic && lib.relic[id] ? [lib.relic[id]] : (lib.relic || []);
    }
    if (t === 10) return lib.checkpoint || [];
    return [];
  }

  function pickTeaching(t, r, c) {
    var pool = getTeachingsPool(t, r, c);
    if (!pool.length) return null;
    for (var i = 0; i < pool.length; i++) {
      var idx = (r * 7 + c * 3 + i) % pool.length;
      if (st.teachLog.indexOf(pool[idx].id) === -1) return pool[idx];
    }
    return pool[(r * 13 + c * 5 + run.sc) % pool.length];
  }

  function getAllTeachingsFlat() {
    var lib = window.DBD_TEACHINGS, out = [];
    if (!lib) return out;
    TEACH_CAT_META.forEach(function (meta) {
      var items = [];
      if (meta.key === 'earth' && lib.earth) {
        Object.keys(lib.earth).forEach(function (sk) { items = items.concat(lib.earth[sk] || []); });
      } else if (Array.isArray(lib[meta.key])) {
        items = lib[meta.key];
      }
      out.push({ key: meta.key, title: meta.title, items: items });
    });
    return out;
  }

  function showTeachCard(lesson, ptsAwarded) {
    if (!lesson) return;
    if (st.teachLog.indexOf(lesson.id) === -1) st.teachLog.push(lesson.id);
    var card = $('dbd-teach-card'), txt = $('dbd-teach-text');
    if (!card || !txt) return;
    txt.innerHTML = '<strong>' + esc(lesson.icon + ' ' + lesson.cat + ' · +' + ptsAwarded) + '</strong> · <span style="color:var(--gold);font-weight:700">' + esc(lesson.ref) + '</span>: ' + esc(lesson.tip);
    card.hidden = false;
  }

  function addPop(wx, wy, text, col) {
    if (pops.length > 24) pops.shift();
    pops.push({ x: wx, y: wy - 6, text: text, col: col || '#fde047', l: 1.15, ml: 1.15 });
  }

  function buildWorld(seed) {
    var rng = rng32(seed);
    grid = []; hp = []; wob = {};
    for (var r = 0; r <= ROWS; r++) {
      var row = [], rh = [];
      for (var c = 0; c < COLS; c++) {
        if (r === 0) { row.push(0); rh.push(0); continue; }
        var x = rng(), t = 1, h = 1;
        if (r > 3 && c !== 6 && x < 0.065) { t = 7; h = 2; }
        else if (r > 5 && x < 0.24) { t = 2; h = 2; }
        else if (r > 12 && c !== 6 && x < 0.29) { t = 3; h = 4; }
        else if (x > 0.945) { t = 4; }
        else if (x > 0.91 && x <= 0.945) { t = 5; }
        else if (x > 0.885 && x <= 0.91) { t = 6; }
        else if (x > 0.83 && x <= 0.86 && r > 2) { t = 0; h = 0; }
        row.push(t); rh.push(h);
      }
      grid.push(row); hp.push(rh);
    }
    grid[1][6] = 0; hp[1][6] = 0; grid[2][6] = 1; hp[2][6] = 1;
    CP_M.forEach(function (m) {
      var r = Math.floor(m / MPR);
      for (var c = 5; c <= 7; c++) { grid[r][c] = 0; hp[r][c] = 0; }
      grid[r][6] = 10;
    });
    GATE_M.forEach(function (m, i) {
      var r = Math.floor(m / MPR), cx = 4 + ((i * 3) % 5);
      for (var d = -1; d <= 1; d++) { grid[r][cx + d] = 0; hp[r][cx + d] = 0; if (r > 1) { grid[r - 1][cx + d] = 0; hp[r - 1][cx + d] = 0; } }
      grid[r][cx] = 9;
    });
    RELICS.forEach(function (rel, i) {
      var r = clp(Math.floor(rel[0] / MPR), 2, ROWS - 3), c = 2 + ((i * 5 + 3) % (COLS - 4));
      if (grid[r][c] === 9 || grid[r][c] === 10) c = (c + 2) % COLS;
      grid[r][c] = 8; hp[r][c] = 1; wob['rel_' + r + '_' + c] = i;
    });
    for (var cc = 3; cc <= 9; cc++) { grid[ROWS - 2][cc] = 0; hp[ROWS - 2][cc] = 0; grid[ROWS - 1][cc] = 0; hp[ROWS - 1][cc] = 0; }
    grid[ROWS][6] = 10;
    fish = [];
    for (var f = 0; f < 18; f++) fish.push({ x: Math.random() * COLS * TILE, y: (235 + Math.random() * 80) * TILE, vx: (Math.random() < 0.5 ? -1 : 1) * (24 + Math.random() * 34), sz: 6 + Math.random() * 6, hue: 185 + Math.random() * 40 });
  }

  function buildDeck(seed) {
    if (!ds || !ds.verses) return [];
    var pool = ds.verses;
    if (st.mode === 'christmas') {
      var xm = pool.filter(function (v) { return v.p === 'christmas'; });
      if (xm.length >= 7) pool = xm;
    }
    var rng = rng32(seed ^ 0x9e3779b9), arr = pool.slice();
    for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp; }
    return arr;
  }

  function startRun(newMode) {
    if (newMode) st.mode = newMode;
    save();
    var sStr = st.mode === 'daily' ? ('daily-' + utcKey()) : st.mode === 'christmas' ? ('xmas-' + utcKey()) : ('unlim-' + Date.now() + '-' + Math.random());
    var seed = hash(sStr);
    Object.assign(run, { seed: seed, px: 6, py: 0, vx: 6 * TILE, vy: 0, dir: 1, sw: 0, m: 0, maxM: 0, sc: 0, scr: 0, oil: 100, chg: 0, gIdx: 0, qIdx: 0, cp: 0, done: false, anim: null, pr: null, drillReason: null, lastSt: '', streak: 1, streakCount: 0, streakTimer: 0, camLeadY: 0, deck: buildDeck(seed) });
    st.gates = []; pts = []; pops = [];
    var ww = COLS * TILE;
    camX = vw < ww ? clp(run.vx + TILE / 2 - vw * 0.44, -12, ww - vw + 54) : 0;
    camY = run.vy - vh * 0.42;
    buildWorld(seed); buildRuler(); hud();
    if ($('dbd-teach-card')) $('dbd-teach-card').hidden = true;
    banner(tr().t + ' — ' + tr().m[st.mode === 'daily' ? 0 : st.mode === 'christmas' ? 1 : 2], 2800);
  }

  function burst(wx, wy, cols, n, isSpark) {
    if (st.rm) return;
    var pal = Array.isArray(cols) ? cols : [cols];
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, sp = isSpark ? 36 + Math.random() * 92 : 42 + Math.random() * 135;
      var col = pal[Math.floor(Math.random() * pal.length)] || '#fde047';
      pts.push({ x: wx, y: wy, vx: Math.cos(a) * sp, vy: (isSpark ? -58 : -36) + Math.sin(a) * sp, sz: isSpark ? (2.4 + Math.random() * 3.2) : (3 + Math.random() * 3.5), col: col, sp: Boolean(isSpark), l: 0.46 + Math.random() * 0.42, ml: 0.88 });
    }
    if (pts.length > 160) pts.splice(0, pts.length - 160);
  }

  function checkUnlocks() {
    EXPLORERS.forEach(function (ex) {
      if (ex.ok(st) && !unlSeen[ex.id]) {
        unlSeen[ex.id] = true;
        toast('Explorer Unlocked: ' + ex.name + '!');
      }
    });
  }

  function collect(t, r, c, quiet) {
    var basePts = TILE_POINTS[t];
    if (!basePts) return;
    var wx = c * TILE + 22, wy = r * TILE + 22, mult = st.exp === 'priscilla' ? 1.25 : 1;
    var flowMult = quiet ? 1 : run.streak;
    var ptsAwarded = Math.round(basePts * mult * flowMult);
    run.sc += ptsAwarded;
    var lesson = pickTeaching(t, r, c);
    var pal = sparkPalette(t, r * MPR);

    if (t === 4) { if (!quiet) { run.chg = Math.min(6, run.chg + 2); sfx('pick'); } burst(wx, wy, pal, 14, true); }
    else if (t === 5) { run.scr++; st.totalScrolls++; if (!quiet) { run.chg = Math.min(6, run.chg + 3); sfx('pick'); } burst(wx, wy, pal, 16, true); checkUnlocks(); passport(); }
    else if (t === 6) { run.oil = Math.min(100, run.oil + 35); if (!quiet) sfx('pick'); burst(wx, wy, pal, 12, true); }
    else if (t === 8) {
      var id = wob['rel_' + r + '_' + c];
      if (id !== undefined) {
        if (st.relics.indexOf(id) === -1) st.relics.push(id);
        if (!quiet) run.chg = Math.min(6, run.chg + 4);
        sfx('relic'); burst(wx, wy, pal, 24, true);
        banner(tr().rf + ' ' + RELICS[id][1] + ' (' + RELICS[id][2] + ')', 4200);
        checkUnlocks(); passport();
      }
    } else if (t === 10) {
      if (!quiet) sfx('pick');
      burst(wx, wy, pal, 16, true);
    }

    var streakTag = (!quiet && run.streak >= 2) ? (' · x' + run.streak) : '';
    if (lesson) {
      showTeachCard(lesson, ptsAwarded);
      if (!quiet || t === 8 || t === 5 || t === 4) {
        addPop(wx, wy, '+' + ptsAwarded + ' · ' + lesson.cat + streakTag, TILE_COLORS[t]);
      }
    } else if (!quiet) {
      addPop(wx, wy, '+' + ptsAwarded + streakTag, TILE_COLORS[t]);
    }
  }

  function clearGateRowTiles(gateIdx) {
    if (gateIdx < 0 || gateIdx >= GATE_M.length) return;
    var gr = Math.floor(GATE_M[gateIdx] / MPR);
    if (grid[gr]) {
      for (var c = 0; c < COLS; c++) {
        if (grid[gr][c] === 9) grid[gr][c] = 0;
      }
    }
  }

  function move(dx, dy) {
    if (dy < 0) return;
    if (run.anim || run.pr || $('dbd-modal-backdrop').classList.contains('open')) return;
    if (dx !== 0) run.dir = dx > 0 ? 1 : -1;
    var nx = clp(run.px + dx, 0, COLS - 1), ny = clp(run.py + dy, 0, ROWS);
    if (nx === run.px && ny === run.py) return;
    var t = grid[ny][nx], ex = expObj(), dm = ny * MPR, uw = dm >= 2300;
    if (t === 0 || t === 9 || t === 10) {
      run.px = nx; run.py = ny;
      if (dy > 0) run.camLeadY = Math.min(TILE * 1.45, run.camLeadY + TILE * 0.35);
      if (uw) sfx('splash');
      if (t === 10) {
        run.oil = 100; run.cp = ny;
        if (!wob['cp_' + ny + '_' + nx]) { wob['cp_' + ny + '_' + nx] = true; collect(10, ny, nx, false); }
        if (ny >= ROWS - 1) victory(); else { sfx('pick'); banner(tr().cp, 2800); }
      } else if (t === 9) {
        grid[ny][nx] = 0;
        var gi = GATE_M.findIndex(function (gm) { return Math.abs(gm - dm) <= 20; });
        if (gi >= run.gIdx) run.gIdx = gi;
        clearGateRowTiles(run.gIdx);
        openDrill('gate');
      }
    } else {
      run.sw = 0.18; hp[ny][nx] -= ex.pow;
      var isRichTile = (t === 3 || t === 4 || t === 5 || t === 6 || t === 8);
      burst(nx * TILE + 22, ny * TILE + 22, sparkPalette(t, dm), isRichTile ? 10 : 7, isRichTile);
      if (hp[ny][nx] <= 0) {
        run.streakCount = run.streakTimer > 0 ? (run.streakCount + 1) : 1;
        run.streakTimer = 2.2;
        run.streak = clp(run.streakCount, 1, 5);
        sfx(uw ? 'splash' : 'dig');
        collect(t, ny, nx, false); grid[ny][nx] = 0; hp[ny][nx] = 0; run.px = nx; run.py = ny;
        if (dy > 0) run.camLeadY = Math.min(TILE * 1.45, run.camLeadY + TILE * 0.45);
        run.chg = Math.min(6, run.chg + 1); run.oil = Math.max(0, run.oil - 0.38 * ex.om);
        if (ny > 1 && grid[ny - 1][nx] === 7 && !wob['b_' + (ny - 1) + '_' + nx]) { wob['b_' + (ny - 1) + '_' + nx] = 0.65; sfx('warn'); }
      } else {
        sfx(uw ? 'splash' : 'dig');
      }
    }
    run.m = run.py * MPR;
    if (run.m > run.maxM) run.maxM = run.m;
    if (run.maxM > st.bestDepth) { st.bestDepth = run.maxM; checkUnlocks(); }
    var curSt = stratum(run.m);
    if (run.m > 0 && curSt.id !== run.lastSt) { run.lastSt = curSt.id; banner(curSt.name + ' (' + curSt.min + 'm–' + Math.min(4000, curSt.max) + 'm)', 3000); }
    if (run.oil <= 0) { run.oil = 65; run.py = run.cp; run.px = 6; run.vy = run.py * TILE; run.m = run.py * MPR; toast('Lamp Oil low — returned safely to Checkpoint!'); }
    if (run.m >= 3980 && !run.done) {
      victory();
    } else if (!run.pr && !run.anim && !run.done) {
      if (run.gIdx < GATE_M.length && run.m >= GATE_M[run.gIdx]) {
        clearGateRowTiles(run.gIdx);
        openDrill('gate');
      } else if (run.chg >= 6) {
        openDrill('charge');
      }
    }
    save(); hud();
  }

  function updateBoulders(dt) {
    Object.keys(wob).forEach(function (k) {
      if (k.indexOf('b_') !== 0) return;
      wob[k] -= dt;
      if (wob[k] <= 0) {
        delete wob[k];
        var p = k.split('_'), br = Number(p[1]), bc = Number(p[2]);
        if (grid[br] && grid[br][bc] === 7) {
          var nr = br;
          while (nr + 1 < ROWS && grid[nr + 1][bc] === 0) {
            nr++;
            if (nr === run.py && bc === run.px) {
              run.oil = Math.max(8, run.oil - 12); shake = 5; toast('Loose boulder grazed lamp (-12% Oil)');
              if (bc + 1 < COLS && grid[nr][bc + 1] === 0) run.px = bc + 1;
              else if (bc - 1 >= 0 && grid[nr][bc - 1] === 0) run.px = bc - 1;
            }
          }
          if (nr !== br) { grid[br][bc] = 0; hp[br][bc] = 0; grid[nr][bc] = 7; hp[nr][bc] = 2; burst(bc * TILE + 22, nr * TILE + 22, '#94a3b8', 8, false); }
        }
      }
    });
  }

  function normBook(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function lev(a, b) {
    var m = a.length, n = b.length, dp = [], i, j;
    for (i = 0; i <= m; i++) dp[i] = [i];
    for (j = 0; j <= n; j++) dp[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    return dp[m][n];
  }
  function matchBook(raw) {
    var n = normBook(raw); if (!n || !ds) return { idx: -1, exact: false };
    if (ALIAS[n] !== undefined) return { idx: ALIAS[n], exact: true };
    for (var i = 0; i < ds.books.length; i++) {
      var bn = normBook(ds.books[i].n);
      if (bn === n || (bn.indexOf(n) === 0 && n.length >= 3)) return { idx: i, exact: true };
    }
    var bi = -1, bd = 99;
    for (var j = 0; j < ds.books.length; j++) { var d = lev(n, normBook(ds.books[j].n)); if (d < bd) { bd = d; bi = j; } }
    return bd <= 2 ? { idx: bi, exact: false } : { idx: -1, exact: false };
  }
  function parseRef(str) {
    var m = String(str || '').trim().match(/^([1-3]?\s*[a-zA-Z\s]+?)\s*(\d+)?(?:\s*[:.\s]\s*(\d+))?$/);
    if (!m) return { ok: false };
    var bk = matchBook(m[1]);
    return bk.idx < 0 ? { ok: false } : { ok: true, idx: bk.idx, exact: bk.exact, name: ds.books[bk.idx].n, c: m[2] ? Number(m[2]) : null, v: m[3] ? Number(m[3]) : null };
  }

  function makeChips(target) {
    var rng = rng32(run.seed + run.qIdx * 97 + target.b * 13), opts = [target];
    var hasRef = function (v) {
      return opts.some(function (o) { return o.b === v.b && o.c === v.c && o.v === v.v; });
    };
    var same = ds.verses.filter(function (v) { return (v.b !== target.b || v.c !== target.c || v.v !== target.v) && ds.books[v.b].d === ds.books[target.b].d; });
    var pool = same.length >= 3 ? same : ds.verses, guard = 0;
    while (opts.length < 4 && guard++ < 60) { var c = pool[Math.floor(rng() * pool.length)]; if (c && !hasRef(c)) opts.push(c); }
    guard = 0;
    while (opts.length < 4 && guard++ < 80) { var fb = ds.verses[Math.floor(rng() * ds.verses.length)]; if (fb && !hasRef(fb)) opts.push(fb); }
    for (var i = opts.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp; }
    return opts;
  }

  function openDrill(reason) {
    if (!ds || !run.deck.length) return;
    hDir = null;
    var why = reason === 'charge' ? 'charge' : 'gate';
    var target = run.deck[run.qIdx % run.deck.length];
    run.qIdx++;
    var t = tr(), tb = ds.books[target.b], modeLbl = t.m[st.mode === 'daily' ? 0 : st.mode === 'christmas' ? 1 : 2];
    run.pr = target; run.drillReason = why; run.tm = 25;
    var hintStep = 0, maxTm = 25;
    if (why === 'charge') {
      $('dbd-modal-kicker').textContent = '⚡ MEGA-DRILL READY (6/6) · ' + modeLbl;
      $('dbd-modal-title').textContent = 'Mega-Drill Plasma Surge (' + run.m + 'm)';
    } else {
      $('dbd-modal-kicker').textContent = t.gt + ' ' + Math.min(7, run.gIdx + 1) + ' / 7 · ' + modeLbl;
      $('dbd-modal-title').textContent = 'Ancient Vault Drill (' + run.m + 'm)';
    }
    var chips = makeChips(target);
    $('dbd-modal-body').innerHTML =
      '<div class="dbd-timer-bar"><div class="dbd-timer-fill" id="dbd-dbar" style="width:100%"></div></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:8px;color:var(--muted)"><span id="dbd-dclk">' + (st.untimed ? 'Relaxed' : '25s') + '</span><button type="button" class="dbd-secondary-btn" id="dbd-hbtn" style="min-height:36px;padding:4px 11px;font-size:12px">&#128161; ' + esc(t.h) + ' (1/3)</button></div>' +
      '<div id="dbd-hbox" class="dbd-hint-box" aria-live="polite" hidden></div>' +
      '<blockquote class="dbd-quote">“' + esc(target.t) + '”</blockquote>' +
      '<form id="dbd-dform" method="post" action="javascript:void(0)"><div class="dbd-form-row"><input type="text" class="dbd-input" id="dbd-dinp" autocomplete="off" placeholder="' + esc(t.ph) + '"><button type="submit" class="dbd-primary-btn">' + esc(t.sub) + '</button></div></form>' +
      '<div id="dbd-cslot"></div><div style="font-size:12px;color:var(--muted);margin-top:8px">' + esc(t.ch) + '</div>' +
      '<div class="dbd-chips-grid">' + chips.map(function (ch) { return '<button type="button" class="dbd-chip-btn" data-b="' + ch.b + '" data-c="' + ch.c + '" data-v="' + ch.v + '">' + esc(ds.books[ch.b].n + ' ' + ch.c + ':' + ch.v) + '</button>'; }).join('') + '</div>';
    $('dbd-modal-backdrop').classList.add('open');

    $('dbd-hbtn').addEventListener('click', function () {
      var hb = $('dbd-hbox'), btn = $('dbd-hbtn');
      if (!hb || !btn || hintStep >= 3) return;
      hintStep++;
      hb.hidden = false;
      if (hintStep === 1) {
        var testament = tb.tm === 'OT' ? 'Old Testament' : 'New Testament';
        run.tm += 6;
        maxTm = Math.max(maxTm, run.tm);
        if (!st.untimed) {
          if ($('dbd-dbar')) $('dbd-dbar').style.width = clp((run.tm / maxTm) * 100, 0, 100) + '%';
          if ($('dbd-dclk')) $('dbd-dclk').textContent = Math.max(0, Math.ceil(run.tm)) + 's';
        }
        hb.innerHTML = '<div><strong>' + esc(t.h) + ' 1/3:</strong> ' + esc(testament) + ' · ' + esc(tb.d) + (tb.ce ? ' (' + esc(tb.ce) + ')' : '') + (!st.untimed ? ' <span class="dbd-hint-time">+6s</span>' : '') + '</div>';
        btn.textContent = '💡 ' + t.h + ' (2/3)';
        sfx('pick');
      } else if (hintStep === 2) {
        hb.innerHTML += '<div><strong>' + esc(t.h) + ' 2/3:</strong> ' + esc(tb.n) + ' · Cross-Ref: ' + esc(target.x) + '</div>';
        btn.textContent = '💡 ' + t.h + ' (3/3 — 50/50)';
        sfx('pick');
      } else if (hintStep === 3) {
        var wrong = Array.prototype.slice.call($('dbd-modal-body').querySelectorAll('.dbd-chip-btn')).filter(function (el) {
          return Number(el.getAttribute('data-b')) !== target.b || Number(el.getAttribute('data-c')) !== target.c || Number(el.getAttribute('data-v')) !== target.v;
        });
        for (var wi = wrong.length - 1; wi > 0; wi--) {
          var wj = Math.floor(Math.random() * (wi + 1)), wt = wrong[wi]; wrong[wi] = wrong[wj]; wrong[wj] = wt;
        }
        wrong.slice(0, 2).forEach(function (el) {
          el.disabled = true;
          el.classList.add('dbd-chip-eliminated');
          el.setAttribute('aria-disabled', 'true');
        });
        hb.innerHTML += '<div><strong>' + esc(t.h) + ' 3/3 (50/50):</strong> ' + esc(tb.n) + ' Chapter ' + target.c + ' · 2 incorrect choices removed</div>';
        btn.textContent = '💡 ' + t.h + ' (3/3 ✓)';
        btn.disabled = true;
        btn.setAttribute('aria-disabled', 'true');
        sfx('pick');
      }
    });
    $('dbd-dform').addEventListener('submit', function (e) {
      e.preventDefault();
      var p = parseRef($('dbd-dinp').value);
      if (!p.ok) { toast('Try e.g. "John 3:16" or tap a chip'); return; }
      if (!p.exact) {
        var gt = p.name + (p.c ? ' ' + p.c + (p.v ? ':' + p.v : '') : '');
        $('dbd-cslot').innerHTML = '<div class="dbd-confirm-box"><span>' + esc(t.cm) + ' <strong>' + esc(gt) + '</strong>?</span><button type="button" class="dbd-primary-btn" id="dbd-cok" style="min-height:36px;padding:4px 12px">' + esc(t.ok) + '</button></div>';
        $('dbd-cok').addEventListener('click', function () { scoreDrill(p.idx, p.c, p.v); });
        return;
      }
      scoreDrill(p.idx, p.c, p.v);
    });
    $('dbd-modal-body').querySelectorAll('.dbd-chip-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.disabled) return;
        scoreDrill(Number(b.getAttribute('data-b')), Number(b.getAttribute('data-c')), Number(b.getAttribute('data-v')));
      });
    });
    clearInterval(run.iv);
    if (!st.untimed) {
      run.iv = setInterval(function () {
        run.tm -= 0.25;
        if ($('dbd-dbar')) $('dbd-dbar').style.width = clp((run.tm / maxTm) * 100, 0, 100) + '%';
        if ($('dbd-dclk')) $('dbd-dclk').textContent = Math.max(0, Math.ceil(run.tm)) + 's';
        if (run.tm <= 0) { clearInterval(run.iv); scoreDrill(-1, null, null); }
      }, 250);
    }
  }

  function scoreDrill(bIdx, ch, v) {
    clearInterval(run.iv);
    var target = run.pr, reason = run.drillReason || 'gate';
    if (!target) return;
    run.pr = null; run.drillReason = null; closeModal();
    var eb = bIdx === target.b, ec = ch === target.c, ev = v === target.v, sd = bIdx >= 0 && ds.books[bIdx].d === ds.books[target.b].d;
    var tier = RARITIES[4];
    if (eb && ec && ev && (run.tm >= 15 || st.untimed)) tier = RARITIES[0];
    else if (eb && ec && ev) tier = RARITIES[1];
    else if (eb && ch && Math.abs(ch - target.c) <= 3) tier = RARITIES[2];
    else if (eb || sd) tier = RARITIES[3];

    var ptsGain = Math.round(tier.pts * (st.exp === 'priscilla' ? 1.25 : 1));
    run.sc += ptsGain;
    run.chg = 0;
    var ref = ds.books[target.b].n + ' ' + target.c + ':' + target.v;
    var isGateTrigger = (reason === 'gate') || (run.gIdx < GATE_M.length && run.m >= GATE_M[run.gIdx]);
    var endRow;

    if (isGateTrigger) {
      if (run.gIdx < GATE_M.length) {
        clearGateRowTiles(run.gIdx);
        st.gates[run.gIdx] = { k: tier.key, m: tier.m, r: ref };
        run.gIdx++;
        st.gatesCleared++;
      }
      endRow = clp(run.py + Math.round(tier.m / MPR), run.py + 5, ROWS - 1);
      while (run.gIdx < GATE_M.length && endRow * MPR >= GATE_M[run.gIdx]) {
        clearGateRowTiles(run.gIdx);
        st.gates[run.gIdx] = { k: tier.key, m: tier.m, r: ref };
        run.gIdx++;
        st.gatesCleared++;
      }
    } else {
      var bonusM = Math.max(50, Math.round((tier.m * 0.45) / MPR) * MPR);
      endRow = clp(run.py + Math.round(bonusM / MPR), run.py + 5, ROWS - 1);
      if (run.gIdx < GATE_M.length) {
        var nextGateRow = Math.floor(GATE_M[run.gIdx] / MPR);
        if (run.py < nextGateRow && endRow >= nextGateRow) {
          if (nextGateRow - 1 >= run.py + 3) {
            endRow = nextGateRow - 1;
          } else {
            var clearedGateIdx = run.gIdx;
            clearGateRowTiles(clearedGateIdx);
            run.gIdx++;
            st.gatesCleared++;
            if (run.gIdx < GATE_M.length) {
              var afterGateRow = Math.floor(GATE_M[run.gIdx] / MPR);
              if (endRow >= afterGateRow) {
                endRow = Math.max(run.py + 5, afterGateRow - 1);
              }
            }
            st.gates[clearedGateIdx] = { k: tier.key, m: (endRow - run.py) * MPR, r: ref };
          }
        }
      }
    }

    var actualJumpM = Math.max(0, (endRow - run.py) * MPR);
    checkUnlocks(); passport(); hud();
    banner((isGateTrigger ? '' : '⚡ ') + tier.name + (isGateTrigger ? '' : ' Surge') + ' (+' + actualJumpM + 'm · +' + ptsGain + ') · ' + ref, 4000);
    sfx('drill');
    run.anim = { s: run.py, e: endRow, p: 0, d: st.rm ? 0.25 : 1.05, c: tier.col };
  }

  function victory() {
    if (run.done) return;
    hDir = null;
    run.done = true; st.bestDepth = 4000;
    checkUnlocks(); passport(); save(); sfx('relic');
    banner(tr().vic, 5000);
    setTimeout(function () { openMenu(true, 'expedition'); }, 900);
  }

  function closeModal() {
    clearInterval(run.iv);
    var wasCharge = Boolean(run.pr && run.drillReason === 'charge');
    run.pr = null; run.drillReason = null;
    if (wasCharge && run.chg >= 6) { run.chg = 0; hud(); }
    $('dbd-modal-backdrop').classList.remove('open');
  }

  function renderTeachLogHtml() {
    var cats = getAllTeachingsFlat();
    var totalAll = 0;
    cats.forEach(function (c) { totalAll += c.items.length; });
    var html = '<p style="font-size:12.5px;color:var(--muted);margin:0 0 10px">Discovered <strong>' + st.teachLog.length + ' / ' + totalAll + '</strong> distinct BSB micro-lessons across all 9 excavation categories.</p>';
    cats.forEach(function (c) {
      var found = c.items.filter(function (it) { return st.teachLog.indexOf(it.id) !== -1; });
      html += '<div class="dbd-teach-cat-card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><strong>' + esc(c.title) + '</strong><span style="font-size:11.5px;color:var(--gold);font-weight:800">' + found.length + ' / ' + c.items.length + '</span></div>';
      if (!found.length) {
        html += '<div style="font-size:11.5px;color:var(--muted)">Dig or collect this tile type to unlock its teachings.</div>';
      } else {
        html += found.map(function (it) {
          return '<div class="dbd-teach-log-item">' + esc(it.icon) + ' <strong style="color:var(--gold)">' + esc(it.ref) + '</strong>: ' + esc(it.tip) + '</div>';
        }).join('');
      }
      html += '</div>';
    });
    return html;
  }

  function openMenu(vic, tab) {
    if (tab) menuTab = tab;
    else if (vic) menuTab = 'expedition';
    var t = tr(), curTheme = document.documentElement.dataset.theme === 'light' ? 'Light' : 'Dark';
    var srcCount = window.bdaSourcesCount || 5;
    $('dbd-modal-kicker').textContent = vic ? 'EXPEDITION COMPLETE' : 'BIBLE DOCTRINE ACADEMY';
    $('dbd-modal-title').textContent = vic ? t.vic : t.mn;

    var tabsHtml =
      '<div class="dbd-menu-tabs" role="tablist">' +
        '<button type="button" class="' + (menuTab === 'expedition' ? 'dbd-primary-btn' : 'dbd-secondary-btn') + '" data-mtab="expedition">⛏️ Expedition &amp; Controls</button>' +
        '<button type="button" class="' + (menuTab === 'teach' ? 'dbd-primary-btn' : 'dbd-secondary-btn') + '" data-mtab="teach">📖 Field Teaching Log (' + st.teachLog.length + ')</button>' +
        '<button type="button" class="' + (menuTab === 'relics' ? 'dbd-primary-btn' : 'dbd-secondary-btn') + '" data-mtab="relics">🏺 Relics (' + st.relics.length + '/18)</button>' +
      '</div>';

    var bodyHtml = '';
    if (menuTab === 'teach') {
      bodyHtml = renderTeachLogHtml();
    } else if (menuTab === 'relics') {
      bodyHtml = '<div class="dbd-list-grid">' + RELICS.map(function (rel, i) {
        var f = st.relics.indexOf(i) !== -1;
        return '<div class="dbd-card-item' + (f ? ' active' : '') + '"><strong>' + (f ? '🏺 ' + esc(rel[1]) : '❔ Relic #' + (i + 1) + ' (' + rel[0] + 'm)') + '</strong><span style="font-size:12px;color:var(--gold)">' + (f ? esc(rel[2]) : 'Depth ' + rel[0] + 'm') + '</span>' + (f ? '<span style="font-size:11.5px;color:var(--muted)">' + esc(rel[3]) + '</span>' : '') + '</div>';
      }).join('') + '</div>';
    } else {
      bodyHtml =
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">' +
          '<button type="button" class="' + (st.mode === 'daily' ? 'dbd-primary-btn' : 'dbd-secondary-btn') + '" data-nm="daily">' + esc(t.m[0]) + '</button>' +
          '<button type="button" class="' + (st.mode === 'christmas' ? 'dbd-primary-btn' : 'dbd-secondary-btn') + '" data-nm="christmas">' + esc(t.m[1]) + '</button>' +
          '<button type="button" class="' + (st.mode === 'practice' ? 'dbd-primary-btn' : 'dbd-secondary-btn') + '" data-nm="practice">' + esc(t.m[2]) + '</button>' +
        '</div>' +
        '<p style="font-size:13px;font-weight:700;color:var(--gold);margin:0 0 4px">' + esc(t.t) + (t.subtitle ? ' — ' + esc(t.subtitle) : '') + '</p>' +
        '<p style="font-size:12px;color:var(--muted);margin:0 0 10px">Dig downward or sideways (Arrow Keys / A-S-D / Tap / 3-button thumb pad). Chain rapid digs for up to x5 Dig Flow! Reaching 6/6 Drill Charge (⚡) or crossing a Vault Gate auto-deploys the Mega-Drill BSB challenge.</p>' +
        '<div class="dbd-menu-grid">' +
          '<button type="button" class="dbd-secondary-btn" id="btn-explorer">🧭 <span id="txt-explorer">' + esc(t.ex) + '</span> (' + esc(expObj().name) + ')</button>' +
          '<button type="button" class="dbd-secondary-btn" id="btn-season">❄️ <span id="txt-season">' + esc(t.se) + '</span></button>' +
          '<button type="button" class="dbd-secondary-btn" id="btn-sound">' + (st.sfx ? '🔊 Sound: On' : '🔇 Sound: Off') + '</button>' +
          '<button type="button" class="dbd-secondary-btn" id="btn-theme">' + (curTheme === 'Dark' ? '🌙 Theme: Dark' : '☀️ Theme: Light') + '</button>' +
          '<button type="button" class="dbd-secondary-btn" id="btn-sources">📚 Sources (' + srcCount + ')</button>' +
          '<button type="button" class="dbd-secondary-btn" id="btn-settings">⚙️ Settings</button>' +
          '<button type="button" class="dbd-secondary-btn" id="dbd-shbtn">📤 ' + esc(t.sh) + '</button>' +
          '<button type="button" class="dbd-primary-btn" id="dbd-newrun-btn">⛏️ ' + esc(t.nr) + '</button>' +
        '</div>' +
        '<label style="display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:13px;font-weight:700;margin-bottom:6px"><span>Language (9 Languages + RTL)</span>' +
          '<select id="dbd-lang-select" class="dbd-lang-select" aria-label="Language">' +
            '<option value="en">EN · English</option><option value="es">ES · Español</option><option value="pt">PT · Português</option>' +
            '<option value="fr">FR · Français</option><option value="id">ID · Indonesia</option><option value="tl">TL · Tagalog</option>' +
            '<option value="he">HE · עברית</option><option value="ar">AR · العربية</option><option value="fa">FA · فارسی</option>' +
          '</select>' +
        '</label>' +
        (!isInAppMode()
          ? '<div class="dbd-menu-links">' +
              '<a href="https://www.bibledoc.academy/" target="_top" rel="noopener noreferrer">✦ Bible Doctrine Academy</a>' +
              '<a href="https://www.bibledoc.academy/free-tools/" target="_top" rel="noopener noreferrer">Free Tools</a>' +
              '<a href="https://www.bibledoc.academy/courses/" target="_top" rel="noopener noreferrer">Courses</a>' +
              '<a href="https://www.bibledoc.academy/myacademy/" target="_top" rel="noopener noreferrer">myACADEMY</a>' +
            '</div>'
          : '');
    }

    $('dbd-modal-body').innerHTML = tabsHtml + bodyHtml;
    $('dbd-modal-body').querySelectorAll('[data-mtab]').forEach(function (b) {
      b.addEventListener('click', function () { openMenu(vic, b.getAttribute('data-mtab')); });
    });
    $('dbd-modal-body').querySelectorAll('[data-nm]').forEach(function (b) {
      b.addEventListener('click', function () { closeModal(); startRun(b.getAttribute('data-nm')); });
    });

    if ($('dbd-lang-select')) {
      $('dbd-lang-select').value = st.lang;
      $('dbd-lang-select').addEventListener('change', function (e) {
        st.lang = e.target.value; document.documentElement.lang = st.lang;
        document.documentElement.dir = (st.lang === 'he' || st.lang === 'ar' || st.lang === 'fa') ? 'rtl' : 'ltr';
        try { localStorage.setItem('bda_lang_v31', st.lang); } catch (err) {}
        save(); hud(); openMenu(vic, 'expedition');
      });
    }
    if ($('btn-explorer')) $('btn-explorer').addEventListener('click', openExplorers);
    if ($('btn-season')) $('btn-season').addEventListener('click', openSeason);
    if ($('btn-settings')) $('btn-settings').addEventListener('click', openSettings);
    if ($('btn-sound')) $('btn-sound').addEventListener('click', function () { st.sfx = !st.sfx; save(); hud(); openMenu(vic, 'expedition'); });
    if ($('btn-theme')) $('btn-theme').addEventListener('click', function () {
      var n = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = n;
      try { localStorage.setItem('bda_theme_v31', n); sessionStorage.setItem('bda_theme_v31', n); } catch (e) {}
      openMenu(vic, 'expedition');
    });
    if ($('btn-sources')) $('btn-sources').addEventListener('click', function () {
      closeModal();
      if (typeof window.bdaOpenSourcesPanel === 'function') window.bdaOpenSourcesPanel();
    });
    if ($('dbd-newrun-btn')) $('dbd-newrun-btn').addEventListener('click', function () { closeModal(); startRun(); });
    if ($('dbd-shbtn')) $('dbd-shbtn').addEventListener('click', function () {
      var em = { doctor: '🟨', scholar: '🟪', scribe: '🟦', berean: '🟩', common: '⬜' };
      var txt = 'Daily Bible Dig (' + utcKey() + ')\nDepth: ' + run.maxM + 'm/4,000m · Relics: ' + st.relics.length + '/18 · Lessons: ' + st.teachLog.length + '\nGates: ' + (st.gates.map(function (g) { return em[g.k] || '⬛'; }).join('') || '⛏️') + '\nScore: ' + run.sc;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { toast(t.co); }).catch(function () { toast(t.co); });
      else toast(t.co);
    });
    $('dbd-modal-backdrop').classList.add('open');
  }

  function openExplorers() {
    checkUnlocks();
    $('dbd-modal-kicker').textContent = 'EXPLORER LOCKER';
    $('dbd-modal-title').textContent = tr().ex;
    $('dbd-modal-body').innerHTML =
      '<div style="margin-bottom:10px"><button type="button" class="dbd-secondary-btn" id="dbd-back-menu">← Back to Menu</button></div>' +
      '<div class="dbd-list-grid">' + EXPLORERS.map(function (ex) {
      var ok = ex.ok(st), act = st.exp === ex.id;
      return '<div class="dbd-card-item' + (act ? ' active' : '') + '"><strong>' + esc(ex.name) + '</strong><span style="font-size:12px;color:var(--gold)">' + esc(ex.perk) + '</span><span style="font-size:11px;color:var(--muted)">Unlock: ' + esc(ex.unl) + '</span><button type="button" class="' + (act ? 'dbd-primary-btn' : 'dbd-secondary-btn') + '" ' + (ok ? '' : 'disabled') + ' data-eq="' + ex.id + '">' + (act ? 'Equipped ✓' : ok ? 'Equip' : 'Locked') + '</button></div>';
    }).join('') + '</div>';
    $('dbd-back-menu').addEventListener('click', function () { openMenu(false, 'expedition'); });
    $('dbd-modal-body').querySelectorAll('[data-eq]').forEach(function (b) { b.addEventListener('click', function () { st.exp = b.getAttribute('data-eq'); save(); openExplorers(); }); });
    $('dbd-modal-backdrop').classList.add('open');
  }

  function openSeason() {
    var seas = window.BDA_SEASON_ENGINE ? window.BDA_SEASON_ENGINE.getAllSeasons() : [];
    var act = window.BDA_SEASON_ENGINE ? window.BDA_SEASON_ENGINE.getActiveSeason() : null;
    $('dbd-modal-kicker').textContent = '10-SEASON SURFACE';
    $('dbd-modal-title').textContent = tr().se;
    $('dbd-modal-body').innerHTML =
      '<div style="margin-bottom:10px"><button type="button" class="dbd-secondary-btn" id="dbd-back-menu">← Back to Menu</button></div>' +
      '<strong style="font-size:13px;display:block;margin-bottom:6px">Sky Time</strong><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">' +
      ['auto', 'day', 'sunset', 'night'].map(function (sk) { return '<button type="button" class="' + (st.sky === sk ? 'dbd-primary-btn' : 'dbd-secondary-btn') + '" data-sky="' + sk + '">' + (sk === 'auto' ? 'Your time' : sk[0].toUpperCase() + sk.slice(1)) + '</button>'; }).join('') +
      '</div><strong style="font-size:13px;display:block;margin-bottom:6px">Liturgical Surface (' + (act ? esc(act.badge) : 'Auto') + ')</strong><div style="display:flex;gap:6px;flex-wrap:wrap">' +
      '<button type="button" class="dbd-secondary-btn" data-seas="auto">Auto</button>' +
      seas.map(function (s) { return '<button type="button" class="' + (act && act.slug === s.slug ? 'dbd-primary-btn' : 'dbd-secondary-btn') + '" data-seas="' + s.slug + '">' + esc(s.badge) + '</button>'; }).join('') + '</div>';
    $('dbd-back-menu').addEventListener('click', function () { openMenu(false, 'expedition'); });
    $('dbd-modal-body').querySelectorAll('[data-sky]').forEach(function (b) { b.addEventListener('click', function () { st.sky = b.getAttribute('data-sky'); save(); openSeason(); }); });
    $('dbd-modal-body').querySelectorAll('[data-seas]').forEach(function (b) { b.addEventListener('click', function () { if (window.BDA_SEASON_ENGINE) window.BDA_SEASON_ENGINE.applySeason(b.getAttribute('data-seas')); openSeason(); }); });
    $('dbd-modal-backdrop').classList.add('open');
  }

  function openSettings() {
    $('dbd-modal-kicker').textContent = 'ACCESSIBILITY & RUN';
    $('dbd-modal-title').textContent = 'Settings';
    $('dbd-modal-body').innerHTML =
      '<div style="margin-bottom:10px"><button type="button" class="dbd-secondary-btn" id="dbd-back-menu">← Back to Menu</button></div>' +
      '<div style="display:flex;flex-direction:column;gap:10px">' +
      '<label style="display:flex;justify-content:space-between;align-items:center"><span>Show Mobile Thumb Pad (◀ ▼ ▶)</span><input type="checkbox" id="s-dp" ' + (st.dpad ? 'checked' : '') + '></label>' +
      '<label style="display:flex;justify-content:space-between;align-items:center"><span>Relaxed Vault Timer (Untimed)</span><input type="checkbox" id="s-ut" ' + (st.untimed ? 'checked' : '') + '></label>' +
      '<label style="display:flex;justify-content:space-between;align-items:center"><span>Reduced Motion Particles</span><input type="checkbox" id="s-rm" ' + (st.rm ? 'checked' : '') + '></label>' +
      '<button type="button" class="dbd-primary-btn" id="s-rs">' + esc(tr().nr) + '</button></div>';
    $('dbd-back-menu').addEventListener('click', function () { openMenu(false, 'expedition'); });
    $('s-dp').addEventListener('change', function (e) { st.dpad = e.target.checked; $('dbd-dpad').classList.toggle('hidden-pad', !st.dpad); save(); });
    $('s-ut').addEventListener('change', function (e) { st.untimed = e.target.checked; save(); });
    $('s-rm').addEventListener('change', function (e) { st.rm = e.target.checked; save(); });
    $('s-rs').addEventListener('click', function () { closeModal(); startRun(); });
    $('dbd-modal-backdrop').classList.add('open');
  }

  function buildRuler() {
    var trk = $('dbd-ruler-track'); if (!trk) return;
    var h = [0, 700, 1500, 2300, 3200, 4000].map(function (m) { return '<span class="dbd-ruler-tick" style="top:' + (m / 40) + '%">' + m + 'm</span>'; }).join('');
    h += GATE_M.map(function (gm, i) { return '<span class="dbd-ruler-gate' + (i < run.gIdx ? ' done' : '') + '" style="top:' + (gm / 40) + '%"></span>'; }).join('');
    trk.innerHTML = h + '<div class="dbd-ruler-you" id="dbd-ruler-you">YOU &#9664; <span id="dbd-ruler-m">' + run.m + 'm</span></div>';
  }

  function syncFullscreenUi() {
    var btn = $('btn-fullscreen');
    if (!btn) return;
    var isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement || document.documentElement.getAttribute('data-bda-fullscreen') === '1');
    btn.setAttribute('aria-pressed', isFs ? 'true' : 'false');
    btn.textContent = '⛶';
    btn.title = isFs ? 'Exit Fullscreen (F)' : 'Fullscreen (F)';
  }

  function toggleFullscreen() {
    var root = document.documentElement;
    var nativeFs = document.fullscreenElement || document.webkitFullscreenElement;
    var isFramed = false;
    try { isFramed = window.self !== window.top; } catch (e) { isFramed = true; }
    if (nativeFs) {
      root.removeAttribute('data-bda-fullscreen');
      try {
        if (document.exitFullscreen) document.exitFullscreen().catch(function () {});
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } catch (e) {}
    } else if (!isFramed && root.getAttribute('data-bda-fullscreen') === '1' && (root.requestFullscreen || root.webkitRequestFullscreen)) {
      try {
        if (root.requestFullscreen) root.requestFullscreen().catch(function () { root.removeAttribute('data-bda-fullscreen'); syncFullscreenUi(); });
        else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
      } catch (e) { root.removeAttribute('data-bda-fullscreen'); }
    } else if (root.getAttribute('data-bda-fullscreen') === '1') {
      root.removeAttribute('data-bda-fullscreen');
    } else {
      root.setAttribute('data-bda-fullscreen', '1');
      try {
        if (root.requestFullscreen) root.requestFullscreen().catch(function () {});
        else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
      } catch (e) {}
    }
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'BDA_TOGGLE_FULLSCREEN', app: 'daily-scripture-quest' }, '*');
      }
    } catch (e) {}
    syncFullscreenUi();
    resize();
  }

  function closeEmbedTheater() {
    var sent = false;
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'BDA_CLOSE_THEATER', app: 'daily-scripture-quest' }, '*');
        sent = true;
      }
    } catch (e) {}
    if (!sent) {
      try {
        if (window.history && window.history.length > 1) window.history.back();
      } catch (e) {}
    }
  }

  function updateStreakHud() {
    var el = $('val-streak');
    if (!el) return;
    if (run.streak >= 2) {
      el.hidden = false;
      el.textContent = '🔥x' + run.streak;
      el.className = 'dbd-streak-badge s' + run.streak;
    } else {
      el.hidden = true;
      el.textContent = '';
      el.className = 'dbd-streak-badge';
    }
  }

  function hud() {
    var t = tr(), s = stratum(run.m);
    if ($('dbd-title')) $('dbd-title').textContent = t.t;
    if ($('dbd-stratum-lbl')) $('dbd-stratum-lbl').textContent = run.m === 0 ? ('0m ' + t.sf) : s.name;
    if ($('lbl-depth')) $('lbl-depth').textContent = t.d;
    if ($('val-depth')) $('val-depth').textContent = run.m + 'm';
    if ($('lbl-score')) $('lbl-score').textContent = t.sc;
    if ($('val-score')) $('val-score').textContent = run.sc + ' · 📜' + run.scr;
    if ($('lbl-oil')) $('lbl-oil').textContent = t.o;
    if ($('val-oil-bar')) $('val-oil-bar').style.width = Math.round(run.oil) + '%';
    if ($('val-oil-pct')) $('val-oil-pct').textContent = Math.round(run.oil) + '%';
    if ($('val-chg')) {
      var chgReady = run.chg >= 6;
      $('val-chg').textContent = chgReady ? '⚡ READY' : ('⚡ ' + Math.min(6, run.chg) + '/6');
      if ($('dbd-chg-wrap')) $('dbd-chg-wrap').classList.toggle('ready', chgReady);
    }
    updateStreakHud();
    if ($('txt-menu')) $('txt-menu').textContent = t.mn;
    if ($('dbd-dpad')) $('dbd-dpad').classList.toggle('hidden-pad', !st.dpad);
    var gh = '';
    for (var i = 0; i < 7; i++) {
      var g = st.gates[i];
      gh += '<button type="button" class="dbd-gate-pip' + (g ? ' tier-' + g.k : i === run.gIdx ? ' active' : '') + '" data-gp="' + i + '" title="' + t.gt + ' ' + (i + 1) + '">' + (g ? '✓' : (i + 1)) + '</button>';
    }
    if ($('dbd-gates-bar')) {
      $('dbd-gates-bar').innerHTML = gh;
      $('dbd-gates-bar').querySelectorAll('.dbd-gate-pip').forEach(function (p) {
        p.addEventListener('click', function () {
          var idx = Number(p.getAttribute('data-gp')), gr = st.gates[idx];
          if (gr) toast(t.gt + ' ' + (idx + 1) + ': ' + gr.r + ' (+' + gr.m + 'm)');
          else if (idx === run.gIdx && (run.m >= GATE_M[idx] || run.chg >= 6)) openDrill(run.m >= GATE_M[idx] ? 'gate' : 'charge');
          else toast(t.gt + ' ' + (idx + 1) + ' @ ' + GATE_M[idx] + 'm · ⚡ ' + Math.min(6, run.chg) + '/6');
        });
      });
    }
    if ($('dbd-ruler-you')) { $('dbd-ruler-you').style.top = clp(run.m / 40, 0, 100) + '%'; $('dbd-ruler-m').textContent = run.m + 'm'; }
    syncFullscreenUi();
  }

  function resize() {
    var stg = $('dbd-stage'); if (!stg) return;
    var r = stg.getBoundingClientRect();
    vw = Math.max(300, Math.floor(r.width)); vh = Math.max(260, Math.floor(r.height)); dpr = Math.min(2, window.devicePixelRatio || 1);
    [wc, gc, fc].forEach(function (cv) { cv.width = Math.floor(vw * dpr); cv.height = Math.floor(vh * dpr); });
    var ww = COLS * TILE;
    if (vw < ww) camX = clp(run.vx + TILE / 2 - vw * 0.44, -12, ww - vw + 54);
    else camX = 0;
  }

  function tile25D(c, x, y, s, pal, crk) {
    c.fillStyle = pal[0]; c.fillRect(x, y, s, s);
    c.fillStyle = pal[1]; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 6, y - 5); c.lineTo(x + s + 6, y - 5); c.lineTo(x + s, y); c.closePath(); c.fill();
    c.fillStyle = pal[2]; c.beginPath(); c.moveTo(x + s, y); c.lineTo(x + s + 6, y - 5); c.lineTo(x + s + 6, y + s - 5); c.lineTo(x + s, y + s); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.08)'; c.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
    if (crk) { c.strokeStyle = 'rgba(0,0,0,0.65)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 8, y + 8); c.lineTo(x + 22, y + 24); c.lineTo(x + s - 7, y + s - 9); c.stroke(); c.lineWidth = 1; }
  }

  function drawSurface(ox, sy, slug) {
    var sky = st.sky !== 'auto' ? st.sky : (new Date().getHours() >= 6 && new Date().getHours() < 17 ? 'day' : new Date().getHours() < 20 ? 'sunset' : 'night');
    var g = wC.createLinearGradient(0, sy - 260, 0, sy);
    g.addColorStop(0, sky === 'day' ? '#1e40af' : sky === 'sunset' ? '#4c1d95' : '#060c1a');
    g.addColorStop(1, sky === 'day' ? '#60a5fa' : sky === 'sunset' ? '#ea580c' : '#132444');
    wC.fillStyle = g; wC.fillRect(0, Math.max(0, sy - 300), vw, 300);
    if (sky === 'night') { wC.fillStyle = '#e2e8f0'; for (var i = 0; i < 24; i++) wC.fillRect((i * 73) % vw, sy - 210 + ((i * 41) % 150), 2, 2); }
    else { wC.fillStyle = sky === 'sunset' ? '#fb923c' : '#fde047'; wC.beginPath(); wC.arc(vw * 0.2, sy - 140, 22, 0, Math.PI * 2); wC.fill(); }

    if (slug === 'christmas' || slug === 'epiphany') {
      var sx = ox + 6.5 * TILE, starY = sy - 145;
      wC.fillStyle = '#fef08a'; wC.beginPath();
      for (var p = 0; p < 8; p++) { var a = (p * Math.PI) / 4, rd = p % 2 === 0 ? 18 : 6; if (p === 0) wC.moveTo(sx + Math.cos(a) * rd, starY + Math.sin(a) * rd); else wC.lineTo(sx + Math.cos(a) * rd, starY + Math.sin(a) * rd); }
      wC.closePath(); wC.fill();
      var sg = gC.createRadialGradient(sx, starY, 4, sx, starY, 120); sg.addColorStop(0, 'rgba(254,240,138,.7)'); sg.addColorStop(1, 'rgba(254,240,138,0)'); gC.fillStyle = sg; gC.fillRect(sx - 120, starY - 120, 240, 240);
    }

    var bx = ox + 3.6 * TILE, bw = TILE * 4.2, bh = 74, by = sy - bh;
    wC.fillStyle = '#1e293b'; wC.fillRect(bx + bw, by + 10, 14, bh - 10);
    wC.fillStyle = slug === 'easter' ? '#d6cbb8' : '#334155'; wC.fillRect(bx, by, bw, bh);
    wC.fillStyle = (slug === 'christmas' || slug === 'winter') ? '#f8fafc' : slug === 'easter' ? '#f59e0b' : '#7f1d1d';
    wC.beginPath(); wC.moveTo(bx - 10, by + 2); wC.lineTo(bx + bw / 2, by - 36); wC.lineTo(bx + bw + 12, by + 2); wC.closePath(); wC.fill();
    for (var w = 0; w < 3; w++) {
      var wx = bx + 24 + w * 54, wy = by + 22;
      wC.fillStyle = slug === 'pentecost' ? '#ef4444' : '#f59e0b'; wC.fillRect(wx, wy, 20, 32);
      gC.fillStyle = 'rgba(251,191,36,.35)'; gC.beginPath(); gC.arc(wx + 10, wy + 16, 26, 0, Math.PI * 2); gC.fill();
    }
    if (slug === 'christmas') {
      var lc = ['#ef4444', '#22c55e', '#fde047', '#38bdf8'];
      for (var l = 0; l < 10; l++) { wC.fillStyle = lc[l % 4]; wC.beginPath(); wC.arc(bx + 8 + l * 18, by + 4, 3, 0, Math.PI * 2); wC.fill(); }
      [ox + 2.2 * TILE, ox + 9.2 * TILE].forEach(function (tx) {
        wC.fillStyle = '#14532d'; wC.beginPath(); wC.moveTo(tx, sy - 64); wC.lineTo(tx - 20, sy - 6); wC.lineTo(tx + 20, sy - 6); wC.closePath(); wC.fill();
        wC.fillStyle = '#f8fafc'; wC.beginPath(); wC.moveTo(tx, sy - 64); wC.lineTo(tx - 9, sy - 38); wC.lineTo(tx + 9, sy - 38); wC.closePath(); wC.fill();
      });
    } else if (slug === 'easter') {
      wC.fillStyle = '#94a3b8'; wC.beginPath(); wC.arc(ox + 9.4 * TILE, sy - 24, 18, 0, Math.PI * 2); wC.fill();
      var eg = gC.createRadialGradient(ox + 9.4 * TILE, sy - 42, 6, ox + 9.4 * TILE, sy - 42, 110);
      eg.addColorStop(0, 'rgba(253,224,71,.7)'); eg.addColorStop(1, 'rgba(253,224,71,0)'); gC.fillStyle = eg; gC.fillRect(ox + 6 * TILE, sy - 160, 260, 160);
    } else if (slug === 'pentecost') {
      for (var fl = 0; fl < 3; fl++) {
        var fx = bx + 34 + fl * 54, fy = by - 44;
        gC.fillStyle = 'rgba(249,115,22,.65)'; gC.beginPath(); gC.arc(fx, fy, 16, 0, Math.PI * 2); gC.fill();
      }
    }
    wC.fillStyle = (slug === 'christmas' || slug === 'winter') ? '#f1f5f9' : slug === 'fall' || slug === 'thanksgiving' ? '#b45309' : '#15803d';
    wC.fillRect(0, sy - 6, vw, 8);
  }

  function drawPlayer(px, py, sec) {
    var ex = expObj(), uw = run.m >= 2300, cx = px + 22, cy = py + 22;
    wC.save(); wC.translate(cx, cy);
    if (uw) {
      wC.rotate(run.dir * 0.25 + Math.sin(sec * 5) * 0.08);
      wC.fillStyle = ex.coat; wC.fillRect(-10, -7, 20, 14);
      wC.fillStyle = '#e0f2fe'; wC.beginPath(); wC.arc(run.dir * 6, -4, 7, 0, Math.PI * 2); wC.fill();
      wC.fillStyle = '#0284c7'; wC.fillRect(run.dir * 5, -7, 5, 5);
    } else {
      wC.fillStyle = ex.coat; wC.fillRect(-9, -4, 18, 20);
      wC.fillStyle = '#fde68a'; wC.beginPath(); wC.arc(0, -10, 7, 0, Math.PI * 2); wC.fill();
      wC.fillStyle = ex.hat; wC.fillRect(-9, -18, 18, 6);
      var sw = run.sw > 0 ? Math.sin(run.sw * 30) * 0.9 : 0;
      wC.save(); wC.translate(run.dir * 6, 0); wC.rotate(run.dir * (0.4 + sw));
      wC.strokeStyle = '#94a3b8'; wC.lineWidth = 3; wC.beginPath(); wC.moveTo(0, 0); wC.lineTo(run.dir * 14, -10); wC.stroke(); wC.restore();
    }
    wC.restore();
    var rad = (130 + (run.oil / 100) * 110) * ex.lm;
    var lg = gC.createRadialGradient(cx, cy, 10, cx, cy, rad);
    lg.addColorStop(0, uw ? 'rgba(103,232,249,.55)' : 'rgba(253,224,71,.55)');
    lg.addColorStop(0.5, uw ? 'rgba(56,189,248,.18)' : 'rgba(245,158,11,.16)');
    lg.addColorStop(1, 'rgba(0,0,0,0)');
    gC.fillStyle = lg; gC.beginPath(); gC.arc(cx, cy, rad, 0, Math.PI * 2); gC.fill();
    gC.fillStyle = uw ? 'rgba(103,232,249,.16)' : 'rgba(253,224,71,.18)';
    gC.beginPath(); gC.moveTo(cx, cy - 8); gC.lineTo(cx + run.dir * rad * 0.95, cy - 52); gC.lineTo(cx + run.dir * rad * 0.95, cy + 52); gC.closePath(); gC.fill();
  }

  function drawProximityPulse(ox, oy, sec) {
    if (!grid.length || run.anim) return;
    var rMin = Math.max(1, run.py - 3), rMax = Math.min(ROWS, run.py + 3);
    var cMin = Math.max(0, run.px - 3), cMax = Math.min(COLS - 1, run.px + 3);
    var bestDist = 99, bestType = 0, bestC = 0, bestR = 0;
    for (var rr = rMin; rr <= rMax; rr++) {
      var row = grid[rr];
      if (!row) continue;
      for (var cc = cMin; cc <= cMax; cc++) {
        var tile = row[cc];
        if (tile !== 8 && tile !== 5) continue;
        var dist = Math.hypot(cc - run.px, rr - run.py);
        if (dist > 3.05) continue;
        var better = (tile === 8 && bestType !== 8) || (tile === bestType && dist < bestDist) || (bestType === 0);
        if (better) { bestDist = dist; bestType = tile; bestC = cc; bestR = rr; }
      }
    }
    if (!bestType) return;
    var cx = ox + run.vx + 22, cy = oy + run.vy + 22;
    var prox = clp(1 - (bestDist - 1) / 2.2, 0.25, 1);
    var isRelic = bestType === 8;
    var rgb = isRelic ? '253,224,71' : '250,204,21';
    var ang = Math.atan2(bestR - run.py, bestC - run.px);

    gC.save();
    if (st.rm) {
      gC.strokeStyle = 'rgba(' + rgb + ',' + (0.28 + prox * 0.28).toFixed(2) + ')';
      gC.lineWidth = isRelic ? 2.2 : 1.7;
      gC.beginPath(); gC.arc(cx, cy, 34, 0, Math.PI * 2); gC.stroke();
    } else {
      var phase = (sec * (1.05 + prox * 1.35)) % 1;
      var rad = 22 + phase * (38 + prox * 20);
      var alpha = (1 - phase) * (0.26 + prox * 0.36);
      gC.strokeStyle = 'rgba(' + rgb + ',' + alpha.toFixed(2) + ')';
      gC.lineWidth = isRelic ? 2.4 : 1.8;
      gC.beginPath(); gC.arc(cx, cy, rad, 0, Math.PI * 2); gC.stroke();

      // Subtle directional golden shimmer arc hinting toward buried Relic or Scroll
      gC.strokeStyle = 'rgba(' + (isRelic ? '254,240,138' : '147,197,253') + ',' + (0.35 + prox * 0.4).toFixed(2) + ')';
      gC.lineWidth = 2.6;
      gC.beginPath(); gC.arc(cx, cy, 28 + Math.sin(sec * 5) * 2.5, ang - 0.42, ang + 0.42); gC.stroke();
    }
    gC.restore();
  }

  function frame(ts) {
    var dt = Math.min(0.05, (ts - lastT) / 1000 || 0.016), sec = ts / 1000; lastT = ts;
    if (hDir && (hDir === 'left' || hDir === 'right' || hDir === 'down')) {
      hTim -= dt;
      if (hTim <= 0) { hTim = 0.14; move(hDir === 'left' ? -1 : hDir === 'right' ? 1 : 0, hDir === 'down' ? 1 : 0); }
    }
    if (!run.pr && !run.anim && !$('dbd-modal-backdrop').classList.contains('open')) {
      if (run.streakTimer > 0) {
        run.streakTimer -= dt;
        if (run.streakTimer <= 0) {
          run.streakTimer = 0;
          if (run.streak > 1 || run.streakCount > 0) {
            run.streak = 1; run.streakCount = 0; updateStreakHud();
          }
        }
      }
    }
    if (run.anim) {
      var a = run.anim; a.p += dt / a.d;
      var cr = Math.floor(a.s + (a.e - a.s) * Math.min(1, a.p));
      for (var r = a.s; r <= cr; r++) {
        if (!grid[r]) continue;
        var gt = grid[r][run.px];
        if (gt === 10) {
          run.oil = 100; run.cp = Math.max(run.cp, r);
          if (!wob['cp_' + r + '_' + run.px]) { wob['cp_' + r + '_' + run.px] = true; collect(10, r, run.px, true); }
        } else if (gt === 9) {
          grid[r][run.px] = 0; hp[r][run.px] = 0;
        } else if (gt > 0) {
          collect(gt, r, run.px, true); grid[r][run.px] = 0; hp[r][run.px] = 0;
        }
      }
      run.py = cr; run.vy = cr * TILE; run.m = cr * MPR; if (run.m > run.maxM) run.maxM = run.m; shake = 6;
      burst(run.px * TILE + 22, run.vy + TILE, [a.c, '#ffffff', '#fde047'], 4, true);
      if (a.p >= 1) {
        for (var dc = -1; dc <= 1; dc++) {
          var cc = clp(run.px + dc, 0, COLS - 1);
          if (grid[a.e] && grid[a.e][cc] !== 10) { grid[a.e][cc] = 0; hp[a.e][cc] = 0; }
        }
        run.py = a.e; run.vy = a.e * TILE; run.m = a.e * MPR; run.chg = 0;
        if (run.m > run.maxM) run.maxM = run.m;
        if (run.maxM > st.bestDepth) { st.bestDepth = run.maxM; checkUnlocks(); }
        run.cp = Math.max(run.cp, run.py); run.oil = Math.min(100, run.oil + 25);
        run.anim = null; shake = 0;
        if (run.m >= 3980) victory();
        passport(); save(); hud(); buildRuler();
      }
    } else {
      var posDamp = 1 - Math.exp(-16 * dt);
      run.vx += (run.px * TILE - run.vx) * posDamp;
      run.vy += (run.py * TILE - run.vy) * posDamp;
    }
    if (run.sw > 0) run.sw = Math.max(0, run.sw - dt);
    if (shake > 0) shake = Math.max(0, shake - dt * 14);
    updateBoulders(dt);

    var ww = COLS * TILE;
    var camXDamp = 1 - Math.exp(-9 * dt);
    if (vw < ww) {
      var targetCamX = clp(run.vx + TILE / 2 - vw * 0.44, -12, ww - vw + 54);
      camX += (targetCamX - camX) * camXDamp;
    } else {
      camX = 0;
    }
    var baseLead = run.anim ? (TILE * 2.1) : (run.py > 2 ? (TILE * 0.65) : 0);
    run.camLeadY += (baseLead - run.camLeadY) * (1 - Math.exp(-3.4 * dt));
    var depthBlend = clp((run.py - 1) / 3, 0, 1);
    var anchorY = vh * (0.42 - 0.06 * depthBlend);
    var targetCamY = run.vy - anchorY + run.camLeadY;
    camY += (targetCamY - camY) * (1 - Math.exp(-8.5 * dt));

    [wC, gC, fC].forEach(function (c) { c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, vw, vh); });
    var sx = shake > 0 ? (Math.random() - 0.5) * shake : 0, sy = shake > 0 ? (Math.random() - 0.5) * shake : 0;
    var ox = getWorldOriginX() + sx, oy = Math.floor(-camY + sy), stNow = stratum(run.m);
    var bg = wC.createLinearGradient(0, 0, 0, vh); bg.addColorStop(0, stNow.bg0); bg.addColorStop(1, stNow.bg1);
    wC.fillStyle = bg; wC.fillRect(0, 0, vw, vh);

    wC.fillStyle = 'rgba(255,255,255,0.035)';
    for (var p = 0; p < 6; p++) wC.fillRect(ox + (p % 2 === 0 ? 30 : ww - 80), ((p * 180 - camY * 0.3) % (vh + 180)) - 90, 44, 150);
    wC.fillStyle = 'rgba(0,0,0,0.22)';
    for (var q = 0; q < 5; q++) { wC.beginPath(); wC.arc(ox + ww * 0.5, ((q * 210 - camY * 0.6) % (vh + 210)) - 105, 120, Math.PI, 0); wC.fill(); }

    var seas = window.BDA_SEASON_ENGINE ? window.BDA_SEASON_ENGINE.getActiveSeason() : null, slug = seas ? seas.slug : 'christmas';
    if (oy + TILE > -40) drawSurface(ox, oy + TILE, slug);

    var rt = oy + 230 * TILE, rb = oy + 320 * TILE;
    if (rb > 0 && rt < vh) {
      gC.fillStyle = 'rgba(56,189,248,0.08)';
      for (var b = 0; b < 4; b++) { gC.beginPath(); gC.moveTo(ox + b * 140, Math.max(0, rt)); gC.lineTo(ox + b * 140 + 60, Math.max(0, rt)); gC.lineTo(ox + b * 140 + 170, Math.min(vh, rb)); gC.lineTo(ox + b * 140 + 40, Math.min(vh, rb)); gC.closePath(); gC.fill(); }
      var shY = oy + 268 * TILE;
      if (shY > -80 && shY < vh + 80) { wC.fillStyle = 'rgba(15,23,42,0.5)'; wC.beginPath(); wC.moveTo(ox + 90, shY); wC.lineTo(ox + 340, shY - 12); wC.lineTo(ox + 300, shY + 34); wC.lineTo(ox + 120, shY + 34); wC.closePath(); wC.fill(); }
    }

    var r0 = clp(Math.floor((camY - 40) / TILE), 1, ROWS), r1 = clp(Math.ceil((camY + vh + 40) / TILE), 1, ROWS);
    for (var rr = r0; rr <= r1; rr++) {
      var bst = stratum(rr * MPR);
      for (var cc = 0; cc < COLS; cc++) {
        var t = grid[rr][cc], tx = ox + cc * TILE, ty = oy + rr * TILE;
        if (t === 0) {
          wC.fillStyle = 'rgba(0,0,0,0.34)'; wC.fillRect(tx, ty, TILE, TILE);
          wC.strokeStyle = 'rgba(255,255,255,0.03)'; wC.strokeRect(tx + 0.5, ty + 0.5, TILE - 1, TILE - 1);
          continue;
        }
        if (t <= 3) tile25D(wC, tx, ty, TILE, t === 1 ? bst.d : t === 2 ? bst.r : ['#27272a', '#3f3f46', '#18181b'], hp[rr][cc] < (t === 1 ? 1 : t === 2 ? 2 : 4));
        else if (t === 4) { tile25D(wC, tx, ty, TILE, bst.d, 0); wC.fillStyle = '#fde047'; wC.beginPath(); wC.moveTo(tx + 22, ty + 10); wC.lineTo(tx + 32, ty + 22); wC.lineTo(tx + 22, ty + 34); wC.lineTo(tx + 12, ty + 22); wC.closePath(); wC.fill(); }
        else if (t === 5) { tile25D(wC, tx, ty, TILE, bst.d, 0); wC.fillStyle = '#d97706'; wC.fillRect(tx + 14, ty + 12, 16, 22); wC.fillStyle = '#fef3c7'; wC.fillRect(tx + 17, ty + 8, 10, 6); }
        else if (t === 6) { tile25D(wC, tx, ty, TILE, bst.d, 0); wC.fillStyle = '#fb923c'; wC.beginPath(); wC.arc(tx + 22, ty + 24, 9, 0, Math.PI * 2); wC.fill(); }
        else if (t === 7) { var wb = wob['b_' + rr + '_' + cc] ? Math.sin(sec * 40) * 3 : 0; tile25D(wC, tx + wb, ty, TILE, ['#52525b', '#71717a', '#27272a'], 0); wC.fillStyle = '#a1a1aa'; wC.beginPath(); wC.arc(tx + wb + 22, ty + 22, 13, 0, Math.PI * 2); wC.fill(); }
        else if (t === 8) { tile25D(wC, tx, ty, TILE, ['#78350f', '#b45309', '#451a03'], 0); wC.fillStyle = '#fde047'; wC.beginPath(); wC.arc(tx + 22, ty + 22, 10, 0, Math.PI * 2); wC.fill(); var rg = gC.createRadialGradient(tx + 22, ty + 22, 3, tx + 22, ty + 22, 36); rg.addColorStop(0, 'rgba(253,224,71,.7)'); rg.addColorStop(1, 'rgba(253,224,71,0)'); gC.fillStyle = rg; gC.beginPath(); gC.arc(tx + 22, ty + 22, 36, 0, Math.PI * 2); gC.fill(); }
        else if (t === 9) { var pl = 28 + Math.sin(sec * 4) * 6; wC.fillStyle = '#f59e0b'; wC.beginPath(); wC.arc(tx + 22, ty + 22, 15, 0, Math.PI * 2); wC.fill(); wC.strokeStyle = '#fef08a'; wC.lineWidth = 2; wC.stroke(); wC.lineWidth = 1; var vg = gC.createRadialGradient(tx + 22, ty + 22, 4, tx + 22, ty + 22, pl + 22); vg.addColorStop(0, 'rgba(245,158,11,.85)'); vg.addColorStop(1, 'rgba(245,158,11,0)'); gC.fillStyle = vg; gC.beginPath(); gC.arc(tx + 22, ty + 22, pl + 22, 0, Math.PI * 2); gC.fill(); }
        else if (t === 10) { wC.fillStyle = '#38bdf8'; wC.fillRect(tx + 12, ty + 8, 20, 32); wC.fillStyle = '#fef08a'; wC.fillRect(tx + 18, ty + 14, 8, 12); }
      }
    }

    fish.forEach(function (f) {
      f.x += f.vx * dt; if (f.x < 0) f.x = ww; if (f.x > ww) f.x = 0;
      var fy = oy + f.y;
      if (fy > -20 && fy < vh + 20) { wC.fillStyle = 'hsla(' + f.hue + ',80%,70%,0.75)'; wC.beginPath(); wC.ellipse(ox + f.x, fy, f.sz, f.sz * 0.5, 0, 0, Math.PI * 2); wC.fill(); }
    });

    drawPlayer(ox + run.vx, oy + run.vy, sec);
    drawProximityPulse(ox, oy, sec);
    if (run.anim) {
      var bx = ox + run.px * TILE;
      gC.save();
      gC.globalAlpha = 0.52;
      gC.fillStyle = run.anim.c || '#fde047';
      gC.fillRect(bx + 6, 0, TILE - 12, oy + run.vy + TILE);
      gC.globalAlpha = 0.72;
      gC.fillStyle = '#ffffff';
      gC.fillRect(bx + 16, 0, TILE - 32, oy + run.vy + TILE);
      gC.restore();
    }

    if (!st.rm) {
      while (drops.length < 34) drops.push({ x: Math.random() * vw, y: Math.random() * vh, vy: 24 + Math.random() * 24, sz: 2 + Math.random() * 2.5 });
      drops.forEach(function (d) {
        d.y += (run.m >= 2300 ? -d.vy : d.vy) * dt; d.x += Math.sin(sec + d.y * 0.02) * 12 * dt;
        if (d.y > vh) d.y = 0; if (d.y < 0) d.y = vh;
        if (run.m >= 2300) { fC.strokeStyle = 'rgba(186,230,253,.55)'; fC.beginPath(); fC.arc(d.x, d.y, d.sz, 0, Math.PI * 2); fC.stroke(); }
        else if (run.m < 300 && (slug === 'christmas' || slug === 'winter')) { fC.fillStyle = 'rgba(248,250,252,.78)'; fC.beginPath(); fC.arc(d.x, d.y, d.sz, 0, Math.PI * 2); fC.fill(); }
      });
      for (var pi = pts.length - 1; pi >= 0; pi--) {
        var pt = pts[pi]; pt.l -= dt; if (pt.l <= 0) { pts.splice(pi, 1); continue; }
        pt.vy += (pt.sp ? 165 : 220) * dt; pt.x += pt.vx * dt; pt.y += pt.vy * dt;
        var ptx = ox + pt.x, pty = oy + pt.y;
        fC.globalAlpha = clp(pt.l / pt.ml, 0, 1); fC.fillStyle = pt.col;
        if (pt.sp) {
          var hs = pt.sz * 0.72;
          fC.beginPath(); fC.moveTo(ptx, pty - hs); fC.lineTo(ptx + hs, pty); fC.lineTo(ptx, pty + hs); fC.lineTo(ptx - hs, pty); fC.closePath(); fC.fill();
        } else {
          fC.fillRect(ptx, pty, pt.sz, pt.sz);
        }
      }
    }

    if (pops.length) {
      fC.font = '800 12px Inter, sans-serif';
      fC.textAlign = 'center';
      for (var ppi = pops.length - 1; ppi >= 0; ppi--) {
        var pop = pops[ppi]; pop.l -= dt;
        if (pop.l <= 0) { pops.splice(ppi, 1); continue; }
        if (!st.rm) pop.y -= 28 * dt;
        fC.globalAlpha = clp(pop.l / pop.ml, 0, 1);
        fC.strokeStyle = 'rgba(0,0,0,0.88)'; fC.lineWidth = 3;
        fC.strokeText(pop.text, ox + pop.x, oy + pop.y);
        fC.fillStyle = pop.col;
        fC.fillText(pop.text, ox + pop.x, oy + pop.y);
      }
      fC.lineWidth = 1;
    }
    fC.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  function bind() {
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);
    document.addEventListener('fullscreenchange', function () { syncFullscreenUi(); resize(); });
    document.addEventListener('webkitfullscreenchange', function () { syncFullscreenUi(); resize(); });
    if (typeof ResizeObserver !== 'undefined' && $('dbd-stage')) {
      new ResizeObserver(resize).observe($('dbd-stage'));
    }

    if ($('btn-fullscreen')) $('btn-fullscreen').addEventListener('click', toggleFullscreen);
    if ($('btn-menu')) $('btn-menu').addEventListener('click', function () { hDir = null; openMenu(false, 'expedition'); });
    if ($('btn-close-embed')) $('btn-close-embed').addEventListener('click', closeEmbedTheater);
    if ($('dbd-modal-close')) $('dbd-modal-close').addEventListener('click', closeModal);
    if ($('dbd-modal-backdrop')) $('dbd-modal-backdrop').addEventListener('click', function (e) { if (e.target === e.currentTarget && !run.pr) closeModal(); });

    if ($('dbd-teach-toggle')) {
      $('dbd-teach-toggle').addEventListener('click', function (e) {
        e.stopPropagation();
        var card = $('dbd-teach-card');
        if (!card) return;
        var coll = card.classList.toggle('collapsed');
        $('dbd-teach-toggle').textContent = coll ? '▾' : '▴';
        $('dbd-teach-toggle').setAttribute('aria-expanded', coll ? 'false' : 'true');
      });
    }
    if ($('dbd-teach-card')) {
      $('dbd-teach-card').addEventListener('click', function () { hDir = null; openMenu(false, 'teach'); });
      $('dbd-teach-card').addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hDir = null; openMenu(false, 'teach'); }
      });
    }

    document.querySelectorAll('.dbd-pad-btn').forEach(function (b) {
      var dir = b.getAttribute('data-dir');
      if (dir !== 'left' && dir !== 'right' && dir !== 'down') return;
      var go = function (e) {
        e.preventDefault();
        hDir = dir; hTim = 0.22;
        move(dir === 'left' ? -1 : dir === 'right' ? 1 : 0, dir === 'down' ? 1 : 0);
      };
      var stop = function () { hDir = null; };
      b.addEventListener('pointerdown', go); b.addEventListener('pointerup', stop); b.addEventListener('pointercancel', stop); b.addEventListener('pointerleave', stop);
    });

    wc.addEventListener('pointerdown', function (e) {
      var r = wc.getBoundingClientRect();
      var ox = getWorldOriginX();
      var tx = Math.floor((e.clientX - r.left - ox) / TILE);
      var ty = Math.floor((e.clientY - r.top + camY) / TILE);
      var dx = tx - run.px, dy = ty - run.py;
      if (dx === 0 && dy === 0) return;
      if (dy <= 0) {
        if (dx !== 0) move(dx > 0 ? 1 : -1, 0);
      } else if (Math.abs(dx) > Math.abs(dy)) {
        move(dx > 0 ? 1 : -1, 0);
      } else {
        move(0, 1);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeModal(); return; }
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFullscreen(); return; }
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); move(0, 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); move(-1, 0); }
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); move(1, 0); }
    });
  }

  function boot() {
    wc = $('world-canvas'); gc = $('glow-canvas'); fc = $('fx-canvas');
    wC = wc.getContext('2d'); gC = gc.getContext('2d'); fC = fc.getContext('2d');
    load(); resize(); bind();
    fetch('./data/verses-bsb.json').then(function (r) { return r.json(); }).then(function (d) { ds = d; startRun(); requestAnimationFrame(frame); })
      .catch(function () { banner('Unable to load offline BSB dataset.', 5000); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
