export type TechCategory = 'frontend' | 'backend' | 'mobile' | 'cloud';

export interface Technology {
  name: string;
  /** Nom du fichier dans public/tech/ (sans .svg). Logos issus de devicon (MIT) ; ios.svg de simple-icons (CC0). */
  logo: string;
}

/** Reprise de l'ancien site (liste non modifiée). À confirmer par le client. */
export const technologies: Record<TechCategory, readonly Technology[]> = {
  frontend: [
    { name: 'React', logo: 'react' },
    { name: 'Next.js', logo: 'nextjs' },
    { name: 'TypeScript', logo: 'typescript' },
    { name: 'Tailwind CSS', logo: 'tailwindcss' },
    { name: 'Vue.js', logo: 'vuejs' },
    { name: 'Vite', logo: 'vite' },
  ],
  backend: [
    { name: 'Node.js', logo: 'nodejs' },
    { name: 'Python', logo: 'python' },
    { name: 'Django', logo: 'django' },
    { name: 'FastAPI', logo: 'fastapi' },
    { name: 'PostgreSQL', logo: 'postgresql' },
    { name: 'MongoDB', logo: 'mongodb' },
  ],
  mobile: [
    { name: 'React Native', logo: 'react-native' },
    { name: 'Flutter', logo: 'flutter' },
    { name: 'Expo', logo: 'expo' },
    { name: 'iOS', logo: 'ios' },
    { name: 'Android', logo: 'android' },
  ],
  cloud: [
    { name: 'AWS', logo: 'aws' },
    { name: 'Vercel', logo: 'vercel' },
    { name: 'Docker', logo: 'docker' },
    { name: 'Nginx', logo: 'nginx' },
    { name: 'Redis', logo: 'redis' },
    { name: 'GitHub Actions', logo: 'github-actions' },
  ],
};

export const techCategories: readonly TechCategory[] = ['frontend', 'backend', 'mobile', 'cloud'];
