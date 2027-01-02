#!/usr/bin/env node
/**
 * feichipower.com 预渲染脚本（Node SSR，无需浏览器）
 *
 * 用法：node scripts/prerender.mjs
 *
 * 流程：
 *   1. 读 dist/sitemap.xml 得到全部路由（与 sitemap 始终同步）
 *   2. 用 Vite 的 ssrLoadModule 加载 src/App.tsx 的 AppRoutes
 *   3. 逐路由 MemoryRouter + renderToString
 *   4. 用 dist/index.html 作模板：写入渲染内容 + title/description/canonical/hreflang/JSON-LD
 *   5. 输出 dist/<route>/index.html
 *
 * head 优先级：scripts/head-overrides.json（人工审核）> 页面 <Seo> 的 SSR 值 > 默认值
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');
const ORIGIN = 'https://www.feichipower.com';
const LOCALES = ['en', 'ru', 'zh', 'ja', 'es'];
const LANG_MAP = { en: 'en', ru: 'ru-RU', zh: 'zh-CN', ja: 'ja-JP', es: 'es-ES' };

/** GA4 测量 ID：优先构建环境变量 VITE_GA4_ID，其次仓库根目录 ga4.config.json（便于不碰 Vercel 后台也能上线）。 */
function readGa4Id() {
  const re = /^G-[A-Z0-9]{4,}$/i;
  const envId = String(process.env.VITE_GA4_ID || '').trim();
  if (re.test(envId)) return envId;
  try {
    const cfg = JSON.parse(fs.readFileSync(path.join(root, 'ga4.config.json'), 'utf8'));
    const id = String(cfg.measurementId || '').trim();
    if (re.test(id)) return id;
  } catch {
    /* 配置文件不存在或格式错误时保持未启用状态 */
  }
  return '';
}
const GA4_ID = readGa4Id();

const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function readPaths() {
  const sm = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
  return [...sm.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((m) => m[1].trim().replace(ORIGIN, ''))
    .filter((p) => p.startsWith('/'));
}

function alternatesFor(pathname, allPaths) {
  const m = pathname.match(/^\/([a-z]{2})(\/.*)?$/);
  if (!m) return null;
  const suffix = m[2] || '/';
  const map = {};
  for (const loc of LOCALES) {
    const p = `/${loc}${suffix}`;
    if (allPaths.has(p)) map[loc] = ORIGIN + p;
  }
  if (Object.keys(map).length === 0) return null;
  map['x-default'] = map.en || map[Object.keys(map)[0]];
  return map;
}

const SECTION_LABELS = {
  en: { home: 'Home', products: 'Products', industries: 'Industries', resources: 'Resources', about: 'About us', contact: 'Contact' },
  ru: { home: 'Главная', products: 'Продукция', industries: 'Отрасли', resources: 'Ресурсы', about: 'О компании', contact: 'Контакты' },
  zh: { home: '首页', products: '产品中心', industries: '行业应用', resources: '技术资源', about: '关于我们', contact: '联系我们' },
  ja: { home: 'ホーム', products: '製品', industries: '業界別', resources: '技術資料', about: '会社概要', contact: 'お問い合わせ' },
  es: { home: 'Inicio', products: 'Productos', industries: 'Industrias', resources: 'Recursos', about: 'Empresa', contact: 'Contacto' },
};

const stripHtml = (s) => String(s || '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * 兜底结构化数据：页面既没有人工 override，也没有 <Seo schema> 时，
 * 用 canonical + 渲染后的 H1 + 路径层级合成 WebPage/TechArticle + BreadcrumbList。
 */
function clampMeta(text, max) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  let cut = s.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  if (lastSpace > max * 0.6) cut = cut.slice(0, lastSpace);
  return cut.replace(/[\s&,;:.\-–—\/(|]+$/, '').trim();
}

function buildFallbackLd(pathname, head, content, locale, allPaths) {
  const labels = SECTION_LABELS[locale] || SECTION_LABELS.en;
  const canonical = head.canonical || ORIGIN + pathname;
  const h1Match = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const h1 = h1Match ? stripHtml(h1Match[1]) : '';
  const pageName = h1 || stripHtml(head.title) || pathname;
  const segs = pathname.split('/').filter(Boolean);
  const section = segs[1] || '';
  const isArticle = section === 'resources' && segs.length >= 3;
  const isDetail = segs.length >= 3;

  const pick = (candidate) => {
    if (allPaths.has(candidate)) return candidate;
    const alt = candidate.endsWith('/') ? candidate.slice(0, -1) : candidate + '/';
    return allPaths.has(alt) ? alt : candidate;
  };

  const crumbs = [{ name: labels.home, item: pick(`/${locale}/`) }];
  if (section && labels[section]) {
    const base = pick(`/${locale}/${section}/`);
    crumbs.push({ name: labels[section], item: base });
    if (isDetail && segs.length >= 3) crumbs.push({ name: pageName, item: canonical });
  } else if (isDetail) {
    crumbs.push({ name: pageName, item: canonical });
  }

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': canonical + '#breadcrumb',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: ORIGIN + c.item })),
  };

  const pageNode = isArticle
    ? {
        '@type': 'TechArticle',
        '@id': canonical + '#article',
        headline: pageName,
        description: stripHtml(head.description),
        inLanguage: LANG_MAP[locale] || locale,
        mainEntityOfPage: canonical,
        url: canonical,
        publisher: { '@type': 'Organization', name: 'Feichi Electrical', url: ORIGIN + '/' },
      }
    : {
        '@type': 'WebPage',
        '@id': canonical + '#webpage',
        name: pageName,
        description: stripHtml(head.description),
        inLanguage: LANG_MAP[locale] || locale,
        url: canonical,
        isPartOf: { '@type': 'WebSite', name: 'Feichi Power', url: ORIGIN + '/' },
      };

  return { '@context': 'https://schema.org', '@graph': [pageNode, breadcrumb] };
}

function buildHtml(template, { pathname, locale, content, head, alternates }) {
  let html = template;
  html = html.replace(/<html[^>]*>/, `<html lang="${LANG_MAP[locale] || 'en'}">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escText(head.title)}</title>`);
  html = upsertMeta(html, 'description', head.description);
  html = html.replace(/<link[^>]+rel="canonical"[^>]*>\s*/gi, '');
  html = html.replace(/<link[^>]+rel="alternate"[^>]*hreflang[^>]*>\s*/gi, '');
  html = html.replace(/<script[^>]+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi, '');

  const canonical = head.canonical || ORIGIN + pathname;
  let links = `    <link rel="canonical" href="${escAttr(canonical)}" />\n`;
  for (const [lang, url] of Object.entries(alternates || {})) {
    links += `    <link rel="alternate" hreflang="${escAttr(lang)}" href="${escAttr(url)}" />\n`;
  }
  links += '    <link rel="preconnect" href="https://www.googletagmanager.com" crossorigin />\n    <link rel="dns-prefetch" href="https://www.googletagmanager.com" />\n';
  html = html.replace('</head>', `${links}  </head>`);

  // Open Graph / Twitter share cards (per-page title, description, canonical URL)
  const OG_IMAGE = ORIGIN + '/images/og-default.jpg';
  const OG_LOCALES = { en: 'en_US', ru: 'ru_RU', zh: 'zh_CN', ja: 'ja_JP', es: 'es_ES' };
  const isArticle = /^\/[a-z]{2}\/resources\/[^/]+/.test(pathname);
  html = upsertProperty(html, 'og:title', head.title);
  html = upsertProperty(html, 'og:description', head.description);
  html = upsertProperty(html, 'og:url', canonical);
  html = upsertProperty(html, 'og:type', isArticle ? 'article' : 'website');
  html = upsertProperty(html, 'og:image', OG_IMAGE);
  html = upsertProperty(html, 'og:image:width', '1200');
  html = upsertProperty(html, 'og:image:height', '630');
  html = upsertProperty(html, 'og:site_name', 'Feichi Electrical');
  html = upsertProperty(html, 'og:locale', OG_LOCALES[locale] || 'en_US');
  html = upsertMeta(html, 'twitter:card', 'summary_large_image');
  html = upsertMeta(html, 'twitter:title', head.title);
  html = upsertMeta(html, 'twitter:description', head.description);
  html = upsertMeta(html, 'twitter:image', OG_IMAGE);

  if (head.jsonLd && head.jsonLd.length) {
    const scripts = head.jsonLd
      .map((obj) => `    <script type="application/ld+json">${JSON.stringify(obj).replace(/<\//g, '<\\/')}</script>`)
      .join('\n');
    html = html.replace('</head>', `${scripts}\n  </head>`);
  }

  if (GA4_ID && html.includes("var id = '%VITE_GA4_ID%';")) {
    html = html.replace("var id = '%VITE_GA4_ID%';", `var id = '${GA4_ID}';`);
  }

  if (html.includes('<div id="root"></div>')) {
    html = html.replace('<div id="root"></div>', `<div id="root">${content}</div>`);
  } else {
    throw new Error('dist/index.html 中找不到 <div id="root"></div>');
  }
  return html;
}

function upsertMeta(html, name, content) {
  const tag = `<meta name="${name}" content="${escAttr(content)}" />`;
  const re = new RegExp(`<meta[^>]+name="${name}"[^>]*>`);
  if (re.test(html)) return html.replace(re, tag);
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function upsertProperty(html, property, content) {
  const tag = `<meta property="${property}" content="${escAttr(content)}" />`;
  const re = new RegExp(`<meta[^>]+property="${property}"[^>]*>`);
  if (re.test(html)) return html.replace(re, tag);
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

/** 读取本地图片像素尺寸：WebP / PNG / JPEG；读不到返回 null（跳过该图，不影响其它标签）。 */
function readImageDims(buf) {
  try {
    if (buf.length > 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      const type = buf.toString('ascii', 12, 16);
      if (type === 'VP8X') return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)];
      if (type === 'VP8 ') return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
      if (type === 'VP8L') { const b = buf.readUInt32LE(21); return [(b & 0x3fff) + 1, ((b >> 14) & 0x3fff) + 1]; }
      return null;
    }
    if (buf.length > 24 && buf.toString('ascii', 1, 4) === 'PNG') return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
    if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let i = 2;
      while (i + 9 < buf.length) {
        if (buf[i] !== 0xff) { i++; continue; }
        const marker = buf[i + 1];
        const len = buf.readUInt16BE(i + 2);
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
          return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
        }
        i += 2 + len;
      }
    }
  } catch { /* ignore */ }
  return null;
}

/** 给缺少 width/height 的 <img> 补上真实像素尺寸，减少图片加载时的布局偏移。 */
function withImageDimensions(html) {
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    if (/\swidth="/.test(tag) && /\sheight="/.test(tag)) return tag;
    const m = tag.match(/\ssrc="(\/[^"]+)"/);
    if (!m) return tag;
    const rel = m[1].split('?')[0].replace(/^\/+/, '');
    const file = path.join(distDir, rel);
    if (!fs.existsSync(file)) return tag;
    const dims = readImageDims(fs.readFileSync(file));
    if (!dims || !dims[0] || !dims[1]) return tag;
    return tag.replace(/\s*\/?>$/, (end) => ` width="${dims[0]}" height="${dims[1]}"${end}`);
  });
}

async function main() {
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const paths = readPaths();
  const allPaths = new Set(paths);
  let overrides = {};
  const ovFile = path.join(__dirname, 'head-overrides.json');
  if (fs.existsSync(ovFile)) overrides = JSON.parse(fs.readFileSync(ovFile, 'utf8'));

  const server = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
  const results = [];
  try {
    const mod = await server.ssrLoadModule('/src/ssr-entry.tsx');
    const { React, renderToString, MemoryRouter, AppRoutes } = mod;
    if (typeof AppRoutes !== 'function') throw new Error('AppRoutes 未导出');

    for (const pathname of paths) {
      globalThis.__SSR_HEAD__ = undefined;
      try {
        const element = React.createElement(MemoryRouter, { initialEntries: [pathname] }, React.createElement(AppRoutes));
        const content = renderToString(element);
        const ssrHead = globalThis.__SSR_HEAD__ || {};
        const ov = overrides[pathname];
        const locale = pathname.split('/')[1] || 'en';
        const flattenLd = (x) => {
          const arr = Array.isArray(x) ? x : x ? [x] : [];
          const out = [];
          for (const n of arr) {
            if (n && Array.isArray(n['@graph'])) out.push(...n['@graph'].filter(Boolean));
            else if (n) out.push(n);
          }
          return out;
        };
        const withContext = (n) => ({ '@context': 'https://schema.org', ...n });
        // override 优先，按 @type 逐个补进页面 <Seo schema> 中 override 没有的类型（避免同类型重复）
        let jsonLd = flattenLd(ov?.jsonLd).map(withContext);
        if (!ov?.jsonLd) {
          jsonLd = flattenLd(ssrHead.schema).map(withContext);
        } else {
          const present = new Set(jsonLd.map((n) => n['@type']).filter(Boolean));
          for (const n of flattenLd(ssrHead.schema)) {
            if (!n['@type'] || present.has(n['@type'])) continue;
            jsonLd.push(withContext(n));
            present.add(n['@type']);
          }
        }
        // 面包屑：override 里个别 ListItem 缺少 item 字段，Google 报「路径」错误。按位置补齐 URL。
        for (const node of jsonLd) {
          if (!node || node['@type'] !== 'BreadcrumbList' || !Array.isArray(node.itemListElement)) continue;
          const segs = pathname.split('/').filter(Boolean);
          for (const li of node.itemListElement) {
            if (!li || typeof li !== 'object' || li.item) continue;
            const pos = Number(li.position || 0);
            if (pos <= 1) li.item = `${ORIGIN}/${locale}/`;
            else if (pos === 2) li.item = `${ORIGIN}/${locale}/${segs[1] || ''}/`;
            else li.item = ORIGIN + pathname;
          }
        }
        const head = {
          title: clampMeta(ov?.title || ssrHead.title || '', 65),
          description: clampMeta(ov?.description || ssrHead.description || '', 160),
          canonical: ov?.canonical || ORIGIN + pathname,
          jsonLd,
        };
        if (jsonLd.length === 0) {
          head.jsonLd = [buildFallbackLd(pathname, head, content, locale, allPaths)];
        }
        const alternates = ov?.hreflang || alternatesFor(pathname, allPaths);
        const html = withImageDimensions(buildHtml(template, { pathname, locale, content, head, alternates }));
        const outPath = path.join(distDir, ...pathname.split('/').filter(Boolean), 'index.html');
        fs.mkdirSync(path.dirname(outPath), { recursive: true });
        fs.writeFileSync(outPath, html, 'utf8');
        results.push({ pathname, ok: true, bytes: Buffer.byteLength(html), title: head.title });
      } catch (err) {
        results.push({ pathname, ok: false, error: err.message });
      }
    }
  } finally {
    await server.close();
  }

  const failed = results.filter((r) => !r.ok);
  fs.writeFileSync(path.join(distDir, 'prerender-report.json'), JSON.stringify({ total: results.length, failed: failed.length, results }, null, 2), 'utf8');
  console.log(`prerender: ${results.length - failed.length}/${results.length} ok, ${failed.length} failed`);
  for (const f of failed.slice(0, 10)) console.log('  FAIL', f.pathname, '-', f.error);
  if (failed.length) process.exitCode = 1;
}

main().catch((err) => {
  console.error('prerender fatal:', err);
  process.exitCode = 1;
});
