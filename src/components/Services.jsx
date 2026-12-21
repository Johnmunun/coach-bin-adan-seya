import { ArrowRight, CalendarDays, Ear, GraduationCap, MessagesSquare, Mic, PenLine } from 'lucide-react';
import WaveEdge from './WaveEdge.jsx';
import { services } from '../data/profile.js';

const icons = [Mic, Ear, CalendarDays, MessagesSquare, GraduationCap];
const tiles = [
  ...services.map((service, index) => ({ ...service, Icon: icons[index] })),
  { name: 'Autre demande', detail: 'Décrivez-moi votre besoin.', Icon: PenLine },
];

export default function Services({ onChoose }) {
  return (
    <section id="services" className="section relative">
      <WaveEdge className="text-white" />
      <div className="page">
        <h2 className="titre"><em>Services</em></h2>
        <p className="doux mt-3 max-w-[50ch]">
          Choisissez un service : il sera déjà sélectionné dans le formulaire de contact.
        </p>
        <ul className="mt-8 grid gap-x-12 md:grid-cols-2 lg:gap-x-16">
          {tiles.map(({ name, detail, Icon }) => (
            <li key={name} className="border-t border-base-300">
              <a href="#contact" onClick={() => onChoose(name)} className="balayage group flex h-full items-center gap-5 py-6 lg:py-7">
                <Icon size={30} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-primary transition-colors duration-300 group-hover:text-current group-focus-visible:text-current" />
                <span className="flex-1">
                  <h3 className="text-xl leading-snug lg:text-2xl">{name}</h3>
                  <span className="mt-1 block leading-snug opacity-80">{detail}</span>
                </span>
                <ArrowRight aria-hidden="true" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
