/*! أنشطة وألعاب — overlay module for «العب واتعلم». Self-contained: no deps, no build. */
(function () {
  'use strict';
  if (window.__ACT_MOUNTED) return;
  window.__ACT_MOUNTED = true;

  /* ---------- helpers ---------- */
  var doc = document;
  function el(tag, props, kids) {
    var n = doc.createElement(tag);
    if (props) for (var k in props) {
      var v = props[k];
      if (v === null || v === undefined) continue;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k === 'style') n.setAttribute('style', v);
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? doc.createTextNode(c) : c); });
    return n;
  }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('act.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('act.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  function shuffle(a) { var r = a.slice(); for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = r[i]; r[i] = r[j]; r[j] = t; } return r; }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pickOne(a) { return a[rnd(a.length)]; }

  var S = {
    lang: (doc.documentElement.lang || 'ar').indexOf('en') === 0 ? 'en' : 'ar',
    stars: store.get('stars', 0),
    sound: store.get('sound', true),
    view: 'home'
  };

  /* ---------- copy ---------- */
  var COPY = {
    ar: {
      title: 'أنشطة وألعاب',
      sub: 'رسم وتلوين وألعاب جديدة، من ٣ إلى ٧ سنين.',
      pill: '🎨 أنشطة وألعاب',
      entryT: 'أنشطة وألعاب',
      entryS: 'رسم وتلوين وألعاب جديدة',
      starsLbl: 'نجومك',
      choose: 'اختار نشاط',
      back: 'رجوع',
      again: 'العب تاني',
      great: 'أحسنت!',
      nice: 'حلو أوي!',
      tryAgain: 'جرّب تاني',
      foundAll: 'طابقت كل الأزواج!',
      done: 'وصلت كل النقاط!',
      next: 'اللي بعده',
      save: 'حفظ',
      saved: 'اتحفظت',
      color: 'تلوين',
      brush: 'رسم',
      erase: 'ممحاة',
      undo: 'تراجع',
      clear: 'جديد',
      pages: 'الصفحات',
      games: {
        color: { t: 'رسم وتلوين', s: 'لوّن باللمس وارسم بإصبعك', e: '🎨', c: 'rgb(250 199 194 / .55)' },
        memory: { t: 'لعبة الذاكرة', s: 'اقلب الكروت وطابق الأزواج', e: '🧠', c: 'rgb(192 225 220 / .7)' },
        count: { t: 'عدّ واختر', s: 'عُدّ الأشياء واختار الرقم', e: '🔢', c: 'rgb(216 183 106 / .38)' },
        shapes: { t: 'الأشكال', s: 'اعرف الشكل الصح', e: '🔷', c: 'rgb(152 127 160 / .3)' },
        missing: { t: 'الحرف الناقص', s: 'اختار الحرف اللي ناقص', e: '✏️', c: 'rgb(168 175 109 / .4)' },
        dots: { t: 'وصّل النقاط', s: 'وصّل الأرقام بالترتيب', e: '🎯', c: 'rgb(217 144 145 / .4)' }
      },
      prompts: {
        memory: 'اقلب كرتين وطابق الصور',
        count: 'فيه كام؟',
        shapes: 'فين الشكل ده؟',
        missing: 'إيه الحرف الناقص؟',
        dots: 'دوس على الأرقام بالترتيب'
      },
      pageNames: { star: 'نجمة', heart: 'قلب', fish: 'سمكة', butterfly: 'فراشة', house: 'بيت', flower: 'وردة', cat: 'قطة', balloon: 'بالون', letterB: 'حرف', number3: 'رقم ٣' }
    },
    en: {
      title: 'Activities & Games',
      sub: 'Drawing, coloring and new games, ages 3 to 7.',
      pill: '🎨 Activities',
      entryT: 'Activities & Games',
      entryS: 'Drawing, coloring and new games',
      starsLbl: 'stars',
      choose: 'Pick an activity',
      back: 'Back',
      again: 'Play again',
      great: 'Well done!',
      nice: 'Nice!',
      tryAgain: 'Try again',
      foundAll: 'You matched them all!',
      done: 'All dots connected!',
      next: 'Next',
      save: 'Save',
      saved: 'Saved',
      color: 'Fill',
      brush: 'Draw',
      erase: 'Eraser',
      undo: 'Undo',
      clear: 'New',
      pages: 'Pages',
      games: {
        color: { t: 'Draw & color', s: 'Tap to fill, draw with your finger', e: '🎨', c: 'rgb(250 199 194 / .55)' },
        memory: { t: 'Memory game', s: 'Flip the cards and match pairs', e: '🧠', c: 'rgb(192 225 220 / .7)' },
        count: { t: 'Count & choose', s: 'Count the things, pick the number', e: '🔢', c: 'rgb(216 183 106 / .38)' },
        shapes: { t: 'Shapes', s: 'Find the right shape', e: '🔷', c: 'rgb(152 127 160 / .3)' },
        missing: { t: 'Missing letter', s: 'Pick the letter that is missing', e: '✏️', c: 'rgb(168 175 109 / .4)' },
        dots: { t: 'Connect the dots', s: 'Join the numbers in order', e: '🎯', c: 'rgb(217 144 145 / .4)' }
      },
      prompts: {
        memory: 'Flip two cards and match the pictures',
        count: 'How many?',
        shapes: 'Where is this shape?',
        missing: 'Which letter is missing?',
        dots: 'Tap the numbers in order'
      },
      pageNames: { star: 'Star', heart: 'Heart', fish: 'Fish', butterfly: 'Butterfly', house: 'House', flower: 'Flower', cat: 'Cat', balloon: 'Balloon', letterB: 'Letter', number3: 'Number 3' }
    }
  };
  function T() { return COPY[S.lang]; }

  /* ---------- clips (same mechanism as the game) ---------- */
  var CLIP_OF = {
    'اختار نشاط': 'act-pick', 'العب تاني': 'act-again',
    'رسم وتلوين': 'act-color', 'لعبة الذاكرة': 'act-memory', 'عدّ واختر': 'act-count',
    'الأشكال': 'act-shapes', 'الحرف الناقص': 'act-missing', 'وصّل النقاط': 'act-dots',
    'اقلب كرتين وطابق الصور': 'act-memory-prompt', 'فيه كام؟': 'act-count-prompt',
    'فين الشكل ده؟': 'act-shapes-prompt', 'إيه الحرف الناقص؟': 'act-missing-prompt',
    'دوس على الأرقام بالترتيب': 'act-dots-prompt', 'وصلت كل النقاط، شوف الشكل!': 'act-dots-done',
    'مربع': 'act-shape-square', 'دائرة': 'act-shape-circle', 'مثلث': 'act-shape-triangle',
    'مستطيل': 'act-shape-rect', 'نجمة': 'act-shape-star', 'قلب': 'act-shape-heart',
    'بيضاوي': 'act-shape-oval', 'معين': 'act-shape-diamond',
    'اختار لون': 'act-color-pick', 'لوّن باللمس': 'act-color-fill', 'ارسم بإصبعك': 'act-color-brush',
    'ممحاة': 'act-color-erase', 'تراجع': 'act-color-undo', 'صفحة جديدة': 'act-color-clear',
    'حفظ الرسمة': 'act-color-save', 'رسمة جميلة!': 'act-color-done',
    'سمكة': 'act-page-fish', 'فراشة': 'act-page-butterfly', 'بيت': 'act-page-house',
    'وردة': 'act-page-flower', 'قطة': 'act-page-cat', 'بالون': 'act-page-balloon', 'حرف': 'act-page-letter',
    'أحسنت!': 'ar-praise-01', 'برافو!': 'ar-praise-02', 'ممتاز!': 'ar-praise-03', 'رائع!': 'ar-praise-04',
    'أنت بطل!': 'ar-praise-05', 'حاول مرة أخرى': 'ar-retry', 'أنهيت اللعبة!': 'ar-done',
    'واحد': 'ar-number-01', 'اثنان': 'ar-number-02', 'ثلاثة': 'ar-number-03', 'أربعة': 'ar-number-04',
    'خمسة': 'ar-number-05', 'ستة': 'ar-number-06', 'سبعة': 'ar-number-07', 'ثمانية': 'ar-number-08',
    'تسعة': 'ar-number-09', 'عشرة': 'ar-number-10',
    'ألف': 'ar-letter-name-01', 'باء': 'ar-letter-name-02', 'تاء': 'ar-letter-name-03', 'ثاء': 'ar-letter-name-04',
    'جيم': 'ar-letter-name-05', 'حاء': 'ar-letter-name-06', 'خاء': 'ar-letter-name-07', 'دال': 'ar-letter-name-08',
    'ذال': 'ar-letter-name-09', 'راء': 'ar-letter-name-10', 'زاي': 'ar-letter-name-11', 'سين': 'ar-letter-name-12',
    'شين': 'ar-letter-name-13', 'صاد': 'ar-letter-name-14', 'ضاد': 'ar-letter-name-15', 'طاء': 'ar-letter-name-16',
    'ظاء': 'ar-letter-name-17', 'عين': 'ar-letter-name-18', 'غين': 'ar-letter-name-19', 'فاء': 'ar-letter-name-20',
    'قاف': 'ar-letter-name-21', 'كاف': 'ar-letter-name-22', 'لام': 'ar-letter-name-23', 'ميم': 'ar-letter-name-24',
    'نون': 'ar-letter-name-25', 'هاء': 'ar-letter-name-26', 'واو': 'ar-letter-name-27', 'ياء': 'ar-letter-name-28'
  };
  var curAudio = null;
  function playClip(id) {
    var m = window.__KIDS_CLIPS;
    if (!m || !id || !m[id]) return false;
    try {
      if (curAudio) { try { curAudio.pause(); } catch (e) {} curAudio = null; }
      curAudio = new Audio(m[id]);
      curAudio.play().catch(function () {});
      return true;
    } catch (e) { return false; }
  }
  var VOICES = [];
  function loadVoices() { try { VOICES = window.speechSynthesis ? (speechSynthesis.getVoices() || []) : []; } catch (e) { VOICES = []; } }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function pickVoice(lang) {
    var prefs = lang === 'ar' ? ['ar-eg', 'ar-sa', 'ar-ae', 'ar'] : ['en-us', 'en-gb', 'en'];
    for (var i = 0; i < prefs.length; i++) {
      for (var j = 0; j < VOICES.length; j++) {
        var lg = (VOICES[j].lang || '').toLowerCase().replace('_', '-');
        if (lg.indexOf(prefs[i]) === 0) return VOICES[j];
      }
    }
    return null;
  }
  function tts(text, lang) {
    if (!window.speechSynthesis) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      var v = pickVoice(lang);
      if (v) u.voice = v;
      u.lang = v ? v.lang : (lang === 'ar' ? 'ar-EG' : 'en-US');
      u.rate = 0.85; u.pitch = 1.05;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  var LAST = '';
  function say(text, lang) {
    if (!S.sound || !text) return;
    LAST = text;
    var L = lang || S.lang;
    if (L === 'ar' && playClip(CLIP_OF[text])) return;
    tts(text, L);
  }

  /* ---------- sound effects ---------- */
  var AC = null;
  function ac() {
    if (!S.sound) return null;
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      return AC;
    } catch (e) { return null; }
  }
  function tone(freq, dur, type, vol, delay) {
    var c = ac(); if (!c) return;
    var t0 = c.currentTime + (delay || 0);
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.14, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t0); o.stop(t0 + dur + 0.03);
  }
  var sfx = {
    ok: function () { tone(523, 0.16, 'sine', 0.16, 0); tone(659, 0.16, 'sine', 0.16, 0.09); tone(784, 0.22, 'sine', 0.16, 0.18); },
    no: function () { tone(190, 0.2, 'square', 0.08, 0); tone(150, 0.24, 'square', 0.08, 0.11); },
    star: function () { tone(900, 0.09, 'triangle', 0.12, 0); tone(1350, 0.13, 'triangle', 0.1, 0.08); },
    tap: function () { tone(430, 0.05, 'sine', 0.06, 0); },
    win: function () { [523, 659, 784, 1046].forEach(function (f, i) { tone(f, 0.2, 'triangle', 0.14, i * 0.1); }); }
  };
  var PRAISE = ['أحسنت!', 'برافو!', 'ممتاز!', 'رائع!', 'أنت بطل!'];
  function praise() { say(S.lang === 'ar' ? pickOne(PRAISE) : pickOne(['Well done!', 'Great job!', 'Bravo!'])); }
  function retry() { say(S.lang === 'ar' ? 'حاول مرة أخرى' : 'Try again'); }

  /* ---------- ui bits ---------- */
  function addStar() {
    S.stars += 1; store.set('stars', S.stars);
    var b = doc.getElementById('act-stars'); if (b) b.textContent = S.stars;
    sfx.star();
  }
  function toast(text) {
    var n = doc.getElementById('act-toast');
    if (!n) { n = el('div', { class: 'act-toast', id: 'act-toast' }); ROOT.appendChild(n); }
    n.textContent = text;
    n.classList.add('is-on');
    clearTimeout(n._t); n._t = setTimeout(function () { n.classList.remove('is-on'); }, 1200);
  }
  function sparkle() {
    var em = ['⭐', '✨', '🌟', '💫'];
    for (var i = 0; i < 8; i++) {
      (function (i) {
        var s = el('div', { class: 'act-spark', text: em[i % em.length] });
        s.style.left = (18 + Math.random() * 62) + 'vw';
        s.style.top = (40 + Math.random() * 28) + 'vh';
        s.style.animationDelay = (i * 55) + 'ms';
        ROOT.appendChild(s);
        setTimeout(function () { s.remove(); }, 1500 + i * 60);
      })(i);
    }
  }

  /* ---------- styles ---------- */
  var CSS = [
    '#act-root{position:fixed;inset:0;z-index:9998;background:#fdfcfb;color:#4d3533;overflow-y:auto;-webkit-overflow-scrolling:touch;',
    'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Helvetica Neue",Arial,"Noto Naskh Arabic","Noto Sans Arabic",sans-serif;font-size:15px;line-height:1.45;display:none}',
    '#act-root.is-on{display:block}',
    '#act-root *{box-sizing:border-box}',
    '#act-root button{font-family:inherit;color:inherit;-webkit-tap-highlight-color:transparent}',
    '.act-wrap{max-width:560px;margin:0 auto;padding:12px 14px 34px}',
    '#act-root.is-game .act-head,#act-root.is-game .act-row2{display:none}',
    '.act-head{display:flex;align-items:center;gap:8px;margin:0 0 12px}',
    '.act-title{font-family:"Aime",Georgia,serif;font-weight:400;font-size:24px;line-height:1.15;letter-spacing:-.02em;margin:0;flex:1}',
    '.act-x{width:44px;height:44px;flex:none;display:grid;place-items:center;border-radius:50%;border:1px solid rgb(77 53 51 / .1);background:#fff;font-size:20px;cursor:pointer}',
    '.act-x:active{transform:scale(.94)}',
    '.act-row2{display:flex;align-items:center;gap:8px;margin:0 0 14px;flex-wrap:wrap}',
    '.act-pillbtn{display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgb(77 53 51 / .1);background:#fff;font-size:14px;font-weight:600;cursor:pointer}',
    '.act-pillbtn b{font-variant-numeric:tabular-nums}',
    '.act-pillbtn .lbl{font-size:12px;color:rgb(77 53 51 / .7);font-weight:500}',
    '.act-lang{display:inline-flex;gap:3px;padding:3px;border-radius:999px;background:#f6f2ef;margin-inline-start:auto}',
    '.act-lang button{min-height:38px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:rgb(77 53 51 / .7);font-size:13px;font-weight:600;cursor:pointer}',
    '.act-lang button.is-on{background:#fff;color:#4d3533;box-shadow:0 1px 2px rgb(77 53 51 / .05)}',
    '.act-icobtn{width:44px;height:44px;flex:none;display:grid;place-items:center;border-radius:50%;border:1px solid rgb(77 53 51 / .1);background:#fff;font-size:18px;cursor:pointer}',
    '.act-icobtn:active{transform:scale(.94)}',
    '.act-sec{font-size:13px;color:rgb(77 53 51 / .7);margin:0 0 8px;font-weight:600}',
    '.act-grid{display:grid;grid-template-columns:1fr;gap:10px;margin:0;padding:0;list-style:none}',
    '.act-card{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border-radius:16px;border:1px solid rgb(77 53 51 / .1);',
    'background:#fff;box-shadow:0 1px 2px rgb(77 53 51 / .05);cursor:pointer;text-align:start}',
    '.act-card:active{transform:scale(.985)}',
    '.act-card .ico{width:50px;height:50px;flex:none;border-radius:50%;display:grid;place-items:center;line-height:1;color:#4d3533}',
    '.act-card .ico svg{width:27px;height:27px;display:block}',
    '.act-card .txt{flex:1;min-width:0}',
    '.act-card .t{display:block;font-size:17px;font-weight:700;line-height:1.25}',
    '.act-card .s{display:block;font-size:12.5px;color:rgb(77 53 51 / .7);line-height:1.3;margin-top:2px}',
    '.act-card .chev{flex:none;color:rgb(77 53 51 / .5);font-size:22px;line-height:1}',
    '.act-ghead{display:flex;align-items:center;gap:8px;margin:0 0 10px}',
    '.act-back{display:inline-flex;align-items:center;gap:8px;min-height:54px;padding:0 20px 0 18px;border-radius:999px;border:2px solid rgb(77 53 51 / .5);background:#fff;font-size:16.5px;font-weight:700;cursor:pointer;box-shadow:0 2px 6px rgb(77 53 51 / .1)}',
    '.act-back svg{width:18px;height:18px;flex:none}',
    '#act-root[dir="ltr"] .act-back svg{transform:scaleX(-1)}',
    '.act-prompt{font-size:22px;font-weight:700;line-height:1.3;margin:0 0 12px;text-align:center}',
    '.act-prompt small{display:block;font-size:13px;font-weight:500;color:rgb(77 53 51 / .7);margin-top:3px}',
    '.act-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
    '.act-tile{min-height:88px;border-radius:16px;border:1px solid rgb(77 53 51 / .1);background:#fff;box-shadow:0 1px 2px rgb(77 53 51 / .05);',
    'display:grid;place-items:center;cursor:pointer;font-weight:700;padding:6px;font-size:30px}',
    '.act-tile:active{transform:scale(.97)}',
    '.act-tile.is-ok{background:rgb(115 168 154 / .16);border-color:#73a89a}',
    '.act-tile.is-no{background:rgb(237 49 62 / .1);border-color:#ed313e;animation:act-shake .3s}',
    '.act-tile svg{width:72%;height:72%;max-height:80px}',
    '@keyframes act-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}',
    '.act-mem{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}',
    '.act-mcard{aspect-ratio:1/1;border-radius:12px;border:1px solid rgb(77 53 51 / .1);background:#f6f2ef;display:grid;place-items:center;',
    'font-size:26px;cursor:pointer;transition:transform .15s,background .15s;user-select:none;-webkit-user-select:none}',
    '.act-mcard .bk{display:block;width:22px;height:22px;opacity:.35;color:#4d3533}',
    '.act-mcard .bk svg{width:22px;height:22px;display:block}',
    '.act-mcard.is-up{background:#fff;box-shadow:0 1px 2px rgb(77 53 51 / .05)}',
    '.act-mcard.is-done{background:rgb(115 168 154 / .18);border-color:#73a89a}',
    '.act-mcard:active{transform:scale(.95)}',
    '.act-count{background:#fff;border:1px solid rgb(77 53 51 / .1);border-radius:16px;min-height:140px;display:flex;flex-wrap:wrap;',
    'align-content:center;justify-content:center;gap:6px;padding:12px;box-shadow:0 1px 2px rgb(77 53 51 / .05)}',
    '.act-count span{font-size:38px;line-height:1;animation:act-pop .25s ease}',
    '@keyframes act-pop{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}',
    '.act-cvwrap{position:relative;width:100%;max-width:min(100%,44vh);margin:0 auto;aspect-ratio:1/1;background:#fff;border-radius:16px;overflow:hidden;',
    'border:1px solid rgb(77 53 51 / .1);box-shadow:0 1px 2px rgb(77 53 51 / .05);touch-action:none}',
    '.act-cvwrap canvas{display:block;width:100%;height:100%;touch-action:none}',
    '.act-pagebar{display:flex;align-items:center;gap:8px;margin:10px 0 0}',
    '.act-pagename{flex:1;text-align:center;font-size:13px;color:rgb(77 53 51 / .7);font-weight:600}',
    '.act-sws{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;justify-items:center;margin:12px 0 0}',
    '.act-sw{width:42px;height:42px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px rgb(77 53 51 / .15);cursor:pointer;padding:0}',
    '.act-sw.is-on{box-shadow:0 0 0 3px #4d3533;transform:scale(1.06)}',
    '.act-tools{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}',
    '.act-tools .act-tool{justify-content:center}',
    '.act-tool{min-height:44px;padding:0 12px;border-radius:999px;border:1px solid rgb(77 53 51 / .1);background:#fff;font-size:13.5px;',
    'font-weight:600;display:inline-flex;align-items:center;gap:5px;cursor:pointer}',
    '#act-root .act-tool.is-on{background:#4d3533;color:#fdfcfb;border-color:#4d3533}',
    '.act-dots{position:relative;width:100%;max-width:min(100%,50vh);margin:0 auto;aspect-ratio:1/1;touch-action:none}',
    '.act-dots canvas{width:100%;height:100%;display:block;touch-action:none}',
    '.act-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%) translateY(20px);opacity:0;pointer-events:none;',
    'background:#4d3533;color:#fdfcfb;padding:10px 18px;border-radius:999px;font-weight:700;font-size:16px;transition:opacity .18s,transform .18s;z-index:10000;white-space:nowrap}',
    '.act-toast.is-on{opacity:1;transform:translateX(-50%) translateY(0)}',
    '.act-spark{position:fixed;pointer-events:none;font-size:26px;z-index:9999;animation:act-rise 1s ease-out forwards}',
    '@keyframes act-rise{from{transform:translateY(0) scale(.6);opacity:1}to{transform:translateY(-90px) scale(1.25);opacity:0}}',
    '.game-back{min-height:54px;padding:0 20px 0 16px;gap:8px;font-size:16.5px;font-weight:700;border:2px solid rgb(77 53 51 / .5);box-shadow:0 2px 6px rgb(77 53 51 / .1)}',
    '.game-back .game-chev{width:18px;height:18px}',
    '#act-entry{width:100%;font-family:inherit;direction:inherit;background:#fff;border:1px solid rgb(77 53 51 / .1);',
    'box-shadow:0 1px 2px rgb(77 53 51 / .05);border-radius:16px;display:flex;align-items:center;gap:12px;padding:12px 14px;cursor:pointer;text-align:start}',
    '#act-entry:active{transform:scale(.985)}',
    '#act-entry .ico{width:50px;height:50px;flex:none;border-radius:50%;display:grid;place-items:center;line-height:1;background:rgb(192 225 220 / .75);color:#4d3533}',
    '#act-entry .ico svg{width:27px;height:27px;display:block}',
    '#act-entry .txt{flex:1;min-width:0}',
    '#act-entry .t{display:block;font-size:17px;font-weight:700;line-height:1.25;color:#4d3533}',
    '#act-entry .s{display:block;font-size:12.5px;color:rgb(77 53 51 / .7);line-height:1.3;margin-top:2px}',
    '#act-entry .chev{flex:none;color:rgb(77 53 51 / .5);font-size:22px;line-height:1}',
    '#act-pill{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:9000;',
    'display:none;align-items:center;gap:8px;min-height:52px;padding:0 22px;border-radius:999px;border:0;cursor:pointer;',
    'background:#4d3533;color:#fdfcfb;font-size:16px;font-weight:700;box-shadow:0 6px 18px rgb(77 53 51 / .28);',
    'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Helvetica Neue",Arial,"Noto Naskh Arabic",sans-serif}',
    '#act-pill.is-on{display:inline-flex}',
    '#act-pill:active{transform:translateX(-50%) scale(.96)}',
    '@media (min-width:520px){.act-grid{grid-template-columns:1fr 1fr}}'
  ].join('');

  var ICONS = {
    color: '<path d="M12 3.6c-4.7 0-8.5 3.1-8.5 6.9 0 4 3.4 7.2 7.6 7.2 1.3 0 2-.8 2-1.8 0-1-.7-1.5-.7-2.4 0-.9.7-1.6 1.7-1.6h1.2c2.1 0 3.7-1.6 3.7-3.6 0-2.7-3.1-4.7-7-4.7z"/><circle cx="8.3" cy="9.2" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="7.4" r="1.4" fill="currentColor" stroke="none"/><circle cx="15.7" cy="9.2" r="1.4" fill="currentColor" stroke="none"/>',
    memory: '<rect x="4" y="6.5" width="10" height="13" rx="2.2"/><rect x="10" y="4.5" width="10" height="13" rx="2.2"/>',
    count: '<circle cx="8" cy="9" r="1.7" fill="currentColor" stroke="none"/><circle cx="16" cy="9" r="1.7" fill="currentColor" stroke="none"/><circle cx="8" cy="16" r="1.7" fill="currentColor" stroke="none"/><circle cx="16" cy="16" r="1.7" fill="currentColor" stroke="none"/>',
    shapes: '<path d="M7.5 4.5l4.6 8.4H2.9z"/><rect x="13.4" y="13.4" width="7.6" height="7.6" rx="1.6"/>',
    missing: '<path d="M4.2 19.8l3.6-.9L18.4 8.3l-2.7-2.7L5.1 16.2z"/><path d="M15.7 5.6l2.7 2.7"/>',
    dots: '<path d="M12 3.4l2.5 5.6 6.1.6-4.6 4 1.3 6-5.3-3.1-5.3 3.1 1.3-6-4.6-4 6.1-.6z"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>'
  };
  function iconSVG(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  var CHEV_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  var BACK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.2l2.4 5.4 5.9.5-4.5 3.9 1.3 5.8-5.1-3-5.1 3 1.3-5.8L3.7 10.1l5.9-.5z"/></svg>';

  var ROOT = null, VIEW = null;

  function injectCSS() {
    if (doc.getElementById('act-style')) return;
    var st = el('style', { id: 'act-style', type: 'text/css' });
    st.appendChild(doc.createTextNode(CSS));
    doc.head.appendChild(st);
  }

  /* ---------- shell ---------- */
  function buildShell() {
    ROOT = el('div', { id: 'act-root', role: 'dialog', 'aria-modal': 'true' }, [
      el('div', { class: 'act-wrap' }, [
        el('div', { class: 'act-head' }, [
          el('h2', { class: 'act-title', id: 'act-title' }),
          el('button', { class: 'act-x', 'aria-label': 'close', onclick: close }, ['✕'])
        ]),
        el('div', { class: 'act-row2' }, [
          el('button', { class: 'act-pillbtn', onclick: function () { sfx.tap(); say(S.lang === 'ar' ? ('عندك ' + S.stars + ' نجمة') : ('You have ' + S.stars + ' stars')); } }, [
            '⭐ ', el('b', { id: 'act-stars' }), el('span', { class: 'lbl', id: 'act-stars-lbl' })
          ]),
          el('button', { class: 'act-icobtn', id: 'act-snd', 'aria-label': 'sound', onclick: toggleSound }, ['🔊']),
          el('div', { class: 'act-lang' }, [
            el('button', { 'data-lang': 'ar', onclick: function () { setLang('ar'); } }, ['العربية']),
            el('button', { 'data-lang': 'en', onclick: function () { setLang('en'); } }, ['English'])
          ])
        ]),
        el('main', { id: 'act-view' })
      ])
    ]);
    doc.body.appendChild(ROOT);
    VIEW = doc.getElementById('act-view');
    doc.getElementById('act-stars').textContent = S.stars;
  }

  function applyShell() {
    var c = T();
    if (ROOT) ROOT.setAttribute('dir', S.lang === 'ar' ? 'rtl' : 'ltr');
    doc.getElementById('act-title').textContent = c.title;
    doc.getElementById('act-stars-lbl').textContent = c.starsLbl;
    doc.getElementById('act-snd').textContent = S.sound ? '🔊' : '🔇';
    var btns = ROOT.querySelectorAll('.act-lang button');
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('is-on', btns[i].getAttribute('data-lang') === S.lang);
  }
  function setLang(l) {
    if (l === S.lang) return;
    S.lang = l; store.set('lang', l); sfx.tap();
    applyShell(); go('home');
  }
  function toggleSound() {
    S.sound = !S.sound; store.set('sound', S.sound);
    if (!S.sound) { try { speechSynthesis.cancel(); } catch (e) {} if (curAudio) { try { curAudio.pause(); } catch (e) {} } }
    doc.getElementById('act-snd').textContent = S.sound ? '🔊' : '🔇';
    if (S.sound) sfx.tap();
  }
  function open() {
    if (!ROOT) buildShell();
    ROOT.classList.add('is-on');
    ROOT.scrollTop = 0;
    doc.documentElement.style.overflow = 'hidden';
    applyShell(); go('home');
    say(T().choose);
  }
  function close() {
    try { speechSynthesis.cancel(); } catch (e) {}
    if (curAudio) { try { curAudio.pause(); } catch (e) {} }
    if (ROOT) ROOT.classList.remove('is-on');
    doc.documentElement.style.overflow = '';
  }

  /* ---------- router ---------- */
  function go(view, opts) {
    try { speechSynthesis.cancel(); } catch (e) {}
    S.view = view;
    if (ROOT) ROOT.classList.toggle('is-game', view !== 'home');
    applyShell();
    VIEW.innerHTML = '';
    if (view === 'home') renderHome();
    else if (view === 'memory') gameMemory(opts);
    else if (view === 'count') gameCount(opts);
    else if (view === 'shapes') gameShapes(opts);
    else if (view === 'missing') gameMissing(opts);
    else if (view === 'dots') gameDots(opts);
    else if (view === 'color') gameColor(opts);
    ROOT.scrollTop = 0;
  }
  function headWithBack() {
    return el('div', { class: 'act-ghead' }, [
      el('button', { class: 'act-back', onclick: function () { sfx.tap(); go('home'); } }, [
        el('span', { html: CHEV_SVG }), el('span', { text: T().back })
      ]),
      el('div', { style: 'flex:1' }),
      el('button', { class: 'act-icobtn', 'aria-label': 'replay', onclick: function () { if (LAST) say(LAST); } }, ['🔊']),
      el('button', { class: 'act-icobtn', 'aria-label': 'close', onclick: close }, ['✕'])
    ]);
  }
  function renderHome() {
    var c = T();
    var order = ['color', 'memory', 'count', 'shapes', 'missing', 'dots'];
    var list = el('ul', { class: 'act-grid' });
    order.forEach(function (k) {
      var g = c.games[k];
      list.appendChild(el('li', {}, [
        el('button', { class: 'act-card', onclick: function () { sfx.tap(); go(k); } }, [
          el('span', { class: 'ico', style: 'background:' + g.c, html: iconSVG(k) }),
          el('span', { class: 'txt' }, [el('span', { class: 't', text: g.t }), el('span', { class: 's', text: g.s })]),
          el('span', { class: 'chev', text: '‹' })
        ])
      ]));
    });
    VIEW.appendChild(el('p', { class: 'act-sec', text: c.choose }));
    VIEW.appendChild(list);
  }

  /* ---------- shared data ---------- */
  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠'];
  var NUM_WORDS = ['واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة'];
  var EN_NUM = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  function numLabel(n) { return S.lang === 'ar' ? AR_DIGITS[n] : String(n); }
  function numWord(n) { return S.lang === 'ar' ? NUM_WORDS[n - 1] : EN_NUM[n - 1]; }

  var SHAPES = [
    { k: 'square', ar: 'مربع', en: 'Square', c: '#c95f5b', svg: '<rect x="16" y="16" width="68" height="68" rx="6"/>' },
    { k: 'circle', ar: 'دائرة', en: 'Circle', c: '#5c76ad', svg: '<circle cx="50" cy="50" r="36"/>' },
    { k: 'triangle', ar: 'مثلث', en: 'Triangle', c: '#a8af6d', svg: '<polygon points="50,12 88,84 12,84"/>' },
    { k: 'rect', ar: 'مستطيل', en: 'Rectangle', c: '#7f9c7d', svg: '<rect x="8" y="28" width="84" height="44" rx="6"/>' },
    { k: 'star', ar: 'نجمة', en: 'Star', c: '#d8b76a', svg: '<polygon points="50,8 61,38 94,38 67,57 77,88 50,69 23,88 33,57 6,38 39,38"/>' },
    { k: 'heart', ar: 'قلب', en: 'Heart', c: '#d99091', svg: '<path d="M50 86C22 66 8 50 8 34 8 20 19 10 32 10c8 0 14 4 18 10 4-6 10-10 18-10 13 0 24 10 24 24 0 16-14 32-42 52z"/>' },
    { k: 'oval', ar: 'بيضاوي', en: 'Oval', c: '#987fa0', svg: '<ellipse cx="50" cy="50" rx="42" ry="28"/>' },
    { k: 'diamond', ar: 'معين', en: 'Diamond', c: '#e36d42', svg: '<polygon points="50,8 92,50 50,92 8,50"/>' }
  ];
  function shapeName(s) { return S.lang === 'ar' ? s.ar : s.en; }
  var SHAPE_FILL = '#73a89a';
  function shapeSVG(s, fill) {
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="' + (fill || SHAPE_FILL) + '">' + s.svg + '</g></svg>';
  }

  var MEM_ITEMS = ['🐶', '🐱', '🐰', '🦁', '🐘', '🐟', '🦋', '🌸'];
  var COUNT_ITEMS = ['🍎', '🎈', '⭐', '🐤', '🍓', '🚗', '🌸', '🐞'];
  var WORDS = [
    { w: 'تفاح', e: '🍎' }, { w: 'بطة', e: '🦆' }, { w: 'قمر', e: '🌙' }, { w: 'شمس', e: '☀️' },
    { w: 'كتاب', e: '📖' }, { w: 'سمكة', e: '🐟' }, { w: 'كلب', e: '🐶' }, { w: 'قطة', e: '🐱' },
    { w: 'بيت', e: '🏠' }, { w: 'نجمة', e: '⭐' }, { w: 'وردة', e: '🌸' }, { w: 'فيل', e: '🐘' },
    { w: 'أرنب', e: '🐰' }, { w: 'موز', e: '🍌' }, { w: 'عصفور', e: '🐦' }, { w: 'دراجة', e: '🚲' }
  ];
  var AR_ALPHA = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('');
  var LETTER_NAMES = {
    'ا': 'ألف', 'ب': 'باء', 'ت': 'تاء', 'ث': 'ثاء', 'ج': 'جيم', 'ح': 'حاء', 'خ': 'خاء', 'د': 'دال',
    'ذ': 'ذال', 'ر': 'راء', 'ز': 'زاي', 'س': 'سين', 'ش': 'شين', 'ص': 'صاد', 'ض': 'ضاد', 'ط': 'طاء',
    'ظ': 'ظاء', 'ع': 'عين', 'غ': 'غين', 'ف': 'فاء', 'ق': 'قاف', 'ك': 'كاف', 'ل': 'لام', 'م': 'ميم',
    'ن': 'نون', 'ه': 'هاء', 'و': 'واو', 'ي': 'ياء', 'أ': 'ألف'
  };

  /* ---------- game: memory ---------- */
  function gameMemory() {
    var c = T();
    var pairs = shuffle(MEM_ITEMS).slice(0, 8);
    var deck = shuffle(pairs.concat(pairs));
    var up = [], lock = false, done = 0;
    VIEW.appendChild(headWithBack());
    var prompt = el('p', { class: 'act-prompt', text: c.prompts.memory });
    VIEW.appendChild(prompt);
    var grid = el('div', { class: 'act-mem' });
    VIEW.appendChild(grid);
    say(c.prompts.memory);

    deck.forEach(function (item, i) {
      var card = el('button', { class: 'act-mcard', 'data-i': i, 'data-e': item }, [el('span', { class: 'bk', html: BACK_SVG })]);
      card.addEventListener('click', function () {
        if (lock || card.classList.contains('is-up') || card.classList.contains('is-done')) return;
        sfx.tap();
        card.classList.add('is-up');
        card.innerHTML = '';
        card.appendChild(el('span', { text: item }));
        up.push({ card: card, item: item });
        if (up.length === 2) {
          lock = true;
          var a = up[0], b = up[1];
          if (a.item === b.item) {
            setTimeout(function () {
              a.card.classList.add('is-done'); b.card.classList.add('is-done');
              a.card.classList.remove('is-up'); b.card.classList.remove('is-up');
              addStar(); sfx.ok(); sparkle();
              done++;
              if (done === pairs.length) {
                setTimeout(function () {
                  sfx.win();
                  say(S.lang === 'ar' ? 'أنهيت اللعبة!' : 'You finished the game!');
                  prompt.textContent = c.foundAll;
                  VIEW.appendChild(el('div', { style: 'margin-top:14px;display:flex;justify-content:center' }, [
                    el('button', { class: 'act-tool is-on', onclick: function () { gameMemory(); } }, ['↻ ' + c.again])
                  ]));
                }, 380);
              }
              up = []; lock = false;
            }, 320);
          } else {
            sfx.no();
            setTimeout(function () {
              a.card.classList.remove('is-up'); b.card.classList.remove('is-up');
              a.card.innerHTML = ''; a.card.appendChild(el('span', { class: 'bk', html: BACK_SVG }));
              b.card.innerHTML = ''; b.card.appendChild(el('span', { class: 'bk', html: BACK_SVG }));
              up = []; lock = false;
            }, 780);
          }
        }
      });
      grid.appendChild(card);
    });
  }

  /* ---------- game: count ---------- */
  function gameCount(round) {
    var c = T();
    round = round || 1;
    var n = 1 + rnd(8);
    var emoji = pickOne(COUNT_ITEMS);
    VIEW.appendChild(headWithBack());
    var prompt = el('p', { class: 'act-prompt', text: c.prompts.count });
    VIEW.appendChild(prompt);
    var box = el('div', { class: 'act-count' });
    for (var i = 0; i < n; i++) box.appendChild(el('span', { text: emoji }));
    VIEW.appendChild(box);
    say(c.prompts.count);

    var opts = [n];
    while (opts.length < 4) { var v = 1 + rnd(10); if (opts.indexOf(v) < 0) opts.push(v); }
    opts = shuffle(opts);
    var tiles = el('div', { class: 'act-tiles', style: 'margin-top:12px' });
    var answered = false;
    opts.forEach(function (v) {
      var t = el('button', { class: 'act-tile', text: numLabel(v) });
      t.addEventListener('click', function () {
        if (answered) return;
        if (v === n) {
          answered = true;
          t.classList.add('is-ok');
          addStar(); sfx.ok(); sparkle();
          say(numWord(n)); praise();
          setTimeout(function () { if (S.view === 'count') gameCount(round + 1); }, 1500);
        } else {
          t.classList.add('is-no');
          sfx.no(); retry();
          setTimeout(function () { t.classList.remove('is-no'); }, 500);
        }
      });
      tiles.appendChild(t);
    });
    VIEW.appendChild(tiles);
  }

  /* ---------- game: shapes ---------- */
  function gameShapes() {
    var c = T();
    var target = pickOne(SHAPES);
    var others = shuffle(SHAPES.filter(function (s) { return s.k !== target.k; })).slice(0, 3);
    var opts = shuffle([target].concat(others));
    VIEW.appendChild(headWithBack());
    var big = el('div', { style: 'display:flex;justify-content:center;margin:2px 0 8px' });
    big.innerHTML = '<div style="width:112px;height:112px">' + shapeSVG(target) + '</div>';
    VIEW.appendChild(big);
    var prompt = el('p', { class: 'act-prompt', text: c.prompts.shapes });
    VIEW.appendChild(prompt);
    say(shapeName(target));

    var tiles = el('div', { class: 'act-tiles' });
    var answered = false;
    opts.forEach(function (s) {
      var t = el('button', { class: 'act-tile' });
      t.innerHTML = shapeSVG(s);
      t.addEventListener('click', function () {
        if (answered) return;
        if (s.k === target.k) {
          answered = true;
          t.classList.add('is-ok');
          addStar(); sfx.ok(); sparkle();
          praise();
          setTimeout(function () { if (S.view === 'shapes') gameShapes(); }, 1300);
        } else {
          t.classList.add('is-no');
          sfx.no(); retry();
          setTimeout(function () { t.classList.remove('is-no'); }, 500);
        }
      });
      tiles.appendChild(t);
    });
    VIEW.appendChild(tiles);
  }

  /* ---------- game: missing letter ---------- */
  function gameMissing() {
    var c = T();
    var item = pickOne(WORDS);
    var word = item.w;
    var first = word.charAt(0);
    var rest = word.slice(1);
    VIEW.appendChild(headWithBack());
    var stage = el('div', { style: 'display:flex;align-items:center;justify-content:center;gap:14px;margin:6px 0 10px' }, [
      el('div', { style: 'font-size:54px;line-height:1', text: item.e })
    ]);
    VIEW.appendChild(stage);
    var wordEl = el('div', {
      style: 'font-size:42px;font-weight:700;margin:0 0 12px;text-align:center'
    }, [
      el('span', { style: 'display:inline-block;min-width:46px;border-bottom:4px solid #c95f5b;color:#c95f5b;line-height:1.1', text: '؟' }),
      rest
    ]);
    VIEW.appendChild(wordEl);
    var prompt = el('p', { class: 'act-prompt', text: c.prompts.missing });
    VIEW.appendChild(prompt);
    say(c.prompts.missing);

    var opts = [first];
    while (opts.length < 4) { var v = pickOne(AR_ALPHA); if (opts.indexOf(v) < 0) opts.push(v); }
    opts = shuffle(opts);
    var tiles = el('div', { class: 'act-tiles' });
    var answered = false;
    opts.forEach(function (ch) {
      var t = el('button', { class: 'act-tile', style: 'font-size:38px', text: ch });
      t.addEventListener('click', function () {
        if (answered) return;
        if (ch === first) {
          answered = true;
          t.classList.add('is-ok');
          wordEl.textContent = '';
          wordEl.appendChild(el('span', { style: 'color:#73a89a', text: word }));
          addStar(); sfx.ok(); sparkle();
          say(LETTER_NAMES[first] || first); praise();
          setTimeout(function () { if (S.view === 'missing') gameMissing(); }, 1700);
        } else {
          t.classList.add('is-no');
          sfx.no(); retry();
          setTimeout(function () { t.classList.remove('is-no'); }, 500);
        }
      });
      tiles.appendChild(t);
    });
    VIEW.appendChild(tiles);
  }

  /* ---------- coloring: line art pages ---------- */
  function poly(ctx, pts) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.stroke(); }
  function starPts(cx, cy, R, r, n) {
    var out = [];
    for (var i = 0; i < n * 2; i++) {
      var a = -Math.PI / 2 + i * Math.PI / n;
      var rad = i % 2 === 0 ? R : r;
      out.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]);
    }
    return out;
  }
  var PAGES = [
    {
      k: 'star', clip: 'نجمة', draw: function (ctx, w, h) { poly(ctx, starPts(w / 2, h / 2, w * 0.42, w * 0.18, 5)); }
    },
    {
      k: 'heart', clip: 'قلب', draw: function (ctx, w, h) {
        var cx = w / 2, cy = h * 0.54, s = w * 0.44;
        ctx.beginPath();
        ctx.moveTo(cx, cy + s * 0.78);
        ctx.bezierCurveTo(cx - s * 1.5, cy - s * 0.25, cx - s * 0.62, cy - s * 1.15, cx, cy - s * 0.42);
        ctx.bezierCurveTo(cx + s * 0.62, cy - s * 1.15, cx + s * 1.5, cy - s * 0.25, cx, cy + s * 0.78);
        ctx.closePath(); ctx.stroke();
      }
    },
    {
      k: 'fish', clip: 'سمكة', draw: function (ctx, w, h) {
        var cx = w * 0.46, cy = h * 0.5, rx = w * 0.3, ry = h * 0.19;
        ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
        poly(ctx, [[cx + rx * 0.92, cy], [cx + rx * 1.55, cy - ry * 0.85], [cx + rx * 1.55, cy + ry * 0.85]]);
        ctx.beginPath(); ctx.arc(cx - rx * 0.55, cy - ry * 0.22, w * 0.022, 0, Math.PI * 2); ctx.fillStyle = '#4d3533'; ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx - rx * 0.1, cy - ry * 0.9); ctx.quadraticCurveTo(cx + rx * 0.05, cy - ry * 1.5, cx + rx * 0.3, cy - ry * 0.92); ctx.stroke();
      }
    },
    {
      k: 'butterfly', clip: 'فراشة', draw: function (ctx, w, h) {
        var cx = w / 2, cy = h * 0.52;
        ctx.beginPath(); ctx.ellipse(cx - w * 0.17, cy - h * 0.13, w * 0.16, h * 0.14, -0.5, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx + w * 0.17, cy - h * 0.13, w * 0.16, h * 0.14, 0.5, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx - w * 0.15, cy + h * 0.12, w * 0.13, h * 0.11, 0.45, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx + w * 0.15, cy + h * 0.12, w * 0.13, h * 0.11, -0.45, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx, cy, w * 0.028, h * 0.2, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - w * 0.01, cy - h * 0.19); ctx.quadraticCurveTo(cx - w * 0.1, cy - h * 0.3, cx - w * 0.14, cy - h * 0.34); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + w * 0.01, cy - h * 0.19); ctx.quadraticCurveTo(cx + w * 0.1, cy - h * 0.3, cx + w * 0.14, cy - h * 0.34); ctx.stroke();
      }
    },
    {
      k: 'house', clip: 'بيت', draw: function (ctx, w, h) {
        var x = w * 0.24, y = h * 0.44, bw = w * 0.52, bh = h * 0.34;
        ctx.beginPath(); ctx.rect(x, y, bw, bh); ctx.stroke();
        poly(ctx, [[x - w * 0.05, y], [x + bw / 2, y - h * 0.22], [x + bw + w * 0.05, y]]);
        ctx.beginPath(); ctx.rect(x + bw * 0.38, y + bh * 0.42, bw * 0.24, bh * 0.58); ctx.stroke();
        ctx.beginPath(); ctx.rect(x + bw * 0.1, y + bh * 0.18, bw * 0.2, bh * 0.2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + bw * 0.2, y + bh * 0.18); ctx.lineTo(x + bw * 0.2, y + bh * 0.38); ctx.moveTo(x + bw * 0.1, y + bh * 0.28); ctx.lineTo(x + bw * 0.3, y + bh * 0.28); ctx.stroke();
      }
    },
    {
      k: 'flower', clip: 'وردة', draw: function (ctx, w, h) {
        var cx = w / 2, cy = h * 0.4, R = w * 0.13, d = w * 0.14;
        for (var i = 0; i < 6; i++) {
          var a = -Math.PI / 2 + i * Math.PI / 3;
          ctx.beginPath(); ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, R, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.beginPath(); ctx.arc(cx, cy, w * 0.075, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, cy + d + R); ctx.quadraticCurveTo(cx - w * 0.02, h * 0.78, cx, h * 0.9); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, h * 0.74); ctx.quadraticCurveTo(cx - w * 0.14, h * 0.68, cx - w * 0.16, h * 0.76); ctx.quadraticCurveTo(cx - w * 0.08, h * 0.8, cx, h * 0.74); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, h * 0.82); ctx.quadraticCurveTo(cx + w * 0.14, h * 0.76, cx + w * 0.16, h * 0.84); ctx.quadraticCurveTo(cx + w * 0.08, h * 0.88, cx, h * 0.82); ctx.stroke();
      }
    },
    {
      k: 'cat', clip: 'قطة', draw: function (ctx, w, h) {
        var cx = w / 2, cy = h * 0.54, r = w * 0.3;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        poly(ctx, [[cx - r * 0.92, cy - r * 0.42], [cx - r * 0.72, cy - r * 1.28], [cx - r * 0.18, cy - r * 0.9]]);
        poly(ctx, [[cx + r * 0.92, cy - r * 0.42], [cx + r * 0.72, cy - r * 1.28], [cx + r * 0.18, cy - r * 0.9]]);
        ctx.beginPath(); ctx.arc(cx - r * 0.36, cy - r * 0.12, r * 0.1, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx + r * 0.36, cy - r * 0.12, r * 0.1, 0, Math.PI * 2); ctx.stroke();
        poly(ctx, [[cx - r * 0.12, cy + r * 0.24], [cx + r * 0.12, cy + r * 0.24], [cx, cy + r * 0.38]]);
        ctx.beginPath(); ctx.moveTo(cx, cy + r * 0.38); ctx.lineTo(cx, cy + r * 0.5); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.06, cy + r * 0.5); ctx.quadraticCurveTo(cx - r * 0.2, cy + r * 0.62, cx - r * 0.3, cy + r * 0.5);
        ctx.moveTo(cx + r * 0.06, cy + r * 0.5); ctx.quadraticCurveTo(cx + r * 0.2, cy + r * 0.62, cx + r * 0.3, cy + r * 0.5);
        ctx.stroke();
        for (var i = -1; i <= 1; i++) {
          ctx.beginPath(); ctx.moveTo(cx + i * r * 0.3, cy + r * 0.34); ctx.lineTo(cx + i * r * 0.86, cy + r * (0.2 + i * 0.06)); ctx.stroke();
        }
      }
    },
    {
      k: 'balloon', clip: 'بالون', draw: function (ctx, w, h) {
        var cx = w / 2, cy = h * 0.42;
        ctx.beginPath(); ctx.ellipse(cx, cy, w * 0.22, h * 0.26, 0, 0, Math.PI * 2); ctx.stroke();
        poly(ctx, [[cx - w * 0.035, cy + h * 0.25], [cx + w * 0.035, cy + h * 0.25], [cx, cy + h * 0.31]]);
        ctx.beginPath(); ctx.moveTo(cx, cy + h * 0.31); ctx.quadraticCurveTo(cx - w * 0.09, h * 0.66, cx + w * 0.03, h * 0.9); ctx.stroke();
      }
    },
    {
      k: 'letterB', clip: 'حرف', draw: function (ctx, w, h) {
        ctx.save();
        ctx.font = '700 ' + Math.round(w * 0.62) + 'px "Noto Naskh Arabic","Noto Sans Arabic",system-ui,sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = Math.max(6, w * 0.014);
        ctx.strokeText('ب', w / 2, h * 0.52);
        ctx.restore();
      }
    },
    {
      k: 'number3', clip: '٣', draw: function (ctx, w, h) {
        ctx.save();
        ctx.font = '700 ' + Math.round(w * 0.6) + 'px "Noto Naskh Arabic","Noto Sans Arabic",system-ui,sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = Math.max(6, w * 0.014);
        ctx.strokeText('٣', w / 2, h * 0.52);
        ctx.restore();
      }
    }
  ];
  var PALETTE = ['#c95f5b', '#e36d42', '#d8b76a', '#a8af6d', '#7f9c7d', '#73a89a', '#5c76ad', '#987fa0', '#d99091', '#4d3533'];

  var CLEANUPS = [];
  function hexRgb(h) {
    h = h.replace('#', '');
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
  }
  function floodFill(ctx, x, y, hex) {
    var W = ctx.canvas.width, H = ctx.canvas.height;
    x = Math.round(x); y = Math.round(y);
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    var img = ctx.getImageData(0, 0, W, H), d = img.data;
    var i0 = (y * W + x) * 4;
    var tr = d[i0], tg = d[i0 + 1], tb = d[i0 + 2];
    var col = hexRgb(hex);
    if (Math.abs(tr - col.r) < 12 && Math.abs(tg - col.g) < 12 && Math.abs(tb - col.b) < 12) return;
    var tol = 52;
    var stack = [y * W + x], seen = new Uint8Array(W * H);
    while (stack.length) {
      var p = stack.pop();
      if (seen[p]) continue;
      var i = p * 4;
      if (Math.abs(d[i] - tr) > tol || Math.abs(d[i + 1] - tg) > tol || Math.abs(d[i + 2] - tb) > tol) continue;
      seen[p] = 1;
      d[i] = col.r; d[i + 1] = col.g; d[i + 2] = col.b; d[i + 3] = 255;
      var px = p % W, py = (p - px) / W;
      if (px > 0) stack.push(p - 1);
      if (px < W - 1) stack.push(p + 1);
      if (py > 0) stack.push(p - W);
      if (py < H - 1) stack.push(p + W);
    }
    ctx.putImageData(img, 0, 0);
  }

  /* ---------- game: coloring ---------- */
  function gameColor(opts) {
    var c = T();
    var pageIdx = (opts && opts.page) || 0;
    var tool = 'fill', color = PALETTE[0], undoStack = [], drawing = false, last = null;

    VIEW.appendChild(headWithBack());
    var wrap = el('div', { class: 'act-cvwrap' });
    VIEW.appendChild(wrap);

    var pageBar = el('div', { class: 'act-pagebar' }, [
      el('button', { class: 'act-icobtn', 'aria-label': 'prev', onclick: function () { sfx.tap(); setPage(pageIdx - 1); } }, ['›']),
      el('div', { class: 'act-pagename', id: 'act-pname' }),
      el('button', { class: 'act-icobtn', 'aria-label': 'next', onclick: function () { sfx.tap(); setPage(pageIdx + 1); } }, ['‹'])
    ]);
    VIEW.appendChild(pageBar);

    var sws = el('div', { class: 'act-sws' });
    PALETTE.forEach(function (hex) {
      var b = el('button', { class: 'act-sw', 'data-hex': hex, style: 'background:' + hex, 'aria-label': hex });
      b.addEventListener('click', function () {
        color = hex; sfx.tap();
        var all = sws.querySelectorAll('.act-sw');
        for (var i = 0; i < all.length; i++) all[i].classList.toggle('is-on', all[i].getAttribute('data-hex') === hex);
        if (tool === 'erase') setTool('fill');
        say(c.color);
      });
      sws.appendChild(b);
    });
    VIEW.appendChild(sws);
    sws.querySelector('.act-sw').classList.add('is-on');

    var tools = el('div', { class: 'act-tools' });
    function toolBtn(key, label, icon, fn) {
      var b = el('button', { class: 'act-tool', 'data-tool': key }, [icon ? icon + ' ' + label : label]);
      b.addEventListener('click', function () { sfx.tap(); if (fn) fn(); else setTool(key); });
      tools.appendChild(b);
      return b;
    }
    toolBtn('fill', c.color, '');
    toolBtn('brush', c.brush, '');
    toolBtn('erase', c.erase, '');
    toolBtn('undo', c.undo, '', function () { undo(); });
    toolBtn('clear', c.clear, '', function () { reset(); });
    toolBtn('save', c.save, '', function () { save(); });
    VIEW.appendChild(tools);

    var canvas = el('canvas');
    wrap.appendChild(canvas);
    var ctx = canvas.getContext('2d', { willReadFrequently: true });
    var V = 0;

    function fit() {
      var rect = wrap.getBoundingClientRect();
      var css = Math.max(200, Math.round(rect.width));
      var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      V = Math.round(css * dpr);
      canvas.width = V; canvas.height = V;
    }
    function paintPage() {
      var pg = PAGES[pageIdx];
      ctx.save();
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, V, V);
      ctx.strokeStyle = '#4d3533'; ctx.fillStyle = '#4d3533';
      ctx.lineWidth = Math.max(7, V * 0.016);
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      pg.draw(ctx, V, V);
      ctx.restore();
    }
    function setPage(i) {
      pageIdx = (i + PAGES.length) % PAGES.length;
      undoStack = [];
      paintPage();
      var nm = T().pageNames[PAGES[pageIdx].k] || PAGES[pageIdx].k;
      var nmEl = doc.getElementById('act-pname');
      nmEl.textContent = '';
      nmEl.appendChild(el('span', { text: nm + '  ' }));
      nmEl.appendChild(el('span', { style: 'direction:ltr;unicode-bidi:isolate;opacity:.7', text: (pageIdx + 1) + ' / ' + PAGES.length }));
      var clip = PAGES[pageIdx].clip;
      if (S.lang === 'ar') say(clip === '٣' ? 'ثلاثة' : clip); else tts(nm, 'en');
    }
    function setTool(k) {
      tool = k;
      var all = tools.querySelectorAll('.act-tool');
      for (var i = 0; i < all.length; i++) all[i].classList.toggle('is-on', all[i].getAttribute('data-tool') === k);
      if (k === 'fill') say(c.color === 'Fill' ? 'Fill' : 'لوّن باللمس');
      if (k === 'brush') say(S.lang === 'ar' ? 'ارسم بإصبعك' : 'Draw with your finger');
      if (k === 'erase') say(S.lang === 'ar' ? 'ممحاة' : 'Eraser');
    }
    function pushUndo() {
      try { undoStack.push(ctx.getImageData(0, 0, V, V)); if (undoStack.length > 4) undoStack.shift(); } catch (e) {}
    }
    function undo() {
      var s = undoStack.pop();
      if (s) { ctx.putImageData(s, 0, 0); sfx.tap(); }
      else { say(S.lang === 'ar' ? 'تراجع' : 'Undo'); }
    }
    function reset() {
      pushUndo(); paintPage(); sfx.tap();
      say(S.lang === 'ar' ? 'صفحة جديدة' : 'New page');
    }
    function save() {
      try {
        canvas.toBlob(function (blob) {
          if (!blob) return;
          var url = URL.createObjectURL(blob);
          var a = el('a', { href: url, download: 'coloring-' + PAGES[pageIdx].k + '.png' });
          doc.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        }, 'image/png');
        toast(T().saved);
        sfx.ok();
        say(S.lang === 'ar' ? 'حفظ الرسمة' : 'Save');
      } catch (e) {}
    }

    function pos(e) {
      var r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (V / r.width), y: (e.clientY - r.top) * (V / r.height) };
    }
    canvas.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      var p = pos(e);
      pushUndo();
      if (tool === 'fill') { floodFill(ctx, p.x, p.y, color); sfx.tap(); }
      else {
        drawing = true; last = p;
        ctx.save();
        ctx.strokeStyle = tool === 'erase' ? '#ffffff' : color;
        ctx.lineWidth = tool === 'erase' ? V * 0.085 : V * 0.042;
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 0.1, p.y + 0.1); ctx.stroke();
        ctx.restore();
      }
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!drawing) return;
      e.preventDefault();
      var p = pos(e);
      ctx.save();
      ctx.strokeStyle = tool === 'erase' ? '#ffffff' : color;
      ctx.lineWidth = tool === 'erase' ? V * 0.085 : V * 0.042;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
      ctx.restore();
      last = p;
    });
    function endStroke() { drawing = false; last = null; }
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);
    canvas.addEventListener('pointerleave', endStroke);

    var onResize = function () { fit(); paintPage(); };
    window.addEventListener('resize', onResize);
    CLEANUPS.push(function () { window.removeEventListener('resize', onResize); });

    requestAnimationFrame(function () {
      fit();
      setPage(pageIdx);
      setTool('fill');
    });
  }

  /* ---------- game: connect the dots ---------- */
  function gameDots() {
    var c = T();
    VIEW.appendChild(headWithBack());
    var prompt = el('p', { class: 'act-prompt', text: c.prompts.dots });
    VIEW.appendChild(prompt);
    var wrap = el('div', { class: 'act-dots' });
    VIEW.appendChild(wrap);
    var canvas = el('canvas');
    wrap.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var V = 0, pts = [], next = 0, finished = false;

    function layout() {
      var rect = wrap.getBoundingClientRect();
      var css = Math.max(200, Math.round(rect.width));
      var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      V = Math.round(css * dpr);
      canvas.width = V; canvas.height = V;
      var cx = V * 0.5, cy = V * 0.52, R = V * 0.42, r = V * 0.175;
      pts = [];
      for (var i = 0; i < 10; i++) {
        var a = -Math.PI / 2 + i * Math.PI / 5;
        var rad = i % 2 === 0 ? R : r;
        pts.push({ x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad, n: i + 1 });
      }
      draw();
    }
    function draw() {
      ctx.clearRect(0, 0, V, V);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, V, V);
      if (next > 1) {
        ctx.save();
        ctx.strokeStyle = '#4d3533'; ctx.lineWidth = V * 0.014; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
        for (var i = 1; i < next; i++) ctx.lineTo(pts[i].x, pts[i].y);
        if (finished) ctx.closePath();
        ctx.stroke();
        if (finished) { ctx.fillStyle = 'rgba(216,183,106,.45)'; ctx.fill(); }
        ctx.restore();
      }
      for (var j = 0; j < pts.length; j++) {
        var p = pts[j], rad = V * 0.052;
        ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fillStyle = j === next && !finished ? '#4d3533' : '#ffffff';
        ctx.fill();
        ctx.lineWidth = V * 0.01; ctx.strokeStyle = '#4d3533'; ctx.stroke();
        ctx.fillStyle = j === next && !finished ? '#fdfcfb' : '#4d3533';
        ctx.font = '700 ' + Math.round(V * 0.05) + 'px system-ui,-apple-system,sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(numLabel(p.n), p.x, p.y + V * 0.002);
      }
    }
    function hit(x, y) {
      var best = -1, bd = 1e9;
      for (var i = 0; i < pts.length; i++) {
        var d = Math.hypot(pts[i].x - x, pts[i].y - y);
        if (d < bd) { bd = d; best = i; }
      }
      return bd < V * 0.11 ? best : -1;
    }
    canvas.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      if (finished) return;
      var rect = canvas.getBoundingClientRect();
      var x = (e.clientX - rect.left) * (V / rect.width);
      var y = (e.clientY - rect.top) * (V / rect.height);
      var i = hit(x, y);
      if (i < 0) return;
      if (i === next) {
        next += 1;
        sfx.tap();
        say(numWord(pts[i].n));
        draw();
        if (next === pts.length) {
          finished = true;
          draw(); sfx.win(); sparkle(); addStar();
          say(S.lang === 'ar' ? 'وصلت كل النقاط، شوف الشكل!' : 'All dots connected!');
          prompt.textContent = c.done;
          VIEW.appendChild(el('div', { style: 'margin-top:12px;display:flex;justify-content:center' }, [
            el('button', { class: 'act-tool is-on', onclick: function () { gameDots(); } }, ['↻ ' + c.again])
          ]));
        }
      } else if (i > next) {
        sfx.no(); retry();
      }
    });
    var onResize = function () { layout(); };
    window.addEventListener('resize', onResize);
    CLEANUPS.push(function () { window.removeEventListener('resize', onResize); });
    requestAnimationFrame(function () { layout(); say(c.prompts.dots); });
  }

  /* ---------- wrap go() with cleanups ---------- */
  var _go = go;
  go = function (view, opts) {
    CLEANUPS.splice(0).forEach(function (f) { try { f(); } catch (e) {} });
    _go(view, opts);
  };

  /* ---------- entry point: pill on the game home ---------- */
  function buildEntry() {
    var c = T();
    return el('button', { id: 'act-entry', onclick: function () { sfx.tap(); open(); } }, [
      el('span', { class: 'ico', html: iconSVG('color') }),
      el('span', { class: 'txt' }, [
        el('span', { class: 't', text: c.entryT }),
        el('span', { class: 's', text: c.entryS })
      ]),
      el('span', { class: 'chev', text: '‹' })
    ]);
  }
  function ensureEntry() {
    if (doc.getElementById('act-entry')) return true;
    var root = doc.getElementById('root');
    if (!root) return false;
    var nodes = root.querySelectorAll('p,h2,h3,span,div');
    var heading = null;
    for (var i = 0; i < nodes.length; i++) {
      var t = (nodes[i].textContent || '').trim();
      if ((t === 'اختر لعبة' || t === 'Choose a game') && nodes[i].children.length === 0) { heading = nodes[i]; break; }
    }
    if (!heading || !heading.parentElement) return false;
    var container = heading.parentElement;
    var list = null;
    for (var j = 0; j < container.children.length; j++) {
      var ch = container.children[j];
      if (ch !== heading && ch.querySelectorAll('button').length >= 3) { list = ch; break; }
    }
    var entry = buildEntry();
    try {
      if (list) list.insertBefore(entry, list.firstChild);
      else container.insertBefore(entry, heading.nextSibling);
      return true;
    } catch (e) { return false; }
  }

  function mount() {
    injectCSS();
    var pill = el('button', { id: 'act-pill', onclick: function () { sfx.tap(); open(); } });
    pill.textContent = T().pill;
    doc.body.appendChild(pill);

    var shown = false, t = null;
    function check() {
      var root = doc.getElementById('root');
      if (!root) return;
      var txt = root.textContent || '';
      var onHome = /اختر لعبة|Choose a game/i.test(txt);
      var haveEntry = onHome ? ensureEntry() : false;
      if (haveEntry && shown) { shown = false; pill.classList.remove('is-on'); root.style.paddingBottom = ''; }
      if (!haveEntry && onHome !== shown) {
        shown = onHome;
        pill.classList.toggle('is-on', onHome);
        root.style.paddingBottom = onHome ? '122px' : '';
      }
    }
    var mo = new MutationObserver(function () {
      clearTimeout(t); t = setTimeout(check, 180);
    });
    var root = doc.getElementById('root');
    if (root) mo.observe(root, { childList: true, subtree: true, characterData: true });
    setTimeout(check, 300);
    setInterval(check, 1200);

    // expose for debugging / deep-link
    window.__ACT_OPEN = open;
    if (location.hash === '#activities') setTimeout(open, 400);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
