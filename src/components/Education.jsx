import { ConciergeBell, GraduationCap, HeartPulse, MapPin, Mic } from 'lucide-react';
import IconBadge from './IconBadge.jsx';
import { education } from '../data/profile.js';

const icons = { 'Communication et parole': Mic, Santé: HeartPulse, Accueil: ConciergeBell };

export default function Education() {
  return (
    <section id="formations" className="section bg-white text-nuit">
      <div className="page">
      <h2 className="titre">Formations et diplômes</h2>
      <div className="mt-6 lg:mt-8">
        {education.map(({ field, items }) => (
          <div key={field} className="grid gap-x-10 gap-y-4 border-t border-nuit/20 py-6 md:grid-cols-[1fr_3fr]">
            <h3 className="flex items-center gap-3 self-start text-lg">
              <IconBadge icon={icons[field] ?? GraduationCap} tone="nuit" />
              {field}
            </h3>
            <ul className="grid gap-4 md:pt-2.5">
              {items.map(([title, school]) => (
                <li key={title} className="grid gap-x-8 lg:grid-cols-[3fr_2fr]">
                  <span className="font-medium">{title}</span>
                  <span className="flex gap-2 text-gris"><MapPin size={17} aria-hidden="true" className="mt-1 shrink-0 text-nuit" />{school}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
