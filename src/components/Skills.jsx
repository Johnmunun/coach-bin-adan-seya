import { AudioLines, BrainCircuit, CalendarDays, Car, Ear, Headphones, Mic, Piano, Presentation, Users } from 'lucide-react';
import IconBadge from './IconBadge.jsx';
import { skills } from '../data/profile.js';

const groups = [
  ['Sur scène', skills.scene, [Mic, Users, CalendarDays]],
  ['En consultation', skills.consultation, [Ear, AudioLines, Headphones]],
  ['Au quotidien', ['PowerPoint', 'Intelligence artificielle', 'Piano', 'Conduite'], [Presentation, BrainCircuit, Piano, Car]],
];

export default function Skills() {
  return (
    <section id="competences" className="section">
      <div className="page grid items-center gap-x-16 gap-y-10 md:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="titre">Compétences</h2>
          <dl className="mt-6">
            {groups.map(([title, items, icons]) => (
              <div key={title} className="grid gap-x-8 gap-y-3 border-t border-white/20 py-5 lg:grid-cols-[10rem_1fr]">
                <dt className="pt-1 font-titre text-lg font-bold text-jaune">{title}</dt>
                <dd>
                  <ul className="grid gap-x-6 gap-y-3 font-medium sm:grid-cols-2">
                    {items.map((item, index) => (
                      <li key={item} className="flex items-center gap-3 leading-snug">
                        <IconBadge icon={icons[index]} tone="charbon" small />
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <img
          src="./img/radio-478.webp"
          width="478"
          height="633"
          loading="lazy"
          alt="Coach Bin Adan Seya au micro de Top Lualaba FM, casque sur les oreilles"
          className="aspect-[4/5] w-full rounded-2xl object-cover"
        />
      </div>
    </section>
  );
}
