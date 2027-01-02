import RootDocument from "../components/generic/RootDocument";
import NotFound from "../components/generic/NotFound";
import { DEFAULT_LANG, getMetadata } from "../seo";

export const metadata = getMetadata("notFound", DEFAULT_LANG);

export default function GlobalNotFound() {
  return (
    <RootDocument lang={DEFAULT_LANG}>
      <NotFound />
    </RootDocument>
  );
}
