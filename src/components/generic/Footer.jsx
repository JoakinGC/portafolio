import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SectionWrapper } from "../../hoc";
import { pathFor } from "../../seo";

const Footer = () => {
  const { i18n, t } = useTranslation();
  const linkTo = (page) => ({
    to: pathFor(page, i18n.language),
    onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    className: "hover:underline",
  });

  return (
    <footer className="text-black dark:text-white p-8 flex flex-col md:flex-row md:justify-between gap-4 text-sm">
      <p>
        © {new Date().getFullYear()} Gaston Joaquin Contreras {t("footer.allRightsReserved")}
      </p>

      <nav className="flex gap-4 underline-offset-4">
        <Link {...linkTo("legalNotice")}>{t("footer.legalNotice")}</Link>
        <Link {...linkTo("privacyPolicy")}>{t("footer.privacyPolicy")}</Link>
        <Link {...linkTo("cookiesPolicy")}>{t("footer.cookiesPolicy")}</Link>
      </nav>
    </footer>
  );
};

export default SectionWrapper(Footer, "footer");
