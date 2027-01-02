import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { pathFor } from "../../seo";
import { styles } from "../../styles";

const NotFound = () => {
  const { i18n, t } = useTranslation();

  return (
    <main className={`${styles.padding} ${styles.cardText} min-h-[70vh] pt-40 text-center`}>
      <h1 className="text-4xl font-extrabold mb-6">{t("notFound.title")}</h1>
      <Link to={pathFor("home", i18n.language)} className="underline">{t("notFound.back")}</Link>
    </main>
  );
};

export default NotFound;
