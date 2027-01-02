import CookiesPolicy from "../../../../components/polities/CookiesPolicy";
import { getMetadata } from "../../../../seo";

export const metadata = getMetadata("cookiesPolicy", "en");

export default function Page() {
  return <CookiesPolicy lang="en" />;
}
