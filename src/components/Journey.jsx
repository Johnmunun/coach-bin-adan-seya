import { Building2, CalendarDays, Ear, Mic } from 'lucide-react';
import IconBadge from './IconBadge.jsx';
import WaveEdge from './WaveEdge.jsx';
import { journey } from '../data/profile.js';

const icons = {
  2019: [Mic],
  2021: [CalendarDays],
  2023: [Building2, Ear],
};

const BARS = 26;

// Onde de voix : chaque étape parle plus fort que la précédente.
function VoiceBars({ step, steps }) {
  return (
    <div aria-hidden="true" className="-mb-px flex h-24 items-end gap-[3px] md:h-56 lg:h-72 lg:gap-1">
      {Array.from({ length: BARS }, (_, index) => {
        const position = step + index / BARS;
        const volume = 0.22 + 0.78 * (position / steps);
        const rhythm = 0.5 + 0.28 * Math.abs(Math.sin(index * 0.9 + step)) + 0.22 * Math.abs(Math.sin(index * 2.3 + step * 2));
        return (
          <span key={index} className="barre flex-1" style={{ height: `${Math.round(volume * rhythm * 100)}%`, '--i': step * BARS + index }}>
            <span className="block h-full rounded-t-full bg-nuit" style={{ animationDelay: `${(index % 7) * -0.31}s` }} />
          </span>
        );
      })}
    </div>
  );
}

export default function Journey() {
  return (
    <section id="parcours" data-theme="clair" className="section relative overflow-x-clip bg-base-100">
      <WaveEdge className="text-nuit" />
      <div className="page">
        <div className="relative z-10 md:max-w-[24rem] lg:max-w-[30rem]">
          <h2 className="titre"><em>Parcours</em></h2>
          <p className="mt-4 text-lg">De la scène à la direction <span className="whitespace-nowrap">d'OMA-NOVA</span>, en passant par l'ORL.</p>
        </div>
        <ol className="mt-8 grid gap-y-8 md:-mt-20 md:grid-cols-[1fr_1fr_1.3fr] lg:-mt-28">
          {journey.map(({ year, roles }, step) => (
            <li key={year} className="etape flex flex-col">
              <VoiceBars step={step} steps={journey.length} />
              <div data-theme="nuit" className={`flex-1 p-6 max-md:rounded-b-3xl lg:p-8 ${step === 0 ? 'md:rounded-bl-3xl' : 'md:border-l md:border-white/15'} ${step === journey.length - 1 ? 'md:rounded-br-3xl' : ''}`}>
                <p className="font-titre text-[clamp(3.5rem,7.5vw,6rem)] font-bold italic leading-none text-primary lining-nums">{year}</p>
                <ul className="mt-6 grid gap-6">
                  {roles.map(({ title, place }, index) => (
                    <li key={title} className="flex gap-4">
                      <IconBadge icon={icons[year][index]} />
                      <div>
                        <h3 className="text-lg lg:text-xl">{title}</h3>
                        <p className="doux mt-1">{place ? `${place}, depuis ${year}` : `Depuis ${year}`}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
