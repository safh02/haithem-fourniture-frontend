'use client';

import { useRef, useState, type FormEvent } from 'react';
import { useLocale } from 'next-intl';
import { quotePayload, sendEnquiry } from './storefront.mjs';

export function useEnquiry(form: Parameters<typeof quotePayload>[0], product: number | null = null) {
  const locale = useLocale();
  const ar = locale === 'ar';
  const submitting = useRef(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || sent) return;
    const payload = quotePayload(form, locale, product);
    if (!payload.customer_name || !payload.phone || !payload.message) {
      setError(ar ? 'يرجى ملء الحقول المطلوبة.' : 'Veuillez remplir les champs obligatoires.');
      return;
    }
    if ('type' in form && !form.type?.trim()) {
      setError(ar ? 'اختر نوع الأثاث.' : 'Choisissez un type de mobilier.');
      return;
    }

    submitting.current = true;
    setSending(true);
    setError('');
    try {
      await sendEnquiry(payload);
      setSent(true);
    } catch {
      setError(ar
        ? 'تعذّر تأكيد الإرسال. تحقّق من اتصالك وحاول مرة أخرى.'
        : 'Envoi non confirmé. Vérifiez votre connexion et réessayez.');
    } finally {
      submitting.current = false;
      setSending(false);
    }
  }

  return { sending, sent, error, handleSubmit };
}
