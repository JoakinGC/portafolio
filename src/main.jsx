import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import i18n from "./utils/i18";
import { parsePath } from "./seo";
import "./styles/global.scss";

const { lang, page } = parsePath(window.location.pathname);
await i18n.changeLanguage(lang);

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// 404.html se sirve para cualquier URL desconocida, así que no se hidrata.
if (root.firstElementChild && page !== "notFound") hydrateRoot(root, app);
else createRoot(root).render(app);
