(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const DATA = JSON.parse($('#token-data').textContent);
  const root = document.documentElement, app = $('.app'), preview = $('#preview'), frame = $('#main');
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const cssVar = (n) => '--' + n.replace(/\./g, '-');
  const inField = () => /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);

  // ---------- actions log (Actions addon) ----------
  const actions = [];
  function log(name, payload) {
    actions.unshift({ name, payload, t: new Date() });
    if (actions.length > 100) actions.pop();
    const c = $('#act-count'); c.hidden = false; c.textContent = actions.length;
    renderActions();
  }

  // ---------- theme ----------
  function setScheme(s, quiet) {
    if (s === 'system') root.removeAttribute('data-color-scheme'); else root.setAttribute('data-color-scheme', s);
    $$('.theme [data-scheme]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.scheme === s)));
    store.set('cdstc-scheme', s);
    if (!quiet) log('colorScheme', { value: s });
  }
  $$('.theme [data-scheme]').forEach((b) => b.addEventListener('click', () => setScheme(b.dataset.scheme)));
  $('.theme').addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const bs = $$('.theme [data-scheme]'), i = bs.indexOf(document.activeElement);
    const n = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length]; n.focus(); n.click(); e.preventDefault();
  });
  setScheme(store.get('cdstc-scheme') || 'system', true);

  // ---------- sidebar tree & routing ----------
  const pages = $$('.page');
  const pageOf = (id) => pages.find((p) => p.dataset.page === id);
  function setExpanded(btn, on) { btn.setAttribute('aria-expanded', String(on)); $('#' + btn.getAttribute('aria-controls')).hidden = !on; }
  $$('.node-btn').forEach((b) => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-expanded') !== 'true';
    setExpanded(b, on);
    const id = b.closest('.node').dataset.node;
    if (on && pageOf(id)) location.hash = '#' + id;
  }));
  function route(opts = {}) {
    const id = (location.hash || '#overview').slice(1);
    let page = pageOf(id), target = null;
    if (!page) { target = document.getElementById(id); page = target?.closest('.page') || pages[0]; if (!target?.closest('.page')) target = null; }
    pages.forEach((p) => p.classList.toggle('is-active', p === page));
    const navId = page ? (target ? id : page.dataset.page) : 'overview';
    $$('[data-nav]').forEach((a) => (a.dataset.nav === navId ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    let node = $(`.node[data-node="${page.dataset.page}"]`);
    while (node) { setExpanded($('.node-btn', node), true); node = node.parentElement.closest('.node'); }
    if (target) { target.scrollIntoView({ block: 'start' }); } else preview.scrollTop = 0;
    if (!opts.quiet) page.focus({ preventScroll: true });
    return page;
  }
  window.addEventListener('hashchange', () => { if (q.value) { q.value = ''; filter(); } route(); });

  // ---------- search (filters the docs and lists matches in the sidebar) ----------
  const q = $('#q'), status = $('#q-status'), empty = $('.empty'), results = $('#results'), tree = $('#tree');
  function filter() {
    const term = q.value.trim().toLowerCase();
    document.body.classList.toggle('searching', !!term);
    let hits = 0; const found = [];
    $$('[data-search]').forEach((el) => {
      const ok = !term || term.split(/\s+/).every((w) => el.dataset.search.includes(w));
      el.hidden = !ok; if (ok && term) { hits++; found.push(el); }
    });
    $$('.pal-row').forEach((r) => { r.hidden = !!term && !$$('.pal-sw', r).some((s) => !s.hidden); });
    $$('.group').forEach((g) => {
      const items = $$('[data-search]', g);
      g.classList.toggle('no-hits', !!term && (!items.length || !items.some((x) => !x.hidden)));
    });
    pages.forEach((p) => p.classList.toggle('no-hits', !!term && !$$('.group', p).some((g) => !g.classList.contains('no-hits'))));
    status.textContent = term ? `${hits} match${hits === 1 ? '' : 'es'}` : '';
    empty.hidden = !term || hits > 0;
    tree.hidden = !!term; results.hidden = !term;
    if (term) {
      const label = (el) => { const p = el.closest('.page'); const g = el.closest('.group'); return `${p.querySelector('h1').textContent} › ${g.querySelector('h2').textContent}`; };
      results.innerHTML = `<p class="res-head">${hits} result${hits === 1 ? '' : 's'}</p>` + (hits
        ? found.slice(0, 60).map((el) => `<button type="button" class="res" data-go="${esc(el.dataset.tn)}"><b>${esc(el.dataset.tn)}</b><small>${esc(label(el))}</small></button>`).join('') + (hits > 60 ? `<p class="res-empty">…and ${hits - 60} more. Refine the search.</p>` : '')
        : '<p class="res-empty">No tokens match.</p>');
    } else results.innerHTML = '';
  }
  q.addEventListener('input', filter);
  q.addEventListener('keydown', (e) => { if (e.key === 'Escape') { q.value = ''; filter(); } });
  results.addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]'); if (!b) return;
    const name = b.dataset.go;
    q.value = ''; filter();
    const el = $(`[data-tn="${name}"]`); if (!el) return;
    const page = el.closest('.page'), g = el.closest('.group');
    history.replaceState(null, '', '#' + g.id);
    route({ quiet: true }); el.scrollIntoView({ block: 'center' }); select(name, true);
    (el.matches('button') ? el : $('.tok-name', el))?.focus({ preventScroll: true });
  });

  // ---------- copy ----------
  const toast = $('.toast'); let tt;
  function say(msg) { toast.textContent = msg; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 1600); }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch { const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; document.body.append(ta); ta.select(); try { document.execCommand('copy'); } catch {} ta.remove(); }
    say(`Copied ${text.length > 60 ? text.slice(0, 57) + '…' : text}`);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    copy(b.dataset.copy);
    log('copy', { kind: b.dataset.kind || 'snippet', token: b.dataset.tnCopy || selected, value: b.dataset.copy.length > 80 ? b.dataset.copy.slice(0, 77) + '…' : b.dataset.copy });
  });

  // ---------- selection + addons panel ----------
  let selected = null;
  function select(name, quiet) {
    if (!DATA[name]) return;
    selected = name;
    $$('.is-selected').forEach((el) => { el.classList.remove('is-selected'); el.removeAttribute('aria-current'); });
    $$(`[data-tn="${name}"]`).forEach((el) => { el.classList.add('is-selected'); el.setAttribute('aria-current', 'true'); });
    renderDetails(); renderA11y(); renderCode();
    if (app.classList.contains('no-panel')) setPanel(true);
    log('selectToken', { token: name });
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('.copy, a, .play')) return;
    const r = e.target.closest('[data-tn]'); if (r && frame.contains(r)) select(r.dataset.tn);
  });

  const emptyPane = (what) => `<div class="pane-empty"><div><strong>No token selected</strong><br>Select a token in the docs to see its ${what}.</div></div>`;
  const kvRow = (k, v) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`;
  const chipFor = (t, v) => (t.type === 'color' ? `<span class="chipdot" style="background:${esc(v)}"></span>` : '');
  function renderDetails() {
    const el = $('#pane-details');
    if (!selected) { el.innerHTML = emptyPane('details'); return; }
    const t = DATA[selected];
    el.innerHTML = `<h3 class="pane-title">${esc(selected)} <span class="tag tag-${t.tier}">${t.tier}</span></h3><table class="kv"><tbody>
      ${kvRow('Description', esc(t.desc))}
      ${kvRow('CSS variable', `<code>${cssVar(selected)}</code>`)}
      ${kvRow('JSON path', `<code>${esc(selected)}</code>`)}
      ${kvRow('Type', esc(t.type))}
      ${kvRow('Light', `${chipFor(t, t.light)}<code>${esc(t.light)}</code>${t.aliasLight ? ` <small>→ ${esc(t.aliasLight)}</small>` : ''}`)}
      ${kvRow('Dark', `${chipFor(t, t.dark)}<code>${esc(t.dark)}</code>${t.aliasDark ? ` <small>→ ${esc(t.aliasDark)}</small>` : ''}`)}
      ${kvRow('Use', esc(t.use || (t.tier === 'primitive' ? 'As a building block for semantic tokens.' : '—')))}
      ${kvRow('Avoid', esc(t.avoid || (t.tier === 'primitive' ? 'Referencing it directly in components when a semantic token exists.' : '—')))}
      ${kvRow('Used by', t.usedBy.length ? t.usedBy.map((u) => `<code>${esc(u)}</code>`).join(' ') : '—')}
      ${kvRow('Source', `${esc(t.prov)}${t.source ? `<br><small>${esc(t.source)}</small>` : ''}`)}
    </tbody></table>`;
  }

  function renderActions() {
    const el = $('#pane-actions');
    const head = `<div class="act-head"><p class="pane-sec" style="margin:0">Event log</p>${actions.length ? '<button type="button" class="act-clear" id="act-clear">Clear</button>' : ''}</div>`;
    el.innerHTML = head + (actions.length
      ? `<ul class="act-list">${actions.map((a) => `<li><b>${esc(a.name)}</b><span>${esc(JSON.stringify(a.payload))}</span><time>${a.t.toLocaleTimeString()}</time></li>`).join('')}</ul>`
      : '<div class="pane-empty"><div><strong>No actions yet</strong><br>Copy a variable, select a token or switch the theme and the events show up here.</div></div>');
    const c = $('#act-clear'); if (c) c.onclick = () => { actions.length = 0; $('#act-count').hidden = true; renderActions(); };
  }

  function renderA11y() {
    const el = $('#pane-a11y');
    if (!selected) { el.innerHTML = emptyPane('contrast results'); return; }
    const t = DATA[selected]; let html = '';
    if (t.contrast.length) {
      const checks = t.contrast.flatMap((c) => [['Light', c.light, c], ['Dark', c.dark, c]]);
      const bad = checks.filter(([, r, c]) => r < c.min).length;
      html += `<p class="pane-sec">Declared contrast pairs (WCAG 2.1 AA)</p><div class="a11y-sum"><span class="ok">${checks.length - bad} passes</span><span class="${bad ? 'bad' : ''}">${bad} violations</span></div>
        <ul class="a11y-list">${checks.map(([m, r, c]) => `<li><span class="mark ${r >= c.min ? 'ok' : 'bad'}" aria-hidden="true">${r >= c.min ? '✓' : '✗'}</span><div><b>${m}: ${r.toFixed(2)}:1</b> against <code>${esc(c.against)}</code><small>${r >= c.min ? 'Passes' : 'Fails'}, needs at least ${c.min}:1 (${c.min >= 4.5 ? 'text' : 'non-text UI'})</small></div></li>`).join('')}</ul>`;
    }
    if (t.ref) {
      html += `<p class="pane-sec">Reference contrast, this color alone</p><ul class="a11y-list">${[['Light', t.ref.l], ['Dark', t.ref.d]].map(([m, r]) => `<li><span class="mark" aria-hidden="true">·</span><div><b>${m}:</b> ${r.w.toFixed(2)}:1 with white, ${r.b.toFixed(2)}:1 with black<small>Best pairing: ${r.w >= r.b ? 'white' : 'black'} text (${Math.max(r.w, r.b) >= 4.5 ? 'AA for body text' : Math.max(r.w, r.b) >= 3 ? 'AA for large text and UI only' : 'below AA'})</small></div></li>`).join('')}</ul>`;
    }
    if (!t.contrast.length && !t.ref) {
      const note = /^motion\./.test(selected) ? 'Under <code>prefers-reduced-motion</code> every duration resolves to 0ms, so motion never blocks a user who turns it off.'
        : /^focus\./.test(selected) ? 'Focus indicators must be clearly visible. The ring color is checked at 3:1 against the surface.'
        : /^color\./.test(selected) ? 'This color has transparency, so its contrast depends on what sits beneath it. Check the composed result on the actual surface.'
        : 'This token has no contrast requirement.';
      html += `<div class="pane-empty"><div><strong>Nothing to check</strong><br>${note}</div></div>`;
    }
    el.innerHTML = html;
  }

  const hlJSON = (s) => esc(s).replace(/(&quot;(?:(?!&quot;).)*&quot;)(\s*:)?|(-?\b\d[\d.]*\b)|\b(true|false|null)\b/g, (m, str, colon, num, kw) =>
    str ? (colon ? `<span class="t-key">${str}</span>${colon}` : `<span class="t-str">${str}</span>`) : num ? `<span class="t-num">${num}</span>` : `<span class="t-kw">${kw}</span>`);
  const hlCSS = (s) => esc(s).split('\n').map((l) => /^\s*\/\*/.test(l) ? `<span class="t-com">${l}</span>`
    : l.replace(/^(\s*)([a-z-]+)(:)/, '$1<span class="t-prop">$2</span>$3').replace(/(var\(--[\w-]+\))/g, '<span class="t-fn">$1</span>')).join('\n');
  function cssSnippet(n) {
    const v = `var(${cssVar(n)})`, t = DATA[n];
    const rule = (decl) => `.example {\n${decl.map((d) => '  ' + d).join('\n')}\n}`;
    if (/^color\.foreground\./.test(n)) return rule([`color: ${v};`]);
    if (/^color\.border\./.test(n)) return rule([`border: var(--border-width-sm) solid ${v};`]);
    if (/^color\./.test(n)) return rule([`background-color: ${v};`]);
    if (/^opacity\./.test(n)) return rule([`opacity: ${v};`]);
    if (/^space\.inset\./.test(n)) return rule([`padding: ${v};`]);
    if (/^space\.stack\./.test(n)) return rule(['display: flex;', 'flex-direction: column;', `gap: ${v};`]);
    if (/^space\.inline\./.test(n)) return rule(['display: flex;', `column-gap: ${v};`]);
    if (/^space\./.test(n)) return rule([`gap: ${v};`, '/* or padding / margin; prefer space.inset|stack|inline */']);
    if (/^text\./.test(n)) return rule([`font: ${v};`, `letter-spacing: var(${cssVar(n)}-letter-spacing);`]) + `\n\n/* or use the helper class */\n<p class="${n.replace(/\./g, '-')}">…</p>`;
    if (/^font\.family\./.test(n)) return rule([`font-family: ${v};`]);
    if (/^font\.size\./.test(n)) return rule([`font-size: ${v};`]);
    if (/^font\.line-height\./.test(n)) return rule([`line-height: ${v};`]);
    if (/^font\.weight\./.test(n)) return rule([`font-weight: ${v};`]);
    if (/^font\.letter-spacing\./.test(n)) return rule([`letter-spacing: ${v};`]);
    if (/^radius\./.test(n)) return rule([`border-radius: ${v};`]);
    if (/^border-width\./.test(n)) return rule([`border: ${v} solid var(--color-border-neutral-default);`]);
    if (/^icon-size\./.test(n)) return rule([`width: ${v};`, `height: ${v};`]);
    if (/^shadow\.elevation\./.test(n)) return rule([`box-shadow: ${v};`]);
    if (/^shadow\.color\./.test(n)) return rule([`box-shadow: 0 4px 8px ${v};`]);
    if (/^focus\.ring\.shadow/.test(n)) return rule([`box-shadow: ${v};`]) + '\n\n/* or use the helper class */\n<button class="focus-ring">…</button>';
    if (/^focus\.ring\.color/.test(n)) return rule([`outline-color: ${v};`]);
    if (/^focus\./.test(n)) return rule([`/* part of the focus ring recipe, see focus.ring.shadow */`, `--ring: ${v};`]);
    if (/^motion\.duration\./.test(n)) return rule([`transition-duration: ${v};`]);
    if (/^motion\.easing\./.test(n)) return rule([`transition-timing-function: ${v};`]);
    if (/^z-index\./.test(n)) return rule([`z-index: ${v};`]);
    if (/^breakpoint\./.test(n)) return `/* CSS can't read variables inside @media, so use the value */\n@media (min-width: ${t.light}) {\n  .example { /* ${n.split('.').pop()} and up */ }\n}`;
    return rule([`property: ${v};`]);
  }
  function jsonSnippet(n) {
    const r = DATA[n].raw;
    let o = { $value: r.value, $type: r.type, $description: r.desc };
    if (r.dark !== undefined) o.$extensions = { 'ds.modes': { dark: r.dark } };
    n.split('.').reverse().forEach((k) => { o = { [k]: o }; });
    return JSON.stringify(o, null, 2);
  }
  const block = (cap, text, html) => `<div class="codeblock"><span class="cap">${cap}</span><pre><code>${html}</code></pre><button type="button" class="copy" data-copy="${esc(text)}" data-kind="snippet" data-tn-copy="${esc(selected)}">Copy</button></div>`;
  function renderCode() {
    const el = $('#pane-code');
    if (!selected) { el.innerHTML = emptyPane('code snippets'); return; }
    const c = cssSnippet(selected), j = jsonSnippet(selected);
    el.innerHTML = block('CSS', c, hlCSS(c)) + block('tokens.json (DTCG)', j, hlJSON(j));
  }
  renderDetails(); renderA11y(); renderCode(); renderActions();

  // panel tabs
  const tabs = $$('[role="tab"]');
  function showTab(tab) {
    tabs.forEach((t) => { const on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; });
  }
  tabs.forEach((t) => t.addEventListener('click', () => showTab(t)));
  $('.tabs').addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    tabs[n].focus(); showTab(tabs[n]); e.preventDefault();
  });

  // ---------- toolbar: sidebar, panel, zoom, viewport ----------
  function setSidebar(on) { app.classList.toggle('no-sidebar', !on); $('#t-sidebar').setAttribute('aria-expanded', String(on)); }
  function setPanel(on) { app.classList.toggle('no-panel', !on); $('#t-panel').setAttribute('aria-expanded', String(on)); }
  function setPos(p) {
    app.dataset.panel = p;
    const b = $('#t-pos'); b.innerHTML = p === 'bottom' ? b.dataset.right : b.dataset.bottom;
    b.setAttribute('aria-label', `Move panel to the ${p === 'bottom' ? 'right' : 'bottom'} (D)`);
  }
  const posBtn = $('#t-pos'); posBtn.dataset.right = posBtn.innerHTML;
  posBtn.dataset.bottom = '<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><rect x="1.5" y="1.5" width="11" height="11" rx="1" fill="none" stroke="currentColor"/><rect x="1.5" y="8" width="11" height="4.5" fill="currentColor"/></svg>';
  $('#t-sidebar').addEventListener('click', () => setSidebar(app.classList.contains('no-sidebar')));
  $('#t-panel').addEventListener('click', () => setPanel(app.classList.contains('no-panel')));
  $('#t-close').addEventListener('click', () => setPanel(false));
  posBtn.addEventListener('click', () => setPos(app.dataset.panel === 'bottom' ? 'right' : 'bottom'));
  if (innerWidth < 768) setSidebar(false);
  if (innerWidth < 768) setPanel(false);
  // on narrow screens, picking a page closes the sidebar overlay
  $('#sidebar').addEventListener('click', (e) => { if (innerWidth < 768 && e.target.closest('a.leaf')) setSidebar(false); });

  let zoom = 1;
  function setZoom(z) { zoom = Math.min(2, Math.max(.5, Math.round(z * 10) / 10)); frame.style.zoom = zoom; $('#z-val').textContent = Math.round(zoom * 100) + '%'; }
  $('#z-in').addEventListener('click', () => setZoom(zoom + .1));
  $('#z-out').addEventListener('click', () => setZoom(zoom - .1));
  $('#z-reset').addEventListener('click', () => setZoom(1));
  $('#vp').addEventListener('change', (e) => {
    const v = e.target.value; frame.style.width = v ? v + 'px' : ''; frame.style.maxWidth = v ? 'none' : '';
    frame.classList.toggle('is-vp', !!v); preview.classList.toggle('has-vp', !!v);
    log('viewport', { width: v ? +v : 'responsive' });
  });

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || inField() || e.target.closest?.('.cdk-overlay-container, .demo-canvas, .pg') || e.target.closest('[role="tablist"], [role="radiogroup"]') && e.key.startsWith('Arrow')) return;
    const k = e.key.toLowerCase();
    if (k === '/') { e.preventDefault(); setSidebar(true); q.focus(); }
    else if (k === 's') setSidebar(app.classList.contains('no-sidebar'));
    else if (k === 'a') setPanel(app.classList.contains('no-panel'));
    else if (k === 'd') setPos(app.dataset.panel === 'bottom' ? 'right' : 'bottom');
  });

  // ---------- component demos (Angular) report events to the Actions tab ----------
  window.addEventListener('ds-demo-action', (e) => log(e.detail.name, e.detail.payload));
  document.addEventListener('click', (e) => {
    const item = e.target.closest('.cdk-overlay-container [role^="menuitem"]');
    if (item) log('menu (triggered)', { item: item.textContent.trim().replace(/\s+/g, ' ').slice(0, 40), role: item.getAttribute('role') });
  });

  // ---------- motion ----------
  $$('[data-play]').forEach((b) => b.addEventListener('click', () => {
    const g = $('#' + b.dataset.play), on = !g.classList.contains('is-playing');
    g.classList.toggle('is-playing', on); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? '◀ Reset' : '▶ Play';
  }));
  const rm = matchMedia('(prefers-reduced-motion: reduce)');
  const syncRm = () => { $('.reduced-note').hidden = !rm.matches; }; syncRm(); rm.addEventListener?.('change', syncRm);

  // ---------- breakpoints ----------
  const ruler = $('.ruler'), marker = $('.vw-marker'), readout = $('.vw-readout');
  const bpNames = Object.keys(DATA).filter((n) => n.startsWith('breakpoint.')).map((n) => [n.split('.').pop(), parseFloat(DATA[n].light)]).sort((a, b) => a[1] - b[1]);
  function vw() {
    const w = window.innerWidth, max = +ruler.dataset.max;
    marker.style.left = `${Math.min(w / max, 1) * 100}%`;
    const active = bpNames.filter(([, px]) => w >= px).pop();
    readout.textContent = `Window: ${w}px · active breakpoint: ${active ? active[0] : '—'}`;
  }
  window.addEventListener('resize', vw); vw();

  route({ quiet: true });
})();
