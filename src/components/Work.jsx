import { Award, Building2, Clapperboard, Globe, Laugh } from 'lucide-react';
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
  return (
    <section id="realisations" className="clair section">
      <div className="page">
        <h2 className="titre">Réalisations</h2>

        <article className="mt-8 grid overflow-hidden rounded-2xl bg-white md:grid-cols-2 lg:mt-10">
          <img
            src="./img/ceremonie-914.webp"
            srcSet="./img/ceremonie-560.webp 560w, ./img/ceremonie-914.webp 914w"
            sizes="(min-width: 768px) 36rem, 92vw"
            width="914"
            height="1080"
            loading="lazy"
            alt="Cérémonie de remise de certificats : des lauréats en toque lèvent le poing derrière les membres du présidium"
            className="aspect-[6/5] h-full w-full object-cover object-[50%_25%] md:aspect-square"
          />
          <div className="self-center p-6 lg:p-12">
            <p className="etiquette"><Award size={17} aria-hidden="true" />Coach formateur</p>
            <h3 className="mt-4 text-xl lg:text-2xl">Former des MC, des orateurs et des hôtesses d'accueil</h3>
            <p className="mt-3 text-gris">
              Des formations à la maîtrise des cérémonies, à la prise de parole en public et à
              l'accueil.
            </p>
          </div>
        </article>

        <article className="mt-12">
          <h3 className="flex items-center gap-3 text-xl"><IconBadge icon={Laugh} tone="nuit" small />Trois spectacles humoristiques</h3>
          {/* Colonnes proportionnelles aux images : même hauteur, aucun recadrage. */}
          <ul className="mt-5 grid grid-cols-[0.794fr_0.743fr] gap-x-4 gap-y-6 md:grid-cols-[1.500fr_0.794fr_0.743fr] lg:gap-x-5">
            {shows.map(({ title, image, width, height, alt }) => (
              <li key={title} className="affiche max-md:first:col-span-2">
                <img src={`./img/${image}.webp`} width={width} height={height} loading="lazy" alt={alt} className="w-full rounded-xl" />
                <h4 className="mt-3 text-lg leading-snug">{title}</h4>
              </li>
            ))}
          </ul>
        </article>

        <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
          {others.map(([icon, title, role, text]) => (
            <li key={title} className="flex gap-4 rounded-2xl bg-white p-5 lg:p-6">
              <IconBadge icon={icon} />
              <div>
              <h3 className="text-lg">{title}</h3>
              <p className="mt-1 font-medium">{role}</p>
              {text && <p className="mt-1 text-gris">{text}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
