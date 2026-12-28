'use client';
import { useState, useEffect } from 'react';
import { useLocale } from 'next-intl';
import ArrowCircle from '@/components/ui/ArrowCircle';

const API = process.env.NEXT_PUBLIC_API_URL || 'https://haithem-fourniture-backend-production.up.railway.app';

export default function DevisPage() {
  const locale = useLocale();
  const [form, setForm] = useState({
    name: '', phone: '', email: '', wilaya: '', type: '', dimensions: '', budget: '', message: ''
  });
  useEffect(()=>{const q=new URLSearchParams(window.location.search),selection=q.get('selection'),product=q.get('product');if(selection||product)setForm(f=>({...f,message:selection||('Modèle #'+product)}))},[]);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      const response = await fetch('/api/storefront/public/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customer_name:form.name, email:form.email, phone:form.phone, message:[form.message,form.type,form.dimensions,form.budget,form.wilaya].filter(Boolean).join(' | ') }),
      });
      if (!response.ok) throw new Error(response.status===403 ? (locale==='ar'?'وضع المعاينة: لا يتم الإرسال.':'Mode aperçu : aucun envoi réel.') : (locale==='ar'?'تعذر الإرسال.':'Envoi impossible. Réessayez.'));
      setSent(true);
    } catch (e) { setError(e instanceof Error ? e.message : 'Envoi impossible.'); }
    setSending(false);
  };

  const L = (ar: string, fr: string) => locale === 'ar' ? ar : fr;

  const TYPES_AR = ['طاولة سفرة', 'أريكة', 'ثريا', 'ديكور', 'أخرى'];
  const TYPES_FR = ['Table de salle à manger', 'Canapé', 'Lustre', 'Décoration', 'Autre'];
  const WILAYAS = ['أدرار','الشلف','الأغواط','أم البواقي','باتنة','بجاية','بسكرة','بشار','البليدة','البويرة','تمنراست','تبسة','تلمسان','تيارت','تيزي وزو','الجزائر','الجلفة','جيجل','سطيف','سعيدة','سكيكدة','سيدي بلعباس','عنابة','قالمة','قسنطينة','المدية','مستغانم','المسيلة','معسكر','ورقلة','وهران','البيض','إليزي','برج بوعريريج','بومرداس','الطارف','تندوف','تيسمسيلت','الوادي','خنشلة','سوق أهراس','تيبازة','ميلة','عين الدفلى','النعامة','عين تموشنت','غرداية','غليزان','المغير','المنيعة','أولاد جلال','برج باجي مختار','بني عباس','تيميمون','تقرت','جانت','عين صالح'];

  return (
    <div className="min-h-screen bg-white pt-header">
      <header className="container-page pt-12 lg:pt-20 pb-12 lg:pb-16 border-b border-grey-100">
        <p className="eyebrow text-grey-700 mb-4">
          {L('مجاني وبدون التزام', 'Gratuit et sans engagement')}
        </p>
        <h1 className="h1 max-w-text">
          {L('اطلب عرض سعر', 'Demander un devis')}
        </h1>
      </header>

      <div className="container-page py-16 lg:py-24"><div className="max-w-[760px] mx-auto">
        {sent ? (
          <div className="bg-grey-50 rounded-sm p-10 lg:p-14 text-center">
            <svg className="w-14 h-14 text-ink mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <h2 className="h3 mb-4">
              {L('تم إرسال طلبك!', 'Demande envoyée !')}
            </h2>
            <p className="text-grey-700 text-[16px]">
              {L('سنتواصل معك خلال 24 ساعة بعرض سعر مفصل.', 'Nous vous contacterons dans les 24h avec un devis détaillé.')}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 hf-form-surface">
            {error&&<p role="alert" className="text-red-700 text-sm">{error}</p>}
            <h2 className="h4 mb-8">
              {L('معلوماتك الشخصية', 'Vos informations')}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="field-label">{L('الاسم الكامل', 'Nom complet')} *</label>
                <input required value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}
                  className="field" />
              </div>
              <div>
                <label className="field-label">{L('رقم الهاتف', 'Téléphone')} *</label>
                <input required type="tel" value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))}
                  className="field" />
              </div>
            </div>

            <div>
              <label className="field-label">{L('الولاية', 'Wilaya')} *</label>
              <select required value={form.wilaya} onChange={e => setForm(f => ({...f, wilaya: e.target.value}))}
                className="field appearance-none bg-[length:12px] bg-no-repeat bg-[position:right_14px_center] rtl:bg-[position:left_14px_center] pe-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%231D1D1B' stroke-width='1.5'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E\")" }}>
                <option value="">{L('اختر الولاية', 'Choisir la wilaya')}</option>
                {WILAYAS.map(w => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>

            <div className="pt-10 mt-4 border-t border-grey-100">
              <h2 className="h4 mb-8">
                {L('تفاصيل الطلب', 'Détails de la demande')}
              </h2>

              <div className="mb-5">
                <label className="field-label !mb-3">{L('نوع الأثاث', 'Type de mobilier')} *</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(locale === 'ar' ? TYPES_AR : TYPES_FR).map((t, i) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm(f => ({...f, type: t}))}
                      aria-pressed={form.type === t}
                      className={`py-3 px-3 text-[14px] rounded-sm border transition-colors duration-150 ${
                        form.type === t ? 'bg-ink text-white border-ink' : 'border-grey-300 text-ink hover:border-ink'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <label className="field-label">
                  {L('الأبعاد التقريبية (اختياري)', 'Dimensions approximatives (optionnel)')}
                </label>
                <input value={form.dimensions} onChange={e => setForm(f => ({...f, dimensions: e.target.value}))}
                  placeholder={L('مثال: 200×90 سم', 'Ex: 200×90 cm')}
                  className="field" />
              </div>

              <div>
                <label className="field-label">
                  {L('تفاصيل إضافية', 'Détails supplémentaires')}
                </label>
                <textarea rows={4} value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))}
                  placeholder={L('أوصف ما تريد بالتفصيل...', 'Décrivez votre projet en détail...')}
                  className="field resize-none" />
              </div>
            </div>

            <button type="submit" disabled={sending}
              className="btn-primary w-full !py-4 mt-4">
              {sending ? '...' : L('إرسال الطلب', 'Envoyer la demande')}
              {!sending && <ArrowCircle />}
            </button>
          </form>
        )}
      </div></div>
    </div>
  );
}

