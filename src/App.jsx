import { useEffect } from "react";
import { ToastContainer } from "react-toastify";
import { I18nextProvider } from "react-i18next";
import { Routes, Route, useLocation } from "react-router-dom";
import { Navbar, Footer, WhatsAppButton, LegalNotice, Home } from "./components";
import PrivacyPolicy from "./components/polities/PrivacyPolicy";
import CookiesPolicy from "./components/polities/CookiesPolicy";
import NotFound from "./components/generic/NotFound";
import i18n from "./utils/i18";
import { LANGS, getMeta, parsePath, pathFor } from "./seo";
import { styles } from "./styles";

const ELEMENTS = {
  home: <Home />,
  legalNotice: <LegalNotice />,
  privacyPolicy: <PrivacyPolicy />,
  cookiesPolicy: <CookiesPolicy />,
};

// El router lo pone quien la monta: BrowserRouter en el navegador (main.jsx)
// y StaticRouter en el prerender (entry-server.jsx).
const App = () => {
  const { pathname } = useLocation();
  const { lang, page } = parsePath(pathname);

  // El idioma sale de la URL. El HTML prerenderizado ya trae las metaetiquetas;
  // esto solo las mantiene al navegar sin recargar.
  useEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang);
    const { title, description, canonical } = getMeta(page, lang);
    document.documentElement.lang = lang;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    if (canonical) document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
  }, [lang, page]);

  return (
    <I18nextProvider i18n={i18n}>
      <div className={`relative z-0 ${styles.bg}`}>
        <Navbar />
        <Routes>
          {LANGS.flatMap((l) =>
            Object.entries(ELEMENTS).map(([name, element]) => (
              <Route key={`${l}-${name}`} path={pathFor(name, l)} element={element} />
            ))
          )}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <ToastContainer />
        <WhatsAppButton />
      </div>
    </I18nextProvider>
  );
};

export default App;
