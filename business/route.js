(function (g) {
// Pure helpers for the /business/ URL state (hash based, works on GitHub Pages).
// Examples: #category=operations  #category=operations&project=onvault
//           #project=onvault      #view=list   #view=contact  #view=process  #view=referral

const VIEWS = ['list', 'contact', 'process', 'referral'];

/**
 * @param {string} hash  location.hash (with or without '#')
 * @param {{categoryIds: string[], projectIds: string[]}} known
 * @returns {{category: string|null, project: string|null, view: string|null}}
 */
function parseHash(hash, known) {
  const raw = String(hash || '').replace(/^#/, '');
  const q = new URLSearchParams(raw.includes('=') ? raw : (VIEWS.includes(raw) ? `view=${raw}` : ''));
  const category = q.get('category');
  const project = q.get('project');
  const view = q.get('view');
  return {
    category: category && known.categoryIds.includes(category) ? category : null,
    project: project && known.projectIds.includes(project) ? project : null,
    view: view && VIEWS.includes(view) ? view : null,
  };
}

/** @param {{category?: string|null, project?: string|null, view?: string|null}} s */
function toHash(s) {
  const parts = [];
  if (s.view) parts.push(`view=${s.view}`);
  if (s.category) parts.push(`category=${s.category}`);
  if (s.project) parts.push(`project=${s.project}`);
  return parts.length ? `#${parts.join('&')}` : '';
}

/** Index after moving `delta` within [0, n), non-looping. */
function clampIndex(i, delta, n) {
  return Math.max(0, Math.min(n - 1, i + delta));
}

g.BizRoute = { parseHash, toHash, clampIndex };
})(typeof window !== 'undefined' ? window : globalThis);
