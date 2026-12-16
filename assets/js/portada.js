/* Egodivergente Studio · Portada
   Sin dependencias y sin red: este archivo no hace peticiones ni envía datos. */
(function () {
  'use strict';
  var d = document, w = window, root = d.documentElement;
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function on(el, ev, fn, opt) { if (el) el.addEventListener(ev, fn, opt || false); }
  function setVar(el, name, v) {
    var s = (+v).toFixed(3), k = '_v' + name;
    if (el[k] !== s) { el[k] = s; el.style.setProperty(name, s); }
  }
  // Mantén los enlaces que apuntaban a secciones del portfolio original.
  function openPortfolioSection() {
    if (["audiovisual", "automatizacion", "axel-hub", "brujula", "cine-titulo", "contacto", "contacto-titulo", "nexus-titulo", "nombre", "perfil", "perfil-titulo", "proyectos", "proyectos-titulo", "relevo", "salud-digital", "salud-titulo"].indexOf(w.location.hash.slice(1)) < 0) return false;
    w.location.replace('/portfolio/' + w.location.hash);
    return true;
  }
  if (openPortfolioSection()) return;
  on(w, 'hashchange', openPortfolioSection);
  root.classList.add('js');
  var hasIO = 'IntersectionObserver' in w;
  var mqReduce = w.matchMedia('(prefers-reduced-motion: reduce)');
  var mqNarrow = w.matchMedia('(max-width: 900px)');
  var motion = !mqReduce.matches;
  var motionSubs = [];

  /* ── Movimiento: un solo interruptor para toda la página ── */
  var mt = $('#motionToggle');
  function setMotion(v) {
    motion = v;
    root.setAttribute('data-motion', v ? 'on' : 'off');
    if (mt) mt.setAttribute('aria-pressed', v ? 'false' : 'true');
    motionSubs.forEach(function (fn) { fn(v); });
    requestTick();
  }
  on(mt, 'click', function () { setMotion(!motion); });
  on(mqReduce, 'change', function (e) { setMotion(!e.matches); });

  /* ── Entrada de la portada ── */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { root.classList.add('is-ready'); });
  });

  /* ── Aparición al hacer scroll ── */
  var revealEls = $$('[data-reveal]');
  revealEls.forEach(function (el) {
    var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.hasAttribute('data-reveal'); });
    var i = sibs.indexOf(el);
    if (i > 0) el.style.setProperty('--d', (Math.min(i, 5) * 0.08).toFixed(2) + 's');
  });
  if (hasIO) {
    var revealIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ── Scroll: cabecera, entrada de Nexus, proceso y paralaje ── */
  var nav = $('#nav'), hero = $('#inicio'), nexus = $('#nexus'), soft = $('.soft-stage');
  var steps = $('#steps'), stepLis = $$('#steps li');
  var navSecs = $$('main > section[data-nav], footer[data-nav]');
  var ticking = false;
  function requestTick() { if (!ticking) { ticking = true; requestAnimationFrame(tick); } }
  function tick() {
    ticking = false;
    var vh = w.innerHeight, y = w.pageYOffset || root.scrollTop, i, r;
    if (nav) {
      nav.classList.toggle('is-scrolled', y > 8);
      var probe = nav.offsetHeight * 0.5, tone = 'paper';
      for (i = 0; i < navSecs.length; i++) {
        r = navSecs[i].getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) { tone = navSecs[i].getAttribute('data-nav'); break; }
      }
      if (root.getAttribute('data-nav') !== tone) root.setAttribute('data-nav', tone);
    }
    if (hero) hero.classList.toggle('is-away', hero.getBoundingClientRect().bottom < 0);
    if (nexus) {
      /* La sala se abre al entrar: de tarjeta redondeada a pantalla completa */
      var k = 0;
      if (motion) k = clamp((nexus.getBoundingClientRect().top - vh * 0.3) / (vh * 0.7), 0, 1);
      setVar(nexus, '--k', k);
    }
    if (soft) {
      var sp = 0;
      if (motion) {
        r = soft.getBoundingClientRect();
        if (r.bottom > -120 && r.top < vh + 120) sp = clamp((vh / 2 - (r.top + r.height / 2)) / vh, -1, 1);
      }
      setVar(soft, '--sp', sp);
    }
    if (steps) {
      r = steps.getBoundingClientRect();
      var narrow = mqNarrow.matches, h = Math.max(1, r.height), pp = 1;
      if (motion) pp = narrow ? clamp((vh * 0.62 - r.top) / h, 0, 1) : clamp((vh * 0.84 - r.top) / (vh * 0.46), 0, 1);
      setVar(steps, '--pp', pp);
      stepLis.forEach(function (li, n) {
        var at = narrow ? (li.offsetTop + 21) / h : (n + 0.12) / stepLis.length;
        li.classList.toggle('is-hit', pp >= at);
      });
    }
  }
  on(w, 'scroll', requestTick, { passive: true });
  on(w, 'resize', requestTick);

  /* ── Particulares / Empresas ── */
  var aud = $('#audSwitch'), audBtns = $$('#audSwitch button'), copyEls = $$('[data-copy]');
  var COPY = { p: {}, e: {
    'software.d': 'Aplicaciones y herramientas internas para organizar reservas, preparar presupuestos o automatizar tareas repetitivas.',
    'software.x': ['Una aplicación para gestionar reservas o turnos', 'Presupuestos en PDF a partir de tu tarifa', 'Un prototipo de producto para enseñar o probar'],
    'diseno.d': 'Una web, una demo o un dossier que ayude a tus clientes a entender la oferta y dar el siguiente paso.',
    'diseno.x': ['Rediseño de webs y páginas de producto', 'Demos interactivas y presentaciones de venta', 'Catálogos, propuestas e informes en PDF'],
    'video.d': 'Vídeos para presentar tu marca, enseñar tu producto en acción o explicar un proceso a tu equipo.',
    'video.x': ['Vídeos de lanzamiento y demostraciones de producto', 'Edición de entrevistas, formación y vídeo corporativo', 'Una pieza de marca desde cero'],
    'redes.d': 'Campañas y piezas sueltas, adaptadas a cada formato y listas para publicar.',
    'redes.x': ['Fotos, anuncios y vídeos verticales para redes', 'Una campaña de lanzamiento en varias piezas', 'Plantillas para publicar con la misma línea'],
    'combo': '¿Vas a lanzar una aplicación? Primero puedes probar el prototipo y después encargar un vídeo con las pantallas que apruebes.'
  } };
  copyEls.forEach(function (el) {
    COPY.p[el.getAttribute('data-copy')] = el.tagName === 'UL'
      ? $$('li', el).map(function (li) { return li.textContent; })
      : el.textContent;
  });
  var audNow = 'p', swapTimer = 0;
  function fill(el, v) {
    if (Array.isArray(v)) {
      el.textContent = '';
      v.forEach(function (t) { var li = d.createElement('li'); li.textContent = t; el.appendChild(li); });
    } else el.textContent = v;
  }
  function setAud(a, fromForm) {
    if ((a !== 'p' && a !== 'e') || a === audNow) return;
    audNow = a;
    if (aud) aud.setAttribute('data-aud', a);
    audBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-aud') === a ? 'true' : 'false'); });
    clearTimeout(swapTimer);
    var apply = function () {
      copyEls.forEach(function (el) {
        var v = COPY[a][el.getAttribute('data-copy')];
        if (v !== undefined) fill(el, v);
        el.classList.remove('swap');
      });
    };
    if (motion) { copyEls.forEach(function (el) { el.classList.add('swap'); }); swapTimer = setTimeout(apply, 230); }
    else apply();
    if (!fromForm) syncFormAud(a);
  }
  audBtns.forEach(function (b) { on(b, 'click', function () { setAud(b.getAttribute('data-aud')); }); });

  /* ── Índice de encargos ── */
  var idx = $$('.enc-index a');
  if (idx.length && hasIO) {
    var spyIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = '#' + e.target.id;
        idx.forEach(function (a) { a.classList.toggle('is-on', a.getAttribute('href') === id); });
      });
    }, { rootMargin: '-38% 0px -58% 0px', threshold: 0 });
    $$('.enc').forEach(function (el) { spyIO.observe(el); });
  }

  /* ── Antes y después ── */
  var ba = $('#ba'), baRange = $('#baRange'), baTabs = $$('.ba-tabs button'), baOld = $('#baOld'), baNew = $('#baNew');
  var baTouched = false, baRaf = 0;
  var BA = {
    web: ['La actividad y el precio quedan enterrados en el párrafo de bienvenida.', 'La propuesta, el coste y el siguiente paso se leen juntos.'],
    demo: ['La explicación empieza con un recorrido por el menú.', 'La demo se centra en la tarea: elegir fecha y reservar.'],
    pdf: ['Coste, duración y material necesario están mezclados.', 'Una ficha de lectura rápida distingue los requisitos de lo que incluye el precio.']
  };
  function baSweep() {
    cancelAnimationFrame(baRaf);
    if (!motion || !ba) return;
    var keys = [+baRange.value, 76, 24, 42], seg = 620, t0 = 0;
    baRaf = requestAnimationFrame(function step(ts) {
      if (!t0) t0 = ts;
      var t = (ts - t0) / seg, i = Math.min(keys.length - 2, Math.floor(t)), f = clamp(t - i, 0, 1);
      f = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
      var x = keys[i] + (keys[i + 1] - keys[i]) * f;
      baRange.value = Math.round(x);
      ba.style.setProperty('--x', x.toFixed(2));
      if (t < keys.length - 1) baRaf = requestAnimationFrame(step);
    });
  }
  if (ba && baRange) {
    on(baRange, 'input', function () { baTouched = true; cancelAnimationFrame(baRaf); ba.style.setProperty('--x', baRange.value); });
    on(baRange, 'pointerdown', function () { baTouched = true; cancelAnimationFrame(baRaf); });
    baTabs.forEach(function (b) {
      on(b, 'click', function () {
        var m = b.getAttribute('data-mode');
        if (!BA[m]) return;
        ba.setAttribute('data-mode', m);
        baTabs.forEach(function (t) { t.setAttribute('aria-pressed', t === b ? 'true' : 'false'); });
        baOld.textContent = BA[m][0]; baNew.textContent = BA[m][1];
        baSweep();
      });
    });
    if (hasIO) {
      var baIO = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        baIO.disconnect();
        if (!baTouched) baSweep();
      }, { threshold: 0.6 });
      baIO.observe(ba);
    }
  }

  /* ── Fotogramas de «Luces Altas» ── */
  var reel = $('#reel'), rf = $$('#reel .reel-f'), rb = $$('#reel .reel-bars i');
  var REEL_MS = 3400, ri = 0, rTimer = 0, rVis = false;
  function reelShow(i) {
    ri = i;
    rf.forEach(function (f, j) { f.classList.toggle('is-on', j === i); });
    rb.forEach(function (b, j) { b.classList.remove('is-on'); b.classList.toggle('is-done', j < i); });
    void reel.offsetWidth;
    if (rb[i]) rb[i].classList.add('is-on');
  }
  function reelSync() {
    if (!reel) return;
    var run = rVis && motion && !d.hidden;
    if (run && !rTimer) { reelShow(ri); rTimer = setInterval(function () { reelShow((ri + 1) % rf.length); }, REEL_MS); }
    else if (!run && rTimer) { clearInterval(rTimer); rTimer = 0; }
  }
  if (reel && rf.length > 1) {
    reel.style.setProperty('--reel-d', REEL_MS + 'ms');
    if (hasIO) new IntersectionObserver(function (es) { rVis = es[0].isIntersecting; reelSync(); }, { threshold: 0.35 }).observe(reel);
    else rVis = true;
    motionSubs.push(reelSync);
  }

  /* ── Nexus: nueve planos sobre una línea de tiempo ── */
  var stage = $('#gStage'), pls = $$('#gStage .pl'), N = pls.length;
  var gPrev = $('#gPrev'), gNext = $('#gNext'), gNow = $('#gNow'), gPlay = $('#gPlay');
  var gTc = $('#gTc'), gHead = $('#gHead'), gLive = $('#gLive');
  var clips = $$('#gTrack .clip'), scenes = $$('.g-scenes button');
  var DUR = 7000, PER_SCENE = 3;
  var cur = 0, target = 0, want = false, ended = false, touched = false, autoDone = false, gVis = false;
  var playT = 0, playRaf = 0, lastTs = 0, painting = false, autoScroll = false, autoT = 0, settleT = 0, pressing = false, drag = null;

  function frac() { return clamp(stage.scrollLeft / (stage.clientWidth || 1), 0, N - 1); }
  function headAt(t) {
    t = clamp(t, 0, N);
    var i = Math.min(N - 1, Math.floor(t)), c = clips[i];
    if (!c || !gHead) return;
    setVar(gHead, '--x', c.offsetLeft + (t - i) * c.offsetWidth);
    var s = Math.floor(t * DUR / 1000 + 0.001), txt = pad2(Math.floor(s / 60)) + ':' + pad2(s % 60);
    if (gTc && gTc.textContent !== txt) gTc.textContent = txt;
  }
  function ui() {
    if (gNow) gNow.textContent = pad2(cur + 1);
    [[gPrev, cur === 0, gNext], [gNext, cur === N - 1, gPrev]].forEach(function (b) {
      if (!b[0]) return;
      if (b[1] && d.activeElement === b[0] && b[2]) b[2].focus();
      b[0].disabled = b[1];
    });
    clips.forEach(function (c, i) { if (i === cur) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current'); });
    var sc = Math.floor(cur / PER_SCENE);
    scenes.forEach(function (b, i) { if (i === sc) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    if (touched && !want && gLive) gLive.textContent = 'Plano ' + pls[cur].getAttribute('aria-label');
  }
  function paint() {
    painting = false;
    var f = frac();
    for (var i = 0; i < N; i++) {
      var p = clamp(i - f, -1, 1), a = Math.abs(p);
      setVar(pls[i], '--p', motion ? p : 0);
      setVar(pls[i], '--a', motion ? a : 0);
      setVar(pls[i], '--o', motion ? 1 - a : 1);
    }
    var n = Math.round(f);
    if (n !== cur) { cur = n; ui(); }
    if (!want) headAt(f);
  }
  function requestPaint() { if (!painting) { painting = true; requestAnimationFrame(paint); } }
  /* El desplazamiento que lanza la propia página (botones, clips, recorrido) no cuenta
     como gesto de quien mira: solo el dedo, la rueda o el arrastre paran la reproducción */
  function goTo(i, instant) {
    i = clamp(i, 0, N - 1);
    autoScroll = true;
    clearTimeout(autoT); autoT = setTimeout(function () { autoScroll = false; }, 2600);
    stage.scrollTo({ left: i * stage.clientWidth, behavior: motion && !instant ? 'smooth' : 'auto' });
  }
  function autoGo(i, instant) { target = i; goTo(i, instant); }
  function running() { return want && gVis && !d.hidden; }
  function syncPlay() {
    if (running()) { if (!playRaf) { lastTs = 0; playRaf = requestAnimationFrame(loop); } }
    else if (playRaf) { cancelAnimationFrame(playRaf); playRaf = 0; }
  }
  function setWant(v) {
    want = v;
    if (gPlay) gPlay.setAttribute('aria-pressed', v ? 'true' : 'false');
    syncPlay();
  }
  function stop() { if (want) setWant(false); }
  function loop(ts) {
    playRaf = 0;
    if (!running()) return;
    if (lastTs) playT += Math.min(120, ts - lastTs) / DUR;
    lastTs = ts;
    if (playT >= N) { playT = N; headAt(N); ended = true; setWant(false); return; }
    var i = Math.floor(playT);
    if (i !== target) autoGo(i);
    headAt(playT);
    playRaf = requestAnimationFrame(loop);
  }
  function user(i) {
    touched = true; ended = false; stop();
    target = clamp(i, 0, N - 1);
    goTo(target);
    if (target === cur) ui();
  }
  function settle() {
    var done = false;
    var fin = function () {
      if (done) return;
      done = true; stage.removeEventListener('scrollend', fin); stage.classList.remove('is-settle');
    };
    stage.classList.remove('is-drag'); stage.classList.add('is-settle');
    stage.addEventListener('scrollend', fin);
    setTimeout(fin, 900);
  }

  if (stage && N) {
    on(gPrev, 'click', function () { user(target - 1); });
    on(gNext, 'click', function () { user(target + 1); });
    clips.concat(scenes).forEach(function (b) { on(b, 'click', function () { user(+b.getAttribute('data-go')); }); });
    on(gPlay, 'click', function () {
      touched = true;
      if (want) { stop(); return; }
      if (ended) { ended = false; playT = 0; autoGo(0, true); }
      else if (Math.floor(playT) !== target) playT = target;
      setWant(true);
    });
    on(stage, 'keydown', function (e) {
      var to = e.key === 'ArrowRight' ? target + 1 : e.key === 'ArrowLeft' ? target - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? N - 1 : null;
      if (to === null) return;
      e.preventDefault(); user(to);
    });
    on(stage, 'scroll', function () {
      if (want && (!autoScroll || pressing)) { touched = true; stop(); }
      requestPaint();
      clearTimeout(settleT);
      settleT = setTimeout(function () { if (!drag && !want) target = cur; }, 160);
    }, { passive: true });
    on(stage, 'scrollend', function () { autoScroll = false; });
    on(stage, 'touchstart', function () { pressing = true; }, { passive: true });
    on(stage, 'touchend', function () { pressing = false; }, { passive: true });
    on(stage, 'touchcancel', function () { pressing = false; }, { passive: true });
    on(stage, 'wheel', function (e) { if (want && Math.abs(e.deltaX) > Math.abs(e.deltaY)) { touched = true; stop(); } }, { passive: true });

    /* Arrastre con ratón; en táctil manda el scroll nativo */
    on(stage, 'pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      touched = true; stop();
      drag = { x: e.clientX, left: stage.scrollLeft, i: cur, moved: false, id: e.pointerId };
    });
    on(w, 'pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 5) {
        drag.moved = true; stage.classList.add('is-drag');
        var sel = w.getSelection && w.getSelection(); if (sel && sel.removeAllRanges) sel.removeAllRanges();
      }
      if (drag.moved) stage.scrollLeft = drag.left - dx;
    });
    var endDrag = function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var g = drag; drag = null;
      if (!g.moved) return;
      var dx = e.clientX - g.x, to = g.i;
      if (Math.abs(dx) > Math.min(140, stage.clientWidth * 0.12)) to = g.i + (dx < 0 ? 1 : -1);
      target = clamp(to, 0, N - 1);
      settle(); goTo(target);
    };
    on(w, 'pointerup', endDrag);
    on(w, 'pointercancel', endDrag);

    if (hasIO) {
      new IntersectionObserver(function (es) {
        var e = es[0], rootH = e.rootBounds ? e.rootBounds.height : w.innerHeight;
        gVis = e.isIntersecting && e.intersectionRect.height >= Math.min(e.boundingClientRect.height * 0.5, rootH * 0.5);
        if (gVis && motion && !touched && !autoDone) { autoDone = true; playT = cur; setWant(true); }
        else syncPlay();
      }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] }).observe(stage);
    } else gVis = true;
    motionSubs.push(function (v) { if (!v) stop(); requestPaint(); });
    on(w, 'resize', function () {
      stage.scrollLeft = target * stage.clientWidth;
      requestPaint();
      if (want) headAt(playT);
    });
  }
  on(d, 'visibilitychange', function () { reelSync(); if (stage && N) syncPlay(); });

  /* ── Ficha técnica: cifras ── */
  function miles(n) { var s = String(n); return s.length > 3 ? s.slice(0, -3) + '\u2009' + s.slice(-3) : s; }
  function countUp(el) {
    var n = +el.getAttribute('data-n'), t0 = 0;
    if (!motion || !n) return;
    requestAnimationFrame(function step(ts) {
      if (!t0) t0 = ts;
      var t = clamp((ts - t0) / 1500, 0, 1);
      el.textContent = miles(Math.round(n * (1 - Math.pow(1 - t, 4))));
      if (t < 1) requestAnimationFrame(step);
    });
  }
  if (hasIO) {
    var statIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { statIO.unobserve(e.target); countUp(e.target); } });
    }, { threshold: 0.6 });
    $$('.stat b[data-n]').forEach(function (el) { statIO.observe(el); });
  }

  /* ── Hoja de encargo: borrador local, nunca se envía ── */
  var form = $('#briefForm'), sheet = $('#sheet'), fIdea = $('#fIdea'), fFecha = $('#fFecha');
  var shMsg = $('#shMsg'), shDate = $('#shDate');
  var sh = { para: $('#shPara'), que: $('#shQue'), partida: $('#shPartida'), idea: $('#shIdea'), fecha: $('#shFecha') };
  var NO_SE = 'Aún no lo sé';
  function picked(name) { return $$('input[name="' + name + '"]:checked', form).map(function (i) { return i.value; }); }
  function put(el, text, empty, quiet) {
    var t = text || empty;
    if (!el || el.textContent === t) return;
    el.textContent = t;
    el.classList.toggle('is-empty', !text);
    if (!quiet) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
  }
  function syncSheet(quiet) {
    if (!form) return;
    put(sh.para, picked('para')[0], 'Por decidir', quiet);
    put(sh.que, picked('que').join(' · '), 'Por decidir', quiet);
    put(sh.partida, picked('partida')[0], 'Por decidir', quiet);
    put(sh.idea, fIdea.value.replace(/\s+/g, ' ').trim(), 'Escríbela en el formulario', quiet);
    put(sh.fecha, fFecha.value.trim(), 'Sin fecha', quiet);
    if (!quiet && sheet) sheet.classList.add('is-live');
    if (shMsg) shMsg.textContent = '';
  }
  function syncFormAud(a) {
    if (!form) return;
    var v = a === 'e' ? 'Una empresa' : 'Un particular';
    $$('input[name="para"]', form).forEach(function (i) { i.checked = i.value === v; });
    syncSheet(true);
  }
  function draft() {
    return ['HOJA DE ENCARGO · BORRADOR · ' + shDate.textContent,
      'Para: ' + sh.para.textContent,
      'Necesito: ' + sh.que.textContent,
      'Punto de partida: ' + sh.partida.textContent,
      'Idea: ' + (fIdea.value.trim() || 'Sin escribir'),
      'Fecha: ' + sh.fecha.textContent,
      '', 'Egodivergente Studio'].join('\n');
  }
  function legacyCopy(text) {
    var ta = d.createElement('textarea'), ok = false;
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    d.body.appendChild(ta); ta.select();
    try { ok = d.execCommand('copy'); } catch (err) { ok = false; }
    d.body.removeChild(ta);
    return ok;
  }
  if (form) {
    var now = new Date();
    if (shDate) {
      shDate.textContent = pad2(now.getDate()) + '/' + pad2(now.getMonth() + 1) + '/' + now.getFullYear();
      shDate.setAttribute('datetime', now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate()));
    }
    on(form, 'change', function (e) {
      var t = e.target;
      if (t.name === 'que' && t.checked) {
        $$('input[name="que"]', form).forEach(function (i) {
          if (i !== t && (t.value === NO_SE || i.value === NO_SE)) i.checked = false;
        });
      }
      if (t.name === 'para') setAud(t.value === 'Una empresa' ? 'e' : 'p', true);
      syncSheet();
    });
    on(form, 'input', function (e) { if (e.target === fIdea || e.target === fFecha) syncSheet(); });
    on(form, 'submit', function (e) { e.preventDefault(); });
    on($('#shCopy'), 'click', function () {
      var text = draft();
      var say = function (ok) { shMsg.textContent = ok ? 'Borrador copiado.' : 'No se pudo copiar desde aquí.'; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { say(true); }, function () { say(legacyCopy(text)); });
      } else say(legacyCopy(text));
    });
  }

  /* ── Arranque ── */
  setMotion(motion);
  if (stage && N) { ui(); paint(); }
  syncSheet(true);
  tick();
})();
