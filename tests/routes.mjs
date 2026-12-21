// Exercise the built Next.js server without submitting requests or relying on inventory.
import assert from 'node:assert/strict';

const base = 'http://127.0.0.1:3100';
for (const [path, lang, dir] of [
  ['/', 'ar', 'rtl'],
  ['/', 'fr', 'ltr'],
  ['/ar/catalogue?cat=tables', 'ar', 'rtl'],
  ['/fr', 'fr', 'ltr'],
  ['/fr/catalogue?cat=decorations', 'fr', 'ltr'],
  ['/fr/produit/42', 'fr', 'ltr'],
  ['/ar/devis?product=42', 'ar', 'rtl'],
  ['/fr/contact', 'fr', 'ltr'],
  ['/ar/a-propos', 'ar', 'rtl'],
]) {
  const options = {
    headers: { 'Accept-Language': lang },
    redirect: 'manual',
    signal: AbortSignal.timeout(15000),
  };
  let response = await fetch(base + path, options);
  if (path === '/') {
    assert.ok([307, 308].includes(response.status), 'Expected locale redirect');
    const dest = new URL(response.headers.get('location'), base);
    assert.equal(dest.pathname, '/' + lang);
    response = await fetch(base + dest.pathname, options);
  }
  assert.equal(response.status, 200, path + ' location ' + response.headers.get('location'));
  const html = await response.text();
  assert.ok(html.includes('lang="' + lang + '"'), path + ' language');
  assert.ok(html.includes('dir="' + dir + '"'), path + ' direction');
  assert.ok(html.includes('<main>'), path + ' content');
  assert.ok(!html.includes('213XXXXXXXXX'), path + ' phone');
  assert.ok(!html.includes('id="__next_error__"'), path + ' server rendering');
  assert.equal(new URL(response.url).search, new URL(base + path).search, path + ' query string');
  console.log('OK', path);
}
