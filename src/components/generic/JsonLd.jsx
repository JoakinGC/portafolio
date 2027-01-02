import { getJsonLd } from "../../seo";

const JsonLd = ({ lang }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(getJsonLd(lang)).replace(/</g, "\\u003c") }}
  />
);

export default JsonLd;
