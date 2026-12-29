import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { ASSOCIATION_META, FAQS, FORMATION_ROADMAP, PUBLIC_WORKS, SUB_PORTALS } from '../src/data/works.js';

test('協會官網清楚標示「台灣數位法治與AI教育推廣協會（籌備中）」與完全非營利 NPO 身分', async () => {
  const html = await readFile('index.html', 'utf8');
  assert.match(html, /台灣數位法治與AI教育推廣協會（籌備中）/);
  assert.match(html, /完全非營利/);
  assert.match(html, /不以協會名義對外公開募款/);
  assert.match(html, /"@type": "NGO"/);
  assert.doesNotMatch(html, /周全法律科技/);
  assert.doesNotMatch(html, /弘育企管資訊有限公司/);
});

test('所有非營利公益成果資料完整且連結至正確網址', () => {
  assert.equal(ASSOCIATION_META.fullName, '台灣數位法治與AI教育推廣協會（籌備中）');
  assert.ok(PUBLIC_WORKS.length >= 4);
  assert.ok(SUB_PORTALS.length === 5);
  assert.ok(FORMATION_ROADMAP.length === 4);
  assert.ok(FAQS.length >= 5);

  const urls = PUBLIC_WORKS.map((w) => w.url);
  assert.ok(urls.includes('https://choulegal.com/'));
  assert.ok(urls.includes('https://court.choulegal.com/'));
  assert.ok(urls.includes('https://choulegal.com/blog'));
  assert.ok(urls.includes('https://apps.apple.com/tw/app/id6812210187'));

  for (const w of PUBLIC_WORKS) {
    assert.equal(w.title.includes('周全法律科技'), false);
    assert.equal(w.description.includes('弘育企管'), false);
  }
});

test('具備無障礙快速鍵、語意地標與 llms.txt 公開索引', async () => {
  const [html, llms] = await Promise.all([
    readFile('index.html', 'utf8'),
    readFile('public/llms.txt', 'utf8'),
  ]);

  assert.match(html, /accesskey="U"/);
  assert.match(html, /accesskey="C"/);
  assert.match(html, /accesskey="Z"/);
  assert.match(html, /<main id="main-content"/);
  assert.match(html, /不是律師事務所|非律師事務所/);
  assert.match(llms, /台灣數位法治與AI教育推廣協會（籌備中）/);
  assert.doesNotMatch(llms, /弘育企管資訊有限公司/);
});
