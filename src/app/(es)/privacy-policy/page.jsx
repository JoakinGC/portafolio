import PrivacyPolicy from "../../../components/polities/PrivacyPolicy";
import { getMetadata } from "../../../seo";

export const metadata = getMetadata("privacyPolicy", "es");

export default function Page() {
  return <PrivacyPolicy lang="es" />;
}
