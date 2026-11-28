#!/usr/bin/env python3
"""
بناء موقع إعمار: يحوّل القالب (src/) إلى صفحات HTML ثابتة لكل رابط وبكل لغة.

التشغيل (من داخل مجلد المستودع):
    pip install playwright && playwright install chromium
    python3 src/build.py

ما يفعله:
  1) ينسخ src/site.js إلى assets/site.js
  2) يفتح كل صفحة في متصفح بدون واجهة، ويحفظ المحتوى بعد عرضه كـ HTML ثابت
  3) يكتب لكل صفحة: Title وMeta وcanonical وhreflang وSchema (JSON-LD)
  4) يكتب sitemap.xml وrobots.txt و404.html
"""
import hashlib, html, http.server, json, os, re, shutil, socketserver, sys, threading
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
SRC = REPO / 'src'
CHROME = os.environ.get('CHROME_PATH')  # اختياري: مسار Chrome

site_js = (SRC / 'site.js').read_text(encoding='utf-8')
ROOT = re.search(r'root:\s*"([^"]+)"', site_js).group(1)
DOMAIN = re.search(r'domain:\s*"([^"]+)"', site_js).group(1).rstrip('/')
BASE = DOMAIN + ROOT
TODAY = os.environ.get('BUILD_DATE') or __import__('datetime').date.today().isoformat()

# 1) assets
(REPO / 'assets').mkdir(exist_ok=True)
(REPO / 'assets' / 'site.js').write_text(site_js, encoding='utf-8')
ver = hashlib.md5((site_js + (REPO / 'assets/site.css').read_text(encoding='utf-8')).encode()).hexdigest()[:8]

body_tpl = (SRC / 'body.html').read_text(encoding='utf-8').replace('__ROOT__', ROOT).replace('assets/site.js"', f'assets/site.js?v={ver}"')

FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&family=Cormorant+Garamond:wght@400;500;600&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">'
ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%2320201D'/%3E%3Cpath d='M18 16h28M18 32h22M18 48h28M18 16v32' stroke='%23B69B78' stroke-width='4' fill='none'/%3E%3C/svg%3E"

# قالب المعاينة الذي يفتحه المتصفح أثناء البناء
(SRC / 'template.html').write_text(f'''<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>template</title>
<meta name="description" content=""><meta property="og:locale" content="ar_EG"><meta property="og:title" content=""><meta property="og:description" content="">
<link rel="stylesheet" href="{ROOT}assets/site.css?v={ver}"></head>
{body_tpl}''', encoding='utf-8')

def url_of(path, lang):
    return BASE + ('en/' if lang == 'en' else '') + path

def head(meta, lang, has_en):
    path = meta['path']
    canon = url_of(path, lang)
    e = html.escape
    alt = ''
    if meta['key'] != 'notfound':
        alt = (f'<link rel="alternate" hreflang="ar" href="{url_of(path, "ar")}">\n'
               + (f'<link rel="alternate" hreflang="en" href="{url_of(path, "en")}">\n' if has_en else '')
               + f'<link rel="alternate" hreflang="x-default" href="{url_of(path, "ar")}">\n')
    org = {"@type": "GeneralContractor", "@id": BASE + "#org",
           "name": "إعمار للمقاولات العامة والتوريدات" if lang == 'ar' else "Emaar General Contracting & Supplies",
           "alternateName": "Emaar General Contracting & Supplies" if lang == 'ar' else "إعمار للمقاولات العامة والتوريدات",
           "url": BASE, "image": BASE + "og-image.png", "logo": BASE + "icons/icon-512.png",
           "address": {"@type": "PostalAddress", "addressLocality": "Cairo", "addressCountry": "EG"},
           "areaServed": "Cairo, Egypt", "knowsAbout": ["Interior finishing", "Marble works", "Granite works"]}
    if meta.get('phone'): org["telephone"] = meta['phone']
    if meta.get('email'): org["email"] = meta['email']
    graph = [org, {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": url_of(p, lang)} for i, (n, p) in enumerate(meta['crumbPaths'])]}]
    if meta['isService']:
        graph.append({"@type": "Service", "name": meta['name'], "description": meta['desc'], "provider": {"@id": BASE + "#org"},
                      "areaServed": "Cairo, Egypt", "url": canon})
    if meta['faq']:
        graph.append({"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in meta['faq']]})
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
    robots = 'noindex, follow' if meta['noindex'] else 'index, follow'
    return f'''<!DOCTYPE html>
<html lang="{lang}" dir="{'rtl' if lang == 'ar' else 'ltr'}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(meta['title'])}</title>
<meta name="description" content="{e(meta['desc'])}">
<meta name="robots" content="{robots}">
<meta name="google-site-verification" content="ZuSpOYqZhHGwpDWUDsmquyLCGhtywVTwGkUm2Fvcpqk">
<link rel="canonical" href="{canon}">
{alt}<meta property="og:type" content="website">
<meta property="og:site_name" content="{'إعمار للمقاولات العامة والتوريدات' if lang == 'ar' else 'Emaar General Contracting & Supplies'}">
<meta property="og:title" content="{e(meta['title'])}">
<meta property="og:description" content="{e(meta['desc'])}">
<meta property="og:url" content="{canon}">
<meta property="og:locale" content="{'ar_EG' if lang == 'ar' else 'en_US'}">
<meta property="og:image" content="{BASE}og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#20201D">
<link rel="manifest" href="{ROOT}manifest.webmanifest">
<link rel="icon" href="{ICON}">
<link rel="apple-touch-icon" href="{ROOT}icons/apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="إعمار">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
{FONTS}
<link rel="stylesheet" href="{ROOT}assets/site.css?v={ver}">
<script type="application/ld+json">{ld}</script>
</head>
'''

# 2) خادم محلي يخدم المستودع تحت نفس مسار الموقع
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        path = path.split('?', 1)[0].split('#', 1)[0]
        if path.startswith(ROOT): path = '/' + path[len(ROOT):]
        return str(REPO) + path
    def log_message(self, *a): pass
socketserver.ThreadingTCPServer.allow_reuse_address = True
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), H); srv.daemon_threads = True; PORT = srv.server_address[1]; threading.Thread(target=srv.serve_forever, daemon=True).start()

from playwright.sync_api import sync_playwright
CLEAN = """() => {
  document.querySelectorAll('.view:not(.on)').forEach(v => v.remove());
  document.querySelectorAll('[data-painted]').forEach(el => { el.style.removeProperty('background-image'); if (!el.getAttribute('style')) el.removeAttribute('style'); el.removeAttribute('data-painted'); });
  document.querySelectorAll('.rv.in').forEach(el => el.classList.remove('in'));
  document.querySelectorAll('#map iframe').forEach(f => f.remove());
  document.querySelector('.view.on').classList.remove('on');
  document.getElementById('hdr').classList.remove('solid');
  return document.body.outerHTML;
}"""

pages_out, errors = [], []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, args=['--no-sandbox']) if CHROME else p.chromium.launch(args=['--no-sandbox'])
    pg = b.new_context(service_workers='block').new_page()
    pg.route(re.compile(r'^https://(fonts|www\.google)'), lambda r: r.abort())
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.goto(f'http://127.0.0.1:{PORT}{ROOT}src/template.html?page=home&lang=ar')
    keys = pg.evaluate('Object.keys(PAGES)')
    for lang in ['ar', 'en']:
        for key in keys:
            if key == 'notfound' and lang == 'en': continue
            pg.goto(f'http://127.0.0.1:{PORT}{ROOT}src/template.html?page={key}&lang={lang}')
            pg.wait_for_timeout(150)
            meta = pg.evaluate("k => { const m = pageMeta(k); m.crumbPaths = m.crumbs.map(([n,k2]) => [n, PAGES[k2].p]); m.phone = SITE.phone; m.email = SITE.email; return m; }", key)
            body = pg.evaluate(CLEAN)
            body = body.replace('data-page="__PAGE__"', f'data-page="{key}"', 1)
            # المحتوى المعروض يبدأ ظاهراً قبل تحميل الجافاسكريبت
            body = body.replace('<section class="view"', '<section class="view on"', 1)
            out = REPO / (('en/' if lang == 'en' else '') + (meta['path'] if meta['path'].endswith('.html') else meta['path'] + 'index.html'))
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(head(meta, lang, True) + body + '\n</html>\n', encoding='utf-8')
            pages_out.append((meta, lang))
            print(f'  {lang}  {key:18} -> {out.relative_to(REPO)}')
    b.close()
srv.shutdown()
if errors:
    print('JS errors:', *set(errors), sep='\n  '); sys.exit(1)

# 3) sitemap + robots
urls = []
for meta, lang in pages_out:
    if lang != 'ar' or meta['noindex']: continue
    pth = meta['path']
    urls.append(f'''  <url><loc>{url_of(pth, "ar")}</loc><lastmod>{TODAY}</lastmod>
    <xhtml:link rel="alternate" hreflang="ar" href="{url_of(pth, "ar")}"/><xhtml:link rel="alternate" hreflang="en" href="{url_of(pth, "en")}"/></url>
  <url><loc>{url_of(pth, "en")}</loc><lastmod>{TODAY}</lastmod>
    <xhtml:link rel="alternate" hreflang="ar" href="{url_of(pth, "ar")}"/><xhtml:link rel="alternate" hreflang="en" href="{url_of(pth, "en")}"/></url>''')
(REPO / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + '\n'.join(urls) + '\n</urlset>\n', encoding='utf-8')
(REPO / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nDisallow: {ROOT}src/\nSitemap: {BASE}sitemap.xml\n', encoding='utf-8')
print(f'\n{len(pages_out)} pages, {len(urls)*2} URLs in sitemap. Base: {BASE}')
