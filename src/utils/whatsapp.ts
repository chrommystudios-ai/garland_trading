import { BRAND_CONFIG } from '../config/brand';

export interface WhatsAppEnquiryOptions {
  readonly productName?: string;
  readonly weightGrams?: number | null;
  readonly sku?: string;
  readonly quantity?: number;
}

const E164_DIGITS_PATTERN = /^\d{7,15}$/;

function getValidatedWhatsAppNumber(): string {
  const digits = BRAND_CONFIG.whatsappNumber.replace(/\D/g, '');
  return E164_DIGITS_PATTERN.test(digits) ? digits : '';
}

function sanitizeText(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
}

export function getWhatsAppLink(options?: WhatsAppEnquiryOptions): string;
export function getWhatsAppLink(
  productName?: string,
  weightGrams?: number | null,
  sku?: string,
  quantity?: number
): string;
export function getWhatsAppLink(
  firstArg?: string | WhatsAppEnquiryOptions,
  weightGramsArg?: number | null,
  skuArg?: string,
  quantityArg?: number
): string {
  const options: WhatsAppEnquiryOptions =
    typeof firstArg === 'object' && firstArg !== null
      ? firstArg
      : {
          productName: firstArg,
          weightGrams: weightGramsArg,
          sku: skuArg,
          quantity: quantityArg,
        };

  const phoneNumber = getValidatedWhatsAppNumber();
  const baseUrl = phoneNumber ? `https://wa.me/${phoneNumber}` : 'https://wa.me/';

  const safeName = options.productName ? sanitizeText(options.productName) : '';
  if (safeName) {
    const details: string[] = [];
    if (
      typeof options.weightGrams === 'number' &&
      Number.isFinite(options.weightGrams) &&
      options.weightGrams > 0
    ) {
      details.push(`${options.weightGrams} g`);
    }
    const safeSku = options.sku ? sanitizeText(options.sku) : '';
    if (safeSku) {
      details.push(`SKU: ${safeSku}`);
    }

    const detailSuffix = details.length > 0 ? ` (${details.join(', ')})` : '';
    const safeQty =
      typeof options.quantity === 'number' &&
      Number.isInteger(options.quantity) &&
      options.quantity > 1
        ? ` — quantity ${options.quantity}`
        : '';

    const message = `Hello ${BRAND_CONFIG.nameEN}, I would like to enquire about ${safeName}${detailSuffix}${safeQty}.`;
    return `${baseUrl}?text=${encodeURIComponent(message)}`;
  }

  const generalMessage = `Hello ${BRAND_CONFIG.nameEN}, I would like to arrange a private viewing at your Sharjah showroom.`;
  return `${baseUrl}?text=${encodeURIComponent(generalMessage)}`;
}
