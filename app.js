(() => {
  const base = window.KB_BASE || '';
  const layer = document.querySelector('[data-search-layer]');
  const input = document.querySelector('[data-search-input]');
  const results = document.querySelector('[data-search-results]');
  let active = -1;
  let lastFocus = null;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const words = q => q.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 1);

  function score(doc, terms) {
    let total = 0;
    const fields = [[doc.t, 12], [doc.k, 6], [doc.d, 4], [doc.f, 3], [doc.s, 2], [doc.b, 1]];
    for (const term of terms) {
      let hit = 0;
      for (const [text, weight] of fields) {
        const t = text.toLowerCase();
        if (new RegExp('\\b' + term).test(t)) hit += weight;
        else if (t.includes(term)) hit += weight / 3;
      }
      if (!hit) return 0;
      total += hit;
    }
    return total;
  }

  function search(q) {
    const terms = words(q);
    if (!terms.length) return [];
    return (window.KB_INDEX || []).map(d => [score(d, terms), d]).filter(([s]) => s > 0)
      .sort((a, b) => b[0] - a[0]).slice(0, 12).map(([, d]) => d);
  }

  function render(q) {
    active = -1;
    if (!q.trim()) { results.innerHTML = '<li class="r-empty">Type what you want to do, like “invite a member”.</li>'; return; }
    const found = search(q);
    results.innerHTML = found.length
      ? found.map(d => `<li><a href="${base}${d.u}"><span class="r-title">${esc(d.t)}</span><span class="r-meta">${esc(d.s)}</span><span class="r-desc">${esc(d.d)}</span></a></li>`).join('')
      : `<li class="r-empty">No guides match “${esc(q)}”. Try fewer or different words.</li>`;
  }

  function open(q = '') {
    lastFocus = document.activeElement;
    layer.hidden = false;
    document.body.style.overflow = 'hidden';
    input.value = q;
    render(q);
    input.focus();
  }
  function close() {
    layer.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll('[data-search-open]').forEach(b => b.addEventListener('click', () => open()));
  document.querySelector('[data-search-close]').addEventListener('click', close);
  layer.addEventListener('click', e => { if (e.target === layer) close(); });
  input.addEventListener('input', () => render(input.value));
  input.addEventListener('keydown', e => {
    const links = [...results.querySelectorAll('a')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!links.length) return;
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      links.forEach((l, i) => l.classList.toggle('is-active', i === active));
      links[active].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      const target = links[active] || links[0];
      if (target) { e.preventDefault(); location.href = target.href; }
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !layer.hidden) close();
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (e.key === '/' && !typing && layer.hidden) { e.preventDefault(); open(); }
  });

  const hero = document.querySelector('[data-hero-search]');
  if (hero) {
    const heroInput = hero.querySelector('[data-hero-input]');
    hero.addEventListener('submit', e => { e.preventDefault(); open(heroInput.value); });
    heroInput.addEventListener('input', () => { if (heroInput.value.length > 1) { open(heroInput.value); heroInput.value = ''; } });
  }
  document.querySelectorAll('[data-query]').forEach(b => b.addEventListener('click', () => open(b.dataset.query)));

  // Screenshot zoom
  document.querySelectorAll('figure img').forEach(img => img.addEventListener('click', () => {
    const z = document.createElement('div');
    z.className = 'zoom';
    z.setAttribute('role', 'dialog');
    z.setAttribute('aria-label', img.alt);
    z.innerHTML = `<img src="${img.src}" alt="${esc(img.alt)}">`;
    const done = () => { z.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') done(); };
    z.addEventListener('click', done);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(z);
  }));

  // "Was this helpful?" (concept: acknowledges locally; not yet sent anywhere)
  document.querySelectorAll('[data-helpful]').forEach(p => p.addEventListener('click', e => {
    const vote = e.target.closest('[data-vote]');
    if (!vote) return;
    p.textContent = vote.dataset.vote === 'yes' ? 'Thanks for letting us know.' : 'Thanks. We’ll use this to improve the guide.';
  }));
})();
