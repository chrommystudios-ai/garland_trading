import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppLink } from '../utils/whatsapp';

export default function WhatsAppButton() {
  const { t } = useLanguage();

  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('Enquire on WhatsApp', 'استفسر عبر واتساب')}
      className="fixed bottom-6 end-6 z-30 w-11 h-11 rounded-full bg-fg-primary text-fg-on-dark flex items-center justify-center hover:bg-accent-blue transition-colors"
    >
      <MessageCircle className="w-4 h-4" strokeWidth={1.3} />
    </a>
  );
}
