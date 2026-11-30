import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '../config/brand';
import { useLanguage } from '../context/LanguageContext';
import { categories } from '../data/categories';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function Footer() {
  const { lang, t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-bg-deep text-fg-on-dark">
      {/* Huge Full-Width Wordmark in Deep Navy */}
      <div className="px-[6vw] lg:px-[8vw] pt-16 pb-12 border-b hairline-dark overflow-hidden">
        <p className="font-[var(--font-serif)] text-[7vw] leading-none tracking-[0.12em] uppercase text-bg-deep-2 select-none whitespace-nowrap">
          {BRAND_CONFIG.nameEN}
        </p>
      </div>

      {/* Link Columns & Newsletter */}
      <div className="px-[6vw] lg:px-[8vw] py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-fg-on-dark/75 mb-5">
            {t('The House', 'الدار')}
          </p>
          <p className="text-sm text-fg-on-dark/75 leading-relaxed">
            {t(BRAND_CONFIG.taglineEN, BRAND_CONFIG.taglineAR)}
          </p>
          <p className="text-xs text-fg-on-dark/70 mt-4">
            {t(BRAND_CONFIG.locationEN, BRAND_CONFIG.locationAR)}
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-fg-on-dark/75 mb-5">
            {t('Collections', 'المجموعات')}
          </p>
          <ul className="space-y-2.5 text-sm">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  to={`/${cat.slug}`}
                  className="text-fg-on-dark/75 hover:text-fg-on-dark transition-colors uppercase"
                >
                  {lang === 'ar' ? cat.nameAR : cat.nameEN}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-fg-on-dark/75 mb-5">
            {t('Concierge', 'خدمة العملاء')}
          </p>
          <div className="space-y-2.5 text-sm text-fg-on-dark/75">
            <p>{BRAND_CONFIG.phoneDisplay}</p>
            <p>{BRAND_CONFIG.email}</p>
            <p>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="maison-underline text-fg-on-dark"
              >
                {t('WhatsApp', 'واتساب')}
              </a>
            </p>
            <p>
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="maison-underline text-fg-on-dark"
              >
                Instagram
              </a>
            </p>
          </div>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-fg-on-dark/75 mb-5">
            {t('Correspondence', 'المراسلات')}
          </p>
          <form onSubmit={handleSubscribe} className="flex items-center border-b hairline-dark pb-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('Email address', 'البريد الإلكتروني')}
              className="flex-1 bg-transparent text-sm text-fg-on-dark placeholder:text-fg-on-dark/70 outline-none"
            />
            <button
              type="submit"
              className="text-[11px] uppercase tracking-[0.22em] text-fg-on-dark cursor-pointer"
            >
              {t('Join', 'اشتراك')}
            </button>
          </form>
          {subscribed && (
            <p className="text-xs text-fg-on-dark/75 mt-3">
              {t('Subscribed (Demo).', 'تم الاشتراك (تجريبي).')}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Note */}
      <div className="border-t hairline-dark px-[6vw] lg:px-[8vw] py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-fg-on-dark/70">
        <span>&copy; 2024 {BRAND_CONFIG.nameEN}</span>
        <span>{t('Demo website · Dubai, UAE', 'موقع تجريبي · دبي، الإمارات')}</span>
      </div>
    </footer>
  );
}
