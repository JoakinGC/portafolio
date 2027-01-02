import LegalNotice from "../../../../components/polities/LegalNotice";
import { getMetadata } from "../../../../seo";

export const metadata = getMetadata("legalNotice", "en");

export default function Page() {
  return <LegalNotice lang="en" />;
}
