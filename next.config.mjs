/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: import.meta.dirname },
  // Dos layouts raíz (es y en): el 404 necesita su propio documento.
  experimental: { globalNotFound: true },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }],
  },
  // Se mantienen los nombres VITE_APP_* para no tener que cambiarlos en Vercel.
  env: {
    EMAILJS_SERVICE_ID: process.env.VITE_APP_EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID: process.env.VITE_APP_EMAILJS_TEMPLATE_ID,
    EMAILJS_PUBLIC_KEY: process.env.VITE_APP_EMAILJS_PUBLIC_KEY,
  },
};

export default nextConfig;
