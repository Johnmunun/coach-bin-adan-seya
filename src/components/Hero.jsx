import { ArrowRight } from 'lucide-react';
import BrandIcon from './BrandIcon.jsx';
import { hello, whatsappLink } from '../data/profile.js';

// Onde sonore : un bord ondulé et deux échos. Verticale sur ordinateur, horizontale sur mobile.
function Wave({ className, viewBox, edge, close, echoes }) {
  return (
    <svg viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true" className={`onde absolute inset-0 size-full overflow-visible ${className}`}>
      <path d={`${edge} ${close}`} className="fill-jaune" />
      {echoes.map((transform, index) => (
        <path key={transform} d={edge} transform={transform} vectorEffect="non-scaling-stroke" strokeWidth={index ? 1.5 : 2.5} className="echo fill-none stroke-jaune" style={{ animationDelay: `${index * 0.4}s` }} />
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden pt-16 lg:min-h-[min(100svh,50rem)]">
      <div className="page grid items-center gap-y-10 pt-8 lg:min-h-[calc(min(100svh,50rem)-4rem)] lg:grid-cols-2 lg:pt-0">
        <div className="arrivee lg:pr-12">
          <p className="text-lg font-medium">Bonjour, je suis</p>
          <h1 className="mt-1 text-[clamp(2.4rem,5vw,4rem)] leading-[1.1]">
            Coach <em className="block text-jaune">Bin Adan Seya</em>
          </h1>
          <p className="mt-4 max-w-[42ch] doux lg:text-lg">
            Maître de cérémonie, coach, conférencier et ORL médical à Kolwezi.
          </p>
          <p className="mt-4 font-titre text-xl italic lg:text-2xl">«&nbsp;Dompter la parole, c'est dompter le monde.&nbsp;»</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#realisations" className="btn btn-primary btn-lg text-base max-sm:flex-auto max-sm:px-3">Voir les réalisations <ArrowRight size={18} aria-hidden="true" className="max-[25rem]:hidden" /></a>
            <a href={whatsappLink(hello)} target="_blank" rel="noreferrer" className="btn btn-outline btn-lg text-base max-sm:flex-auto max-sm:px-3">
              <BrandIcon name="WhatsApp" /> WhatsApp
            </a>
          </div>
        </div>
        <div className="relative flex justify-center pt-16 max-lg:-mx-5 lg:absolute lg:bottom-0 lg:right-0 lg:top-16 lg:w-[52%] lg:items-end lg:pl-[5%] lg:pt-0">
          <Wave
            className="lg:hidden"
            viewBox="0 0 390 480"
            edge="M0 92C58 22 122 18 188 34C262 52 312 78 390 22"
            close="V480H0Z"
            echoes={['translate(0 -13)', 'translate(0 -25)']}
          />
          <Wave
            className="max-lg:hidden [--depuis:35%_0] [--echo:-9px_0]"
            viewBox="0 0 640 736"
            edge="M196 0C70 92 176 210 96 330C26 436 18 596 120 736"
            close="H640V0Z"
            echoes={['translate(-24 0)', 'translate(-46 0)']}
          />
          <img
            src="./img/portrait-948.webp"
            srcSet="./img/portrait-560.webp 560w, ./img/portrait-948.webp 948w"
            sizes="(min-width: 1024px) 38vw, 90vw"
            width="948"
            height="1300"
            fetchPriority="high"
            alt="Coach Bin Adan Seya, souriant, bras croisés, en costume noir et cravate rouge"
            className="portrait relative w-[min(80vw,25rem)] lg:h-[92%] lg:w-auto lg:max-w-full lg:object-contain lg:object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
