import { ArrowUp, Mail, MapPin } from 'lucide-react';
import BrandIcon from './BrandIcon.jsx';
import { contact, hello, nav, socials, whatsappLink } from '../data/profile.js';

export default function Footer() {
  const accounts = socials.flatMap(({ network, accounts }) =>
    accounts.filter(({ url }) => url).map((account) => ({ network, ...account })));

  return (
    <footer className="border-t border-base-300 bg-base-100">
      <div className="page"><div className="footer gap-y-10 py-12 text-base sm:footer-horizontal">
        <div className="max-w-xs">
          <p className="font-titre text-2xl font-bold">Bin Adan Seya</p>
          <p className="doux">Maître de cérémonie, coach, conférencier et audiologiste-prothésiste.</p>
        </div>
        <nav aria-label="Plan du site" className="grid-flow-row grid-cols-2 gap-x-8">
          {[...nav.slice(0, -1), ['Questions', '#questions'], nav.at(-1)].map(([label, href]) => (
            <a key={href} href={href} className="link link-hover py-0.5">{label}</a>
          ))}
        </nav>
        <div>
          <a href={whatsappLink(hello)} target="_blank" rel="noreferrer" className="link link-hover flex items-center gap-2 py-0.5"><BrandIcon name="WhatsApp" size={18} />{contact.phoneLabel}</a>
          <a href={`mailto:${contact.email}`} className="link link-hover flex items-center gap-2 py-0.5"><Mail size={18} aria-hidden="true" />{contact.email}</a>
          <p className="flex items-center gap-2 py-0.5"><MapPin size={18} aria-hidden="true" />{contact.place}</p>
          {accounts.map(({ network, name, url }) => (
            <a key={url} href={url} target="_blank" rel="me noreferrer" className="link link-hover flex items-center gap-2 py-0.5"><BrandIcon name={network} size={18} />{name}</a>
          ))}
        </div>
      </div></div>
      <div className="page flex items-center justify-between gap-4 border-t border-base-300 py-4">
        <p className="whitespace-nowrap">© {new Date().getFullYear()} Bin Adan Seya</p>
        <a href="#accueil" className="btn btn-ghost">Haut de page <ArrowUp size={18} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
