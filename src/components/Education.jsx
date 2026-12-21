import { ConciergeBell, GraduationCap, HeartPulse, MapPin, Mic } from 'lucide-react';
import IconBadge from './IconBadge.jsx';
import { education } from '../data/profile.js';

const icons = { 'Communication et parole': Mic, Santé: HeartPulse, Accueil: ConciergeBell };

export default function Education() {
  return (
    <section id="formations" data-theme="clair" className="section bg-base-100">
      <div className="page">
        <h2 className="titre">Formations et <em>diplômes</em></h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:gap-5">
          {education.map(({ field, items }, index) => (
            <div key={field} data-theme={index === 1 ? 'nuit' : 'clair'} className={`card ${['bg-primary', 'bg-base-100'][index] ?? 'bg-base-200'} ${items.length === 1 ? 'lg:col-span-2' : ''}`}>
              <div className={`card-body p-6 lg:p-8 ${items.length === 1 ? 'lg:flex-row lg:items-center lg:gap-12' : ''}`}>
                <h3 className="card-title gap-3 text-xl">
                  <IconBadge icon={icons[field] ?? GraduationCap} tone={index === 1 ? 'jaune' : 'nuit'} />
                  {field}
                </h3>
                <ul className="divide-y divide-current/20">
                  {items.map(([title, school]) => (
                    <li key={title} className="py-4 text-base last:pb-0">
                      <p className="font-semibold leading-snug">{title}</p>
                      <p className="mt-1.5 flex items-center gap-1.5 opacity-80"><MapPin size={16} aria-hidden="true" className="shrink-0" />{school}</p>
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
