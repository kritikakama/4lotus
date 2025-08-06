import About from "../page-sections/About";
import { Footer } from "../page-sections/Footer";
import Hero from "../page-sections/Hero";
import Navbar from "../page-sections/Navbar";
import Services from "../page-sections/Service";
import { WhyChooseUs } from "../page-sections/Whyus";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <WhyChooseUs />
      <Footer />
    </div>
  );
}
