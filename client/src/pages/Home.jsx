import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import Hero from '../components/sections/Hero.jsx';
import Stats from '../components/sections/Stats.jsx';
import About from '../components/sections/About.jsx';
import Services from '../components/sections/Services.jsx';
import MapSection from '../components/sections/MapSection.jsx';
import DemosLive from '../components/sections/DemosLive.jsx';
import Stack from '../components/sections/Stack.jsx';
import Process from '../components/sections/Process.jsx';
import Team from '../components/sections/Team.jsx';
import Pricing from '../components/sections/Pricing.jsx';
import Testimonials from '../components/sections/Testimonials.jsx';
import Faq from '../components/sections/Faq.jsx';
import Contact from '../components/sections/Contact.jsx';
import { useReveal } from '../hooks/useReveal.js';

export default function Home() {
  useReveal();
  return (
    <div className="sheet">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Services />
      <MapSection />
      <DemosLive />
      <Stack />
      <Process />
      <Team />
      <Pricing />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </div>
  );
}
