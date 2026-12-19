import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Journey from './components/Journey.jsx';
import Work from './components/Work.jsx';
import Education from './components/Education.jsx';
import Proverb from './components/Proverb.jsx';
import Services from './components/Services.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [service, setService] = useState('');

  return (
    <>
      <a href="#contenu" className="sr-only z-50 bg-white p-4 focus:not-sr-only focus:fixed">
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">
        <Hero />
        <About />
        <Skills />
        <Journey />
        <Work />
        <Proverb />
        <Education />
        <Services onChoose={setService} />
        <Contact service={service} setService={setService} />
      </main>
      <Footer />
    </>
  );
}
