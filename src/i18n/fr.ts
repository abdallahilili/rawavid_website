import type { Dictionary } from './ar';

const fr: Dictionary = {
  meta: {
    title: 'Rawafid — Transformation numérique en Mauritanie',
    description:
      "Rawafid Digital Services, Nouakchott, Mauritanie : systèmes d'information, applications web et mobiles et formation pour institutions et entreprises.",
  },
  a11y: {
    skip: 'Aller au contenu',
    mainNav: 'Navigation principale',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    language: 'Langue',
    previous: 'Précédent',
    next: 'Suivant',
  },
  nav: {
    about: 'Qui sommes-nous',
    products: 'Nos produits',
    services: 'Nos services',
    partners: 'Nos partenaires',
    faq: 'FAQ',
    process: 'Méthode',
    contact: 'Nous contacter',
  },
  hero: {
    title: 'Votre partenaire pour la transformation numérique',
    lead: "Les affluents sont de petits cours d'eau qui se rejoignent pour former un fleuve. Nous réunissons expertises et services en une seule solution numérique, des administrations publiques aux entreprises privées.",
    ctaPrimary: 'Découvrir nos produits',
    ctaSecondary: 'Nous contacter',
  },
  journey: {
    label: 'Le parcours vers la transformation numérique',
    steps: [
      {
        title: 'Monde traditionnel',
        text: "Les hommes ont commencé par enregistrer sur des tablettes de pierre : un travail manuel qui prend du temps.",
      },
      {
        title: 'Peaux et encre',
        text: "Après la pierre viennent les peaux, écrites au calame et à l'encre : plus légères, mais longues à recopier.",
      },
      {
        title: 'Administration papier',
        text: "Puis les dossiers et les papiers s'accumulent, et retrouver une information devient lent.",
      },
      {
        title: 'Modernisation',
        text: "Vient la modernisation : des équipements récents et des outils qui organisent le travail.",
      },
      {
        title: 'Entreprise connectée',
        text: "Les données se rejoignent dans un seul espace numérique : l'organisation devient connectée.",
      },
    ],
    message: 'Votre parcours vers la transformation numérique commence avec Rawafid',
    cta: 'Commencez votre parcours numérique avec nous',
  },
  partners: {
    eyebrow: 'Partenaires',
    title: 'Nos partenaires',
    subtitle: 'Les institutions et organisations avec lesquelles nous travaillons.',
  },
  products: {
    eyebrow: 'Produits',
    title: 'Systèmes et applications que nous développons',
    subtitle: 'Des solutions pour plusieurs secteurs : éducation, transport, santé, commerce et services.',
    filterLabel: 'Filtrer par secteur',
    all: 'Tous',
    modulesLabel: 'Comprend',
    showAll: 'Voir tous les produits',
    showMore: 'Voir plus',
    details: 'Détails',
    example: 'Voir un exemple',
    showLess: 'Voir moins',
    sectors: {
      education: 'Éducation',
      telecom: 'Télécoms et réseaux',
      transport: 'Transport et logistique',
      commerce: 'Commerce et gestion',
      health: 'Santé',
      services: 'Services et tourisme',
    },
    items: {
      mpgSi: {
        name: "Système d'information MPG",
        summary: "Système d'information de l'établissement MPG.",
        modules: [
          'Scolarité : présence, notes, inscription',
          'Site web MPG',
          'Sélection de dossiers',
          'Résultats de la sélection de dossiers',
        ],
      },
      assistant: {
        name: 'Assistant intelligent',
        summary: "Assistant numérique qui répond aux questions du public sur WhatsApp. Exemple : l'information à l'école EETFP-MPG.",
        modules: [
          'Admissions, inscriptions et formations',
          'Calendrier scolaire et documents requis',
          'Actualités, localisation et questions fréquentes',
          'Accès par WhatsApp ou QR code',
        ],
      },
      fttp: {
        name: 'Maintenance FTTH sur le terrain',
        summary:
          'Système de maintenance sur site pour un prestataire de télécommunications et de réseau de fibre optique.',
        modules: [
          'Distribution du programme aux équipes',
          "Contrôle des fiches d'intervention",
          "Suivi du travail de l'équipe",
          "Historique de la situation des fiches OT",
        ],
      },
      kiraa: { name: 'Kiraa', summary: 'Application de location.' },
      waslak: { name: 'Waslak', summary: 'Application de livraison.' },
      privateSchools: {
        name: 'Scolarité pour les écoles privées',
        summary: 'Application de gestion de la scolarité pour les écoles privées.',
      },
      healthcare: { name: 'Healthcare Mobile App', summary: 'Application mobile dans le domaine de la santé.' },
      shops: { name: 'Gestion de boutiques', summary: 'E-commerce et sites web pour les boutiques.' },
      stock: { name: 'Gestion de stock flexible', summary: 'Application flexible de gestion de stock.' },
      stationery: {
        name: 'Gestion de papeterie et imprimerie',
        summary: "Application de gestion d'une papeterie et d'une imprimerie.",
      },
      saaiqi: { name: 'Saaiqi', summary: 'Application de gestion des chauffeurs.' },
      masar: { name: 'Masar', summary: 'Application pour le commerce et le tourisme.' },
      reclamici: { name: 'ReclamIci', summary: 'Système de gestion des réclamations.' },
    },
  },
  services: {
    eyebrow: 'Services',
    title: 'Ce que nous proposons',
    subtitle: 'Des expertises multiples réunies en une seule solution numérique.',
    items: [
      {
        title: 'Sites et applications web',
        description: 'Sites institutionnels, plateformes et applications web conçus selon vos besoins.',
      },
      { title: 'Applications mobiles', description: 'Applications Android et iOS pour vos équipes et vos usagers.' },
      {
        title: 'Conseil en transformation numérique',
        description: 'Analyse de vos processus et choix des outils adaptés avant tout développement.',
      },
      {
        title: 'Hébergement et déploiement',
        description: 'Mise en ligne, hébergement et exploitation de vos applications dans un environnement sécurisé.',
      },
      {
        title: 'Maintenance et support',
        description: 'Suivi, corrections et évolutions de vos systèmes après la mise en service.',
      },
      {
        title: 'Intelligence artificielle',
        description: 'Développement d’outils d’IA selon vos besoins, comme des assistants intelligents.',
      },
      {
        title: 'Formation',
        description:
          'Vos équipes formées aux systèmes et outils : IA, gestion de projet (MS Project, Notion), analyse de données (Power BI), secrétariat.',
      },
    ],
  },
  process: {
    eyebrow: 'Méthode',
    title: "De l'idée à la mise en service",
    steps: [
      { title: 'Cadrage', description: 'Nous précisons le besoin, les utilisateurs et le périmètre du projet.' },
      {
        title: 'Conception',
        description: "Maquettes et architecture technique, validées avec vous avant le développement.",
      },
      { title: 'Développement', description: "Réalisation par étapes, avec une présentation de l'avancement." },
      { title: 'Tests', description: 'Vérification des fonctionnalités avant la mise en ligne.' },
      {
        title: 'Mise en service et suivi',
        description: 'Déploiement, formation des utilisateurs et poursuite du support.',
      },
    ],
  },
  technologies: {
    eyebrow: 'Technologies',
    title: 'Les outils avec lesquels nous travaillons',
    body: "Nous choisissons les outils selon le besoin de chaque projet, et non l'inverse.",
    categories: {
      frontend: 'Interface',
      backend: 'Serveurs et bases de données',
      mobile: 'Mobile',
      cloud: 'Cloud et déploiement',
      ai: 'Intelligence artificielle',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions fréquentes',
    items: [
      {
        q: 'Combien de temps dure un projet ?',
        a: 'Cela dépend du périmètre. Nous vous proposons un calendrier à l’issue du cadrage.',
      },
      {
        q: 'Comment le prix est-il fixé ?',
        a: 'Après le cadrage : au forfait pour un périmètre défini, ou en régie lorsque le besoin évolue. Le devis détaille ce qui est inclus.',
      },
      {
        q: 'Assurez-vous le suivi après la mise en service ?',
        a: 'Oui. Un contrat de maintenance peut couvrir les corrections, les mises à jour et les évolutions.',
      },
      {
        q: 'Proposez-vous des formations ?',
        a: 'Oui. Nous formons vos équipes aux systèmes que nous livrons, et proposons des formations à MS Project, Notion, Power BI et au secrétariat avec les outils d’IA.',
      },
      {
        q: 'Quelles technologies utilisez-vous ?',
        a: 'La liste figure dans la section Technologies. Nous choisissons celles qui conviennent à chaque projet.',
      },
      {
        q: 'Travaillez-vous avec des institutions publiques ?',
        a: 'Oui. Parmi nos partenaires figurent des établissements d’enseignement et des institutions publiques.',
      },
      {
        q: 'Signez-vous un accord de confidentialité ?',
        a: 'Oui, nous pouvons signer un accord de confidentialité avant de discuter de votre projet.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Parlons de votre projet',
    subtitle: 'Décrivez-nous votre besoin : projet ou formation.',
    addressLabel: 'Adresse',
    emailLabel: 'E-mail',
    phoneLabel: 'Téléphone',
    whatsappLabel: 'WhatsApp',
    pending: 'Nos coordonnées seront publiées prochainement.',
    form: {
      name: 'Nom complet',
      email: 'Adresse e-mail',
      phone: 'Téléphone (facultatif)',
      message: 'Décrivez votre projet',
      submit: 'Envoyer par e-mail',
      hint: "Votre application de messagerie s'ouvrira avec un message prêt à envoyer.",
      opened: "Votre application de messagerie s'est ouverte. Sinon, écrivez-nous directement à",
      subject: 'Message depuis le site Rawafid',
    },
  },
  footer: {
    contactTitle: 'Contactez-nous',
    companyTitle: 'La société',
    servicesTitle: 'Nos services',
    aboutText: "Votre partenaire pour la transformation numérique. Nous concevons des systèmes d'information et des applications, installons l'infrastructure et formons les équipes, pour les administrations publiques et les entreprises privées.",
    services: [
      'Sites et applications web',
      'Applications mobiles',
      'Conseil en transformation numérique',
      'Réseaux et infrastructure',
      'Formation',
    ],
    backToTop: 'Haut de page',
    rights: 'Tous droits réservés',
    mapOpen: 'Ouvrir dans Google Maps',
  },
};

export default fr;
