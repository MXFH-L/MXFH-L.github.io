/* global hexo */
'use strict';

const path = require('node:path');
const { catalog, localPreview } = require('../../../lib/report-catalog.cjs');
const preview = localPreview(hexo.env);

if (preview) {
  // Never offer draft routes on a network listener or on a non-local Host.
  hexo.extend.filter.register('server_middleware', app => {
    app.use((req, res, next) => {
      if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/i.test(req.headers.host || '')) {
        res.writeHead(403).end();
        return;
      }
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      res.setHeader('Referrer-Policy', 'no-referrer');
      next();
    });
  }, 1);
}

// Some imported Markdown contains a second front matter block. Leave source files untouched.
hexo.extend.filter.register('before_post_render', data => {
  if (data.title && data.content?.trimStart().startsWith('---')) {
    const repeated = data.content.match(/^\s*---\r?\ntitle: *([^\r\n]+)\r?\ndate: [^\r\n]+\r?\ntags:.*?\r?\ncategories:.*?\r?\n---\s*/s);
    if (repeated && repeated[1].trim() === data.title) data.content = data.content.slice(repeated[0].length);
  }
  return data;
});

hexo.extend.helper.register('article_entry', function (post) {
  return {
    title: post.title, date: post.date.format('YYYY-MM-DD'), path: post.path,
    kind: '文章', label: post.categories.map(category => category.name).join(' · ')
  };
});

hexo.extend.helper.register('reading_excerpt', function (post) {
  const body = post.content.replace(/<blockquote\b[^>]*>[\s\S]*?<\/blockquote>/gi, '');
  const paragraphs = (body.match(/<p>[\s\S]*?<\/p>/gi) || []).map(p => this.strip_html(p).trim());
  const text = post.description || this.strip_html(post.excerpt || '') ||
    paragraphs.find(p => p.length > 24) || paragraphs[0] || '';
  const clean = text.replace(/\s+/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  if (clean.length <= 88) return clean;
  const end = clean.slice(0, 88).lastIndexOf('。');
  return end >= 34 ? clean.slice(0, end + 1) : clean.slice(0, 86) + '…';
});

// Override the default posts-only index. The library and older archive URLs stay independent.
hexo.extend.generator.register('index', function (locals) {
  const reports = catalog(path.join(this.source_dir, 'reports'));
  const drafts = preview ? catalog(path.resolve(this.base_dir, '../../report-drafts'), {
    draft: true, warn: msg => this.log.warn(msg)
  }) : { entries: [], routes: [] };
  const posts = locals.posts.sort('-date');
  return [
    { path: 'index.html', layout: 'index', data: { __index: true, section: '', posts, reports: reports.entries } },
    { path: 'articles/', layout: 'archive', data: { section: 'articles', title: '文章', posts } },
    { path: 'reports/', layout: 'reports', data: { section: 'reports', title: '汇报', reports: reports.entries, drafts: drafts.entries } },
    { path: 'about/', layout: 'about', data: { section: 'about', title: '个人介绍' } },
    ...reports.routes, ...drafts.routes
  ];
});
