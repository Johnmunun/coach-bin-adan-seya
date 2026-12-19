import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandIcon from './BrandIcon.jsx';
import { hello, nav, whatsappLink } from '../data/profile.js';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 bg-nuit"
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      <div className="page flex h-16 items-center justify-between gap-6">
        <a href="#accueil" className="py-2 font-titre text-xl font-bold">Bin Adan Seya</a>
        <nav aria-label="Navigation principale" className="hidden gap-6 lg:flex xl:gap-8">
          {nav.slice(0, -1).map(([label, href]) => (
            <a key={href} href={href} className="py-2 text-sm font-medium transition-colors hover:text-jaune">{label}</a>
          ))}
        </nav>
        <a href={whatsappLink(hello)} target="_blank" rel="noreferrer" className="btn btn-jaune min-h-10 text-sm max-lg:hidden">
          <BrandIcon name="WhatsApp" size={18} /> WhatsApp
        </a>
        <button
          type="button"
          className="-mr-2.5 grid size-11 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav
        id="menu-mobile"
        aria-label="Navigation mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100svh-4rem)] overflow-y-auto bg-nuit lg:hidden"
      >
        <div className="page grid py-4">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="border-b border-white/15 py-3.5 font-titre text-xl font-bold">
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
