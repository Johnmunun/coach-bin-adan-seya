import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Journey from './components/Journey.jsx';
import Work from './components/Work.jsx';
import Education from './components/Education.jsx';
import Proverb from './components/Proverb.jsx';
import Faq from './components/Faq.jsx';
import Services from './components/Services.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import useActiveSection from './useActiveSection.js';

export default function App() {
  const [service, setService] = useState('');
  const active = useActiveSection();

  return (
    <>
      <a href="#contenu" className="sr-only z-50 bg-primary p-4 text-primary-content focus:not-sr-only focus:fixed">
        Aller au contenu
      </a>
      <Header active={active} />
      <main id="contenu">
        <Hero />
        <About />
        <Skills />
        <Journey />
        <Work />
        <Proverb />
        <Education />
        <Services onChoose={setService} />
        <Faq />
        <Contact service={service} setService={setService} />
      </main>
      <Footer />
      <WhatsAppButton active={active} />
    </>
  );
}
