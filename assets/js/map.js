/* =============================================================================
   Interactive renderer for the Norwegian financial-system map.
   Cards are laid out by CSS grid; relationship lines are drawn on an SVG
   overlay computed from live element positions, so everything stays responsive.
   ========================================================================== */
(function () {
  const FL = window.FL;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const $ = (s, r) => (r || document).querySelector(s);
  const byId = Object.fromEntries(FL.nodes.map(n => [n.id, n]));
  const kindLabel = {
    public: 'Oversight & public', owners: 'Capital owners', buyside: 'Buy side',
    sellside: 'Sell side', issuers: 'Real economy', bodies: 'Industry body',
    energy: 'Energy & commodities', banks: 'Banking', fintech: 'Fintech',
    infra: 'Market infrastructure', quant: 'Electronic trading', data: 'Data & ratings',
    academia: 'Academia', services: 'Professional services', insurance: 'Insurance',
    realestate: 'Real estate'
  };
  const logo = file => FL.logoBase + file;
  const darkSet = new Set(FL.darkLogos || []);

  // adjacency: node id -> set of connected node ids
  const adj = {};
  FL.nodes.forEach(n => (adj[n.id] = new Set()));
  FL.edges.forEach(e => { adj[e.from].add(e.to); adj[e.to].add(e.from); });

  const mapEl = $('#map');
  const enabledTypes = new Set(Object.keys(FL.edgeStyles));
  let activeId = null;

  // ---- helpers --------------------------------------------------------------
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function svg(tag, attrs) {
    const e = document.createElementNS(SVGNS, tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function preview(n) {
    if (n.groups.length > 1) return n.groups.map(g => g.title);
    const g = n.groups[0];
    return g ? g.items.slice(0, 5).map(i => i.name) : [];
  }

  // ---- build cards ----------------------------------------------------------
  const detailed = new Set(['owners', 'buyside', 'sell', 'issuers', 'energy']);
  const cardEls = {};
  function addChips(card, list, max) {
    const items = (list || []).filter(x => x.logo).slice(0, max);
    if (!items.length) return;
    const chips = el('div', 'chips');
    items.forEach(ftr => {
      const chip = el('div', 'chip' + (darkSet.has(ftr.logo) ? ' dark' : ''));
      const img = el('img');
      img.src = logo(ftr.logo); img.alt = ftr.name;
      img.addEventListener('load', scheduleLayout);
      img.addEventListener('error', () => chip.remove());
      chip.title = ftr.name;
      chip.appendChild(img); chips.appendChild(chip);
    });
    card.appendChild(chips);
  }
  FL.order.forEach(id => {
    const n = byId[id];
    const pal = FL.palette[n.kind];
    const card = el('button', 'node');
    card.style.setProperty('--accent', pal.accent);
    card.style.setProperty('--ga', id);
    card.setAttribute('data-id', id);
    card.setAttribute('aria-label', n.title + ' — open details');

    card.appendChild(el('div', 'nk', kindLabel[n.kind]));
    card.appendChild(el('h3', null, n.title));
    card.appendChild(el('p', 'role', n.role));

    if (detailed.has(id)) {
      const gl = el('div', 'glist');
      n.groups.forEach(g => {
        const gm = el('div', 'gmini');
        gm.appendChild(el('div', 'gt', g.title));
        const names = g.items.map(i => i.name);
        const show = names.slice(0, 6);
        let txt = show.join('  ·  ');
        if (names.length > show.length) txt += '  ·  +' + (names.length - show.length);
        gm.appendChild(el('div', 'gl', txt));
        gl.appendChild(gm);
      });
      card.appendChild(gl);
      addChips(card, n.featured, 6);
    } else {
      const ul = el('ul', 'preview');
      preview(n).forEach(t => ul.appendChild(el('li', null, t)));
      if (ul.children.length) card.appendChild(ul);
      addChips(card, n.featured, 4);
    }

    card.addEventListener('click', () => openDrawer(id));
    card.addEventListener('mouseenter', () => setActive(id));
    card.addEventListener('mouseleave', () => setActive(null));
    card.addEventListener('focus', () => setActive(id));
    card.addEventListener('blur', () => setActive(null));
    mapEl.appendChild(card);
    cardEls[id] = card;
  });

  // ---- build edge overlay ---------------------------------------------------
  const overlay = svg('svg', { class: 'edges', 'aria-hidden': 'true' });
  const defs = svg('defs');
  Object.entries(FL.edgeStyles).forEach(([type, s]) => {
    const m = svg('marker', {
      id: 'ah-' + type, viewBox: '0 0 10 10', refX: 8.5, refY: 5,
      markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse'
    });
    m.appendChild(svg('path', { d: 'M0.5 1 L9 5 L0.5 9 Z', fill: s.stroke }));
    defs.appendChild(m);
  });
  overlay.appendChild(defs);
  const gPaths = svg('g'); const gLabs = svg('g');
  overlay.appendChild(gPaths); overlay.appendChild(gLabs);
  mapEl.insertBefore(overlay, mapEl.firstChild);

  const edgeObjs = FL.edges.map(e => {
    const s = FL.edgeStyles[e.type];
    const path = svg('path', {
      stroke: s.stroke, 'stroke-width': s.width,
      'stroke-linecap': s.cap, 'marker-end': 'url(#ah-' + e.type + ')'
    });
    if (s.dash) path.setAttribute('stroke-dasharray', s.dash);
    gPaths.appendChild(path);

    let lab = null;
    if (e.label) {
      lab = svg('g', { class: 'edge-lab' + (e.always ? ' always' : '') });
      const rect = svg('rect', { rx: 3, height: 16, y: -8 });
      const txt = svg('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central' });
      txt.textContent = e.label;
      lab.appendChild(rect); lab.appendChild(txt);
      if (!e.always) lab.style.opacity = 0;
      gLabs.appendChild(lab);
    }
    return { e, path, lab };
  });

  // ---- geometry -------------------------------------------------------------
  function anchor(node, side) {
    const r = node.getBoundingClientRect();
    const m = mapEl.getBoundingClientRect();
    const x = r.left - m.left, y = r.top - m.top, w = r.width, h = r.height;
    switch (side) {
      case 't': return { x: x + w / 2, y: y, nx: 0, ny: -1 };
      case 'b': return { x: x + w / 2, y: y + h, nx: 0, ny: 1 };
      case 'l': return { x: x, y: y + h / 2, nx: -1, ny: 0 };
      default:  return { x: x + w, y: y + h / 2, nx: 1, ny: 0 };
    }
  }
  function bezier(a, b, e) {
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    let c0, c1;
    if (e.bow === 'under') { const d = 44; c0 = { x: a.x, y: a.y + d }; c1 = { x: b.x, y: b.y + d }; }
    else if (e.bow === 'over') { const d = 40; c0 = { x: a.x, y: a.y - d }; c1 = { x: b.x, y: b.y - d }; }
    else {
      const k = Math.min(Math.max(dist * 0.4, 30), 120);
      c0 = { x: a.x + a.nx * k, y: a.y + a.ny * k };
      c1 = { x: b.x + b.nx * k, y: b.y + b.ny * k };
    }
    return { c0, c1 };
  }
  const mid = (a, c0, c1, b) => ({
    x: .125 * a.x + .375 * c0.x + .375 * c1.x + .125 * b.x,
    y: .125 * a.y + .375 * c0.y + .375 * c1.y + .125 * b.y
  });

  function layout() {
    const w = mapEl.clientWidth, h = mapEl.clientHeight;
    if (!w || getComputedStyle(overlay).display === 'none') return;
    overlay.setAttribute('viewBox', `0 0 ${w} ${h}`);
    overlay.setAttribute('width', w); overlay.setAttribute('height', h);
    edgeObjs.forEach(o => {
      const a = anchor(cardEls[o.e.from], o.e.fromSide);
      const b = anchor(cardEls[o.e.to], o.e.toSide);
      const { c0, c1 } = bezier(a, b, o.e);
      o.path.setAttribute('d', `M${a.x} ${a.y} C${c0.x} ${c0.y} ${c1.x} ${c1.y} ${b.x} ${b.y}`);
      if (o.lab) {
        const p = mid(a, c0, c1, b);
        o.lab.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
        const t = o.lab.querySelector('text'), rect = o.lab.querySelector('rect');
        const len = t.getComputedTextLength();
        rect.setAttribute('x', -len / 2 - 5); rect.setAttribute('width', len + 10);
      }
    });
    applyFilter();
  }
  let raf = 0;
  function scheduleLayout() { cancelAnimationFrame(raf); raf = requestAnimationFrame(layout); }

  // ---- highlight & filter ---------------------------------------------------
  function applyFilter() {
    edgeObjs.forEach(o => {
      const on = enabledTypes.has(o.e.type);
      o.path.style.display = on ? '' : 'none';
      if (o.lab) o.lab.style.display = on ? '' : 'none';
    });
    if (activeId) paintActive();
  }
  function paintActive() {
    edgeObjs.forEach(o => {
      if (!enabledTypes.has(o.e.type)) return;
      const hit = o.e.from === activeId || o.e.to === activeId;
      o.path.classList.toggle('lit', hit);
      o.path.classList.toggle('dim', !hit);
      if (o.lab) {
        o.lab.classList.toggle('lit', hit);
        o.lab.classList.toggle('dim', !hit);
        o.lab.style.opacity = hit ? 1 : (o.e.always ? '' : 0);
      }
    });
  }
  function setActive(id) {
    if (id === activeId) return;
    activeId = id;
    mapEl.classList.toggle('has-active', !!id);
    FL.order.forEach(nid => {
      const c = cardEls[nid];
      c.classList.toggle('active', nid === id);
      c.classList.toggle('on', !!id && adj[id].has(nid));
    });
    if (id) paintActive();
    else edgeObjs.forEach(o => {
      o.path.classList.remove('lit', 'dim');
      if (o.lab) { o.lab.classList.remove('lit', 'dim'); o.lab.style.opacity = o.e.always ? '' : 0; }
    });
  }

  // ---- legend ---------------------------------------------------------------
  const legend = $('#legend');
  Object.entries(FL.edgeStyles).forEach(([type, s]) => {
    const b = el('button', 'lg'); b.type = 'button'; b.dataset.type = type;
    const ico = svg('svg', { width: 26, height: 10, viewBox: '0 0 26 10' });
    const ln = svg('line', { x1: 1, y1: 5, x2: 25, y2: 5, stroke: s.stroke, 'stroke-width': Math.max(s.width, 2), 'stroke-linecap': s.cap });
    if (s.dash) ln.setAttribute('stroke-dasharray', s.dash);
    ico.appendChild(ln);
    b.appendChild(ico); b.appendChild(el('span', null, s.label));
    b.addEventListener('click', () => {
      if (enabledTypes.has(type)) enabledTypes.delete(type); else enabledTypes.add(type);
      b.classList.toggle('off', !enabledTypes.has(type));
      applyFilter();
    });
    legend.appendChild(b);
  });

  // ---- drawer ---------------------------------------------------------------
  const backdrop = $('#backdrop'), drawer = $('#drawer');
  const dHead = $('#drawer-head'), dBody = $('#drawer-body');
  let lastFocus = null;

  function connRow(type, dir, otherTitle, label) {
    const row = el('div', 'conn');
    const ar = el('div', 'ar', dir === 'out' ? '→' : '←');
    ar.style.background = FL.edgeStyles[type].stroke;
    row.appendChild(ar);
    const txt = el('div');
    const strong = el('b', null, otherTitle);
    if (dir === 'out') { txt.appendChild(strong); txt.appendChild(document.createTextNode('  ·  ' + label)); }
    else { txt.appendChild(document.createTextNode(label + '  ·  ')); txt.appendChild(strong); }
    row.appendChild(txt);
    return row;
  }

  function openDrawer(id) {
    const n = byId[id];
    const pal = FL.palette[n.kind];
    drawer.style.setProperty('--accent', pal.accent);
    lastFocus = document.activeElement;

    dHead.innerHTML = '';
    dHead.appendChild(el('div', 'nk', kindLabel[n.kind]));
    dHead.appendChild(el('h2', null, n.title));
    dHead.appendChild(el('p', 'role', n.role));
    dHead.appendChild(el('p', 'blurb', n.blurb));
    const close = el('button', 'drawer-close', '×');
    close.setAttribute('aria-label', 'Close'); close.addEventListener('click', closeDrawer);
    dHead.appendChild(close);

    dBody.innerHTML = '';
    // connections
    const outs = FL.edges.filter(e => e.from === id);
    const ins = FL.edges.filter(e => e.to === id);
    if (outs.length || ins.length) {
      dBody.appendChild(el('div', 'sectitle', 'How it connects'));
      const conns = el('div', 'conns');
      outs.forEach(e => conns.appendChild(connRow(e.type, 'out', byId[e.to].title, e.label)));
      ins.forEach(e => conns.appendChild(connRow(e.type, 'in', byId[e.from].title, e.label)));
      dBody.appendChild(conns);
    }
    // groups of firms
    n.groups.forEach(g => {
      const grp = el('div', 'grp');
      grp.appendChild(el('h4', null, g.title));
      const grid = el('div', 'firmgrid');
      g.items.forEach(it => {
        const cell = el('div', 'firm' + (it.logo ? '' : ' nologo'));
        if (it.logo) {
          const lw = el('div', 'lw' + (darkSet.has(it.logo) ? ' dark' : ''));
          const img = el('img'); img.src = logo(it.logo); img.alt = it.name; img.loading = 'lazy';
          img.addEventListener('error', () => { cell.classList.add('nologo'); lw.remove(); });
          lw.appendChild(img); cell.appendChild(lw);
        }
        cell.appendChild(el('span', null, it.name));
        grid.appendChild(cell);
      });
      grp.appendChild(grid);
      dBody.appendChild(grp);
    });

    backdrop.classList.add('open'); drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    dBody.scrollTop = 0;
    close.focus();
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    backdrop.classList.remove('open'); drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  // ---- search ---------------------------------------------------------------
  const search = $('#search'), searchWrap = $('#search-wrap'), clearBtn = $('#search-clear');
  function runSearch() {
    const q = search.value.trim().toLowerCase();
    searchWrap.classList.toggle('has-val', !!q);
    if (!q) { mapEl.classList.remove('search-on'); FL.order.forEach(id => cardEls[id].classList.remove('match')); return; }
    mapEl.classList.add('search-on');
    FL.order.forEach(id => {
      const n = byId[id];
      const hay = (n.title + ' ' + n.role + ' ' + n.blurb + ' ' +
        n.groups.map(g => g.title + ' ' + g.items.map(i => i.name).join(' ')).join(' ')).toLowerCase();
      cardEls[id].classList.toggle('match', hay.includes(q));
    });
  }
  search.addEventListener('input', runSearch);
  clearBtn.addEventListener('click', () => { search.value = ''; runSearch(); search.focus(); });

  // ---- boot -----------------------------------------------------------------
  scheduleLayout();
  window.addEventListener('load', scheduleLayout);
  window.addEventListener('resize', scheduleLayout);
  if (window.ResizeObserver) new ResizeObserver(scheduleLayout).observe(mapEl);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleLayout);
  setTimeout(scheduleLayout, 400);
})();
