import { createInstance } from "i18next";

/** Una instancia por idioma: en el servidor una global mezclaría páginas. */
export const createI18n = (lang, messages) => {
  const i18n = createInstance();
  i18n.init({
    lng: lang,
    resources: { [lang]: { translation: messages } },
    initImmediate: false,
    interpolation: { escapeValue: false },
  });
  return i18n;
};
