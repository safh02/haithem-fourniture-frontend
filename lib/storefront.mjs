// The public catalogue uses category slugs. Keep existing bookmarks working.
export const categories = [
  { slug: 'canapes', label: 'sofas' },
  { slug: 'tables', label: 'tables' },
  { slug: 'lustres', label: 'chandeliers' },
  { slug: 'decorations', label: 'decoration' },
];

/** @param {string | null} value */
export function categorySlug(value) {
  return categories.find(c => c.slug === value || c.label === value)?.slug ?? null;
}

/** @param {string | null} value */
export function productId(value) {
  if (!value || !/^[1-9]\d{0,9}$/.test(value)) return null;
  const id = Number(value);
  return id <= 2147483647 ? id : null;
}

const base = (process.env.NEXT_PUBLIC_API_URL ||
  'https://haithem-fourniture-backend-production.up.railway.app').replace(/\/+$/, '') + '/api/public';

export const pageSize = 24;

/** @param {string | null} category @param {number} page @param {AbortSignal} signal */
export async function getProducts(category, page, signal) {
  const slug = categorySlug(category);
  const filter = slug ? '&category=' + slug : '';
  const response = await fetch(base + '/products?page=' + page + '&limit=' + pageSize + filter, { signal });
  if (!response.ok) throw new Error('Catalogue unavailable');
  const data = await response.json();
  if (!Array.isArray(data?.products)) throw new Error('Invalid catalogue');
  return data.products;
}

/** @param {string} value @param {AbortSignal} signal */
export async function getProduct(value, signal) {
  const id = productId(value);
  if (!id) return null;
  const response = await fetch(base + '/products/' + id, { signal });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Product unavailable');
  const product = await response.json();
  if (product?.id !== id) throw new Error('Invalid product');
  return product;
}

/** @param {number | string | null} value */
export function priceDA(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount <= 0) return null;
  return amount.toLocaleString('fr-DZ', { maximumFractionDigits: 2 }) + ' DA';
}

/**
 * @typedef {{name: string, phone: string, email: string, message: string,
 *   wilaya?: string, type?: string, dimensions?: string}} Enquiry
 * @param {Enquiry} form
 * @param {string} locale
 * @param {number | null} id
 */
export function quotePayload(form, locale, id) {
  const ar = locale === 'ar';
  // The inbox stores project details in its message field.
  const details = [
    form.wilaya?.trim() && (ar ? 'الولاية' : 'Wilaya') + ' : ' + form.wilaya.trim(),
    form.type?.trim() && (ar ? 'الأثاث' : 'Mobilier') + ' : ' + form.type.trim(),
    form.dimensions?.trim() && (ar ? 'الأبعاد' : 'Dimensions') + ' : ' + form.dimensions.trim(),
  ].filter(Boolean).join('\n');
  return {
    customer_name: form.name.trim(),
    phone: form.phone.trim(),
    email: form.email.trim() || null,
    product_id: id,
    message: [details, form.message.trim()].filter(Boolean).join('\n\n'),
  };
}

/** @param {ReturnType<typeof quotePayload>} payload */
export async function sendEnquiry(payload) {
  const response = await fetch(base + '/quotes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error('Enquiry rejected');
  const saved = await response.json();
  if (!Number.isInteger(saved?.id) || saved.id <= 0) throw new Error('Missing confirmation');
  return saved.id;
}
