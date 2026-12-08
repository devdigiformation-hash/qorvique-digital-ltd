export const COMPANY_NAME = "QORVIQUE DIGITAL LTD";
export const BRAND_SHORT_NAME = "QORVIQUE";
export const BUSINESS_PHONE_DISPLAY = "+44 7308703571";
export const BUSINESS_PHONE_TEL = "tel:+447308703571";
export const BUSINESS_WHATSAPP_URL = "https://wa.me/447308703571";

const gbpFormatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formats a numeric price in British Pounds Sterling (GBP).
 */
export function formatGbp(amount: number): string {
  if (!Number.isFinite(amount) || amount < 0) {
    return gbpFormatter.format(0);
  }
  return gbpFormatter.format(amount);
}

/**
 * Builds a pre-filled WhatsApp enquiry URL for QORVIQUE DIGITAL LTD.
 */
export function buildWhatsAppUrl(message: string): string {
  const clean = message.trim();
  if (!clean) return BUSINESS_WHATSAPP_URL;
  return `${BUSINESS_WHATSAPP_URL}?text=${encodeURIComponent(clean)}`;
}
