// Claves públicas de EmailJS. next.config.mjs las toma de VITE_APP_EMAILJS_*.
export const emailjsConfig = {
  serviceId: process.env.EMAILJS_SERVICE_ID,
  templateId: process.env.EMAILJS_TEMPLATE_ID,
  publicKey: process.env.EMAILJS_PUBLIC_KEY,
};
