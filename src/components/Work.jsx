import { useRef, useState } from 'react';
import { Award, Building2, ChevronLeft, ChevronRight, Clapperboard, Globe, Laugh, X } from 'lucide-react';
import IconBadge from './IconBadge.jsx';

const shows = [
  {
    title: "Lualaba, de l'autre côté du miroir",
    image: 'spectacle-lualaba', width: 1200, height: 800,
    alt: "Scène du spectacle Lualaba, de l'autre côté du miroir : un humoriste au micro devant le public",
  },
  {
    title: 'Vundja Mbavu',
    image: 'spectacle-vundja-mbavu', width: 744, height: 937,
    alt: 'Affiche du spectacle Vundja Mbavu, 30 mai 2026, avec cinq humoristes sur fond jaune',
  },
  {
    title: 'Masasi Ayi Eneye',
    image: 'spectacle-masasi', width: 800, height: 1077,
    alt: 'Affiche du spectacle Masasi Ayi Eneye, deuxième version, 30 juin 2026, avec trois comédiens en tenue militaire',
  },
];

const others = [
  [Building2, 'OMA-NOVA SARL', 'CEO', "L'entreprise que j'ai mise en place et que je dirige depuis 2023."],
  [Clapperboard, 'Festival du cinéma du Lualaba', 'Co-organisateur'],
  [Globe, 'Conférence internationale', "Avec l'Institut Prospect'Heure de Montréal"],
];

export default function Work() {
  const dialog = useRef(null);
  const [current, setCurrent] = useState(0);
  const shown = shows[current];
  const open = (index) => { setCurrent(index); dialog.current.showModal(); };
  const move = (step) => setCurrent((current + step + shows.length) % shows.length);

  return (
    <section id="realisations" data-theme="clair" className="section bg-base-200">
      <div className="page">
        <h2 className="titre"><em>Réalisations</em></h2>

        <article data-theme="nuit" className="card mt-8 grid overflow-hidden md:grid-cols-[7fr_5fr] lg:mt-10">
          <img
            src="./img/ceremonie-914.webp"
            srcSet="./img/ceremonie-560.webp 560w, ./img/ceremonie-914.webp 914w"
            sizes="(min-width: 768px) 36rem, 92vw"
            width="914"
            height="1080"
            loading="lazy"
            alt="Cérémonie de remise de certificats : des lauréats en toque lèvent le poing derrière les membres du présidium"
            className="aspect-[6/5] h-full w-full object-cover object-[50%_25%] md:aspect-[5/4]"
          />
          <div className="self-center p-6 lg:p-12">
            <p className="badge badge-primary badge-lg font-semibold"><Award size={17} aria-hidden="true" />Coach formateur</p>
            <h3 className="mt-4 text-2xl lg:text-[2rem] lg:leading-tight">Former des MC, des orateurs et des hôtesses d'accueil</h3>
            <p className="doux mt-3">
              Des formations à la maîtrise des cérémonies, à la prise de parole en public et à
              l'accueil.
            </p>
          </div>
        </article>

        <article className="mt-12">
          <h3 className="flex items-center gap-3 text-xl"><IconBadge icon={Laugh} tone="nuit" small />Trois spectacles humoristiques</h3>
          {/* Colonnes proportionnelles aux images : même hauteur, aucun recadrage. */}
          <ul className="mt-5 grid grid-cols-[0.794fr_0.743fr] gap-x-4 gap-y-6 md:grid-cols-[1.500fr_0.794fr_0.743fr] lg:gap-x-5">
            {shows.map(({ title, image, width, height, alt }, index) => (
              <li key={title} className="affiche max-md:first:col-span-2">
                <button type="button" onClick={() => open(index)} aria-label={`Agrandir l'image : ${title}`} className="block w-full overflow-hidden rounded-box">
                  <img src={`./img/${image}.webp`} width={width} height={height} loading="lazy" alt={alt} className="w-full" />
                </button>
                <h4 className="mt-3 text-lg leading-snug">{title}</h4>
              </li>
            ))}
          </ul>
        </article>

        <ul className="mt-12 grid divide-base-300 border-t-2 border-base-content max-md:divide-y md:grid-cols-3 md:divide-x">
          {others.map(([icon, title, role, text]) => (
            <li key={title} className="flex gap-4 py-6 md:px-6 md:first:pl-0 md:last:pr-0">
              <IconBadge icon={icon} tone="nuit" />
              <div>
              <h3 className="text-lg">{title}</h3>
              <p className="mt-1 font-medium">{role}</p>
              {text && <p className="doux mt-1">{text}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        data-theme="nuit"
        aria-label={shown.title}
        className="modal bg-black/75 text-white"
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}
      >
        <div className="modal-box flex w-auto max-w-[min(94vw,60rem)] flex-col p-3 sm:p-4">
          <img src={`./img/${shown.image}.webp`} width={shown.width} height={shown.height} loading="lazy" alt={shown.alt} className="mx-auto max-h-[72svh] w-auto rounded-lg object-contain" />
          <div className="mt-3 flex items-center gap-2">
            <p className="flex-1 font-titre text-lg font-bold leading-snug">{shown.title}</p>
            <button type="button" className="btn btn-square btn-outline" aria-label="Image précédente" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
            <button type="button" className="btn btn-square btn-outline" aria-label="Image suivante" onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
            <form method="dialog"><button className="btn btn-square btn-primary" aria-label="Fermer"><X aria-hidden="true" /></button></form>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop"><button tabIndex={-1}>Fermer</button></form>
      </dialog>
    </section>
  );
}
