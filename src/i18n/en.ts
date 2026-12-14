import type { Dictionary } from './ar';

const en: Dictionary = {
  meta: {
    title: 'Rawafid — Digital transformation in Mauritania',
    description:
      'Rawafid Digital Services, Nouakchott, Mauritania: information systems, web and mobile applications and training for institutions and companies.',
  },
  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    previous: 'Previous',
    next: 'Next',
  },
  nav: {
    about: 'About us',
    products: 'Our products',
    services: 'Our services',
    partners: 'Our partners',
    faq: 'FAQ',
    process: 'Process',
    contact: 'Contact us',
  },
  hero: {
    title: 'Your partner for digital transformation',
    lead: 'Tributaries are small streams that meet to form a river. We bring expertise and services together in a single digital solution, from public administrations to private companies.',
    ctaPrimary: 'Discover our products',
    ctaSecondary: 'Contact us',
  },
  journey: {
    label: 'The journey to digital transformation',
    steps: [
      {
        title: 'Traditional world',
        text: 'People first recorded information on stone tablets: manual work that takes time.',
      },
      {
        title: 'Hides and ink',
        text: 'After stone came hides, written with a reed pen and ink: lighter, but slow to copy.',
      },
      {
        title: 'Paper administration',
        text: 'Then files and paperwork pile up, and finding information gets slower.',
      },
      {
        title: 'Modernisation',
        text: 'Then comes modernisation: modern equipment and tools that organise the work.',
      },
      {
        title: 'Connected enterprise',
        text: 'Data comes together in one digital space, and the organisation becomes connected.',
      },
    ],
    message: 'Your journey to digital transformation starts with Rawafid',
    cta: 'Start your digital journey with us',
  },
  partners: {
    eyebrow: 'Partners',
    title: 'Our partners',
    subtitle: 'The institutions and organisations we work with.',
  },
  products: {
    eyebrow: 'Products',
    title: 'Systems and applications we build',
    subtitle: 'Solutions for several sectors: education, transport, health, commerce and services.',
    filterLabel: 'Filter by sector',
    all: 'All',
    modulesLabel: 'Includes',
    showAll: 'View all products',
    showMore: 'Show more',
    details: 'Details',
    example: 'See an example',
    showLess: 'Show less',
    sectors: {
      education: 'Education',
      telecom: 'Telecoms and networks',
      transport: 'Transport and logistics',
      commerce: 'Commerce and management',
      health: 'Health',
      services: 'Services and tourism',
    },
    items: {
      mpgSi: {
        name: 'MPG information system',
        summary: 'Information system for the MPG institution.',
        modules: [
          'Student administration: attendance, grades, enrolment',
          'MPG website',
          'Application selection',
          'Application selection results',
        ],
      },
      assistant: {
        name: 'Smart assistant',
        summary: 'Digital assistant that answers public questions on WhatsApp. Example: information at the EETFP-MPG school.',
        modules: [
          'Admissions, enrolment and programmes',
          'School calendar and required documents',
          'News, location and frequently asked questions',
          'Access by WhatsApp or QR code',
        ],
      },
      fttp: {
        name: 'FTTH field maintenance',
        summary: 'On-site maintenance system for a telecommunications and fibre-optic network service provider.',
        modules: [
          'Distribution of the programme to teams',
          'Checking of intervention sheets',
          'Tracking of team work',
          'History of work order (OT) sheet status',
        ],
      },
      kiraa: { name: 'Kiraa', summary: 'Rental application.' },
      waslak: { name: 'Waslak', summary: 'Delivery application.' },
      privateSchools: {
        name: 'Student administration for private schools',
        summary: 'Application to manage student administration in private schools.',
      },
      healthcare: { name: 'Healthcare Mobile App', summary: 'Mobile application in the health field.' },
      shops: { name: 'Shop management', summary: 'E-commerce and websites for shops.' },
      stock: { name: 'Flexible stock management', summary: 'Flexible application for stock management.' },
      stationery: {
        name: 'Stationery and printing management',
        summary: 'Application to manage a stationery and printing business.',
      },
      saaiqi: { name: 'Saaiqi', summary: 'Driver management application.' },
      masar: { name: 'Masar', summary: 'Application for commerce and tourism.' },
      reclamici: { name: 'ReclamIci', summary: 'Complaint management system.' },
    },
  },
  services: {
    eyebrow: 'Services',
    title: 'What we offer',
    subtitle: 'Multiple areas of expertise brought together in a single digital solution.',
    items: [
      {
        title: 'Websites and web applications',
        description: 'Institutional websites, platforms and web applications designed around your needs.',
      },
      { title: 'Mobile applications', description: 'Android and iOS applications for your teams and your users.' },
      {
        title: 'Digital transformation consulting',
        description: 'Analysis of your processes and selection of suitable tools before any development starts.',
      },
      {
        title: 'Hosting and deployment',
        description: 'Putting your applications online, hosting and running them in a secure environment.',
      },
      {
        title: 'Maintenance and support',
        description: 'Monitoring, fixes and improvements to your systems after go-live.',
      },
      {
        title: 'Artificial intelligence',
        description: 'Development of AI tools around your needs, such as intelligent assistants.',
      },
      {
        title: 'Training',
        description:
          'Your teams trained on systems and tools: AI, project management (MS Project, Notion), data analysis (Power BI), secretarial work.',
      },
    ],
  },
  process: {
    eyebrow: 'Process',
    title: 'From idea to go-live',
    steps: [
      { title: 'Scoping', description: 'We define the need, the users and the scope of the project.' },
      {
        title: 'Design',
        description: 'Mockups and technical architecture, validated with you before development starts.',
      },
      { title: 'Development', description: 'Built in stages, with progress presented to you along the way.' },
      { title: 'Testing', description: 'We check the features before the system goes online.' },
      { title: 'Go-live and follow-up', description: 'Deployment, user training and ongoing support.' },
    ],
  },
  technologies: {
    eyebrow: 'Technologies',
    title: 'The tools we work with',
    body: 'We choose the tools to fit each project, not the other way round.',
    categories: {
      frontend: 'Frontend',
      backend: 'Servers and databases',
      mobile: 'Mobile',
      cloud: 'Cloud and deployment',
      ai: 'Artificial intelligence',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'How long does a project take?',
        a: 'It depends on the scope. We propose a schedule once the scoping phase is complete.',
      },
      {
        q: 'How is the price set?',
        a: 'After scoping: a fixed price for a defined scope, or time and materials when the need evolves. The quote details exactly what is included.',
      },
      {
        q: 'Do you provide support after go-live?',
        a: 'Yes. A maintenance contract can cover fixes, updates and improvements.',
      },
      {
        q: 'Do you offer training?',
        a: 'Yes. We train your teams on the systems we deliver, and offer training in MS Project, Notion, Power BI and secretarial work with AI tools.',
      },
      {
        q: 'Which technologies do you use?',
        a: 'The list is in the Technologies section. We pick the ones that suit each project.',
      },
      {
        q: 'Do you work with public institutions?',
        a: 'Yes. Our partners include educational establishments and public institutions.',
      },
      {
        q: 'Do you sign confidentiality agreements?',
        a: 'Yes, we can sign a confidentiality agreement before discussing your project.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's talk about your project",
    subtitle: 'Tell us what you need: a project or training.',
    addressLabel: 'Address',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    whatsappLabel: 'WhatsApp',
    pending: 'Our contact details will be published soon.',
    form: {
      name: 'Full name',
      email: 'Email address',
      phone: 'Phone (optional)',
      message: 'Describe your project',
      submit: 'Send by email',
      hint: 'Your email application will open with a message ready to send.',
      opened: 'Your email application has opened. If not, write to us directly at',
      subject: 'Message from the Rawafid website',
    },
  },
  footer: {
    contactTitle: 'Get in touch',
    companyTitle: 'Company',
    servicesTitle: 'Our services',
    aboutText: 'Your partner for digital transformation. We design information systems and applications, install infrastructure and train teams, for public administrations and private companies.',
    services: [
      'Websites and web applications',
      'Mobile applications',
      'Digital transformation consulting',
      'Networks and infrastructure',
      'Training',
    ],
    backToTop: 'Back to top',
    rights: 'All rights reserved',
    mapOpen: 'Open in Google Maps',
  },
};

export default en;
