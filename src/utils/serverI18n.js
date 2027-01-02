import "server-only";
import { createI18n } from "./createI18n";
import { resources } from "./messages";

// Textos largos que solo se usan en componentes de servidor.
const SERVER_ONLY = ["LegalNotice", "privacyPolicys", "cookiesPolicy"];

export const getT = (lang) => createI18n(lang, resources[lang].translation).t;

export const getClientMessages = (lang) =>
  Object.fromEntries(
    Object.entries(resources[lang].translation).filter(([key]) => !SERVER_ONLY.includes(key))
  );
