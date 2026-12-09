import { MotionConfig } from "framer-motion";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Audience } from "./sections/Audience";
import { Brands } from "./sections/Brands";
import { Metrics } from "./sections/Metrics";
import { Process } from "./sections/Process";
import { Services } from "./sections/Services";
import { Contact } from "./sections/Contact";

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main id="top">
        <Hero />
        <About />
        <Audience />
        <Brands />
        <Metrics />
        <Process />
        <Services />
        <Contact />
      </main>
    </MotionConfig>
  );
}
