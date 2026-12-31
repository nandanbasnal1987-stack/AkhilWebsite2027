
window.__ext = ({ reduce, onScroll, esc }) => {
  /* ---- Ask Akhil AI: answers from the product guide on this page ---- */
  const KB = [
    { k: /(hospital|hmis|his\b|ipd|bed|ward|admission|discharge|pharmacy|mis\b|nabh)/i, a: 'For a hospital, start with Miracle HIS: OPD, IPD, billing, pharmacy, stores and MIS on one patient record. If you would rather not run your own servers, the same system is available as Miracle on Cloud.', l: ['Explore Miracle HIS', '/miracle-his'] },
    { k: /(cloud|server|hosting|saas|subscription|go live|quick)/i, a: 'Miracle on Cloud is our cloud hospital management system for hospitals that want to go live quickly without running their own servers.', l: ['Explore Miracle on Cloud', 'https://akhilsystems.com/Moc/'] },
    { k: /(clinic|emr|ehr|opd|prescription|doctor|consult|template|ophthal|eye)/i, a: 'Clinics and OPDs use Augastam EMR for smart templates, dynamic reports and one patient journey, and Augastam Clinical for point-of-care decision support.', l: ['Explore Augastam EMR', '/augastam-his'] },
    { k: /(lab|lis\b|sample|analy[sz]er|pathology|blood|test result)/i, a: 'Miracle LIS runs the lab from sample collection to signed report, with analyser interfaces and home-collection tracking.', l: ['See Miracle LIS', 'MiracleLIS.html'] },
    { k: /(radiolog|ris\b|pacs|dicom|scan|x-?ray|mri|ct\b|ultrasound|usg|pcpndt|form f)/i, a: 'Miracle RIS takes every scan from order to signed report: modality scheduling, DICOM worklists, structured reporting and PCPNDT Form F, connected to your PACS.', l: ['See Miracle RIS', '/miracle-ris'] },
    { k: /(app|mobile|phone|android|ios|patient app|cxo|phlebotom)/i, a: 'We have four mobile apps on the same record: the Patient app, Doctor app, CXO app for leadership and the Phlebotomy app for home collection.', l: ['See the apps', '/patient-app'] },
    { k: /augnity/i, a: 'Augnity AI is our AI suite: Ambient AI, Scribe, OCR and Visit Summary. It is built into Augastam EMR and Miracle HIS, and it can be integrated with the HIS or EMR you already use.', l: ['See the Augnity AI suite', '#augastam-ai'] },
    { k: /(\bai\b|artificial|scribe|voice|dictat|automat)/i, a: 'Akhil AI is built into our products. It drafts notes and reports, checks lab results and flags risks, and a qualified person always makes the final call.', l: ['Read about Akhil AI', '#ai'] },
    { k: /(abdm|abha|hl7|fhir|integrat|connect|interface)/i, a: 'Akhil products share one patient record and connect to analysers, scanners and PACS through HL7 and DICOM. Our team can walk you through ABDM and other integrations in a demo.', l: ['Ask our team about integrations', '/contact-us'] },
    { k: /(price|pricing|cost|quote|demo|trial|contact|call|sales)/i, a: 'Pricing depends on your departments, users and deployment. The quickest way is a demo with our team, set up around your hospital.', l: ['Book a demo', '/contact-us'] }
  ];
  const panel = document.getElementById('ask-panel'), log = document.getElementById('ask-log'), dock = document.getElementById('ask-dock');
  const forms = [...document.querySelectorAll('form.ask')];
  function open() { panel.hidden = false; requestAnimationFrame(() => panel.classList.add('on')); document.getElementById('ask-in-p').focus(); }
  function close() { panel.classList.remove('on'); setTimeout(() => { panel.hidden = true; }, reduce ? 0 : 250); }
  function bubble(cls, html) { const d = document.createElement('div'); d.className = 'msg ' + cls; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function answer(q) {
    q = q.trim(); if (!q) return;
    if (panel.hidden) open();
    bubble('me', esc(q));
    const t = bubble('bot typing', '<i></i><i></i><i></i>');
    const hit = KB.find((e) => e.k.test(q));
    setTimeout(() => {
      t.classList.remove('typing');
      t.innerHTML = hit ? `${esc(hit.a)}<a href="${hit.l[1]}">${esc(hit.l[0])} →</a>` : 'I can answer questions about Akhil products: hospital, clinic, lab and radiology software, mobile apps and Akhil AI. For anything else, our team is happy to help.<a href="/contact-us">Talk to an expert →</a>';
      log.scrollTop = log.scrollHeight;
    }, reduce ? 0 : 650);
  }
  forms.forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); const i = f.querySelector('input'); answer(i.value); i.value = ''; }));
  document.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => answer(b.dataset.q)));
  dock.addEventListener('click', (e) => { if (e.target.closest('input,button[type=submit]')) return; open(); });
  dock.querySelector('input').addEventListener('focus', open);
  document.getElementById('ask-x').addEventListener('click', close);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) close(); });
  /* the dock appears once the hero is behind you, and steps aside at the footer */
  const hero = document.getElementById('hero'), foot = document.querySelector('.foot');
  let pastHero = false, atFoot = false;
  const sync = () => dock.classList.toggle('show', pastHero && !atFoot);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; sync(); }, { threshold: 0.05 }).observe(hero);
  new IntersectionObserver(([e]) => { atFoot = e.isIntersecting; sync(); }).observe(foot);

  /* ---- people photos drift gently with the scroll ---- */
  const par = [...document.querySelectorAll('[data-par]')];
  if (!reduce && par.length) {
    const paint = () => par.forEach((el) => { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const k = ((r.top + r.height / 2) / innerHeight - 0.5); el.style.transform = `translate3d(0, ${(k * -parseFloat(el.dataset.par)).toFixed(1)}px, 0) scale(1.12)`; });
    onScroll(paint); paint();
  }

  /* ---- product screens: tabs swap the screenshot ---- */
  const st = [...document.querySelectorAll('.scr-tabs button')], sv = [...document.querySelectorAll('.scr-v')];
  st.forEach((b, i) => b.addEventListener('click', () => { st.forEach((x, j) => x.setAttribute('aria-selected', j === i)); sv.forEach((v, j) => v.classList.toggle('on', j === i)); }));
};

window.__ext2 = ({ reduce, onScroll }) => {
  /* ---- hero: the last words type themselves, like eka.care ---- */
  const tw = document.getElementById('tw');
  if (tw) {
    const words = tw.dataset.words.split('|');
    if (!reduce) {
      let w = 0, n = words[0].length, del = false;
      const tick = () => {
        const word = words[w];
        if (!del) { n++; tw.textContent = word.slice(0, n); if (n >= word.length) { del = true; return setTimeout(tick, 1900); } return setTimeout(tick, 70); }
        n--; tw.textContent = word.slice(0, Math.max(0, n));
        if (n <= 0) { del = false; w = (w + 1) % words.length; return setTimeout(tick, 280); }
        setTimeout(tick, 34);
      };
      setTimeout(() => { del = true; tick(); }, 2600);
    }
  }

  /* ---- header turns into a floating bar once you scroll ---- */
  const bar = document.getElementById('hdr');
  const fl = () => bar.classList.toggle('float', scrollY > 60);
  onScroll(fl); fl();

  /* ---- section headings: words sharpen into place, one after another ---- */
  const heads = [...document.querySelectorAll('.sec-head h2, .dx-head h2, .film-head h2')];
  heads.forEach((h) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((t) => { if (!t) return; if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; } const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = t; frag.appendChild(s); });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) {
          if (/grad/.test(c.className)) { c.classList.add('w'); c.style.setProperty('--i', i++); } else walk(c);
        }
      });
    };
    walk(h); h.classList.add('wr');
  });
  const wio = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); wio.unobserve(en.target); } }), { threshold: 0.4 });
  heads.forEach((h) => wio.observe(h));

  /* ---- cards that rise at different speeds and settle together ---- */
  const rise = [...document.querySelectorAll('[data-rise]')];
  if (!reduce && rise.length && matchMedia('(min-width: 64rem)').matches) {
    const paint = () => rise.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.85)));
      el.style.translate = `0 ${((1 - p) * parseFloat(el.dataset.rise)).toFixed(1)}px`;
    });
    onScroll(paint); paint();
  }

  /* ---- stories: the card in front is in focus, the others step back ---- */
  const sr = document.getElementById('srail');
  if (sr) {
    const lis = [...sr.querySelectorAll('li')];
    const focus = () => {
      const pad = parseFloat(getComputedStyle(sr.querySelector('ul')).paddingLeft) || 0;
      const x = sr.scrollLeft + pad;
      let best = 0, bd = 1e9;
      lis.forEach((li, k) => { const d = Math.abs(li.offsetLeft - x); if (d < bd) { bd = d; best = k; } });
      if (sr.scrollLeft > sr.scrollWidth - sr.clientWidth - 4) best = lis.length - 1;
      lis.forEach((li, k) => li.classList.toggle('dim', k !== best));
    };
    sr.addEventListener('scroll', () => requestAnimationFrame(focus), { passive: true }); addEventListener('resize', focus); focus();
    lis.forEach((li) => li.addEventListener('click', (e) => { if (li.classList.contains('dim')) { e.preventDefault(); const pad = parseFloat(getComputedStyle(sr.querySelector('ul')).paddingLeft) || 0; sr.scrollTo({ left: li.offsetLeft - pad, behavior: reduce ? 'auto' : 'smooth' }); } }));
  }
};

window.__ext8 = ({ reduce }) => {
  /* ---- Products mega menu: opens on click (and on hover with a mouse), preview follows the pointer or focus ---- */
  const btn = document.getElementById('pm-btn'), pm = document.getElementById('pm'), hdr = document.getElementById('hdr');
  if (!btn || !pm) return;
  const items = [...pm.querySelectorAll('.pm-it, .pm-aic')];
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const mobile = matchMedia('(max-width: 64rem)');
  let open = false, hoverT = 0;
  const setOpen = (v, focusFirst) => {
    if (v === open) return; open = v;
    btn.setAttribute('aria-expanded', v); hdr.classList.toggle('pm-open', v); document.body.classList.toggle('pm-lock', v);
    if (v) { pm.hidden = false; requestAnimationFrame(() => pm.classList.add('in')); if (focusFirst) pm.querySelector('.pm-it').focus(); }
    else { pm.classList.remove('in'); setTimeout(() => { if (!open) pm.hidden = true; }, reduce ? 0 : 220); }
  };
  btn.addEventListener('click', () => setOpen(!open, false));
  btn.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true, true); } });
  /* with a mouse, hovering the Products link opens it; a short delay stops it flickering as the pointer passes */
  const enter = () => { if (!fine.matches || mobile.matches) return; clearTimeout(hoverT); hoverT = setTimeout(() => setOpen(true), 120); };
  const leave = () => { if (!fine.matches || mobile.matches) return; clearTimeout(hoverT); hoverT = setTimeout(() => setOpen(false), 260); };
  [btn, pm].forEach((el) => { el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave); });
  items.forEach((it) => it.addEventListener('click', () => setOpen(false)));
  document.addEventListener('click', (e) => { if (open && !pm.contains(e.target) && !btn.contains(e.target)) setOpen(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) { setOpen(false); btn.focus(); } });
  /* arrow keys move through the products */
  pm.addEventListener('keydown', (e) => {
    if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    const list = items, i = list.indexOf(document.activeElement);
    if (i < 0) return; e.preventDefault();
    list[(i + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length].focus();
  });
  document.getElementById('pm-back').addEventListener('click', () => { setOpen(false); btn.focus(); });
};

/* ---- editorial footer: the wordmark fills the width, rises in, and its letters part around the pointer ---- */
(function () {
  const w = document.getElementById('ft2-word'); if (!w) return;
  const L = [...w.querySelectorAll('span')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fit = () => {
    w.style.fontSize = '100px';
    const inner = L.reduce((a, s) => a + s.getBoundingClientRect().width, 0) || 1, cs = getComputedStyle(w);
    const room = w.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    w.style.fontSize = (100 * room / inner * .985).toFixed(2) + 'px';
  };
  addEventListener('resize', fit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); fit();
  new IntersectionObserver(([e]) => { if (e.isIntersecting) w.classList.add('in'); }, { threshold: .25 }).observe(w);
  if (reduce || matchMedia('(hover: none)').matches) return;
  let tx = L.map(() => 0), goal = L.map(() => 0), raf = 0;
  const tick = () => {
    let moving = false;
    L.forEach((s, k) => { tx[k] += (goal[k] - tx[k]) * .14; if (Math.abs(goal[k] - tx[k]) > .1) moving = true; s.style.setProperty('--x', tx[k].toFixed(2) + 'px'); });
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  w.addEventListener('pointermove', (e) => {
    const fs = parseFloat(w.style.fontSize) || 200;
    L.forEach((s, k) => {
      const r = s.getBoundingClientRect(), cx = r.left + r.width / 2 - (tx[k] || 0), d = cx - e.clientX;
      const f = Math.exp(-(d * d) / (2 * Math.pow(fs * .55, 2)));
      goal[k] = Math.sign(d || 1) * f * fs * .16;
    });
    if (!raf) raf = requestAnimationFrame(tick);
  });
  w.addEventListener('pointerleave', () => { goal = L.map(() => 0); if (!raf) raf = requestAnimationFrame(tick); });
})();

{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const onScroll = (fn) => { let q = false; addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; fn(); }); } }, { passive: true }); };

  /* ---- reveal: fade and rise once, as each block enters ---- */
  const rio = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); rio.unobserve(en.target); } }), { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.rv').forEach((el) => rio.observe(el));

  /* ---- videos: play only while visible, each with a pause control ---- */
  function videoCtl(video, ctrl) {
    let held = reduce, visible = false;
    const sync = () => { if (visible && !held) video.play().catch(() => {}); else video.pause(); };
    const label = () => {
      ctrl.querySelector('span').textContent = held ? 'Play video' : 'Pause video'; ctrl.setAttribute('aria-pressed', held);
      ctrl.querySelector('svg').innerHTML = held ? '<path d="M7 5v14l12-7z"/>' : '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>';
    };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.1 }).observe(video);
    ctrl.addEventListener('click', () => { held = !held; label(); sync(); });
    label();
  }
  window.__ext && window.__ext({ reduce, onScroll, esc });
  window.__ext2 && window.__ext2({ reduce, onScroll });
  window.__ext8 && window.__ext8({ reduce });
  /* ---- numbers count up once ---- */
  const cio = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const el = en.target, to = +el.dataset.to;
    if (reduce) { el.textContent = el.dataset.fmt ? to.toLocaleString('en-IN') : to; return; }
    const t0 = performance.now(), dur = 1400;
    const step = (now) => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = el.dataset.fmt ? Math.round(to * e).toLocaleString('en-IN') : Math.round(to * e); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  document.querySelectorAll('[data-to]').forEach((el) => cio.observe(el));

  /* ---- why Augastam: drag the handle between the tangled systems and the one record ---- */
  (function () {
    const ba = document.getElementById('ba'); if (!ba) return;
    const h = document.getElementById('ba-h');
    const B = [[14, 14], [38, 9], [62, 10], [86, 15], [9, 48], [91, 50], [15, 84], [38, 90], [62, 89], [85, 83]];
    const Aft = [[14, 12], [14, 31], [86, 12], [86, 31], [86, 50], [14, 50], [14, 69], [14, 88], [86, 69], [86, 88]];
    const wob = [[-160, 90], [120, -60], [-140, 120], [90, 140], [180, -80], [-170, 60], [140, -120], [-90, -130], [110, 110], [-150, -90]];
    const place = (ul, P) => [...document.getElementById(ul).children].forEach((li, i) => { li.style.left = P[i][0] + '%'; li.style.top = P[i][1] + '%'; });
    place('ba-nb', B); place('ba-na', Aft);
    const cx = 500, cy = 260;
    document.getElementById('ba-lb').innerHTML = B.map(([x, y], i) => { const X = x * 10, Y = y * 5.2, [a, b] = wob[i]; return `<path d="M${X} ${Y} C${X + a} ${Y + b} ${cx - a} ${cy - b} ${cx + (X < cx ? -60 : 60)} ${cy + (Y < cy ? -30 : 30)}"/>`; }).join('')
      + B.map(([x, y], i) => i % 3 === 0 ? `<circle cx="${(x * 10 + cx) / 2}" cy="${(y * 5.2 + cy) / 2}" r="7" class="warn"/>` : '').join('');
    document.getElementById('ba-la').innerHTML = Aft.map(([x, y]) => { const X = x * 10, Y = y * 5.2, ex = X < cx ? cx - 120 : cx + 120, sx = X < cx ? X + 95 : X - 95; return `<path d="M${sx} ${Y} C${(sx + ex) / 2} ${Y} ${(sx + ex) / 2} ${cy} ${ex} ${cy}"/>`; }).join('');
    let x = 50, drag = false;
    const set = (v) => { x = Math.max(4, Math.min(96, v)); ba.style.setProperty('--x', x + '%'); h.setAttribute('aria-valuenow', Math.round(x)); };
    const fromEv = (e) => { const r = ba.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
    ba.addEventListener('pointerdown', (e) => { drag = true; ba.setPointerCapture(e.pointerId); ba.classList.add('drag'); fromEv(e); });
    ba.addEventListener('pointermove', (e) => { if (drag) fromEv(e); });
    ['pointerup', 'pointercancel'].forEach((n) => ba.addEventListener(n, () => { drag = false; ba.classList.remove('drag'); }));
    h.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { set(x - 5); e.preventDefault(); } if (e.key === 'ArrowRight') { set(x + 5); e.preventDefault(); } });
    /* on first view, sweep from the tangle to the record and settle in the middle */
    if (reduce) return;
    set(92);
    new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); const t0 = performance.now(), D = 1600;
      const step = (now) => { if (drag) return; const p = Math.min(1, (now - t0) / D); let v; if (p < .55) { const q = 1 - Math.pow(1 - p / .55, 3); v = 92 - q * 67; } else { const q = (p - .55) / .45, e = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2; v = 25 + e * 25; } set(v); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); }, { threshold: 0.5 }).observe(ba);
  })();

  /* ---- how it works: the line fills as you read down the journey ---- */
  (function () {
    const list = document.getElementById('hw-list'); if (!list) return;
    const steps = [...list.querySelectorAll('.hw-s')], fill = document.getElementById('hw-fill'), bar = document.getElementById('hw-bar');
    const cur = document.getElementById('hw-cur'), ph = document.getElementById('hw-ph');
    const shots = [...document.querySelectorAll('#hw-st img')];
    const paint = () => {
      const r = list.getBoundingClientRect(), mid = innerHeight * 0.55;
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      fill.style.transform = `scaleY(${p.toFixed(4)})`;
      let a = 0; steps.forEach((s, i) => { const on = s.getBoundingClientRect().top < mid || reduce; s.classList.toggle('on', on); if (on) a = i; });
      bar.style.transform = `scaleX(${((a + 1) / steps.length).toFixed(3)})`;
      cur.textContent = String(a + 1).padStart(2, '0'); ph.textContent = steps[a].querySelector('.hw-k').textContent;
      if (shots[a] && !shots[a].classList.contains('on')) shots.forEach((im, i) => im.classList.toggle('on', i === a));
    };
    onScroll(paint); addEventListener('resize', paint); paint();
  })();

  /* ---- FAQ: one answer open at a time ---- */
  const fqs = [...document.querySelectorAll('.fq')];
  fqs.forEach((d) => d.addEventListener('toggle', () => { if (d.open) fqs.forEach((o) => { if (o !== d) o.open = false; }); }));

  /* ---- hero photo leans with the pointer ---- */
  (function () {
    const ph = document.getElementById('ag-ph'); if (!ph || reduce || !matchMedia('(pointer: fine)').matches) return;
    const box = ph.parentElement;
    box.addEventListener('pointermove', (e) => { const r = box.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; ph.style.transform = `perspective(1200px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg)`; });
    box.addEventListener('pointerleave', () => { ph.style.transform = ''; });
  })();

  /* ---- product bar: sticks under the top, highlights the section you are reading ---- */
  (function () {
    const bar = document.getElementById('pbar'); if (!bar) return;
    document.body.classList.add('has-pbar');
    const links = [...bar.querySelectorAll('.pb-links a')], ind = document.getElementById('pb-ind');
    const secs = links.map((a) => document.querySelector(a.getAttribute('href')));
    const paint = () => {
      bar.classList.toggle('stuck', bar.getBoundingClientRect().top <= 0.5);
      const line = innerHeight * 0.4; let on = -1;
      secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < line) on = i; });
      links.forEach((a, i) => a.classList.toggle('on', i === on));
      if (on < 0) { ind.style.opacity = 0; return; }
      const a = links[on], r = a.getBoundingClientRect(), pr = a.closest('ul').getBoundingClientRect();
      ind.style.opacity = 1; ind.style.width = r.width + 'px'; ind.style.transform = `translateX(${(r.left - pr.left).toFixed(1)}px)`;
    };
    onScroll(paint); addEventListener('resize', paint); paint();
  })();


  /* ---- care settings: OP, IP, ER and OT screens play in turn, or pick one ---- */
  (function () {
    const cs = document.getElementById('cs'); if (!cs) return;
    const tabs = [...cs.querySelectorAll('.cs-tabs button')], imgs = [...cs.querySelectorAll('.cs-st img')];
    const url = document.getElementById('cs-url'), cap = document.getElementById('cs-cap'), bar = document.getElementById('cs-bar');
    const caps = ["Outpatients: the day's queue, visit status and vitals, in one list.", 'Inpatients: overdue tasks, alerts and risk flags for every bed.', 'Emergency: triage beds, ESI scores and alerts from the door.', 'Operation theatre: bookings by surgeon, theatre and status.'];
    let i = 0, t0 = 0, run = false, hold = false; const D = 4200;
    const show = (k) => { i = k; tabs.forEach((b, j) => { b.classList.toggle('on', j === k); b.setAttribute('aria-selected', j === k); }); imgs.forEach((im, j) => im.classList.toggle('on', j === k)); url.textContent = imgs[k].dataset.u; cap.textContent = caps[k]; t0 = performance.now(); };
    tabs.forEach((b) => b.addEventListener('click', () => { show(+b.dataset.i); hold = true; bar.style.transform = 'scaleX(1)'; }));
    const loop = (now) => { if (!run) return; if (!hold) { const p = Math.min(1, (now - t0) / D); bar.style.transform = `scaleX(${p.toFixed(3)})`; if (p >= 1) show((i + 1) % imgs.length); } requestAnimationFrame(loop); };
    if (reduce) { bar.style.transform = 'scaleX(1)'; return; }
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !run) { run = true; t0 = performance.now(); requestAnimationFrame(loop); } else if (!e.isIntersecting) run = false; }, { threshold: 0.35 }).observe(cs);
  })();


  /* ---- most used features: full-height cards stack as you scroll; the one in front plays its screen ---- */
  (function () {
    const box = document.getElementById('stk'); if (!box) return;
    const cards = [...box.querySelectorAll('.sk')];
    const mq = matchMedia('(min-width: 900px)');
    const paint = () => {
      const H = innerHeight;
      cards.forEach((c, k) => {
        const r = c.getBoundingClientRect();
        if (r.top < H * .62) c.classList.add('sk-on'); else if (r.top > H) c.classList.remove('sk-on');
        if (!mq.matches || reduce) { c.style.transform = ''; c.style.setProperty('--dim', 0); return; }
        let depth = 0;
        for (let j = k + 1; j < cards.length; j++) {
          const rt = cards[j].getBoundingClientRect().top, stick = parseFloat(getComputedStyle(cards[j]).top);
          depth += Math.max(0, Math.min(1, (H - rt) / (H - stick)));
        }
        c.style.transform = depth ? `scale(${(1 - .04 * depth).toFixed(4)})` : '';
        c.style.setProperty('--dim', Math.min(.4, Math.max(0, depth - .15) * .14).toFixed(3));
      });
    };
    onScroll(paint); addEventListener('resize', paint); paint();
  })();

  /* ---- Augastam AI: the three tools take turns; click a tab to stay on it ---- */
  (function () {
    const st = document.getElementById('ai-st'); if (!st) return;
    const tbs = [...document.querySelectorAll('.ai-tb')], ps = [...st.querySelectorAll('.ap')], vid = document.getElementById('ai-vid2');
    const D = 8000; let i = 0, t0 = 0, run = false, hold = false;
    const show = (k, user) => {
      i = k; t0 = performance.now(); if (user) hold = true;
      tbs.forEach((b, j) => { b.classList.toggle('on', j === k); b.setAttribute('aria-selected', j === k); b.querySelector('.ai-pg i').style.transform = j < k ? 'scaleX(1)' : 'scaleX(0)'; });
      ps.forEach((p, j) => { p.classList.remove('on'); if (j === k) { void p.offsetWidth; p.classList.add('on'); } });
      if (vid) { if (k === 0 && run) vid.play().catch(() => {}); else vid.pause(); }
    };
    tbs.forEach((b, k) => b.addEventListener('click', () => show(k, true)));
    st.addEventListener('mouseenter', () => { hold = true; });
    const loop = (now) => {
      if (!run) return;
      if (!hold && !reduce) { const p = Math.min(1, (now - t0) / D); tbs[i].querySelector('.ai-pg i').style.transform = `scaleX(${p.toFixed(3)})`; if (p >= 1) show((i + 1) % tbs.length); }
      requestAnimationFrame(loop);
    };
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !run) { run = true; show(i); requestAnimationFrame(loop); }
      else if (!e.isIntersecting) { run = false; if (vid) vid.pause(); }
    }, { threshold: 0.35 }).observe(st);
  })();

  /* ---- product bar turns see-through while it sits over a dark band ---- */
  (function () {
    const pb = document.getElementById('pbar'); if (!pb) return;
    const darks = [...document.querySelectorAll('.ag-dark')];
    const set = () => {
      document.documentElement.style.setProperty('--pbh', pb.offsetHeight + 'px');
      const y = pb.getBoundingClientRect().bottom - 2, top = pb.getBoundingClientRect().top + 2;
      pb.classList.toggle('ov', darks.some((d) => { const r = d.getBoundingClientRect(); return r.top <= top && r.bottom >= y; }));
    };
    onScroll(set); addEventListener('resize', set); set();
  })();
}

/* ===== CXO App page ===== */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function seen(el, cb, th) { new IntersectionObserver(function (es) { cb(es[0].isIntersecting); }, { threshold: th || .3 }).observe(el); }
  function pinProg(sec) { var r = sec.getBoundingClientRect(), span = r.height - innerHeight; return Math.max(0, Math.min(.999, -r.top / span)); }

  /* ---- hero: heading words jump in; phone and number chips land tilted and straighten ---- */
  var h1 = document.querySelector('.cx-hc h1');
  if (h1 && !reduce) { var wi = 0; (function wrapW(node) { [].slice.call(node.childNodes).forEach(function (n) { if (n.nodeType === 3) { var f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(function (t) { if (!t) return; if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(t)); return; } var sp = document.createElement('span'); sp.className = 'cw'; sp.style.setProperty('--i', wi++); sp.textContent = t; f.appendChild(sp); }); n.parentNode.replaceChild(f, n); } else if (n.nodeType === 1) wrapW(n); }); })(h1); }
  var hv = document.querySelector('.cx-hv'); if (hv) setTimeout(function () { hv.classList.add('cin'); }, reduce ? 0 : 250);
  var hph = document.querySelector('.cx-ph'), hraf = 0;
  if (hph && !reduce) addEventListener('scroll', function () { if (hraf) return; hraf = requestAnimationFrame(function () { hraf = 0; hph.style.setProperty('--hs', Math.min(1, scrollY / innerHeight).toFixed(3)); }); }, { passive: true });

  var hsx = [].slice.call(document.querySelectorAll('.cx-hphone .hs')), hk = 0;
  if (hsx.length > 1 && !reduce) setInterval(function () { if (document.hidden) return; hsx[hk].classList.remove('on'); hk = (hk + 1) % hsx.length; hsx[hk].classList.add('on'); }, 3000);

  /* ---- staircase and tilted cards land when they scroll in ---- */
  [].forEach.call(document.querySelectorAll('.stp-l, .tc-l, .cx-qs'), function (el) { seen(el, function (v) { if (v) el.classList.add('cin'); }, .25); });

  /* ---- app tour: cover-flow. Desktop: pinned, scroll turns the carousel. Phones: tabs, swipe and auto ---- */
  var fl = document.querySelector('.cx-flow');
  if (fl) {
    var fits = [].slice.call(fl.querySelectorAll('.fl-it')), ftx = [].slice.call(fl.querySelectorAll('.fl-tx')), ftb = [].slice.call(fl.querySelectorAll('.fl-tb')), n = fits.length;
    var fwide = matchMedia('(min-width: 64rem)'), fcur = 0, ftgt = 0, fraf = 0, fact = -1, fT = 0, fOn = false;
    var fdraw = function () {
      var pw = fits[0].offsetWidth, gap = fwide.matches ? pw * .98 : Math.min(190, innerWidth * .42);
      fits.forEach(function (it, i) { var d = i - fcur, ad = Math.abs(d), c = Math.min(ad, 2.6);
        it.style.transform = 'translateX(' + (d * gap * (1 - c * .08)).toFixed(1) + 'px) scale(' + (1 - c * .15).toFixed(3) + ') rotateY(' + Math.max(-45, Math.min(45, -d * 24)).toFixed(1) + 'deg)';
        it.style.opacity = Math.max(0, 1 - ad * .32).toFixed(3); it.style.zIndex = 100 - Math.round(ad * 10); it.classList.toggle('on', ad < .5); });
      var k = Math.max(0, Math.min(n - 1, Math.round(fcur)));
      if (k !== fact) { fact = k; ftx.forEach(function (t, i) { t.classList.toggle('on', i === k); }); ftb.forEach(function (t, i) { t.classList.toggle('on', i === k); t.setAttribute('aria-selected', i === k); }); }
      ftb.forEach(function (t, i) { t.style.setProperty('--f', Math.max(0, Math.min(1, fcur - i + .5)).toFixed(3)); }); };
    var ftick = function () { fraf = 0; fcur += (ftgt - fcur) * (reduce ? 1 : .14); if (Math.abs(ftgt - fcur) < .002) fcur = ftgt; fdraw(); if (fcur !== ftgt) fraf = requestAnimationFrame(ftick); };
    var fgo = function (t) { ftgt = Math.max(0, Math.min(n - 1, t)); if (!fraf) fraf = requestAnimationFrame(ftick); };
    var fscroll = function () { if (fl.classList.contains('pin')) fgo(pinProg(fl) * (n - 1) * 1.08); };
    var fsetup = function () { fl.classList.toggle('pin', fwide.matches && !reduce); if (fl.classList.contains('pin')) fscroll(); else fgo(Math.round(ftgt)); };
    addEventListener('scroll', fscroll, { passive: true }); addEventListener('resize', fsetup); fsetup(); fdraw();
    var fauto = function () { clearTimeout(fT); if (fl.classList.contains('pin') || !fOn || reduce) return; fT = setTimeout(function () { fgo((Math.round(ftgt) + 1) % n); fauto(); }, 3400); };
    var fjump = function (i) { if (fl.classList.contains('pin')) { var r = fl.getBoundingClientRect(), span = r.height - innerHeight; scrollTo({ top: scrollY + r.top + span * Math.min(.999, i / ((n - 1) * 1.08)), behavior: 'smooth' }); } else { fgo(i); fauto(); } };
    ftb.forEach(function (t, i) { t.addEventListener('click', function () { fjump(i); }); });
    fits.forEach(function (it, i) { it.addEventListener('click', function () { fjump(i); }); });
    var sx = null, st = fl.querySelector('.fl-stage');
    st.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    st.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) { fgo(Math.round(ftgt) + (dx < 0 ? 1 : -1)); fauto(); } }, { passive: true });
    seen(fl, function (v) { fOn = v; fauto(); }, .3);
  }

  /* ---- approvals: request, tap the reason, approve; loops while on screen ---- */
  var apv = document.querySelector('.ap-v');
  if (apv) { var as = [].slice.call(apv.querySelectorAll('.ap-s')), tap = apv.querySelector('.ap-tap'), ok = apv.querySelector('.ap-ok'), aT = [];
    var clear = function () { aT.forEach(clearTimeout); aT = []; };
    var T = function (fn, ms) { aT.push(setTimeout(fn, ms)); };
    var tapAt = function (x, y) { tap.style.left = x + '%'; tap.style.top = y + '%'; tap.classList.remove('go'); void tap.offsetWidth; tap.classList.add('go'); };
    var loop = function () { clear(); as[0].classList.add('on'); as[1].classList.remove('on'); ok.classList.remove('on');
      T(function () { tapAt(85, 34); }, 1400); T(function () { as[1].classList.add('on'); }, 1900);
      T(function () { as[1].classList.remove('on'); }, 4200); T(function () { tapAt(85, 49); }, 4900); T(function () { ok.classList.add('on'); }, 5400);
      T(loop, 8200); };
    if (reduce) ok.classList.add('on'); else seen(apv, function (v) { if (v) loop(); else clear(); }, .3); }

  /* ---- leaders: stacking cards, the ones underneath shrink a little ---- */
  var sks = [].slice.call(document.querySelectorAll('.csk')), skraf = 0;
  if (sks.length && !reduce) { var skrun = function () { skraf = 0; sks.forEach(function (c, i) { var nx = sks[i + 1]; if (!nx) return; var a = c.getBoundingClientRect(), b = nx.getBoundingClientRect(), u = Math.max(0, Math.min(1, 1 - (b.top - a.top) / a.height)); c.style.setProperty('--under', u.toFixed(3)); }); }; addEventListener('scroll', function () { if (!skraf) skraf = requestAnimationFrame(skrun); }, { passive: true }); skrun(); }

  /* ---- why adopt: cards start as a tilted stack and fan out into the grid ---- */
  var ad = document.querySelector('.cx-adopt');
  if (ad) { var ads = [].slice.call(ad.querySelectorAll('.ad')), adl = ad.querySelector('.ad-l'), awide = matchMedia('(min-width: 64rem)'), araf = 0, off = [];
    var rot = [-8, 5, -3, 7, -6, 3];
    var ameasure = function () { ads.forEach(function (c) { c.style.transform = 'none'; }); var L = adl.getBoundingClientRect(), cx = L.left + L.width / 2, cy = L.top + L.height / 2;
      off = ads.map(function (c) { var r = c.getBoundingClientRect(); return [cx - (r.left + r.width / 2), cy - (r.top + r.height / 2)]; }); };
    var apaint = function () { araf = 0; if (!ad.classList.contains('pin')) return; var p = Math.min(1, pinProg(ad) / .7);
      ads.forEach(function (c, i) { var e = Math.max(0, Math.min(1, (p - i * .06) / .64)); e = 1 - Math.pow(1 - e, 3); var u = 1 - e;
        c.style.transform = 'translate(' + (off[i][0] * u).toFixed(1) + 'px,' + (off[i][1] * u).toFixed(1) + 'px) rotate(' + (rot[i] * u).toFixed(2) + 'deg) scale(' + (1 - .06 * u).toFixed(3) + ')'; }); };
    var asetup = function () { var on = awide.matches && !reduce; ad.classList.toggle('pin', on); if (on) { ameasure(); apaint(); } else ads.forEach(function (c) { c.style.transform = ''; }); };
    addEventListener('scroll', function () { if (!araf) araf = requestAnimationFrame(apaint); }, { passive: true }); addEventListener('resize', asetup); addEventListener('load', asetup); asetup();
    seen(adl, function (v) { if (v) adl.classList.add('cin'); }, .2); }

  /* ---- demo form ---- */
  var f = document.querySelector('[data-demo-form]');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault(); var okk = true;
    [].forEach.call(f.querySelectorAll('[required]'), function (i) { var bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle('bad', bad); if (bad && okk) { i.focus(); okk = false; } });
    if (!okk) return;
    f.querySelector('[data-nm]').textContent = f.name.value.trim().split(' ')[0];
    f.querySelector('.cx-fm-body').hidden = true; f.querySelector('.cx-fm-ok').hidden = false;
  });
})();

