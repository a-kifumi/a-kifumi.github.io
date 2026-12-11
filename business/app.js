(function () {
const { projects, categories, projectById, contact, DEFAULT_CATEGORY } = window.BizData;
const { parseHash, toHash, clampIndex } = window.BizRoute;

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const thumb = p => `assets/thumbs/${p.thumb}.webp`;
const catById = Object.fromEntries(categories.map(c => [c.id, c]));
const known = { categoryIds: categories.map(c => c.id), projectIds: projects.map(p => p.id) };
const catsOf = id => categories.filter(c => c.projectIds.includes(id));
const STATUS = {
  published: { label: '公開中', cls: 'ok', eyebrow: '業界特化型プロダクトの開発実績' },
  upcoming: { label: '公開準備中', cls: 'proto', eyebrow: '開発実績（公開準備中）' },
  prototype: { label: '参考試作', cls: 'proto', eyebrow: '参考試作（技術検証）' },
};
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const isExternal = href => /^https?:/.test(href);

let index = Math.max(0, categories.findIndex(c => c.id === DEFAULT_CATEGORY));
let state = { category: null, project: null, view: null };
let lastFocus = null;

/* ================================================================ carousel */
const track = $('#track');
const carousel = $('#carousel');

function folderHTML(cat, eager) {
  const covers = cat.coverProjectIds.slice(0, 3).map(id => projectById[id]);
  const imgs = covers.map(p => `<span class="sheet"><img src="${thumb(p)}" alt="" width="300" height="400" ${eager ? '' : 'loading="lazy"'} decoding="async"></span>`).join('');
  const cls = covers.length === 2 ? 'sheets two' : 'sheets';
  return `
    <span class="folder" style="--c:${cat.color};--c2:${cat.color2}" aria-hidden="true">
      <span class="shadow"></span>
      <span class="back"></span>
      <span class="${cls}">${imgs}</span>
      <span class="front"><span class="ghost ${cls}">${imgs.replaceAll('loading="lazy"', '')}</span><span class="film"></span><span class="shine"></span></span>
    </span>`;
}

function buildCarousel() {
  track.innerHTML = categories.map((c, i) => `
    <div class="slot" data-i="${i}">
      <button type="button" class="folder-btn" data-cat="${c.id}">
        ${folderHTML(c, Math.abs(i - index) <= 1)}
        <span class="label">${esc(c.titleJa)}<small>${c.projectIds.length}件</small></span>
      </button>
    </div>`).join('');
  $('#pager-dots').innerHTML = categories.map(c => `<i style="--dot:${c.color}"></i>`).join('');
  layout();
}

function layout(dragPx = 0) {
  const n = categories.length;
  track.querySelectorAll('.slot').forEach(slot => {
    const i = +slot.dataset.i;
    const off = i - index;
    const a = Math.abs(off);
    const side = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--side')) || 0.66;
    slot.style.setProperty('--x', off);
    slot.style.setProperty('--drag', `${dragPx}px`);
    slot.style.setProperty('--s', off === 0 ? 1 : Math.max(0.5, side - (a - 1) * 0.08));
    slot.style.setProperty('--y', off === 0 ? '0px' : '-6px');
    slot.style.setProperty('--o', a > 2 ? 0 : a === 2 ? 0.45 : 1);
    slot.style.zIndex = 10 - a;
    slot.classList.toggle('is-center', off === 0);
    slot.setAttribute('aria-hidden', a > 1 ? 'true' : 'false');
    const btn = slot.querySelector('button');
    btn.tabIndex = off === 0 ? 0 : -1;
    const c = categories[i];
    btn.setAttribute('aria-label', off === 0
      ? `${c.titleJa}（${c.projectIds.length}件）を開く。${i + 1} / ${n}`
      : `${c.titleJa}を選択`);
  });
  $('#prev').disabled = index === 0;
  $('#next').disabled = index === n - 1;
  $('#pager-num').textContent = `${index + 1} / ${n}`;
  $('#pager-dots').querySelectorAll('i').forEach((d, i) => d.classList.toggle('on', i === index));
  renderFocusCard();
}

function renderFocusCard() {
  const c = categories[index];
  const el = $('#focus-card');
  el.style.setProperty('--c', c.color);
  el.innerHTML = `
    <div class="fc-text"><p class="fc-title">${esc(c.titleJa)}</p><p class="fc-desc">${esc(c.descriptionJa)}</p></div>
    <a class="btn small tint" href="${toHash({ category: c.id })}" data-open="${c.id}">開く</a>`;
}

function move(delta) {
  const next = clampIndex(index, delta, categories.length);
  if (next === index) return;
  index = next;
  // warm neighbours' images
  layout();
}

function openCategory(id, fromFolder) {
  const go = () => navigate({ category: id });
  const folder = fromFolder?.querySelector('.folder');
  if (!folder || reduced()) return go();
  folder.classList.add('opening');
  setTimeout(() => { go(); folder.classList.remove('opening'); }, 260);
}

// pointer drag (horizontal only; vertical scroll stays native via touch-action: pan-y)
let drag = null;
carousel.addEventListener('pointerdown', e => {
  if (e.button !== 0 || e.target.closest('.arrow')) return;
  drag = { x: e.clientX, y: e.clientY, dx: 0, active: false, id: e.pointerId };
});
carousel.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.active) {
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
    if (Math.abs(dx) <= Math.abs(dy)) { drag = null; return; } // vertical: let the page scroll
    drag.active = true;
    carousel.classList.add('dragging');
    try { carousel.setPointerCapture(e.pointerId); } catch {}
  }
  // rubber-band at the ends
  const atEdge = (index === 0 && dx > 0) || (index === categories.length - 1 && dx < 0);
  drag.dx = atEdge ? dx * 0.3 : dx;
  layout(drag.dx);
});
const endDrag = e => {
  if (!drag) return;
  const wasActive = drag.active, dx = drag.dx;
  drag = null;
  carousel.classList.remove('dragging');
  if (!wasActive) return;
  const gap = track.querySelector('.slot')?.offsetWidth || 160;
  const steps = Math.abs(dx) > 40 ? Math.max(1, Math.round(Math.abs(dx) / (gap * 0.9))) : 0;
  index = clampIndex(index, dx < 0 ? steps : -steps, categories.length);
  layout(0);
  suppressClick = true;
  setTimeout(() => { suppressClick = false; }, 50);
};
let suppressClick = false;
carousel.addEventListener('pointerup', endDrag);
carousel.addEventListener('pointercancel', endDrag);

track.addEventListener('click', e => {
  const btn = e.target.closest('.folder-btn');
  if (!btn || suppressClick) { e.preventDefault(); return; }
  const i = +btn.closest('.slot').dataset.i;
  if (i !== index) { index = i; layout(); btn.focus({ preventScroll: true }); return; }
  openCategory(btn.dataset.cat, btn);
});
$('#prev').addEventListener('click', () => move(-1));
$('#next').addEventListener('click', () => move(1));
carousel.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') { move(-1); e.preventDefault(); focusCenter(); }
  if (e.key === 'ArrowRight') { move(1); e.preventDefault(); focusCenter(); }
});
function focusCenter() { track.querySelector('.slot.is-center button')?.focus({ preventScroll: true }); }
document.addEventListener('keydown', e => {
  if (state.category || state.view || state.project) return;
  if (e.target.closest('input, textarea, .carousel, .pager')) return;
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});

/* ================================================================ category */
function renderCategory(id) {
  const c = catById[id];
  const panel = $('#panel-category');
  panel.style.setProperty('--c', c.color);
  panel.style.setProperty('--c2', c.color2);
  $('#cat-title').textContent = c.titleJa;
  $('#cat-desc').textContent = c.descriptionJa;
  $('#cat-cards').innerHTML = c.projectIds.map((pid, i) => {
    const p = projectById[pid];
    const r = [-4, 3, -2, 4, -3][i % 5];
    return `<li class="card" style="--i:${i};--r:${r}deg">
      <a href="${toHash({ category: id, project: pid })}" data-project="${pid}">
        <span class="shot"><img src="${thumb(p)}" alt="${esc(p.screenshots[0].alt)}" width="300" height="400" loading="${i < 4 ? 'eager' : 'lazy'}" decoding="async"></span>
        <span class="meta">
          <span class="t">${esc(p.title)}</span>
          <span class="d">${esc(p.capabilityJa || p.summaryJa)}</span>
          <span class="badges"><span class="badge ${STATUS[p.status].cls}">${STATUS[p.status].label}</span><span class="badge">${esc(p.kind)}</span></span>
        </span>
      </a></li>`;
  }).join('');
}

/* ================================================================ list */
let listFilter = 'all';
function renderList() {
  $('#list-sub').textContent = `${projects.length}件（公開中 ${projects.filter(p => p.status === 'published').length}件・公開準備中や参考試作を含む。事業課題ごとに重複して掲載しているものがあります）`;
  $('#filters').innerHTML = [`<button type="button" data-filter="all" aria-pressed="${listFilter === 'all'}">すべて</button>`]
    .concat(categories.map(c => `<button type="button" data-filter="${c.id}" style="--c:${c.color}" aria-pressed="${listFilter === c.id}"><i></i>${esc(c.titleJa)}</button>`)).join('');
  const items = listFilter === 'all' ? projects : catById[listFilter].projectIds.map(id => projectById[id]);
  $('#list-rows').innerHTML = items.map(p => `<li><a href="${toHash({ view: 'list', project: p.id })}" data-project="${p.id}">
      <img src="${thumb(p)}" alt="" width="48" height="64" loading="lazy" decoding="async">
      <span><span class="rt">${esc(p.title)}</span><br><span class="rd">${esc(p.capabilityJa || p.summaryJa)} · ${esc(p.kind)}</span>
      <span class="rc">${catsOf(p.id).map(c => `<span style="--c:${c.color}">${esc(c.titleJa)}</span>`).join('')}</span></span>
    </a></li>`).join('');
}
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('[data-filter]');
  if (!b) return;
  listFilter = b.dataset.filter;
  renderList();
  $(`#filters [data-filter="${listFilter}"]`)?.focus();
});

/* ================================================================ contact */
function contactHTML() {
  return `
    <a class="btn" href="${esc(contact.primary.href)}">${esc(contact.primary.label)}</a>
    <p class="mail-note">メールアプリが開かない場合は <span class="mail-addr">${esc(contact.primary.email)}</span> 宛にお送りください。</p>
    <p class="others">${contact.others.map(o => `<a href="${o.href}" target="_blank" rel="noopener">${esc(o.label)}</a>`).join('')}</p>`;
}
function renderContact() {
  $('#contact-actions').innerHTML = contactHTML();
  $('#share-url').textContent = contact.canonical;
}
function renderReferral() {
  $('#referral-actions').innerHTML = contactHTML();
}

/* ================================================================ detail */
const dialog = $('#detail');
function renderDetail(pid, ctxCat) {
  const p = projectById[pid];
  const cats = catsOf(pid);
  const c = (ctxCat && catById[ctxCat]) || cats[0];
  dialog.style.setProperty('--c', c.color);
  const s0 = p.screenshots[0];
  const shape = s0.width > s0.height ? ' landscape' : (s0.height / s0.width > 1.4 && p.screenshots.length === 1 ? ' tall' : '');
  const shots = p.screenshots.map((s, i) => `<button type="button" data-zoom="${esc(s.src)}" aria-label="画像を拡大：${esc(s.alt)}">
      <img src="${esc(s.src)}" alt="${esc(s.alt)}" width="${s.width}" height="${s.height}" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async"></button>`).join('');
  const primary = p.links[0];
  const video = p.video ? `<div class="video" id="video-slot">
      <button type="button" class="video-btn" data-video="${p.video.youtubeId}" data-aspect="${p.video.aspect}" data-title="${esc(p.video.title)}">
        <span class="play" aria-hidden="true">▶</span>紹介動画を見る</button>
      <small>再生するとYouTube（youtube-nocookie.com）から読み込みます</small></div>` : '';
  $('#detail-body').innerHTML = `
    <div class="d-kicker">${cats.map(k => `<a class="cat" style="--c:${k.color}" href="${toHash({ category: k.id })}" data-cat-link="${k.id}">${esc(k.titleJa)}</a>`).join('')}
      <span class="badge ${STATUS[p.status].cls}">${STATUS[p.status].label}</span><span class="badge">${esc(p.kind)}</span></div>
    <p class="d-eyebrow">${STATUS[p.status].eyebrow}</p>
    <h2 id="d-title" tabindex="-1">${esc(p.title)}</h2>
    <p class="d-head">${esc(p.headlineJa)}</p>
    ${p.statusNoteJa ? `<p class="d-note">${esc(p.statusNoteJa)}</p>` : ''}
    ${p.domainJa || p.capabilityJa ? `<dl class="d-facts">
      ${p.domainJa ? `<div><dt>対象領域</dt><dd>${esc(p.domainJa)}</dd></div>` : ''}
      ${p.capabilityJa ? `<div><dt>証明できる能力</dt><dd>${esc(p.capabilityJa)}</dd></div>` : ''}
      ${p.transferJa ? `<div><dt>横展開できる技術</dt><dd>${p.transferJa.map(esc).join('・')}</dd></div>` : ''}
    </dl>` : ''}
    <div class="gallery${shape}" aria-label="実際の画面">${shots}</div>
    ${video}
    <div class="d-grid">
      <section class="d-sec"><h3>実装した機能</h3><ul>${p.currentFeaturesJa.map(f => `<li>${esc(f)}</li>`).join('')}</ul></section>
      <section class="d-sec apply"><h3>他業界への応用可能性</h3><ul>${p.businessApplicationsJa.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
        <p class="caveat">応用例は提案です。対象業務に合わせて、現場と一緒に設計します。</p></section>
    </div>
    ${p.tagsJa ? `<p class="d-tags">${p.tagsJa.map(t => `<span>${esc(t)}</span>`).join('')}</p>` : ''}
    ${p.technologyJa ? `<details class="d-tech"><summary>技術の要点</summary><ul>${p.technologyJa.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>` : ''}
    <div class="d-actions">
      ${primary ? `<a class="btn ghost" href="${esc(primary.href)}" ${isExternal(primary.href) ? 'target="_blank" rel="noopener"' : ''}>${p.status === 'published' ? '実物を見る' : '詳しく見る'}（${esc(primary.label)}）</a>` : ''}
      <a class="btn" href="#view=contact" data-nav="contact">この技術で共同開発を相談する</a>
    </div>
    <p class="d-disclaimer">自社開発実績です。企業への導入効果を示す事例ではありません。</p>
    ${p.links.length > 1 ? `<p class="d-share">${p.links.slice(1).map(l => `<a class="linklike" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}</p>` : ''}
    <p class="d-share"><button type="button" class="linklike" data-share="project">この実績を共有</button><button type="button" class="linklike" data-copy="project">リンクをコピー</button></p>`;
  dialog.scrollTop = 0;
  $('.detail-inner', dialog).scrollTop = 0;
}

$('#detail-body').addEventListener('click', e => {
  const v = e.target.closest('[data-video]');
  if (v) {
    const [w, h] = v.dataset.aspect.split('/').map(Number);
    const frame = document.createElement('iframe');
    frame.className = 'video-frame';
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.dataset.video)}?autoplay=1&playsinline=1&rel=0`;
    frame.title = v.dataset.title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.style.aspectRatio = `${w} / ${h}`;
    frame.style.maxWidth = w < h ? 'min(100%, 340px)' : '100%';
    v.replaceWith(frame);
    return;
  }
  const z = e.target.closest('[data-zoom]');
  if (z) { openLightbox(z.dataset.zoom, z.querySelector('img').alt); return; }
});

dialog.addEventListener('cancel', e => { e.preventDefault(); closeTop(); });
$('#detail-close').addEventListener('click', () => closeTop());
dialog.addEventListener('click', e => { if (e.target === dialog) closeTop(); });

/* lightbox */
const lb = $('#lightbox');
function openLightbox(src, alt) {
  $('#lightbox-img').src = src; $('#lightbox-img').alt = alt;
  lb.hidden = false;
  (dialog.open ? dialog : document.body).appendChild(lb);
  lb.querySelector('.close').focus();
}
function closeLightbox() { lb.hidden = true; document.body.appendChild(lb); }
lb.addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !lb.hidden) { e.preventDefault(); e.stopPropagation(); closeLightbox(); return; }
  if (e.key === 'Escape' && !dialog.open && (state.view || state.category)) { closeTop(); }
}, true);

/* ================================================================ routing */
function navigate(next) {
  lastFocus = document.activeElement;
  history.pushState({ biz: true }, '', toHash(next) || location.pathname);
  render();
}

function parentOf(s) {
  if (s.project) return { view: s.view, category: s.category };
  return {};
}

function closeTop() {
  if (history.state?.biz) { history.back(); return; }
  history.replaceState(null, '', toHash(parentOf(state)) || location.pathname);
  render();
}

const VIEW_RENDER = { list: renderList, contact: renderContact, process: () => {}, referral: renderReferral };
function render() {
  const prev = state;
  state = parseHash(location.hash, known);
  // A bare #project=… opens over the home screen.
  if (state.category) {
    const i = categories.findIndex(c => c.id === state.category);
    if (i !== index) { index = i; layout(); }
  }
  // panels
  const catPanel = $('#panel-category');
  const showCat = !!state.category && !state.view;
  const showList = state.view === 'list';
  const showContact = !!state.view && state.view !== 'list';   // contact / process / referral: static panels
  if (showCat && (prev.category !== state.category || catPanel.hidden)) renderCategory(state.category);
  catPanel.hidden = !showCat;
  for (const [view, render] of Object.entries(VIEW_RENDER)) {
    const panel = $(`#panel-${view}`);
    const show = state.view === view;
    if (show && panel.hidden) render();
    panel.hidden = !show;
  }
  document.body.classList.toggle('locked', showCat || !!state.view);
  $('#main').inert = showCat || !!state.view;

  // detail dialog
  if (state.project) {
    if (prev.project !== state.project || !dialog.open) renderDetail(state.project, state.category);
    if (!dialog.open) dialog.showModal();
    $('#d-title').focus({ preventScroll: true });
  } else if (dialog.open) {
    dialog.close();
    dialog.querySelector('.video-frame')?.remove();
  }

  // focus management for panels
  if (!state.project) {
    if (showCat && (prev.category !== state.category || prev.view)) $('#cat-title').focus({ preventScroll: true });
    else if (showList && prev.view !== 'list') $('#list-title').focus({ preventScroll: true });
    else if (showContact && prev.view !== state.view) $(`#${state.view}-title`).focus({ preventScroll: true });
    else if (!showCat && !showList && !showContact && (prev.category || prev.view)) focusCenter();
    else if (prev.project && showCat) $(`#cat-cards [data-project="${prev.project}"]`)?.focus({ preventScroll: true });
    else if (prev.project && showList) $(`#list-rows [data-project="${prev.project}"]`)?.focus({ preventScroll: true });
  }

  const url = `a-kifumi.github.io/business/${toHash(state)}`;
  $('#dock-url').textContent = url;
  const c = state.project ? projectById[state.project] : state.category ? catById[state.category] : null;
  document.title = c ? `${c.title || c.titleJa} — FIELD DX` : 'FIELD DX — 現場の困りごとを、小さな仕組みで解決する｜akifumi';
}
window.addEventListener('popstate', render);
window.addEventListener('hashchange', render);

/* in-app links: intercept hash links so we control history */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  if (a.dataset.close) { closeTop(); return; }
  if (a.dataset.open) { const btn = track.querySelector('.slot.is-center .folder-btn'); openCategory(a.dataset.open, btn); return; }
  if (a.dataset.project) { navigate({ ...(state.view === 'list' ? { view: 'list' } : { category: state.category }), project: a.dataset.project }); return; }
  if (a.dataset.catLink) { navigate({ category: a.dataset.catLink }); return; }
  if (a.dataset.nav) { navigate({ view: a.dataset.nav }); return; }
  const next = parseHash(a.getAttribute('href'), known);
  navigate(next);
});

/* ================================================================ share / copy */
function urlFor(kind) {
  if (kind === 'site') return contact.canonical;
  if (kind === 'project' && state.project) return `${contact.canonical}${toHash({ project: state.project })}`;
  return `${contact.canonical}${toHash(state)}`;
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast('リンクをコピーしました'); }
  catch { toast(text); }
}
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}
document.addEventListener('click', async e => {
  const c = e.target.closest('[data-copy]');
  if (c) { copy(urlFor(c.dataset.copy)); return; }
  const s = e.target.closest('[data-share]');
  if (s) {
    const url = urlFor(s.dataset.share);
    const p = state.project && s.dataset.share === 'project' ? projectById[state.project] : null;
    if (navigator.share) {
      try { await navigator.share({ title: p ? `${p.title} — akifumi` : 'FIELD DX — akifumi', url }); return; }
      catch (err) { if (err?.name === 'AbortError') return; }
    }
    copy(url);
  }
});

/* ================================================================ boot */
addEventListener('keydown', e => { if (e.key === 'Tab' || e.key.startsWith('Arrow')) document.body.classList.add('kbd'); }, true);
addEventListener('pointerdown', () => document.body.classList.remove('kbd'), true);
buildCarousel();
render();
addEventListener('resize', () => layout());
})();
