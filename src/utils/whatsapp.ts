import { BRAND_CONFIG } from '../config/brand';

export function getWhatsAppLink(productName?: string, sku?: string): string {
  const baseUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}`;
  if (productName) {
    const skuText = sku ? ` (${sku})` : '';
    const message = encodeURIComponent(
      `Hello ${BRAND_CONFIG.nameEN}, I would like to enquire about ${productName}${skuText}.`
    );
    return `${baseUrl}?text=${message}`;
  }
  const generalMsg = encodeURIComponent(
    `Hello ${BRAND_CONFIG.nameEN}, I would like to arrange a private viewing at your Dubai showroom.`
  );
  return `${baseUrl}?text=${generalMsg}`;
}
