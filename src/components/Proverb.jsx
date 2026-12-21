import { Quote } from 'lucide-react';

export default function Proverb() {
  return (
    <section className="grid items-center bg-base-200 md:grid-cols-2">
      <img
        src="./img/micro-1080.webp"
        srcSet="./img/micro-640.webp 640w, ./img/micro-1080.webp 1080w"
        sizes="(min-width: 768px) 50vw, 100vw"
        width="1080"
        height="720"
        loading="lazy"
        alt="Coach Bin Adan Seya, micro à la main, s'adresse au public d'une salle"
        className="h-full w-full object-cover"
      />
      <blockquote className="px-5 py-12 md:px-10 lg:px-16">
        <Quote size={34} aria-hidden="true" className="mb-4 fill-jaune text-jaune" />
        <p lang="sw" className="font-titre text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold italic leading-tight text-jaune">
          Penda kazi utakula kuku.
        </p>
        <p className="mt-3 text-lg">Aime le travail et tu mangeras du poulet.</p>
      </blockquote>
    </section>
  );
}
