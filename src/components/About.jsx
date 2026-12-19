import { CalendarCheck, Earth, GraduationCap, HeartPulse, Laugh, Megaphone, MessagesSquare } from 'lucide-react';
import IconBadge from './IconBadge.jsx';
import { goals } from '../data/profile.js';

const facts = [
  ['2019', 'première année sur scène', CalendarCheck],
  ['3', 'spectacles humoristiques', Laugh],
  ['7', 'formations et diplômes', GraduationCap],
];

// Même ordre que goals dans profile.js.
const goalIcons = [Megaphone, HeartPulse, Earth, MessagesSquare];

export default function About() {
  return (
    <section id="a-propos" className="section bg-white text-nuit">
      <div className="page grid items-center gap-x-16 gap-y-10 md:grid-cols-[2fr_3fr]">
        <img
          src="./img/orl-768.webp"
          width="768"
          height="1024"
          loading="lazy"
          alt="Coach Bin Adan Seya en blouse blanche, stéthoscope autour du cou"
          className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
        />
        <div>
          <h2 className="titre">Une voix, deux métiers</h2>
          <p className="mt-5 max-w-[60ch] text-gris">
            Je suis maître de cérémonie, coach et conférencier. Je suis aussi technicien supérieur en
            ORL et audiologiste-prothésiste. Un métier apprend à s'exprimer, l'autre aide à entendre.
            Depuis 2023, je dirige aussi <span className="whitespace-nowrap">OMA-NOVA SARL</span>.
          </p>
          <ul className="mt-8 grid grid-cols-3 gap-4 border-y border-nuit/20 py-5">
            {facts.map(([value, label, icon]) => (
              <li key={label}>
                <IconBadge icon={icon} tone="nuit" />
                <strong className="mt-3 block font-titre text-3xl font-bold">{value}</strong>
                <span className="block text-[0.9375rem] leading-snug text-gris">{label}</span>
              </li>
            ))}
          </ul>
          <h3 className="mt-8 text-xl">Ce que je veux accomplir</h3>
          <ul className="mt-4 grid gap-x-8 gap-y-4 lg:grid-cols-2">
            {goals.map((goal, index) => (
              <li key={goal} className="flex gap-3 leading-snug">
                <IconBadge icon={goalIcons[index]} small />
                <span className="pt-1.5">{goal}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
