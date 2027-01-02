import { Poppins } from "next/font/google";
import "react-vertical-timeline-component/style.min.css";
import "../../styles/global.scss";
import Providers from "./Providers";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "../home/WhatsAppButton";
import { getClientMessages } from "../../utils/serverI18n";
import { styles } from "../../styles";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

// Aplica el tema guardado antes de pintar, para que no parpadee.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch{}`;

const RootDocument = ({ lang, children }) => (
  <html
    lang={lang}
    className={`${poppins.variable} dark`}
    data-scroll-behavior="smooth"
    suppressHydrationWarning
  >
    <body>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      <Providers lang={lang} messages={getClientMessages(lang)}>
        <div className={`relative z-0 ${styles.bg} ${styles.cardText}`}>
          <Navbar />
          {children}
          <Footer />
          <WhatsAppButton />
        </div>
      </Providers>
    </body>
  </html>
);

export default RootDocument;
