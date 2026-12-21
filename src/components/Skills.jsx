import { AudioLines, BrainCircuit, CalendarDays, Car, Ear, Headphones, Mic, Piano, Presentation, Users } from 'lucide-react';
import IconBadge from './IconBadge.jsx';
import WaveEdge from './WaveEdge.jsx';
import { skills } from '../data/profile.js';

const groups = [
  ['Sur scène', skills.scene, [Mic, Users, CalendarDays]],
  ['En consultation', skills.consultation, [Ear, AudioLines, Headphones]],
  ['Au quotidien', ['PowerPoint', 'Intelligence artificielle', 'Piano', 'Conduite'], [Presentation, BrainCircuit, Piano, Car]],
];

export default function Skills() {
  return (
    <section id="competences" className="section relative">
      <WaveEdge className="text-white" />
      <div className="page">
        <h2 className="titre"><em>Compétences</em></h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-5">
          <img
            src="./img/radio-478.webp"
            width="478"
            height="633"
            loading="lazy"
            alt="Coach Bin Adan Seya au micro de Top Lualaba FM, casque sur les oreilles"
            className="devoile aspect-[4/5] size-full rounded-box object-cover lg:row-span-2 lg:aspect-auto lg:min-h-[32rem]"
          />
          {groups.map(([title, items, icons], group) => (
            <div key={title} className={`card ${group === 0 ? 'bg-primary text-primary-content' : 'bg-base-200'} ${group === 2 ? 'lg:col-span-2' : ''}`}>
              <div className="card-body gap-5 p-6 lg:p-7">
                <h3 className="card-title text-xl">{title}</h3>
                <ul className={`grid gap-4 font-medium ${group === 2 ? 'sm:grid-cols-2 md:max-lg:grid-cols-1' : ''}`}>
                  {items.map((item, index) => (
                    <li key={item} className="flex items-center gap-3 text-base leading-snug">
                      <IconBadge icon={icons[index]} tone={group === 0 ? 'nuit' : 'jaune'} small />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
