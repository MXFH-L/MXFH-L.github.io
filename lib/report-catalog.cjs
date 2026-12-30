'use strict';

const fs = require('node:fs');
const path = require('node:path');
const yaml = require('js-yaml');

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const reserved = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/;
const asset = /\.(css|m?js|json|svg|png|jpe?g|webp|avif|gif|ico|mp4|webm|mp3|ogg|wav|vtt|woff2?|ttf|otf|pdf)$/i;

function regular(file, directory = false) {
  const stat = fs.lstatSync(file);
  if (!(directory ? stat.isDirectory() : stat.isFile())) {
    throw new Error('汇报不支持链接或特殊文件：' + file);
  }
}

// Only index.html and files within assets/ are served, never metadata or parent directories.
function filesFor(folder) {
  const files = ['index.html'];
  regular(path.join(folder, 'index.html'));
  function visit(relative) {
    const dir = path.join(folder, relative);
    regular(dir, true);
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const name = relative + '/' + entry.name;
      if (entry.name.startsWith('.') || /[?#\\]/.test(entry.name)) {
        throw new Error('无效的汇报资源路径：' + name);
      }
      if (entry.isDirectory()) {
        visit(name);
      } else {
        regular(path.join(folder, name));
        if (!asset.test(name)) throw new Error('不支持的汇报资源：' + name);
        files.push(name);
      }
    }
  }
  if (fs.existsSync(path.join(folder, 'assets'))) visit('assets');
  return files;
}

function readReport(root, slug, draft) {
  if (!slugPattern.test(slug) || reserved.test(slug)) throw new Error('汇报目录名无效：' + slug);
  const folder = path.join(root, slug);
  regular(folder, true);
  const info = path.join(folder, 'info.yml');
  regular(info);
  const meta = yaml.load(fs.readFileSync(info, 'utf8'), { schema: yaml.JSON_SCHEMA });
  if (typeof meta?.title !== 'string' || !meta.title.trim()) throw new Error(slug + ' 缺少标题');
  const date = meta.date ?? '';
  if (!draft || date) {
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
      throw new Error(slug + ' 的发布日期应为有效的 YYYY-MM-DD');
    }
  }
  for (const key of ['type', 'description']) {
    if (meta[key] != null && typeof meta[key] !== 'string') throw new Error(slug + ' 的 ' + key + ' 必须是文字');
  }
  const prefix = (draft ? 'drafts/' : 'reports/') + slug + '/';
  const item = {
    title: meta.title.trim(), date, path: prefix, kind: '汇报', draft,
    label: meta.type?.trim() || '汇报', summary: meta.description?.trim() || ''
  };
  const routes = filesFor(folder).map(file => ({
    path: prefix + file,
    data: () => fs.createReadStream(path.join(folder, file))
  }));
  return { item, routes };
}

// Keep topic sources independent for validation, but list only the collection in the library.
const parentByTopic = new Map([['polariton-chirality', '1d-materials']]);

function topicRoutes(report, parent) {
  const previous = report.item.path;
  const target = previous.replace('reports/', 'reports/' + parent + '/');
  const current = report.routes.map(({ path, data }) => ({
    path: target + path.slice(previous.length), data
  }));
  // Preserve inline image links and slide numbers in bookmarks at the previous location.
  const redirect = `<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>一维材料 · 汇报已迁移</title>
<link rel="canonical" href="/${target}">
<script>location.replace("/${target}" + location.search + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=/${target}"></noscript>
<a href="/${target}">进入一维材料专题汇报</a></html>`;
  return [...current, ...report.routes.filter(r => r.path.startsWith(previous + 'assets/')),
    { path: previous + 'index.html', data: redirect }];
}

function catalog(root, { draft = false, warn = console.warn } = {}) {
  const entries = [], routes = [];
  if (!fs.existsSync(root)) return { entries, routes };
  regular(root, true);
  for (const dir of fs.readdirSync(root, { withFileTypes: true })) {
    if (dir.name.startsWith('.') || dir.isFile()) continue;
    try {
      const report = readReport(root, dir.name, draft);
      const parent = !draft && parentByTopic.get(dir.name);
      if (parent) {
        regular(path.join(root, parent, 'index.html'));
        routes.push(...topicRoutes(report, parent));
        continue;
      }
      entries.push(report.item);
      routes.push(...report.routes);
    } catch (error) {
      if (!draft) throw error;
      warn('跳过未完成的本地草稿 ' + dir.name + '：' + error.message);
    }
  }
  entries.sort((a, b) => b.date.localeCompare(a.date) || a.path.localeCompare(b.path));
  return { entries, routes };
}

function localPreview({ cmd, args }) {
  return cmd === 'server' && (args.i || args.ip) === '127.0.0.1' &&
    (args['local-reports'] === true || args.localReports === true);
}

module.exports = { catalog, localPreview };
