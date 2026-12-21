import BrandIcon from './BrandIcon.jsx';
import { hello, whatsappLink } from '../data/profile.js';

// Toujours à portée de pouce sur téléphone, sauf là où WhatsApp est déjà proposé.
export default function WhatsAppButton({ active }) {
  if (active === 'accueil' || active === 'contact') return null;
  return (
    <a href={whatsappLink(hello)} target="_blank" rel="noreferrer" aria-label="Écrire sur WhatsApp" className="btn btn-primary btn-circle btn-xl fixed bottom-4 right-4 z-30 border-2 border-nuit shadow-lg lg:hidden">
      <BrandIcon name="WhatsApp" size={28} />
    </a>
  );
}
