// Tout le contenu factuel du site se modifie ici.

export const contact = {
  email: 'seyaadan83@gmail.com',
  phoneLabel: '+243 858 703 809',
  whatsapp: '243858703809',
  place: 'Kolwezi, Lualaba, RDC',
};

export const whatsappLink = (text) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

export const hello = 'Bonjour Coach Bin Adan, je vous contacte depuis votre portfolio.';

// Renseigner url pour transformer un nom en lien.
export const socials = [
  {
    network: 'TikTok',
    accounts: [
      { name: '@wwwcoachbinadan', url: 'https://www.tiktok.com/@wwwcoachbinadan' },
      { name: '@wwwadalbertseya', url: 'https://www.tiktok.com/@wwwadalbertseya' },
    ],
  },
  { network: 'YouTube', accounts: [{ name: 'Coach Bin Adan', url: null }] },
  { network: 'Facebook', accounts: [{ name: 'Coach Bin Adan', url: null }] },
];

export const nav = [
  ['À propos', '#a-propos'],
  ['Compétences', '#competences'],
  ['Parcours', '#parcours'],
  ['Réalisations', '#realisations'],
  ['Formations', '#formations'],
  ['Services', '#services'],
  ['Contact', '#contact'],
];

export const goals = [
  'Faire progresser la maîtrise des cérémonies et la prise de parole en public.',
  "Relever l'image du service ORL au Congo.",
  "Tenir de grandes conférences pour relever l'Afrique.",
  'Adapter la communication à chaque domaine.',
];

export const skills = {
  scene: ['Maîtrise des cérémonies', 'Coaching professionnel', 'Management événementiel'],
  consultation: ['ORL médical', 'Audiologie', 'Appareils ORL'],
};

export const journey = [
  { year: 2019, roles: [{ title: 'Maître de cérémonie, coach et conférencier' }] },
  { year: 2021, roles: [{ title: 'Manager événementiel' }] },
  {
    year: 2023,
    roles: [
      { title: 'CEO', place: 'OMA-NOVA SARL' },
      { title: 'Technicien supérieur en ORL et audiologiste-prothésiste' },
    ],
  },
];

export const education = [
  {
    field: 'Communication et parole',
    items: [
      ['Master en communication', 'BYU, Amérique'],
      ['Art oratoire et prise de parole en public', "L'Oratoire de France"],
      ['Anglais parlé et écrit', 'HKC'],
    ],
  },
  {
    field: 'Santé',
    items: [
      ['Licence en gestion et administration des institutions de santé', 'IUC'],
      ['Formation professionnelle en ORL et audiologie', 'Tanganyika Care, Bujumbura, Burundi'],
      ["Médecine d'urgence et de catastrophe", 'AMUCAB, Belgique'],
    ],
  },
  { field: 'Accueil', items: [['Hospitalière', 'Ukarimu']] },
];

// Réponses tirées uniquement des informations du profil.
export const faq = [
  ['Pour quels événements puis-je vous inviter ?', 'Je conduis des cérémonies officielles, des conférences et des mariages. Je peux aussi organiser votre événement.'],
  ['Où travaillez-vous ?', 'À Kolwezi, dans la province du Lualaba, en République démocratique du Congo.'],
  ['Depuis quand êtes-vous maître de cérémonie ?', "Depuis 2019. Je suis aussi manager événementiel depuis 2021, et je dirige OMA-NOVA SARL depuis 2023."],
  ['Qui peut suivre vos formations ?', "Les maîtres de cérémonie, les orateurs et les hôtesses d'accueil. Elles portent sur la maîtrise des cérémonies, la prise de parole en public et l'accueil."],
  ['Quelle est votre formation en ORL et audiologie ?', "J'ai suivi une formation professionnelle en ORL et audiologie à Tanganyika Care, à Bujumbura, au Burundi. Je suis technicien supérieur en ORL et audiologiste-prothésiste depuis 2023."],
  ['Comment vous contacter ?', 'Par WhatsApp au +243 858 703 809, par e-mail, ou avec le formulaire ci-dessous.'],
];

export const services = [
  { name: 'Maîtrise de cérémonie', detail: 'Cérémonies officielles, conférences, mariages.' },
  { name: 'Consultation ORL et audiologie', detail: "Pour l'oreille et l'audition." },
  { name: 'Management événementiel', detail: "Organisation et conduite d'événements." },
  { name: 'Communication', detail: 'Une communication adaptée à votre domaine.' },
  { name: 'Formation professionnelle', detail: "MC, orateurs et hôtesses d'accueil." },
];
