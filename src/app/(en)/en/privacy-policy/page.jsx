import PrivacyPolicy from "../../../../components/polities/PrivacyPolicy";
import { getMetadata } from "../../../../seo";

export const metadata = getMetadata("privacyPolicy", "en");

export default function Page() {
  return <PrivacyPolicy lang="en" />;
}
