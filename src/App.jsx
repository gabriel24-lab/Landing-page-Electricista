import { useState } from "react";
import Contact from "./components/sections/Contact.jsx";
import FloatingWhatsApp from "./components/layout/FloatingWhatsApp.jsx";
import Footer from "./components/layout/Footer.jsx";
import Hero from "./components/sections/Hero.jsx";
import MobileMenu from "./components/layout/MobileMenu.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import Services from "./components/sections/Services.jsx";
import { useScrollReveal } from "./hooks/useScrollReveal.js";
import ScrollProgress from "./components/layout/ScrollProgress.jsx";
import WhyMe from "./components/sections/WhyMe.jsx";
import Experience from "./components/sections/Experience.jsx";
import Works from "./components/sections/Works.jsx";

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  useScrollReveal();

  return (
    <>
      <ScrollProgress />
      <Navbar onOpenMenu={() => setMobileOpen(true)} />
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <main>
        <Hero />
        <Services />
        <WhyMe />
        <Experience />
        <Works />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
