import { readFile } from 'node:fs/promises';

const base = 'https://www.goexploremaharashtra.in';
async function get(path) {
  const response = await fetch(new URL(path, base), {
    redirect: 'manual', signal: AbortSignal.timeout(20000),
  });
  return { status: response.status, location: response.headers.get('location'), text: await response.text() };
}
const report = { base, checkedAt: new Date().toISOString(), checks: [], failures: [], pendingDeployment: [] };
function check(name, passed, detail) {
  report.checks.push({ name, passed, detail });
  if (!passed) report.failures.push(name);
}
const robots = await get('/robots.txt');
check('robots.txt', robots.status === 200 && robots.text.includes(`${base}/sitemap.xml`) && !/Disallow:\s*\/\s*$/m.test(robots.text), robots.status);
const ads = await get('/ads.txt');
const expectedAds = (await readFile('public/ads.txt', 'utf8')).trim();
check('ads.txt matches local publisher record', ads.status === 200 && ads.text.trim() === expectedAds, ads.status);
const sitemap = await get('/sitemap.xml');
const urls = [...sitemap.text.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
check('sitemap.xml', sitemap.status === 200 && urls.length > 0 && urls.every(url => new URL(url).origin === base), `${urls.length} URLs`);
check('unique sitemap URLs', new Set(urls).size === urls.length, urls.length);
let cursor = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (cursor < urls.length) {
    const url = urls[cursor++];
    try {
      const page = await get(url);
      const canonical = page.text.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
      const noindex = /<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(page.text);
      check(new URL(url).pathname, page.status === 200 && canonical?.replace(/\/$/, '') === url.replace(/\/$/, '') && !noindex, { status: page.status, canonical, noindex });
    } catch (error) { check(new URL(url).pathname, false, error.message); }
  }
}));
for (const path of ['forts/01', 'forts/03', 'hills/01', 'hills/05', 'beaches/01']) {
  const data = JSON.parse(await readFile(`public/data/${path}.json`, 'utf8'));
  const slug = `/${path.split('/')[0]}/${data.urlId}`;
  const alias = await get(`/${path}`);
  check(`redirect /${path}`, alias.status === 308 && new URL(alias.location, base).pathname === slug, alias.location);
  const page = await get(slug);
  if (!page.text.includes(data.subtitle)) report.pendingDeployment.push(slug);
  const schemas = [...page.text.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  try {
    const graphs = schemas.flatMap(match => { const schema = JSON.parse(match[1]); return schema['@graph'] || [schema]; });
    check(`structured data ${slug}`, graphs.some(item => item['@type'] === 'Article') && graphs.some(item => item['@type'] === 'BreadcrumbList'), graphs.map(item => item['@type']));
  } catch (error) { check(`structured data ${slug}`, false, error.message); }
}
const missing = await get('/readiness-check-nonexistent-page');
check('missing page returns 404', missing.status === 404, missing.status);
const apex = await fetch('https://goexploremaharashtra.in/', { redirect: 'manual', signal: AbortSignal.timeout(20000) });
check('apex redirects to canonical host', [301, 308].includes(apex.status) && apex.headers.get('location')?.replace(/\/$/, '') === base, { status: apex.status, location: apex.headers.get('location') });
report.checks.sort((a, b) => a.name.localeCompare(b.name));
console.log(JSON.stringify(report, null, 2));
if (report.failures.length) process.exitCode = 1;
