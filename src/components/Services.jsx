import { ArrowRight, CalendarDays, Ear, GraduationCap, MessagesSquare, Mic, PenLine } from 'lucide-react';
import { services } from '../data/profile.js';

const icons = [Mic, Ear, CalendarDays, MessagesSquare, GraduationCap];
const tiles = [
  ...services.map((service, index) => ({ ...service, Icon: icons[index] })),
  { name: 'Autre demande', detail: 'Décrivez-moi votre besoin.', Icon: PenLine },
];

export default function Services({ onChoose }) {
  return (
    <section id="services" className="page section">
      <h2 className="titre">Services</h2>
      <p className="doux mt-3 max-w-[50ch]">
        Choisissez un service : il sera déjà sélectionné dans le formulaire de contact.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {tiles.map(({ name, detail, Icon }) => (
          <li key={name}>
            <a
              href="#contact"
              onClick={() => onChoose(name)}
              className="group card h-full border border-base-300 bg-base-200 transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-content"
            >
              <span className="card-body flex-row items-center gap-4 p-5 lg:p-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-content transition-colors duration-300 group-hover:bg-base-100 group-hover:text-primary">
                  <Icon aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <h3 className="text-lg leading-snug">{name}</h3>
                  <span className="mt-1 block text-[0.9375rem] leading-snug opacity-80">{detail}</span>
                </span>
                <ArrowRight aria-hidden="true" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
