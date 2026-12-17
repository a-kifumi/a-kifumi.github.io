// Run from the repository root: node --test business/tests/catalog.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const biz = join(root, 'business');
const ctx = vm.createContext({ URLSearchParams });
for (const f of ['data.js', 'route.js']) vm.runInContext(readFileSync(join(biz, f), 'utf8'), ctx, { filename: f });
const { projects, categories, projectById, contact, DEFAULT_CATEGORY } = ctx.BizData;
const { parseHash, toHash, clampIndex } = ctx.BizRoute;
const known = { categoryIds: categories.map(c => c.id), projectIds: projects.map(p => p.id) };

test('project ids are unique', () => {
  const ids = projects.map(p => p.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('category order matches the spec and the default exists', () => {
  assert.deepEqual([...categories.map(c => c.id)], ['operations', 'ai', 'sales', 'content', 'global', 'wellbeing', 'information']);
  assert.ok(categories.some(c => c.id === DEFAULT_CATEGORY));
});

test('every category reference resolves; covers belong to the category', () => {
  for (const c of categories) {
    assert.ok(c.projectIds.length > 0, c.id);
    for (const id of c.projectIds) assert.ok(projectById[id], `${c.id} -> ${id}`);
    for (const id of c.coverProjectIds) assert.ok(c.projectIds.includes(id), `cover ${id} not in ${c.id}`);
    assert.equal(new Set(c.projectIds).size, c.projectIds.length, `duplicate in ${c.id}`);
  }
});

test('every project is in at least one category', () => {
  const used = new Set(categories.flatMap(c => c.projectIds));
  for (const p of projects) assert.ok(used.has(p.id), p.id);
});

test('features and business applications are separate and non-empty; links are real', () => {
  for (const p of projects) {
    assert.ok(p.currentFeaturesJa.length > 0, p.id);
    assert.ok(p.businessApplicationsJa.length > 0, p.id);
    // A pre-release prototype may have no public link yet; a published product must have one.
    if (p.status === 'published') assert.ok(p.links.length > 0, p.id);
    for (const l of p.links) assert.match(l.href, /^(https:\/\/|\.\.\/)/, `${p.id} ${l.href}`);
    assert.ok(['published', 'upcoming', 'prototype'].includes(p.status));
    assert.ok(p.capabilityJa && p.domainJa && p.transferJa?.length, `proof fields missing: ${p.id}`);
  }
  assert.match(contact.primary.href, /^mailto:info@mjo\.app/);
});

test('all referenced images exist with alt text and size', () => {
  for (const p of projects) {
    assert.ok(existsSync(join(root, 'business/assets/thumbs', `${p.thumb}.webp`)), `thumb ${p.thumb}`);
    for (const s of p.screenshots) {
      assert.ok(existsSync(join(biz, s.src)), s.src); // paths are relative to business/
      assert.ok(s.alt && s.width && s.height, s.src);
    }
  }
});

test('hash routing round-trips and rejects unknown ids', () => {
  assert.deepEqual({ ...parseHash('#category=operations', known) }, { category: 'operations', project: null, view: null });
  assert.deepEqual({ ...parseHash('#project=onvault', known) }, { category: null, project: 'onvault', view: null });
  assert.deepEqual({ ...parseHash('#view=list&project=kasane', known) }, { category: null, project: 'kasane', view: 'list' });
  assert.deepEqual({ ...parseHash('#view=process', known) }, { category: null, project: null, view: 'process' });
  assert.deepEqual({ ...parseHash('#referral', known) }, { category: null, project: null, view: 'referral' });
  assert.deepEqual({ ...parseHash('#list', known) }, { category: null, project: null, view: 'list' });
  assert.deepEqual({ ...parseHash('#category=nope&project=nope', known) }, { category: null, project: null, view: null });
  assert.deepEqual({ ...parseHash('', known) }, { category: null, project: null, view: null });
  const s = { category: 'operations', project: 'onvault', view: null };
  assert.deepEqual({ ...parseHash(toHash(s), known) }, s);
  assert.equal(toHash({}), '');
});

test('carousel index does not loop', () => {
  assert.equal(clampIndex(0, -1, 6), 0);
  assert.equal(clampIndex(5, 1, 6), 5);
  assert.equal(clampIndex(2, 1, 6), 3);
});
