import { BRAND_CONFIG } from '../config/brand';

export function getWhatsAppLink(productName?: string, sku?: string, quantity?: number): string {
  const baseUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}`;
  if (productName) {
    const skuText = sku ? ` (${sku})` : '';
    const quantityText = quantity && quantity > 1 ? ` — quantity ${quantity}` : '';
    const message = encodeURIComponent(
      `Hello ${BRAND_CONFIG.nameEN}, I would like to enquire about ${productName}${skuText}${quantityText}.`
    );
    return `${baseUrl}?text=${message}`;
  }
  const generalMsg = encodeURIComponent(
    `Hello ${BRAND_CONFIG.nameEN}, I would like to arrange a private viewing at your Dubai showroom.`
  );
  return `${baseUrl}?text=${generalMsg}`;
}
