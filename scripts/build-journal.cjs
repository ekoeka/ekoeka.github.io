const fs = require('node:fs');
const path = require('node:path');
const MarkdownIt = require('markdown-it');
const {parse} = require('yaml');

const root = path.resolve(__dirname, '..');
const markdown = new MarkdownIt({html:false});
const escape = value => markdown.utils.escapeHtml(String(value ?? ''));
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const originalValidate = markdown.validateLink.bind(markdown);
markdown.validateLink = value => originalValidate(value) && !value.startsWith('//') && !value.includes('\\') && !!mediaURL(value);
const canonical = 'https://ekoeka.github.io/';

function mediaURL(value) {
  if (typeof value !== 'string') return '';
  try {
    const url = new URL(value, canonical);
    if (!value.startsWith('//') && !value.includes('\\') && ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) {
      return url.origin === new URL(canonical).origin ? url.pathname + url.search + url.hash : url.href;
    }
  } catch (_) { /* Invalid URL. */ }
  return '';
}

function articleFromMarkdown(source, slug) {
  if (!slugPattern.test(slug)) throw Error('Invalid article slug: ' + slug);
  const match = source.replace(/^\uFEFF/, '').match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/);
  if (!match) throw Error('Missing YAML frontmatter: ' + slug);
  const meta = parse(match[1], {maxAliasCount:0});
  const {title, summary, date, category, tags = [], cover, coverAlt, lang = 'id', draft = false} = meta || {};
  if (draft === true) return null;
  if (![title, summary, category].every(value => typeof value === 'string' && value.trim()) ||
      typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0,10) !== date ||
      !Array.isArray(tags) || tags.some(tag => typeof tag !== 'string') || !['id','en'].includes(lang)) {
    throw Error('Invalid journal metadata: ' + slug);
  }
  const env = {};
  const tokens = markdown.parse(match[2], env);
  const headings = [];
  const words = [];
  tokens.forEach((token, index) => {
    if (token.type === 'inline') words.push(token.children.filter(child => child.type === 'text' || child.type === 'code_inline').map(child => child.content).join(' '));
    if (token.type === 'fence' || token.type === 'code_block') words.push(token.content);
    if (token.type === 'heading_open' && ['h2','h3'].includes(token.tag)) {
      const text = tokens[index + 1].content;
      const id = 'section-' + (headings.length + 1);
      token.attrSet('id', id);
      headings.push({id, text});
    }
  });
  return {slug, title, summary, date, category, tags, cover:mediaURL(cover), coverAlt, lang, headings,
    minutes:Math.max(1, Math.ceil(words.join(' ').trim().split(/\s+/).filter(Boolean).length / 200)),
    html:markdown.renderer.render(tokens, markdown.options, env)};
}

function build() {
  const content = path.join(root, 'journal-content');
  const out = path.join(root, 'journal');
  const articles = fs.readdirSync(content, {withFileTypes:true}).filter(entry => entry.isFile() && entry.name.endsWith('.md'))
    .map(entry => articleFromMarkdown(fs.readFileSync(path.join(content, entry.name), 'utf8'), path.basename(entry.name,'.md')))
    .filter(Boolean).sort((a,b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  const template = fs.readFileSync(path.join(root, 'journal.html'), 'utf8');
  const header = template.match(/<header[\s\S]+?<\/header>/)[0].replace(' aria-current="page"', '').replace('href="journal.html"', 'href="journal.html" aria-current="location"');
  const sidebar = template.match(/<nav class="sosmed-container"[\s\S]+?<\/nav>/)[0];
  const images = article => article.cover ? `<div class="project-cover"><img loading="lazy" src="${escape(article.cover)}" alt="${escape(article.coverAlt || '')}"></div>` : '';
  const metadata = a => `<p class="journal-meta"><time datetime="${a.date}">${a.date}</time> · ${escape(a.category)} · ${a.minutes} <span data-i18n="menit baca">menit baca</span></p>`;
  const cards = articles.map(a => `<article class="kartu-proyek journal-card" data-category="${escape(a.category)}" data-date="${a.date}" data-tags="${escape(a.tags.join(' '))}">${images(a)}<h2 lang="${a.lang}"><a href="journal/${a.slug}.html">${escape(a.title)}</a></h2>${metadata(a)}<p lang="${a.lang}">${escape(a.summary)}</p></article>`).join('\n');
  fs.writeFileSync(path.join(root, 'journal.html'), template.replace(/<!-- journal:begin -->[\s\S]*?<!-- journal:end -->/, '<!-- journal:begin -->\n' + cards + '\n<!-- journal:end -->'));
  for (const a of articles) {
    const related = articles.filter(other => other !== a && (other.category === a.category || other.tags.some(tag => a.tags.includes(tag)))).slice(0,3);
    const toc = a.headings.length < 3 ? '' : `<nav aria-labelledby="toc-title"><h2 id="toc-title" data-i18n="Daftar isi">Daftar isi</h2><ul>${a.headings.map(h => `<li><a href="#${h.id}">${escape(h.text)}</a></li>`).join('')}</ul></nav>`;
    const canonicalURL = canonical + 'journal/' + a.slug + '.html';
    fs.writeFileSync(path.join(out, a.slug + '.html'), `<!doctype html>
<html lang="id">
<!-- Generated by scripts/build-journal.cjs -->
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<base href="../">
<title>${escape(a.title)} | Engineering Journal</title><meta name="description" content="${escape(a.summary)}">
<link rel="canonical" href="${canonicalURL}"><link rel="icon" href="favicon.svg">
<meta property="og:title" content="${escape(a.title)}"><meta property="og:description" content="${escape(a.summary)}"><meta property="og:type" content="article"><meta property="og:url" content="${canonicalURL}">
<meta property="og:image" content="${escape(a.cover ? new URL(a.cover, canonical).href : canonical + 'social-card.png')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="style.css"><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"></head>
<body class="has-social-sidebar">${header}
<main class="container-pusat"><a href="journal.html" data-i18n="Kembali ke Journal">Kembali ke Journal</a>
<article class="journal-entry"><h1 lang="${a.lang}">${escape(a.title)}</h1>${metadata(a)}${images(a)}
<div lang="${a.lang}">${toc.replaceAll('href="#', 'href="journal/' + a.slug + '.html#')}${a.html.replaceAll('href="#', 'href="journal/' + a.slug + '.html#')}</div></article>
${related.length ? `<section><h2 data-i18n="Artikel terkait">Artikel terkait</h2><ul>${related.map(other => `<li><a href="journal/${other.slug}.html" lang="${other.lang}">${escape(other.title)}</a></li>`).join('')}</ul></section>` : ''}
</main>${sidebar}
<script src="i18n.js"></script><script src="theme.js"></script><script src="data.js"></script><script src="contacts.js"></script>
</body></html>
`);
  }
  const active = new Set(articles.map(article => article.slug + '.html'));
  for (const name of fs.readdirSync(out)) {
    const file = path.join(out,name);
    if (/^[a-z0-9-]+\.html$/.test(name) && !active.has(name) && fs.readFileSync(file,'utf8').includes('<!-- Generated by scripts/build-journal.cjs -->')) fs.unlinkSync(file);
  }
  const links = ['','about.html','journal.html', ...articles.map(a => 'journal/' + a.slug + '.html')];
  fs.writeFileSync(path.join(root,'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + links.map(link => '  <url><loc>' + canonical + link + '</loc></url>').join('\n') + '\n</urlset>\n');
}
if (require.main === module) build();
module.exports = {articleFromMarkdown, mediaURL};
