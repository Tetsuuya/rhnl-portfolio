import type { ReactNode } from 'react';
import type { Project } from '../data/projects';
import { siteData } from '../data/siteData';
import { firstSentence } from '../utils/firstSentence';

const GRID = 'grid gap-x-8 gap-y-12 grid-cols-[repeat(auto-fill,minmax(min(100%,420px),1fr))]';
const SHOT = 'block w-full aspect-[2.04] rounded-lg border border-bar-1 bg-line/50';

// Home page: three across on computers, with screenshots sized so two rows fit one screen
const FIT_GRID = `${GRID} lg:grid-cols-3 lg:gap-y-7`;
const FIT_SHOT = `${SHOT} lg:aspect-auto lg:h-[clamp(150px,calc((100svh-590px)/2),185px)]`;

// How wide the screenshots show, so browsers can pick the right copy
const SIZES = '(min-width: 62rem) 584px, calc(100vw - 48px)';
const FIT_SIZES = '(min-width: 64rem) 380px, (min-width: 62rem) 460px, calc(100vw - 48px)';

const isGitHub = (url: string) => /^https?:\/\/(www\.)?github\.com\//.test(url);

interface ProjectGridProps {
  projects: Project[];
  loading: boolean;
  placeholders?: number;
  /** Show the whole description, the stats and separate links */
  detailed?: boolean;
  headingLevel?: 'h2' | 'h3';
  /** Extra item after the last project */
  children?: ReactNode;
}

const ProjectGrid = ({ projects, loading, placeholders = 4, detailed = false, headingLevel: Heading = 'h3', children }: ProjectGridProps) => {
  const grid = detailed ? GRID : FIT_GRID;
  const shot = detailed ? SHOT : FIT_SHOT;
  const text = detailed ? '' : 'lg:text-base';

  if (loading) {
    return (
      <div className={grid} role="status" aria-label="Loading projects">
        {Array.from({ length: placeholders }, (_, i) => (
          <div key={i}>
            <div className={shot} />
            <div className="mt-5 h-5 w-1/3 rounded-full bg-line/50" />
            <div className="mt-3 h-4 w-4/5 rounded-full bg-line/50" />
            <div className="mt-3 mb-1 h-4 w-1/2 rounded-full bg-line/50" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <ul className={grid}>
      {projects.map((project) => {
        const codeUrl = project.repo_url || (isGitHub(project.html_url) ? project.html_url : undefined);
        const liveUrl = isGitHub(project.html_url) ? undefined : project.html_url;
        const stats = [
          project.stargazers_count > 0 && `${project.stargazers_count} stars`,
          project.forks_count > 0 && `${project.forks_count} forks`,
        ].filter(Boolean);

        return (
          <li key={project.id} className="group relative">
            {project.image ? (
              <img
                src={siteData?.images[project.image]?.src ?? project.image}
                srcSet={siteData?.images[project.image]?.srcSet}
                sizes={detailed ? SIZES : FIT_SIZES}
                alt=""
                loading="lazy"
                decoding="async"
                className={`${shot} object-cover`}
                style={{ objectPosition: project.image_position || 'center top' }}
                draggable={false}
              />
            ) : (
              <div className={shot} />
            )}
            <Heading className="mt-3.5 text-[22px] leading-snug font-bold">
              {/* The link's ::after covers the whole item, so the screenshot is clickable too */}
              <a
                href={liveUrl ?? project.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold group-hover:text-bar-4 after:absolute after:inset-0"
              >
                {project.name}
              </a>
            </Heading>
            {project.description && (
              <p className={`mt-0.5 max-w-[62ch] whitespace-pre-line ${text}`}>
                {detailed ? project.description : firstSentence(project.description)}
              </p>
            )}
            {project.techStack && project.techStack.length > 0 && (
              <p className={`mt-0.5 text-muted ${text}`}>{project.techStack.join(', ')}</p>
            )}
            {detailed && (
              <p className="mt-1 flex flex-wrap items-center gap-x-7">
                {liveUrl && (
                  <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="link relative py-2">
                    Live site
                  </a>
                )}
                {codeUrl && (
                  <a href={codeUrl} target="_blank" rel="noopener noreferrer" className="link relative py-2">
                    Code
                  </a>
                )}
                {stats.length > 0 && <span className="text-muted">{stats.join(', ')}</span>}
              </p>
            )}
          </li>
        );
      })}
      {children}
    </ul>
  );
};

export default ProjectGrid;
