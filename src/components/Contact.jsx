import { useState } from 'react';
import { Briefcase, Mail, MapPin, MessageSquareText, User } from 'lucide-react';
import BrandIcon from './BrandIcon.jsx';
import { contact, hello, services, socials, whatsappLink } from '../data/profile.js';

export default function Contact({ service, setService }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();
    const found = {};
    if (!name.trim()) found.nom = 'Indiquez votre nom.';
    if (!message.trim()) found.message = 'Écrivez votre message.';
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      document.getElementById(firstError).focus();
      return;
    }

    const body = [
      'Bonjour Coach Bin Adan,',
      message.trim(),
      service && `Service souhaité : ${service}`,
      name.trim(),
    ].filter(Boolean).join('\n\n');

    if (event.nativeEvent.submitter?.value === 'email') {
      const subject = service || 'Prise de contact depuis le portfolio';
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    } else {
      window.open(whatsappLink(body), '_blank', 'noopener');
    }
  };

  const invalid = (id) => ({
    'aria-invalid': Boolean(errors[id]),
    'aria-describedby': errors[id] ? `${id}-erreur` : undefined,
  });
  const error = (id) =>
    errors[id] && (
      <p id={`${id}-erreur`} className="mt-2 font-semibold text-error">{errors[id]}</p>
    );

  const row = 'relative pl-12';
  const icon = 'absolute left-0 top-1.5 text-primary';

  return (
    <section id="contact" data-theme="clair" className="section bg-base-200">
      <div className="page grid gap-x-6 gap-y-8 max-md:grid-cols-[minmax(0,1fr)] md:grid-cols-12">
        <h2 className="titre md:col-span-12">Parlons de <em>votre projet</em></h2>
        <dl data-theme="nuit" className="card grid content-start gap-x-4 gap-y-6 p-6 sm:max-md:grid-cols-2 md:col-span-5 lg:p-9">
          <div className={row}>
            <dt className="doux"><BrandIcon name="WhatsApp" size={28} className={icon} />WhatsApp</dt>
            <dd>
              <a href={whatsappLink(hello)} target="_blank" rel="noreferrer" className="lien break-all font-semibold">{contact.phoneLabel}</a>
            </dd>
          </div>
          <div className={row}>
            <dt className="doux"><Mail size={28} strokeWidth={1.75} aria-hidden="true" className={icon} />E-mail</dt>
            <dd>
              <a href={`mailto:${contact.email}`} className="lien break-all font-semibold">{contact.email}</a>
            </dd>
          </div>
          <div className={row}>
            <dt className="doux"><MapPin size={28} strokeWidth={1.75} aria-hidden="true" className={icon} />Ville</dt>
            <dd className="font-semibold">{contact.place}</dd>
          </div>
          {socials.map(({ network, accounts }) => (
            <div key={network} className={row}>
              <dt className="doux"><BrandIcon name={network} size={28} className={icon} />{network}</dt>
              {accounts.map(({ name: label, url }) => (
                <dd key={label} className="py-0.5 font-semibold">
                  {url ? <a href={url} target="_blank" rel="noreferrer" className="lien">{label}</a> : label}
                </dd>
              ))}
            </div>
          ))}
        </dl>

        <form noValidate onSubmit={submit} className="grid content-start gap-5 card bg-base-100 p-5 md:col-span-7 lg:p-9">
          <div>
            <label htmlFor="nom" className="flex items-center gap-2 font-semibold"><User size={18} aria-hidden="true" />Votre nom</label>
            <input id="nom" placeholder="Votre nom complet" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className={`input input-lg mt-1.5 w-full text-base ${errors.nom ? 'input-error' : ''}`} {...invalid('nom')} />
            {error('nom')}
          </div>
          <div>
            <label htmlFor="service" className="flex items-center gap-2 font-semibold"><Briefcase size={18} aria-hidden="true" />Service souhaité</label>
            <select id="service" value={service} onChange={(event) => setService(event.target.value)} className="select select-lg mt-1.5 w-full text-base">
              <option value="">Choisissez un service</option>
              {services.map((item) => <option key={item.name}>{item.name}</option>)}
              <option>Autre demande</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" className="flex items-center gap-2 font-semibold"><MessageSquareText size={18} aria-hidden="true" />Votre message</label>
            <textarea id="message" placeholder="Ex. : je cherche un maître de cérémonie pour un mariage." rows="5" value={message} onChange={(event) => setMessage(event.target.value)} className={`textarea textarea-lg mt-1.5 w-full text-base ${errors.message ? 'textarea-error' : ''}`} {...invalid('message')} />
            {error('message')}
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="submit" value="whatsapp" className="btn btn-primary btn-lg text-base flex-auto whitespace-nowrap px-4"><BrandIcon name="WhatsApp" /> Continuer sur WhatsApp</button>
            <button type="submit" value="email" className="btn btn-outline btn-lg text-base flex-auto whitespace-nowrap px-4"><Mail size={20} aria-hidden="true" /> Continuer par e-mail</button>
          </div>
          <p className="doux">Votre message s'ouvre dans l'application choisie. Vous le relisez avant de l'envoyer.</p>
        </form>
      </div>
    </section>
  );
}
