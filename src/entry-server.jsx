import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import i18n from "./utils/i18";
import { parsePath } from "./seo";

export * from "./seo";

export const render = async (url) => {
  await i18n.changeLanguage(parsePath(url).lang);
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
};
