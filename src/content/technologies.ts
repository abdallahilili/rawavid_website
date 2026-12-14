export type TechCategory = 'frontend' | 'backend' | 'mobile' | 'cloud' | 'ai';

export interface Technology {
  name: string;
  /** Nom du fichier dans public/tech/ (sans .svg). Logos issus de devicon (MIT) . */
  logo: string;
}

/** Liste de l'ancien site, complétée à la demande du client (Firebase, Supabase, SonarQube, outils d'IA). À confirmer par lui. */
export const technologies: Record<TechCategory, readonly Technology[]> = {
  frontend: [
    { name: 'React', logo: 'react' },
    { name: 'Next.js', logo: 'nextjs' },
    { name: 'TypeScript', logo: 'typescript' },
    { name: 'Tailwind CSS', logo: 'tailwindcss' },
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
    { name: 'Firebase', logo: 'firebase' },
    { name: 'Supabase', logo: 'supabase' },
  ],
  cloud: [
    { name: 'AWS', logo: 'aws' },
    { name: 'Vercel', logo: 'vercel' },
    { name: 'Docker', logo: 'docker' },
    { name: 'Nginx', logo: 'nginx' },
    { name: 'GitHub Actions', logo: 'github-actions' },
    { name: 'SonarQube', logo: 'sonarqube' },
  ],
  ai: [
    { name: 'Google Colab', logo: 'googlecolab' },
    { name: 'Jupyter', logo: 'jupyter' },
    { name: 'PyTorch', logo: 'pytorch' },
    { name: 'TensorFlow', logo: 'tensorflow' },
    { name: 'Hugging Face', logo: 'huggingface' },
    { name: 'scikit-learn', logo: 'scikitlearn' },
  ],
};

export const techCategories: readonly TechCategory[] = ['frontend', 'backend', 'mobile', 'cloud', 'ai'];
