import LegalNotice from "../../../components/polities/LegalNotice";
import { getMetadata } from "../../../seo";

export const metadata = getMetadata("legalNotice", "es");

export default function Page() {
  return <LegalNotice lang="es" />;
}
