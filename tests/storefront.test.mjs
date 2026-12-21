import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  categorySlug, getProduct, getProducts, priceDA, productId, quotePayload, sendEnquiry,
} from '../lib/storefront.mjs';

const contact = { name: ' Amine ', phone: ' 0123456789 ', email: ' ', message: ' Bonjour ' };

const initialFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = initialFetch; });

function mockResponse(status, body) {
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    return { ok: status >= 200 && status < 300, status, json: async () => body };
  };
  return calls;
}

test('legacy links resolve to the public category slugs', () => {
  assert.equal(categorySlug('sofas'), 'canapes');
  assert.equal(categorySlug('decoration'), 'decorations');
  assert.equal(categorySlug('chandeliers'), 'lustres');
  assert.equal(categorySlug('tables'), 'tables');
  assert.equal(categorySlug('tables&page=9'), null);
  assert.equal(categorySlug(null), null);
});

test('catalogue requests include the active category, page and cancellation signal', async () => {
  const calls = mockResponse(200, { products: [{ id: 3 }] });
  const signal = new AbortController().signal;
  assert.deepEqual(await getProducts('decoration', 2, signal), [{ id: 3 }]);
  assert.match(calls[0].url, /\/api\/public\/products\?page=2&limit=24&category=decorations$/);
  assert.equal(calls[0].options.signal, signal);
  await getProducts(null, 1, signal);
  assert.doesNotMatch(calls[1].url, /category=/);
});

test('a successful empty catalogue differs from an invalid response', async () => {
  mockResponse(200, { products: [] });
  assert.deepEqual(await getProducts(null, 1), []);
  mockResponse(200, {});
  await assert.rejects(getProducts(null, 1));
  mockResponse(500, { products: [] });
  await assert.rejects(getProducts('tables', 1));
});

test('invalid product references never become requests', async () => {
  const calls = mockResponse(200, {});
  for (const value of [null, '', '0', '8.5', '-1', '2/x', '2147483648', '7?cat=tables']) {
    assert.equal(productId(value), null);
    assert.equal(await getProduct(value), null);
  }
  assert.equal(calls.length, 0);
  assert.equal(productId('28'), 28);
});

test('a missing product differs from a service failure or the wrong product', async () => {
  mockResponse(404, {});
  assert.equal(await getProduct('4'), null);
  mockResponse(503, {});
  await assert.rejects(getProduct('4'));
  mockResponse(200, { id: 9 });
  await assert.rejects(getProduct('4'));
  const calls = mockResponse(200, { id: 4 });
  assert.deepEqual(await getProduct('4'), { id: 4 });
  assert.match(calls[0].url, /\/api\/public\/products\/4$/);
});

test('decimal prices render in DA and missing or invalid prices stay on quote', () => {
  assert.equal(priceDA('14500.50'), priceDA(14500.5));
  assert.match(priceDA(14500.5), / DA$/);
  for (const value of [0, null, '', 'invalid', -20]) assert.equal(priceDA(value), null);
});

test('contact requests use the inbox fields and require a saved record', async () => {
  const calls = mockResponse(201, { id: 54 });
  const payload = quotePayload(contact, 'fr', null);
  assert.equal(await sendEnquiry(payload), 54);
  assert.equal(calls[0].options.method, 'POST');
  assert.match(calls[0].url, /\/api\/public\/quotes$/);
  assert.deepEqual(JSON.parse(calls[0].options.body), {
    customer_name: 'Amine', phone: '0123456789', email: null, product_id: null, message: 'Bonjour',
  });
});

test('the selected product and the project details survive in both languages', () => {
  for (const locale of ['ar', 'fr']) {
    const type = locale === 'ar' ? 'طاولة' : 'Table';
    const data = quotePayload({
      ...contact, wilaya: 'سطيف', type, dimensions: '180 × 90 cm', email: 'a@example.com',
    }, locale, productId('42'));
    assert.equal(data.product_id, 42);
    assert.equal(data.email, 'a@example.com');
    for (const part of [type, 'سطيف', '180 × 90 cm', 'Bonjour']) {
      assert.ok(data.message.includes(part));
    }
  }
});

test('a rejected or unconfirmed submission never reports success', async () => {
  for (const [status, body] of [[400, { id: 1 }], [500, {}], [200, {}], [201, { id: 0 }]]) {
    mockResponse(status, body);
    await assert.rejects(sendEnquiry(quotePayload(contact, 'ar', null)));
  }
});
