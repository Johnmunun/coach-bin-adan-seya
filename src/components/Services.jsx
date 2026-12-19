import { ArrowRight, CalendarDays, Ear, GraduationCap, MessagesSquare, Mic, PenLine } from 'lucide-react';
import { services } from '../data/profile.js';

const icons = [Mic, Ear, CalendarDays, MessagesSquare, GraduationCap];
const tiles = [
  ...services.map((service, index) => ({ ...service, value: service.name, Icon: icons[index] })),
  { name: 'Autre demande', detail: 'Décrivez-moi votre besoin.', value: 'Autre demande', Icon: PenLine },
];

export default function Services({ onChoose }) {
  return (
    <section id="services" className="page section">
      <h2 className="titre">Services</h2>
      <p className="mt-3 max-w-[50ch] text-cendre">
        Choisissez un service : il sera déjà sélectionné dans le formulaire de contact.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map(({ name, detail, value, Icon }) => (
          <li key={name}>
            <a
              href="#contact"
              onClick={() => onChoose(value)}
              className="group flex h-full items-center gap-4 rounded-xl bg-charbon p-5 transition-colors duration-300 hover:bg-jaune hover:text-nuit focus-visible:bg-jaune focus-visible:text-nuit"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-nuit text-jaune transition-colors duration-300 group-hover:bg-white group-hover:text-nuit group-focus-visible:bg-white group-focus-visible:text-nuit">
                <Icon aria-hidden="true" />
              </span>
              <span className="flex-1">
                <span className="block font-titre text-lg font-bold leading-snug">{name}</span>
                <span className="mt-1 block text-[0.9375rem] leading-snug text-cendre group-hover:text-nuit group-focus-visible:text-nuit">{detail}</span>
              </span>
              <ArrowRight aria-hidden="true" className="shrink-0 text-jaune transition-transform duration-300 group-hover:translate-x-1 group-hover:text-nuit group-focus-visible:text-nuit" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
