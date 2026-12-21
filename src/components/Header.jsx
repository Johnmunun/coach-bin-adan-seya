import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandIcon from './BrandIcon.jsx';
import { hello, nav, whatsappLink } from '../data/profile.js';

export default function Header({ active }) {
  const [open, setOpen] = useState(false);
  const current = (href) => (href === `#${active}` ? 'true' : undefined);

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 border-b border-base-300 bg-base-100"
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      <div className="page flex h-16 items-center justify-between gap-4">
        <a href="#accueil" className="py-2 font-titre text-xl font-bold">Bin Adan Seya</a>
        <nav aria-label="Navigation principale" className="max-lg:hidden">
          <ul className="menu menu-horizontal gap-1 p-0 font-medium">
            {nav.slice(0, -1).map(([label, href]) => (
              <li key={href}>
                <a href={href} aria-current={current(href)} className="aria-[current]:bg-primary aria-[current]:text-primary-content">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={whatsappLink(hello)} target="_blank" rel="noreferrer" className="btn btn-primary max-lg:hidden">
          <BrandIcon name="WhatsApp" size={18} /> WhatsApp
        </a>
        <button
          type="button"
          className={`btn btn-ghost btn-square swap swap-rotate -mr-2 size-11 lg:hidden ${open ? 'swap-active' : ''}`}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen(!open)}
        >
          <X aria-hidden="true" className="swap-on" />
          <Menu aria-hidden="true" className="swap-off" />
        </button>
      </div>
      <nav
        id="menu-mobile"
        aria-label="Navigation mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100svh-4rem)] overflow-y-auto bg-base-100 lg:hidden"
      >
        <ul className="menu menu-lg w-full gap-1 p-4">
          {nav.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} aria-current={current(href)} className="py-3 font-titre text-xl font-bold aria-[current]:bg-primary aria-[current]:text-primary-content">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
