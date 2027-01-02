// Datos de SEO y rutas por idioma. Sin React ni APIs del navegador: los usan
// la app, el prerender y, tras la migración, generateMetadata de Next.js.
export const SITE_URL = "https://joaquincontreras.net";
export const DEFAULT_LANG = "es";
export const LANGS = ["es", "en"];

export const PAGES = {
  home: "/",
  legalNotice: "/legal-notice",
  privacyPolicy: "/privacy-policy",
  cookiesPolicy: "/cookies-policy",
};

const META = {
  es: {
    home: {
      title: "Joaquín Contreras | Full Stack y software industrial",
      description:
        "Portafolio de Gastón Joaquín Contreras, desarrollador Full Stack y de integración de software industrial: Java, Spring Boot, React, Next.js, OPC UA y MQTT.",
    },
    legalNotice: {
      title: "Aviso legal | Joaquín Contreras",
      description: "Aviso legal y condiciones de uso del portafolio de Joaquín Contreras.",
    },
    privacyPolicy: {
      title: "Política de privacidad | Joaquín Contreras",
      description: "Cómo se tratan los datos personales en el portafolio de Joaquín Contreras.",
    },
    cookiesPolicy: {
      title: "Política de cookies | Joaquín Contreras",
      description: "Información sobre el uso de cookies en el portafolio de Joaquín Contreras.",
    },
    notFound: { title: "Página no encontrada | Joaquín Contreras", description: "" },
  },
  en: {
    home: {
      title: "Joaquín Contreras | Full Stack & industrial software",
      description:
        "Portfolio of Gastón Joaquín Contreras, Full Stack and industrial software integration developer: Java, Spring Boot, React, Next.js, OPC UA and MQTT.",
    },
    legalNotice: {
      title: "Legal notice | Joaquín Contreras",
      description: "Legal notice and terms of use of Joaquín Contreras' portfolio.",
    },
    privacyPolicy: {
      title: "Privacy policy | Joaquín Contreras",
      description: "How personal data is handled on Joaquín Contreras' portfolio.",
    },
    cookiesPolicy: {
      title: "Cookies policy | Joaquín Contreras",
      description: "Information about the use of cookies on Joaquín Contreras' portfolio.",
    },
    notFound: { title: "Page not found | Joaquín Contreras", description: "" },
  },
};

/** ("legalNotice", "en") -> "/en/legal-notice" */
export const pathFor = (page, lang) => {
  const path = PAGES[page] ?? "/";
  if (lang === DEFAULT_LANG) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
};

/** "/en/legal-notice" -> { lang: "en", page: "legalNotice" } */
export const parsePath = (pathname) => {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const lang =
    LANGS.find((l) => l !== DEFAULT_LANG && (clean === `/${l}` || clean.startsWith(`/${l}/`))) ??
    DEFAULT_LANG;
  const page = Object.keys(PAGES).find((p) => pathFor(p, lang) === clean) ?? "notFound";
  return { lang, page };
};

/** { es: url, en: url, "x-default": url } */
export const getLanguageUrls = (page) => ({
  ...Object.fromEntries(LANGS.map((lang) => [lang, SITE_URL + pathFor(page, lang)])),
  "x-default": SITE_URL + pathFor(page, DEFAULT_LANG),
});

/** Objeto metadata de Next.js */
export const getMetadata = (page, lang) => {
  const { title, description } = META[lang][page];
  const icons = { icon: "/logo.svg" };
  if (page === "notFound") return { title, icons };

  const url = SITE_URL + pathFor(page, lang);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    icons,
    alternates: { canonical: url, languages: getLanguageUrls(page) },
    openGraph: {
      type: "website",
      siteName: "Joaquín Contreras",
      locale: lang === "es" ? "es_ES" : "en_US",
      url,
      title,
      description,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: META[lang].home.title }],
    },
    twitter: { card: "summary_large_image" },
  };
};

export const getJsonLd = (lang) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Joaquín Contreras",
      inLanguage: LANGS,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      url: SITE_URL + pathFor("home", lang),
      inLanguage: lang,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Gastón Joaquín Contreras",
        alternateName: "Joaquín Contreras",
        url: `${SITE_URL}/`,
        jobTitle:
          lang === "es"
            ? "Desarrollador Full Stack y de integración de software industrial"
            : "Full Stack and industrial software integration developer",
        knowsAbout: ["Java", "Spring Boot", "React", "Next.js", "OPC UA", "MQTT"],
        sameAs: ["https://github.com/JoakinGC"],
      },
    },
  ],
});
