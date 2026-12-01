export const GOOGLE_ADS_ID = "AW-18605035016";
const WHATSAPP_CONVERSION_LABEL = "4tGvCJ2jqcMdEIicyadF";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackWhatsAppClick() {
  window.gtag?.("event", "conversion", {
    send_to: `${GOOGLE_ADS_ID}/${WHATSAPP_CONVERSION_LABEL}`,
  });
}
