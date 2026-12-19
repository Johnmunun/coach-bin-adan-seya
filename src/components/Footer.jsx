import { ArrowUp, Mail } from 'lucide-react';
import BrandIcon from './BrandIcon.jsx';
import { contact, hello, whatsappLink } from '../data/profile.js';

export default function Footer() {
  return (
    <footer className="bg-nuit text-[0.9375rem] font-medium text-white">
      <div className="page flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-5">
        <p>© {new Date().getFullYear()} Bin Adan Seya</p>
        <a href={whatsappLink(hello)} target="_blank" rel="noreferrer" className="flex items-center gap-2 py-2 transition-colors hover:text-jaune"><BrandIcon name="WhatsApp" size={18} />{contact.phoneLabel}</a>
        <a href={`mailto:${contact.email}`} className="flex items-center gap-2 py-2 transition-colors hover:text-jaune"><Mail size={18} aria-hidden="true" />{contact.email}</a>
        <a href="#accueil" className="flex items-center gap-2 py-2 transition-colors hover:text-jaune">Haut de page <ArrowUp size={18} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
