const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, '../dist', name), 'utf8');
function run(value = '', pick = '001.DXY6zpmiGsV', hash = '#mission/8') {
  let events = 0, cleaned = null, focused = false;
  const answer = {value, dispatchEvent(e) { assert.equal(e.type, 'input'); assert.equal(e.bubbles, true); events++; }, focus() { focused = true; }, setSelectionRange() {}};
  vm.runInNewContext(read('apply-reference.js'), {URL, Event, location: {href: 'https://example.test/?keep=yes&pick=' + encodeURIComponent(pick) + hash}, document: {querySelector() { return answer; }}, history: {state: null, replaceState(_s, _t, url) { cleaned = url; }}});
  return {answer, events, cleaned, focused};
}
test('selection appends without replacing existing answer and triggers autosave', () => {
  const r = run('Мой хук');
  assert.equal(r.answer.value, 'Мой хук\nReel 001 · https://www.instagram.com/reel/DXY6zpmiGsV/\n');
  assert.equal(r.events, 1);
  assert.equal(r.cleaned.searchParams.has('pick'), false);
  assert.equal(r.cleaned.searchParams.get('keep'), 'yes');
  assert.equal(r.cleaned.hash, '#mission/8');
  assert.equal(r.focused, true);
});
test('reselecting same reel does not duplicate it or save again', () => {
  const first = run();
  const second = run(first.answer.value);
  assert.equal(second.answer.value, first.answer.value);
  assert.equal(second.events, 0);
});
test('invalid picks and unrelated routes never change answers', () => {
  for (const p of ['000.A', '189.A', '1.A', '001.<script>', '001.https://evil.test', '']) {
    const r = run('Оставить', p);
    assert.equal(r.answer.value, 'Оставить');
    assert.equal(r.events, 0);
  }
  assert.equal(run('Оставить', '001.A', '#home').answer.value, 'Оставить');
});
test('all 188 original links remain unique and build correct task actions', () => {
  const html = read('references.html');
  const links = [...html.matchAll(/href="(https:\/\/www\.instagram\.com\/reel\/[^"]+)"[^>]*>Reel (\d{3})<\/a>/g)];
  assert.equal(links.length, 188);
  assert.equal(new Set(links.map(m => m[1])).size, 188);
  // Runs pick-reference.js for one catalogue URL and returns the card wrappers plus the page hooks it touched.
  const pick = search => {
    const wrappers = [];
    const reels = links.map(m => ({href: m[1], textContent: 'Reel ' + m[2], replaceWith(w) { wrappers.push(w); }}));
    const hooks = {
      '#backToMission': {href: './#mission/8'},
      '#collectionIntro': {textContent: 'default intro'},
      '#collectionNote': {parts: {strong: {textContent: 'Как выбрать пример'}, p: {textContent: 'default note'}}, querySelector(s) { return this.parts[s]; }}
    };
    vm.runInNewContext(read('pick-reference.js'), {URL, URLSearchParams, location: {search}, document: {querySelector: s => hooks[s] || null, querySelectorAll() { return reels; }, createElement() { return {setAttribute(k, v) { this[k] = v; }, append(...children) { this.children = children; }}; }}});
    return {reels, wrappers, hooks};
  };
  for (const search of ['', '?from=8']) {
    const {reels, wrappers, hooks} = pick(search);
    assert.equal(wrappers.length, 188);
    wrappers.forEach((w, i) => {
      assert.equal(w.children.length, 2);
      assert.equal(w.children[0], reels[i]);
      assert.equal(w.children[1].className, 'use-reel');
      assert.equal(w.children[1].textContent, 'Выбрать референсом');
      assert.equal(w.children[1]['aria-label'], 'Выбрать Reel ' + links[i][2] + ' референсом');
      assert.equal(w.children[1].href, './?pick=' + links[i][2] + '.' + new URL(links[i][1]).pathname.split('/')[2] + '#mission/8');
    });
    assert.equal(hooks['#backToMission'].href, './#mission/8');
    assert.equal(hooks['#collectionIntro'].textContent, 'default intro');
    assert.equal(hooks['#collectionNote'].parts.strong.textContent, 'Как выбрать пример');
  }
  const feed = pick('?from=7');
  assert.equal(feed.wrappers.length, 188);
  feed.wrappers.forEach((w, i) => assert.deepEqual(w.children, [feed.reels[i]]));
  assert.equal(feed.hooks['#backToMission'].href, './#mission/7');
  assert.match(feed.hooks['#collectionIntro'].textContent, /Посмотри 10–15 штук и возвращайся в миссию\.$/);
  assert.equal(feed.hooks['#collectionNote'].parts.strong.textContent, 'Как настроить ленту');
  assert.match(feed.hooks['#collectionNote'].parts.p.textContent, /алгоритмы считывают сам формат/);
});
test('both chapter 2 missions open the catalogue in their own mode, and the static page defaults to picking', () => {
  const course = read('course.js'), html = read('references.html');
  assert.ok(course.includes('href="references.html?from=7"'));
  assert.ok(course.includes('href="references.html?from=8"'));
  assert.ok(!/href="references\.html"/.test(course));
  assert.ok(!course.includes('«В задание»') && !html.includes('«В задание»'));
  for (const id of ['backToMission', 'collectionIntro', 'collectionNote']) assert.ok(html.includes('id="' + id + '"'));
  assert.ok(html.includes('<a id="backToMission" href="./#mission/8">'));
});
test('import script runs after application boot', () => {
  const html = read('index.html');
  assert.ok(html.indexOf('apply-reference.js') > html.indexOf('help.js'));
  assert.match(read('references.html'), /src="pick-reference\.js(\?v=\d+)?"/);
});
