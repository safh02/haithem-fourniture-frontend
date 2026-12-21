// Exercise the built Next.js server without submitting requests or relying on inventory.
import assert from 'node:assert/strict';

const base = 'http://127.0.0.1:3100';
for (const [path, lang, dir] of [
  ['/', 'ar', 'rtl'],
  ['/ar/catalogue?cat=tables', 'ar', 'rtl'],
  ['/fr', 'fr', 'ltr'],
  ['/fr/catalogue?cat=decorations', 'fr', 'ltr'],
  ['/fr/produit/42', 'fr', 'ltr'],
  ['/ar/devis?product=42', 'ar', 'rtl'],
  ['/fr/contact', 'fr', 'ltr'],
  ['/ar/a-propos', 'ar', 'rtl'],
]) {
  const response = await fetch(base + path, {
    headers: { 'Accept-Language': lang },
    signal: AbortSignal.timeout(15000),
  });
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.ok(html.includes('lang="' + lang + '"'), path + ' language');
  assert.ok(html.includes('dir="' + dir + '"'), path + ' direction');
  assert.ok(html.includes('<main>'), path + ' content');
  assert.ok(!html.includes('213XXXXXXXXX'), path + ' phone');
  assert.ok(!html.includes('id="__next_error__"'), path + ' server rendering');
  assert.equal(new URL(response.url).search, new URL(base + path).search, path + ' query string');
  console.log('OK', path);
}
