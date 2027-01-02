import Home from "../../../components/Home";
import JsonLd from "../../../components/generic/JsonLd";
import { getMetadata } from "../../../seo";

export const metadata = getMetadata("home", "en");

export default function Page() {
  return (
    <>
      <JsonLd lang="en" />
      <Home />
    </>
  );
}
