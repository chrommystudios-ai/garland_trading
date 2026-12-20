import { Link } from 'react-router-dom';
import BlurText from './BlurText';
import { BRAND_CONFIG } from '../config/brand';
import { kidsSubcategories } from '../data/categories';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function Footer() {
  const wordmarkParts = BRAND_CONFIG.nameEN.toUpperCase().split(' ');
  const wordmarkLead = wordmarkParts[0];
  const wordmarkRest = wordmarkParts.slice(1).join(' ');

  return (
    <footer className="relative z-10 bg-bg-deep text-fg-on-dark">
      {/* Editorial Wordmark */}
      <div className="relative overflow-hidden border-b hairline-dark px-[6vw] pb-12 pt-16 lg:px-[8vw]">
        <div className="relative select-none">
          <BlurText
            text={wordmarkLead}
            effect="blur"
            animateBy="words"
            direction="top"
            trigger="view"
            stepDuration={0.8}
            blur={10}
            distance={24}
            className="font-[var(--font-serif)] text-[clamp(2.5rem,13vw,10rem)] uppercase leading-[0.82] tracking-[0.01em] text-white"
          />
          <div className="flex items-end justify-end">
            <BlurText
              text={wordmarkRest}
              effect="blur"
              animateBy="words"
              direction="top"
              trigger="view"
              stepDuration={0.8}
              blur={10}
              distance={24}
              className="font-[var(--font-serif)] text-[clamp(2.5rem,13vw,10rem)] uppercase leading-[0.82] tracking-[0.01em] text-white"
            />
          </div>
        </div>
      </div>

      {/* Link Columns */}
      <div className="px-[6vw] lg:px-[8vw] py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-fg-on-dark/75 mb-5">
            The House
          </p>
          <p className="text-sm text-fg-on-dark/75 leading-relaxed">
            {BRAND_CONFIG.taglineEN}
          </p>
          <p className="text-xs text-fg-on-dark/70 mt-4">
            {BRAND_CONFIG.locationEN}
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-fg-on-dark/75 mb-5">
            Collections
          </p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link
                to="/kids"
                className="text-fg-on-dark/75 hover:text-fg-on-dark transition-colors uppercase"
              >
                Kids
              </Link>
            </li>
            {kidsSubcategories.map((sub) => (
              <li key={sub.slug}>
                <Link
                  to={`/kids/${sub.slug}`}
                  className="text-fg-on-dark/75 hover:text-fg-on-dark transition-colors uppercase"
                >
                  {sub.nameEN}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-fg-on-dark/75 mb-5">
            Contact
          </p>
          <div className="space-y-2.5 text-sm text-fg-on-dark/75">
            <p>{BRAND_CONFIG.phoneDisplay}</p>
            <p>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="maison-underline text-fg-on-dark"
              >
                WhatsApp
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="border-t hairline-dark px-[6vw] lg:px-[8vw] py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-fg-on-dark/70">
        <span>&copy; {new Date().getFullYear()} {BRAND_CONFIG.nameEN}</span>
        <span>Sharjah, United Arab Emirates</span>
      </div>
    </footer>
  );
}
