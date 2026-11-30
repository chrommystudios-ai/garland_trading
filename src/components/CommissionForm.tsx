import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function CommissionForm() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pieceType, setPieceType] = useState('pendant');
  const [budget, setBudget] = useState('1000-2500');
  const [description, setDescription] = useState('');
  const [fileName, setFileName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setPhone('');
    setDescription('');
    setFileName('');
  };

  return (
    <section className="mt-24 pt-16 border-t hairline">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-4">
            {t('BESPOKE ATELIER', 'تصميم خاص')}
          </p>
          <h2 className="font-[var(--font-serif)] text-4xl md:text-5xl text-fg-primary">
            {t('Begin a Commission', 'ابدأ تصميماً خاصاً')}
          </h2>
          <p className="text-sm text-fg-muted mt-4 leading-relaxed max-w-sm">
            {t(
              'Every bespoke work is sculpted in our Dubai atelier. Share your requirements below for a private consultation. (Demo form)',
              'يتم تنفيذ كل قطعة مخصصة في دارنا بدبي. شاركنا متطلباتك أدناه لحجز استشارة خاصة. (نموذج تجريبي)'
            )}
          </p>
        </div>

        <div className="lg:col-span-7 bg-bg-card border hairline p-8 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-2">
                  {t('Name', 'الاسم')}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent border-b hairline py-2.5 text-sm text-fg-primary focus:border-accent-blue outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-2">
                  {t('Phone / WhatsApp', 'رقم الهاتف / واتساب')}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-transparent border-b hairline py-2.5 text-sm text-fg-primary focus:border-accent-blue outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-2">
                  {t('Piece Type', 'نوع القطعة')}
                </label>
                <select
                  value={pieceType}
                  onChange={(e) => setPieceType(e.target.value)}
                  className="w-full bg-bg-card border-b hairline py-2.5 text-sm text-fg-primary focus:border-accent-blue outline-none cursor-pointer"
                >
                  <option value="pendant">{t('Arabic Calligraphy Pendant', 'قلادة خط عربي')}</option>
                  <option value="bar">{t('Engraved Commemorative Bar', 'سبيكة محفورة')}</option>
                  <option value="ring">{t('Bespoke Signet Ring', 'خاتم ختم مخصص')}</option>
                  <option value="object">{t('Ceremonial or Desk Object', 'قطعة احتفالية أو مكتبية')}</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-2">
                  {t('Budget (AED)', 'الميزانية (درهم)')}
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-bg-card border-b hairline py-2.5 text-sm text-fg-primary focus:border-accent-blue outline-none cursor-pointer"
                >
                  <option value="500-1000">AED 500 – 1,000</option>
                  <option value="1000-2500">AED 1,000 – 2,500</option>
                  <option value="2500-5000">AED 2,500 – 5,000</option>
                  <option value="5000+">AED 5,000+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-2">
                {t('Description', 'الوصف')}
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-transparent border-b hairline py-2.5 text-sm text-fg-primary focus:border-accent-blue outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.22em] text-fg-muted mb-2">
                {t('Reference Image', 'صورة مرجعية')}
              </label>
              <label className="inline-block border hairline px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-fg-primary cursor-pointer hover:bg-bg-soft transition-colors">
                <span>{fileName || t('Attach Reference', 'إرفاق صورة')}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')}
                />
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-8 py-3.5 bg-fg-primary text-fg-on-dark text-[11px] uppercase tracking-[0.22em] cursor-pointer hover:bg-accent-blue transition-colors"
              >
                {t('Submit Request', 'إرسال الطلب')}
              </button>
            </div>

            {submitted && (
              <p className="text-sm text-fg-primary pt-2 border-t hairline">
                {t(
                  'Thank you. Your commission inquiry has been recorded for demonstration.',
                  'شكراً لك. تم تسجيل طلب التصميم الخاص للعرض التجريبي.'
                )}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
