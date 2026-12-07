import sprite from '../assets/tech-logos.svg';
import { sanitizeSvg } from '../utils/sanitizeSvg';

// One-color logos from Simple Icons (CC0), by the technology's name in the database.
// Anything not listed here uses the icon saved in admin.
const LOGO_IDS: Record<string, string> = {
  javascript: 'javascript',
  typescript: 'typescript',
  python: 'python',
  'c++': 'cplusplus',
  'c#': 'csharp',
  java: 'openjdk',
  php: 'php',
  html: 'html5',
  css: 'css3',
  react: 'react',
  'react.js': 'react',
  'next.js': 'nextdotjs',
  'tailwind css': 'tailwindcss',
  trpc: 'trpc',
  laravel: 'laravel',
  codeigniter: 'codeigniter',
  django: 'django',
  fastapi: 'fastapi',
  flask: 'flask',
  mysql: 'mysql',
  postgresql: 'postgresql',
  supabase: 'supabase',
  'payload cms': 'payloadcms',
  firebase: 'firebase',
  docker: 'docker',
  aws: 'amazonaws',
  cloudflare: 'cloudflare',
  'microsoft azure': 'microsoftazure',
  azure: 'microsoftazure',
  vercel: 'vercel',
  git: 'git',
  github: 'github',
  notion: 'notion',
  huggingface: 'huggingface',
  'hugging face': 'huggingface',
  figma: 'figma',
  'adobe illustrator': 'adobeillustrator',
  'adobe photoshop': 'adobephotoshop',
  canva: 'canva',
};

const TechLogo = ({ name, icon, className = '' }: { name: string; icon: string; className?: string }) => {
  const id = LOGO_IDS[name.trim().toLowerCase()];

  return (
    <span className={`shrink-0 flex items-center justify-center ${className}`} aria-hidden>
      {id ? (
        <svg className="w-full h-full" fill="currentColor">
          <use href={`${sprite}#${id}`} />
        </svg>
      ) : icon.trim().toLowerCase().startsWith('<svg') ? (
        // Filled in by the browser: cleaning the SVG needs a DOM, which the prerender doesn't have
        <span
          className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
          ref={(el) => {
            if (el) el.innerHTML = sanitizeSvg(icon);
          }}
        />
      ) : (
        icon && <img src={icon} alt="" className="w-full h-full object-contain" />
      )}
    </span>
  );
};

export default TechLogo;
