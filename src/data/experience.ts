export interface Experience {
  id: number;
  company: string;
  role: string;
  duration: string;
  description: string;
  location?: string | null;
  job_type?: string | null;
  key_achievements?: string[] | null;
  tech_stack?: string[] | null;
}

// Shown when the database can't be reached. Keep it matching the entries in admin.
export const fallbackExperienceData: Experience[] = [
  {
    id: 3,
    company: 'I-Advantage',
    role: 'Backend Developer (Node.js/Next.js)',
    duration: 'Jul 2026 - Nov 2026',
    location: 'Remote',
    job_type: 'Freelance',
    description: 'Built AI powered SaaS tools for document generation, video dubbing, screen recording, and video compression. Developed REST APIs and Next.js interfaces, integrated AI services and Cloudflare R2, and deployed Dockerized services through CI/CD.',
    key_achievements: [
      'Built 6+ backend microservices from scratch, all Dockerized and deployed with CI/CD',
      'Developed AI document generation API (DOCX, PPTX, XLSX) with 3 modes: scratch, fill, and reference',
      'Implemented video dubbing pipeline with Replicate AI voice cloning, DeepL translation, and FFmpeg merging',
      'Built web screen recording service with automated TTS narration using Puppeteer and Edge TTS',
      'Created video compression service with configurable quality settings and Cloudflare R2 storage',
      'Developed PDF rendering service using Puppeteer for pixel-perfect report generation',
      'Built 2 Next.js frontend apps with TipTap rich text editing, Firebase auth, and AI-assisted workflows',
      'Integrated multiple AI providers: Google Gemini, Groq, Replicate, and HuggingFace Stable Diffusion'
    ],
    tech_stack: ['Node.js', 'Express.js', 'Next.js', 'Python', 'FastAPI', 'Google Gemini AI', 'Groq', 'Replicate AI', 'DeepL', 'FFmpeg', 'Puppeteer', 'Firebase', 'AWS S3', 'Cloudflare R2', 'Docker', 'GitHub Actions', 'TipTap', 'Radix UI', 'TypeScript']
  },
  {
    id: 2,
    company: 'CEREBROX INFORMATION TECHNOLOGY SOLUTIONS',
    role: 'Software Developer Intern',
    duration: 'Jun 2026 - Aug 2026',
    location: 'Cagayan de Oro, Philippines',
    job_type: 'Internship',
    description: 'Contributed to the development and maintenance of a production-grade School Management System by implementing backend features, optimizing database performance, fixing production issues, and enhancing user workflows using PHP (CodeIgniter), MySQL, JavaScript, AJAX, HTML, and CSS.',
    key_achievements: [
      'Implemented asynchronous Excel report generation with real-time progress tracking to prevent server timeouts.',
      'Migrated the grading system from four quarters to a three-term structure across backend logic and reporting.',
      'Optimized SQL queries, server-side pagination, and AJAX search to improve application performance.',
      'Resolved backend/frontend issues, improved data integrity, and refactored existing code for maintainability.',
      'Developed new features and collaborated with senior developers to test and deploy updates to production.'
    ],
    tech_stack: ['PHP', 'CodeIgniter', 'MySQL', 'JavaScript', 'jQuery', 'AJAX', 'HTML5', 'CSS3', 'Git', 'PHPExcel', 'Spout']
  },
  {
    id: 1,
    company: 'Freelance & Independent Projects',
    role: 'Full-Stack Developer',
    duration: 'Jan 2024 - Nov 2026',
    description: 'Developed modern, responsive web applications and booking systems using React.js, Next.js, and Supabase. Designed database schemas, implemented secure API endpoints, and set up Row Level Security (RLS) policies for portfolio projects.'
  }
];
