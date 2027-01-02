import { LANGS, PAGES, SITE_URL, getLanguageUrls, pathFor } from "../seo";

export default function sitemap() {
  return LANGS.flatMap((lang) =>
    Object.keys(PAGES).map((page) => ({
      url: SITE_URL + pathFor(page, lang),
      alternates: { languages: getLanguageUrls(page) },
    }))
  );
}
