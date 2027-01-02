import About from "./home/About";
import Career from "./home/Career";
import Contact from "./home/Contact";
import Experience from "./home/Experience";
import Hero from "./home/Hero";
import Tech from "./home/Tech";
import Works from "./home/Works";
import Notes from "./home/Notes";
import { StarsCanvas } from "./canvas";

const Home = () => (
  <>
    <div className="dark:bg-hero-pattern bg-cover bg-no-repeat bg-center relative">
      <Hero />
    </div>
    <About />
    <Career />
    <Experience />
    <Works />
    <Notes />
    <Tech />
    <div className="relative z-0">
      <Contact />
      <StarsCanvas />
    </div>
  </>
);

export default Home;
