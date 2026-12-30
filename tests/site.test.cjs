'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const Hexo = require('hexo');
const { catalog, localPreview } = require('../lib/report-catalog.cjs');

function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fanhua-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const report = path.join(dir, 'reports', 'wecom-team');
  fs.mkdirSync(path.join(report, 'assets'), { recursive: true });
  // Deliberately no real screenshots, QR codes or copies of the draft.
  fs.writeFileSync(path.join(report, 'index.html'), '<!doctype html><title>测试</title><script src="assets/page.js"></script>');
  fs.writeFileSync(path.join(report, 'assets/page.js'), '/* unchanged */');
  fs.writeFileSync(path.join(report, 'info.yml'), 'title: 基于企业微信的团队管理实施方案\ndate: 2099-01-01\ntype: 课题组汇报\n');
  return { dir, report, root: path.dirname(report) };
}

async function html(hexo, route) {
  const stream = hexo.route.get(route);
  assert.ok(stream, 'missing route ' + route);
  let value = '';
  for await (const part of stream) value += part.toString();
  return value;
}

test('only an explicitly loopback-bound preview can opt in to drafts', () => {
  const args = { ip: '127.0.0.1', 'local-reports': true };
  assert.equal(localPreview({ cmd: 'server', args }), true);
  for (const cmd of ['generate', 'deploy', 'g', '']) assert.equal(localPreview({ cmd, args }), false);
  for (const opts of [{}, { ip: args.ip }, { ...args, i: '0.0.0.0' }, { ...args, ip: '::' }]) {
    assert.equal(localPreview({ cmd: 'server', args: opts }), false);
  }
});

test('undated drafts remain private and invalid public dates stop the build', t => {
  const { report, root } = fixture(t);
  fs.writeFileSync(path.join(report, 'info.yml'), 'title: 草稿\ndate:\n');
  assert.throws(() => catalog(root), /发布日期/);
  const { entries, routes } = catalog(root, { draft: true });
  assert.equal(entries[0].draft, true);
  assert.deepEqual(routes.map(r => r.path), ['drafts/wecom-team/index.html', 'drafts/wecom-team/assets/page.js']);
  fs.writeFileSync(path.join(report, 'info.yml'), 'title: 草稿\ndate: 2026-02-29\n');
  assert.throws(() => catalog(root), /发布日期/);
  fs.writeFileSync(path.join(report, 'info.yml'), 'title: 草稿\ndate: 2026-12-01\n');
  fs.writeFileSync(path.join(report, 'assets/.env'), 'private');
  assert.throws(() => catalog(root), /无效/);
});

test('real rendered pages link to existing routes, preserve posts and keep drafts out', async () => {
  const hexo = new Hexo(path.join(__dirname, '..'), { silent: true, _: ['generate'] });
  await hexo.init();
  await hexo.load();
  const routes = new Set(hexo.route.list());
  for (const route of routes) {
    assert.ok(!route.startsWith('drafts/') && !route.endsWith('/info.yml'), route);
    if (!route.endsWith('.html') || route.startsWith('reports/') && route !== 'reports/index.html') continue;
    const page = await html(hexo, route);
    assert.match(page, /<nav class="wrap" aria-label="主导航">/);
    assert.equal((page.match(/aria-current=/g) || []).length, 1, route);
    assert.doesNotMatch(page, /\/drafts\/|本地预览|<aside\b|title-Harness-Engineering/);
    for (const [, link] of page.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const target = decodeURIComponent(link);
      assert.ok(routes.has(hexo.route.format(target)), route + ' → ' + target);
    }
  }
  const home = await html(hexo, '/');
  const collection = '/reports/1d-materials/';
  const topic = collection + 'polariton-chirality/';
  for (const page of [home, await html(hexo, 'reports/')]) {
    assert.ok(page.includes('href="' + collection + '"'));
    assert.ok(!page.includes('href="/reports/polariton-chirality/"'));
  }
  assert.ok((await html(hexo, collection)).includes(topic));
  assert.ok((await html(hexo, topic)).includes('href="' + collection + '"'));
  assert.ok(routes.has(topic.slice(1) + 'assets/reader.js'));
  assert.ok((await html(hexo, 'reports/polariton-chirality/')).includes(
    'location.replace("' + topic + '" + location.search + location.hash)'));
  for (const [, srcset] of home.matchAll(/srcset="([^"]+)"/g)) {
    for (const candidate of srcset.split(',')) {
      const url = candidate.trim().split(/\s+/)[0];
      assert.ok(routes.has(hexo.route.format(url)), url);
    }
  }
  assert.match(home, /pavilion\.webp/);
  assert.match(home, /study\.webp/);
  assert.match(home, /href="#latest"/);
  const articles = await html(hexo, 'articles/');
  const posts = hexo.locals.get('posts');
  assert.ok(posts.length >= 8);
  posts.forEach(post => assert.ok(articles.includes('href="/' + post.path + '"'), post.title));
  const about = await html(hexo, 'about/');
  assert.match(about, /邬昱源/);
  const chapters = [...about.matchAll(/data-photo="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(chapters, ['bridge', 'frisbee', 'library', 'glass', 'river', 'sunset']);
  assert.deepEqual([...about.matchAll(/data-topic="([^"]+)"/g)].map(m => m[1]), chapters);
  for (const file of chapters) {
    assert.ok(routes.has('media/about/' + file + '-small.webp'));
    assert.ok(routes.has('media/about/' + file + '.webp'));
  }
  assert.ok(routes.has('media/about/chapters.woff'));
  assert.match(about, /data-topic="frisbee">热爱/);
  assert.match(about, /xiaohongshu\.com\/user\/profile\/671b982a000000001b01ad55/);
  assert.doesNotMatch(home, /about\.(css|js)/);
});

test('a published HTML entry appears in both views and bypasses Hexo rendering', async t => {
  const { dir, report } = fixture(t);
  const hexo = new Hexo(path.join(__dirname, '..'), { silent: true, _: ['generate'] });
  await hexo.init();
  // Only point the report reader at a disposable fixture; articles and templates are real.
  const index = hexo.extend.generator.get('index');
  hexo.extend.generator.register('index', function (locals) {
    return index.call({ source_dir: dir }, locals);
  });
  await hexo.load();
  for (const route of ['/', 'reports/']) {
    const output = await html(hexo, route);
    assert.match(output, /href="\/reports\/wecom-team\/"/);
    assert.match(output, /基于企业微信的团队管理实施方案/);
    assert.match(output, /datetime="2099-01-01"/);
  }
  assert.equal(hexo.route.get('reports/wecom-team/info.yml'), undefined);
  for (const file of ['index.html','assets/page.js']) {
    assert.equal(await html(hexo, 'reports/wecom-team/' + file), fs.readFileSync(path.join(report, file), 'utf8'));
  }
});
