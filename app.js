/* =========================================================
   EL NOSTRE DISC (JAUME'S VERSION) — lògica
   Tot el contingut és a config.js. Aquí no cal tocar res.
   ========================================================= */
(function () {
  'use strict';
  const C = window.CONFIG;
  const T = C.tracks;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- text: escapa HTML i marca les lletres amagades [[X]] ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rich = s => esc(s).replace(/\[\[(.+?)\]\]/g, '<b class="egg">$1</b>').replace(/\n/g, '<br>');
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  /* =======================================================
     PORTADA
     ======================================================= */
  function renderCover() {
    const cv = C.cover;
    $('#cvNames').textContent = C.names;
    $('#cvYear').textContent = C.year;
    $('#cvPhoto').src = cv.photo;
    $('#cvPhoto').alt = cv.photoAlt || '';
    $('#cvSticker').textContent = cv.sticker;
    $('#cvTitle').textContent = cv.title;
    $('#cvVersion').textContent = cv.version;
    $('#cvHint').textContent = cv.hint;
    $('#startBtn').innerHTML = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M3 1.5v13l11-6.5z" fill="currentColor"/></svg>' + esc(cv.button);
    const box = $('#cvConfession');
    cv.confession.forEach((line, i) => {
      const p = el('p', '', esc(line));
      box.appendChild(p);
      setTimeout(() => p.classList.add('in'), reduced ? 0 : 700 + i * 1300);
    });
  }

  /* =======================================================
     TRACKLIST
     ======================================================= */
  function renderTracklist() {
    $('#tlKicker').textContent = C.tracklist.kicker;
    $('#tlTitle').textContent = C.tracklist.title;
    $('#tlLead').textContent = C.tracklist.lead;
    const box = $('#tlRows');
    let side = null;
    T.forEach((t, i) => {
      if (t.side !== side) { side = t.side; box.appendChild(el('h3', 'side-h', esc(C.sides[side]))); }
      const b = el('button', 'row' + (t.side === 'B' ? ' locked' : ''),
        '<span class="n">' + esc(t.n) + '</span>' +
        '<span class="tx"><span class="t">' + esc(t.title.replace(/\[\[|\]\]/g, '')) + '</span>' +
        '<span class="s">' + esc(t.song) + ' · ' + esc(t.artist) + '</span></span>' +
        '<span class="dot" style="background:' + esc(t.dot || '#F0C36A') + '"></span>');
      b.type = 'button';
      b.dataset.i = i;
      b.addEventListener('click', () => goTo(i));
      box.appendChild(b);
    });
  }

  function goTo(i) {
    const t = T[i];
    const target = (t.side === 'B' && !vaultOpen) ? $('#gate') : $('#t' + i);
    if (target) target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }

  /* =======================================================
     CAPÍTOLS
     ======================================================= */
  function renderChapters() {
    const box = $('#chapters');
    let gateDone = false;
    T.forEach((t, i) => {
      if (t.side === 'B' && !gateDone) {
        gateDone = true; box.appendChild(renderGate());
        const r = C.vault.reel;
        if (r && r.src) {       // el tràiler: primer que es veu en obrir el vault
          const rs = el('section', 'reel vaulted');
          rs.id = 'reel'; rs.hidden = true;
          rs.appendChild(el('p', 'kicker rv', esc(r.kicker)));
          rs.appendChild(el('h2', 'h-big rv', esc(r.title)));
          if (r.lead) rs.appendChild(el('p', 'lead rv', esc(r.lead)));
          rs.appendChild(clip(r, true));
          if (r.spotify) {      // la cançó del tràiler
            const pb = el('button', 'play rv',
              '<span class="play-ic" aria-hidden="true"></span>' +
              '<span><b>' + esc(r.song) + '</b><small>' + esc(r.artist) + ' · ' + esc(r.album) + '</small></span>' +
              '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>');
            pb.type = 'button'; pb.dataset.i = -3;
            pb.setAttribute('aria-label', C.ui.playLabel + ' ' + r.song);
            pb.addEventListener('click', () => playId(r.spotify, -3, true));
            rs.appendChild(pb);
          }
          box.appendChild(rs);
        }
      }
      const s = el('section', 'ch' + (t.side === 'B' ? ' vaulted' : ''));
      s.id = 't' + i;
      s.dataset.i = i;
      s.dataset.era = t.era;
      if (t.fx) s.dataset.fx = t.fx;
      if (t.side === 'B') s.hidden = true;

      if (t.fx === 'lights') s.appendChild(el('div', 'garland'));

      // capçalera
      const head = el('header', 'ch-head');
      head.appendChild(el('p', 'kicker rv', esc(t.kick || (C.sides[t.side].split('·')[0].trim() + ' · Track ' + t.n))));
      if (t.feat) head.appendChild(el('span', 'feat rv', esc(t.feat)));
      head.appendChild(el('h2', 'ch-title rv', rich(t.title)));
      if (t.when) head.appendChild(el('p', 'ch-when rv', esc(t.when)));
      s.appendChild(head);

      // fotos
      if (t.photos && t.photos.length) {
        const st = el('div', 'stack rv' + (t.side === 'B' ? ' future' : ''));
        t.photos.forEach((p, k) => {
          const f = el('figure', 'polaroid p' + k);
          const img = el('img'); img.src = p.src; img.alt = p.alt || ''; img.loading = 'lazy';
          if (p.pos) img.style.objectPosition = p.pos;
          f.appendChild(img);
          f.appendChild(el('span', '', esc(p.cap || '')));
          st.appendChild(f);
        });
        if (t.side === 'B') st.appendChild(el('span', 'stamp', esc(C.vault.stamp)));
        if (t.photos.length > 1) st.addEventListener('click', () => shuffle(st));
        s.appendChild(st);
        if (t.photos.length > 1 && i < 2) s.appendChild(el('p', 'stack-hint rv', esc(C.ui.stackHint)));
      }

      // vídeo curt (opcional)
      if (t.video) s.appendChild(clip(t.video, true));

      // botó de la cançó
      const play = el('button', 'play rv',
        '<span class="play-ic" aria-hidden="true"></span>' +
        '<span><b>' + esc(t.song) + '</b><small>' + esc(t.artist) + ' · ' + esc(t.album) + '</small></span>' +
        '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>');
      play.type = 'button';
      play.dataset.i = i;
      play.setAttribute('aria-label', C.ui.playLabel + ' ' + t.song);
      play.addEventListener('click', () => playTrack(i, true));
      s.appendChild(play);

      // l'espelma
      if (t.fx === 'candle') s.appendChild(renderCandle(t));

      // parelles: què diu la cançó / què vam viure
      const pairs = el('div', 'pairs');
      t.pairs.forEach(p => {
        const a = el('article', 'pair');
        a.appendChild(el('p', 'lab', esc(t.voice || C.ui.voice)));
        a.appendChild(el('p', 'canta', rich(p.canta)));
        a.appendChild(el('p', 'lab lab2', esc(C.ui.us)));
        if (p.msg) a.appendChild(el('div', 'msg', rich(p.msg.text) + '<small>' + esc(p.msg.when) + '</small>'));
        if (p.nos) a.appendChild(el('p', 'nos', rich(p.nos)));
        pairs.appendChild(a);
      });
      s.appendChild(pairs);

      // apunts
      if (t.notes) s.appendChild(el('aside', 'notes rv', '<p class="notes-h">' + esc(C.ui.notes) + '</p><p>' + rich(t.notes) + '</p>'));

      // següent
      const nx = T[i + 1];
      s.appendChild(el('p', 'next rv', nx
        ? esc(C.ui.next) + '<b>' + esc(nx.title.replace(/\[\[|\]\]/g, '')) + '</b>'
        : esc(C.ui.last)));
      box.appendChild(s);
    });
  }

  // un vídeo mut que es posa en marxa sol quan entra a la pantalla
  function clip(v, loop) {
    const f = el('figure', 'clip rv');
    const vid = document.createElement('video');
    vid.src = v.src; if (v.poster) vid.poster = v.poster;
    vid.muted = true; vid.playsInline = true; vid.loop = !!loop; vid.preload = 'metadata';
    vid.setAttribute('muted', ''); vid.setAttribute('playsinline', '');
    if (!loop) vid.controls = true;
    if (v.alt) vid.setAttribute('aria-label', v.alt);
    f.appendChild(vid);
    if (v.cap) f.appendChild(el('figcaption', '', esc(v.cap)));
    return f;
  }

  function shuffle(st) {
    const figs = $$('.polaroid', st);
    const top = figs.find(f => f.classList.contains('p0'));
    if (!top || st.dataset.busy) return;
    st.dataset.busy = '1';
    top.classList.add('away');
    setTimeout(() => {
      figs.forEach(f => {
        const k = +(f.className.match(/\bp(\d)\b/) || [0, 0])[1];
        f.classList.remove('p' + k);
        f.classList.add('p' + ((k - 1 + figs.length) % figs.length));
      });
      top.classList.remove('away');
      delete st.dataset.busy;
    }, 330);
  }

  function renderCandle(t) {
    const w = el('div', 'candle-wrap rv');
    const c = el('button', 'candle', '<span class="wax"></span><span class="body"><span class="wick"></span><span class="flame"></span></span>');
    c.type = 'button';
    c.setAttribute('aria-label', t.candle.label);
    const cap = el('p', 'candle-cap', esc(t.candle.before));
    c.addEventListener('click', () => {
      const down = c.classList.toggle('down');
      cap.textContent = down ? t.candle.after : t.candle.before;
    });
    w.appendChild(c); w.appendChild(cap);
    return w;
  }

  /* =======================================================
     EL VAULT
     ======================================================= */
  let vaultOpen = false;
  function renderGate() {
    const v = C.vault;
    const g = el('section', 'gate');
    g.id = 'gate';
    g.innerHTML =
      '<p class="kicker rv">' + esc(v.kicker) + '</p>' +
      '<div class="dial rv" aria-hidden="true"><span>' + esc(v.dial) + '</span></div>' +
      '<h2 class="h-big rv">' + esc(v.title) + '</h2>' +
      '<p class="lead rv">' + esc(v.lead) + '</p>' +
      '<button type="button" class="btn btn-gold rv" id="vaultBtn">' + esc(v.button) + '</button>';
    return g;
  }
  function openVault() {
    if (vaultOpen) return;
    vaultOpen = true;
    $('#gate').classList.add('open');
    burst('sparks', 90);
    setTimeout(() => {
      $$('.vaulted').forEach(s => { s.hidden = false; });
      $('#final').hidden = false;
      $$('.row.locked').forEach(r => r.classList.remove('locked'));
      paintSeams(); observeAll();
      const first = T.findIndex(t => t.side === 'B');
      ($('#reel') || $('#t' + first)).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }, reduced ? 0 : 1500);
  }

  /* =======================================================
     FINAL
     ======================================================= */
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/gi, '').toUpperCase();
  function renderFinal() {
    const f = C.final;
    $('#fnKicker').textContent = f.kicker;
    $('#fnPhoto').src = f.photo; $('#fnPhoto').alt = f.photoAlt || '';
    $('#fnCap').textContent = f.photoCap;
    if (f.video) $('#fnKicker').after(clip(f.video, false));
    const L = $('#fnLetter');
    f.letter.forEach(p => L.appendChild(el('p', 'rv', rich(p))));
    $('#fnLove').textContent = f.love;
    $('#fnSign').textContent = f.sign;
    $('#againBtn').textContent = f.again;
    $('#againBtn').addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

    const e = C.egg;
    $('#eggKicker').textContent = e.kicker;
    $('#eggLead').textContent = e.lead;
    $('#eggBtn').textContent = e.button;
    $('#eggLegend').textContent = e.legend;
    initWordle();
  }

  /* ---------- el missatge amagat, com un joc de lletres ----------
     Verd: lletra al seu lloc. Groc: hi és, en un altre lloc. Gris: no hi és.
     Intents il·limitats; cada intent queda a la vista. */
  function initWordle() {
    const e = C.egg, S = norm(C.secret), N = S.length;
    const groups = C.secret.trim().split(/\s+/).map(w => norm(w).length);
    const wd = $('#wd'), inp = $('#eggInput'), msg = $('#eggMsg');
    let row = null, cur = '', busy = false, solved = false;
    inp.setAttribute('aria-label', e.inputLabel);
    inp.maxLength = N + groups.length;

    const tiles = () => $$('.wd-t', row);
    function newRow() {
      row = el('div', 'wd-row');
      groups.forEach((g, gi) => {
        if (gi) row.appendChild(el('i', 'wd-gap'));
        for (let k = 0; k < g; k++) row.appendChild(el('span', 'wd-t'));
      });
      wd.appendChild(row);
      cur = ''; inp.value = '';
      paint();
    }
    function paint() {
      const focused = document.activeElement === inp;
      tiles().forEach((t, i) => {
        t.textContent = cur[i] || '';
        t.classList.toggle('fill', !!cur[i]);
        t.classList.toggle('cursor', focused && i === Math.min(cur.length, N - 1));
      });
    }
    function score(g) {
      const res = Array(N).fill('no'), left = {};
      for (let i = 0; i < N; i++) { if (g[i] === S[i]) res[i] = 'ok'; else left[S[i]] = (left[S[i]] || 0) + 1; }
      for (let i = 0; i < N; i++) { if (res[i] !== 'ok' && left[g[i]] > 0) { res[i] = 'mid'; left[g[i]]--; } }
      return res;
    }
    function shake() { const b = $('#eggBox'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }

    inp.addEventListener('input', () => { if (busy || solved) { inp.value = cur; return; } cur = norm(inp.value).slice(0, N); inp.value = cur; msg.textContent = ''; paint(); });
    inp.addEventListener('focus', paint);
    inp.addEventListener('blur', paint);
    $('#eggForm').addEventListener('submit', ev => {
      ev.preventDefault();
      if (busy || solved) return;
      if (cur.length < N) { msg.textContent = e.short; shake(); inp.focus(); return; }
      busy = true;
      const res = score(cur), ts = tiles(), step = reduced ? 0 : 130;
      ts.forEach((t, i) => {
        t.classList.remove('cursor');
        setTimeout(() => { t.classList.add('flip'); setTimeout(() => { t.classList.add(res[i]); t.classList.remove('flip'); }, reduced ? 0 : 130); }, i * step);
      });
      setTimeout(() => {
        busy = false;
        if (res.every(r => r === 'ok')) {
          solved = true; msg.textContent = e.right; inp.blur(); inp.disabled = true;
          $('#eggBtn').hidden = true;
          revealHidden();
        } else {
          msg.textContent = e.wrong;
          newRow();
          if (document.activeElement === inp) paint();
        }
      }, N * step + 320);
    });
    newRow();
  }
  function revealHidden() {
    const h = C.hidden, box = $('#hiddenTrack');
    if (!box.hidden) return;
    $('#htKicker').textContent = h.kicker;
    $('#htTitle').textContent = h.title;
    $('#htBody').innerHTML = h.body.map((p, i) => '<p' + (i === h.body.length - 1 ? ' class="big"' : '') + '>' + rich(p) + '</p>').join('');
    if (h.video) { const v = $('#htVideo'); v.src = h.video; v.hidden = false; v.play().catch(() => {}); }
    box.hidden = false;
    burst('sparks', 160);
    setTimeout(() => box.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }), 250);
    if (h.spotify) playId(h.spotify);
  }

  /* =======================================================
     SPOTIFY
     Un sol reproductor fix a baix. Canvia de cançó quan canvia
     el capítol. Si l'API no carrega, queda l'iframe normal.
     ======================================================= */
  const SP = { api: null, ctrl: null, uri: null, idx: -1, paused: true, pending: false, plain: false, wanted: null };
  window.onSpotifyIframeApiReady = api => { SP.api = api; if (SP.wanted != null) initPlayer(SP.wanted.i, SP.wanted.play); };
  const uriOf = i => 'spotify:track:' + T[i].spotify;

  function initPlayer(i, play) {
    if (SP.ctrl || SP.plain) return;
    if (!SP.api) {
      SP.wanted = { i, play };
      setTimeout(() => { if (!SP.api && !SP.plain) plainPlayer(i); }, 4500);
      return;
    }
    SP.wanted = null; SP.idx = i; SP.uri = uriOf(i); SP.pending = !!play;
    SP.api.createController($('#sp'), { uri: SP.uri, width: '100%', height: 80 }, ctrl => {
      SP.ctrl = ctrl;
      ctrl.addListener('ready', () => { if (SP.pending) { SP.pending = false; ctrl.play(); armNudge(); } });
      ctrl.addListener('playback_update', e => {
        const d = e.data || {};
        SP.paused = !!d.isPaused;
        document.body.classList.toggle('playing', !SP.paused);
        if (!SP.paused) nudge(false);
        syncButtons();
      });
    });
  }
  function plainPlayer(i) {
    SP.plain = true; SP.idx = i;
    $('#sp').innerHTML = '<iframe title="Spotify" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" src="https://open.spotify.com/embed/track/' +
      T[i].spotify + '?utm_source=generator&theme=0"></iframe>';
    nudge(true);
  }
  // user=true: l'ha tocat ella (sona segur). user=false: canvi de capítol.
  function playTrack(i, user) {
    if (!T[i] || !T[i].spotify) return;
    if (SP.plain) {
      if (SP.idx !== i) { SP.idx = i; $('#sp iframe').src = 'https://open.spotify.com/embed/track/' + T[i].spotify + '?utm_source=generator&theme=0'; }
      nudge(true); syncButtons(); return;
    }
    if (!SP.ctrl) { initPlayer(i, true); return; }
    const uri = uriOf(i);
    if (SP.uri === uri) {
      if (user) SP.ctrl.togglePlay();
      return;
    }
    const keep = user || !SP.paused;
    SP.uri = uri; SP.idx = i; SP.pending = keep;
    SP.ctrl.loadUri(uri);
    if (keep) setTimeout(() => { if (SP.pending) { SP.pending = false; SP.ctrl.play(); } armNudge(); }, 700);
    syncButtons();
  }
  // una cançó que no és al tracklist (la del missatge amagat)
  // idx: -2 missatge amagat, -3 tràiler. user: true si l'ha tocat ella,
  // false si és un canvi automàtic (llavors només sona si ja sonava música).
  function playId(id, idx, user) {
    idx = idx == null ? -2 : idx;
    const uri = 'spotify:track:' + id;
    if (SP.plain) {
      if (SP.idx !== idx) $('#sp iframe').src = 'https://open.spotify.com/embed/track/' + id + '?utm_source=generator&theme=0';
      SP.idx = idx; nudge(true); syncButtons(); return;
    }
    if (!SP.ctrl) return;
    if (SP.uri === uri) { SP.idx = idx; if (user) SP.ctrl.togglePlay(); syncButtons(); return; }
    const keep = user !== false || !SP.paused;
    SP.uri = uri; SP.idx = idx; SP.pending = keep;
    SP.ctrl.loadUri(uri);
    if (keep) setTimeout(() => { if (SP.pending) { SP.pending = false; SP.ctrl.play(); } armNudge(); }, 700);
    syncButtons();
  }
  let nudgeT = 0;
  function armNudge() { clearTimeout(nudgeT); nudgeT = setTimeout(() => { if (SP.paused) nudge(true); }, 2600); }
  function nudge(on) { const n = $('#dockNudge'); n.textContent = C.ui.nudge; n.classList.toggle('show', !!on); if (on) setTimeout(() => n.classList.remove('show'), 6000); }
  function syncButtons() {
    $$('.play').forEach(b => b.classList.toggle('on', +b.dataset.i === SP.idx && !SP.paused));
    $$('.row').forEach(r => r.classList.toggle('playing', +r.dataset.i === SP.idx && !SP.paused));
  }

  /* =======================================================
     OBSERVADORS: aparicions, parella activa, capítol actiu
     ======================================================= */
  let ioRv, ioPair, ioCh, ioClip, ioReel, active = -1, switchT = 0;
  function observeAll() {
    if (!('IntersectionObserver' in window)) { $$('.rv').forEach(e => e.classList.add('in')); $$('.pair').forEach(e => e.classList.add('on')); return; }
    ioRv = ioRv || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ioRv.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    ioPair = ioPair || new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { rootMargin: '-22% 0px -30% 0px' });
    ioCh = ioCh || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(+e.target.dataset.i, e.target); }), { rootMargin: '-48% 0px -48% 0px' });
    $$('.rv').forEach(e => ioRv.observe(e));
    $$('.pair').forEach(e => ioPair.observe(e));
    $$('.ch').forEach(e => ioCh.observe(e));
    ioClip = ioClip || new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { if (!v.ended && !reduced) v.play().catch(() => {}); } else v.pause();
    }), { threshold: 0.6 });
    $$('.clip video').forEach(v => ioClip.observe(v));
    // quan el tràiler entra a la pantalla, hi posa la seva cançó
    const rs = $('#reel'), rr = C.vault.reel;
    if (rs && rr && rr.spotify) {
      ioReel = ioReel || new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        active = -3; fxMode = ''; clearTimeout(switchT);
        switchT = setTimeout(() => { if (active === -3 && SP.idx !== -3) playId(rr.spotify, -3, false); }, 900);
      }), { rootMargin: '-48% 0px -48% 0px' });
      ioReel.observe(rs);
    }
  }
  function setActive(i, sec) {
    if (i === active) return;
    active = i;
    fxMode = (T[i] && T[i].fx) || '';
    clearTimeout(switchT);
    // canvia de cançó sola només si ja n'hi ha una sonant
    switchT = setTimeout(() => { if (active === i && (SP.ctrl || SP.plain) && SP.idx !== i) playTrack(i, false); }, 900);
  }
  function paintSeams() {
    const secs = [$('#tracklist')].concat($$('#chapters > section').filter(s => !s.hidden), $('#final').hidden ? [] : [$('#final')]);
    for (let k = 1; k < secs.length; k++) secs[k].style.setProperty('--prev', getComputedStyle(secs[k - 1]).backgroundColor);
  }
  function onScroll() {
    const vh = window.innerHeight;
    $$('.ch[data-fx="thread"] .pairs').forEach(p => {
      const r = p.getBoundingClientRect();
      p.style.setProperty('--p', Math.max(0, Math.min(1, (vh * 0.62 - r.top) / r.height)).toFixed(3));
    });
    // fora dels capítols no hi ha efecte de partícules
    const f = $('#final').getBoundingClientRect(), tl = $('#tracklist').getBoundingClientRect();
    if ((!$('#final').hidden && f.top < vh * 0.5) || tl.bottom > vh * 0.5) { if (active !== -1) { active = -1; fxMode = ''; } }
  }

  /* =======================================================
     PARTÍCULES: neu (Snow on the Beach), espurnes (Fearless, vault)
     ======================================================= */
  const cv = $('#fx'), cx = cv.getContext('2d');
  let W = 0, H = 0, parts = [], fxMode = '', raf = 0, dpr = 1;
  function size() { dpr = Math.min(2, window.devicePixelRatio || 1); W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; }
  function spawn(kind, anywhere) {
    const p = { k: kind, x: Math.random() * W, r: (kind === 'snow' ? 1 + Math.random() * 2.6 : 0.8 + Math.random() * 2) * dpr, a: 0.35 + Math.random() * 0.6, t: Math.random() * 6.3 };
    if (kind === 'snow') { p.y = anywhere ? Math.random() * H : -10; p.vy = (0.35 + Math.random() * 0.8) * dpr; p.vx = (Math.random() - 0.5) * 0.3 * dpr; }
    else { p.y = anywhere ? Math.random() * H : H + 10; p.vy = -(0.4 + Math.random() * 1.1) * dpr; p.vx = (Math.random() - 0.5) * 0.5 * dpr; p.life = 1; }
    return p;
  }
  function burst(kind, n) { if (reduced) return; for (let i = 0; i < n; i++) { const p = spawn(kind, true); p.y = H * (0.35 + Math.random() * 0.6); p.vy *= 2.2; p.r *= 1.5; parts.push(p); } }
  function tick() {
    raf = requestAnimationFrame(tick);
    cx.clearRect(0, 0, W, H);
    const want = fxMode === 'snow' ? 70 : fxMode === 'sparks' ? 46 : 0;
    if (!reduced && want && parts.length < want && Math.random() < 0.5) parts.push(spawn(fxMode, false));
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.t += 0.03; p.x += p.vx + Math.sin(p.t) * 0.35 * dpr; p.y += p.vy;
      if (p.k !== 'snow') p.life -= 0.004;
      const gone = p.y > H + 20 || p.y < -20 || (p.k !== 'snow' && p.life <= 0) || (p.k !== fxMode && (p.a -= 0.012) <= 0);
      if (gone) { parts.splice(i, 1); continue; }
      cx.globalAlpha = Math.max(0, p.a * (p.k === 'snow' ? 1 : p.life));
      cx.fillStyle = p.k === 'snow' ? '#ffffff' : '#F0C36A';
      if (p.k !== 'snow') { cx.shadowColor = '#F0C36A'; cx.shadowBlur = 8 * dpr; } else cx.shadowBlur = 0;
      cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.3); cx.fill();
    }
    cx.globalAlpha = 1; cx.shadowBlur = 0;
  }

  /* =======================================================
     ARRENCADA
     ======================================================= */
  function start() {
    if (document.body.classList.contains('started')) { $('#tracklist').scrollIntoView({ behavior: 'smooth' }); return; }
    document.body.classList.remove('locked');
    document.body.classList.add('started');
    $('#dock').hidden = false;
    $('#mini').hidden = false;
    initPlayer(0, true);          // el toc d'ella dona permís per sonar
    setTimeout(() => $('#tracklist').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }), reduced ? 0 : 1200);
  }

  renderCover();
  renderTracklist();
  renderChapters();
  renderFinal();
  $('#final').hidden = T.some(t => t.side === 'B');   // la carta espera darrere del vault
  paintSeams();
  observeAll();
  size(); tick();

  $('#startBtn').addEventListener('click', start);
  $('#mini').addEventListener('click', () => $('#tracklist').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }));
  document.addEventListener('click', e => { if (e.target.closest('#vaultBtn')) openVault(); });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { size(); onScroll(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else { cancelAnimationFrame(raf); tick(); } });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
})();
