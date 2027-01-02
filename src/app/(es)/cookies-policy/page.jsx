import CookiesPolicy from "../../../components/polities/CookiesPolicy";
import { getMetadata } from "../../../seo";

export const metadata = getMetadata("cookiesPolicy", "es");

export default function Page() {
  return <CookiesPolicy lang="es" />;
}
