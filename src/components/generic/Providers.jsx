"use client";

import { useState } from "react";
import { I18nextProvider } from "react-i18next";
import { ToastContainer } from "react-toastify";
import { createI18n } from "../../utils/createI18n";

const Providers = ({ lang, messages, children }) => {
  const [i18n] = useState(() => createI18n(lang, messages));

  return (
    <I18nextProvider i18n={i18n}>
      {children}
      <ToastContainer />
    </I18nextProvider>
  );
};

export default Providers;
