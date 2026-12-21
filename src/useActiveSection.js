import { useEffect, useState } from 'react';

// Identifiant de la section qui occupe le milieu de l'écran.
export default function useActiveSection() {
  const [active, setActive] = useState('accueil');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}
