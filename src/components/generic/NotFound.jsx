import Link from "next/link";
import { LANGS, pathFor } from "../../seo";
import { getT } from "../../utils/serverI18n";
import { styles } from "../../styles";

// Una sola página 404 para todo el sitio, así que va en los dos idiomas.
const NotFound = () => (
  <main className={`${styles.padding} ${styles.cardText} min-h-[70vh] pt-40 sm:pt-40 text-center`}>
    {LANGS.map((lang, index) => {
      const t = getT(lang);
      const Title = index === 0 ? "h1" : "h2";
      return (
        <div key={lang} lang={lang} className="mb-10">
          <Title className={`${index === 0 ? "text-4xl" : "text-2xl"} font-extrabold mb-4`}>
            {t("notFound.title")}
          </Title>
          <Link href={pathFor("home", lang)} className="underline">{t("notFound.back")}</Link>
        </div>
      );
    })}
  </main>
);

export default NotFound;
