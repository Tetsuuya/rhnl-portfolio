import { useState } from 'react';
import portrait from '../assets/bars/portrait.svg';
import rhenel from '../assets/bars/rhenel.svg';
import sajol from '../assets/bars/sajol.svg';
import BarsHeading from '../components/BarsHeading';
import TechLogo from '../components/TechLogo';
import BarList from '../components/BarList';
import ProjectGrid from '../components/ProjectGrid';
import { useFeaturedRepos } from '../hooks/useFeaturedRepos';
import { useTechStack } from '../hooks/useTechStack';
import { useExperience } from '../hooks/useExperience';
import { useGitHubContributions } from '../hooks/useGitHubContributions';
import { SITE } from '../config/site';

const categoryLabels: Record<string, string> = {
  Language: 'Languages',
  Framework: 'Frameworks',
  Database: 'Databases',
  'DevOps & Cloud Platforms': 'DevOps and cloud',
  Tool: 'Tools',
  Design: 'Design',
};

const LandingPage = () => {
  const { featuredRepos, loading } = useFeaturedRepos();
  const { techItems, loading: techLoading } = useTechStack();
  const { experienceItems, loading: expLoading } = useExperience();
  const [emailCopied, setEmailCopied] = useState<boolean>(false);
  const github = useGitHubContributions();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      // Clipboard blocked by the browser: the address is right there to select
    }
  };

  return (
    <>
      {/* Hero: on computers, a compact group in the middle of the screen. The bottom padding matches
          the header so it's centered on the whole screen, not just the space under the header. */}
      <div className="screen lg:pb-(--header)">
        <div className="lg:mx-auto lg:w-[min(1200px,calc(100%-48px))]">
          {/* The portrait's shoulders sit on the hairline */}
          <section className="border-b border-line">
            <div className="wrap lg:px-0 flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-14 gap-y-6 sm:gap-y-10">
              <div className="flex-[1_1_340px] max-w-[600px] lg:max-w-[46.67%] pt-4 sm:py-6 lg:pt-0 lg:pb-8">
                <h1 className="leading-none">
                  <img src={rhenel} alt="Rhenel" width={590.5} height={110} className="block w-full h-auto" draggable={false} />{' '}
                  <img src={sajol} alt="Sajol" width={417.5} height={150} className="block w-[70.7%] h-auto mt-[4.5%]" draggable={false} />
                </h1>
                <p className="mt-7 mb-5 lg:mt-5 lg:mb-3 max-w-[30em] text-[19px] sm:text-[21px] lg:text-[19px] xl:text-[21px] leading-[1.45] text-pretty">
                  I’m a software developer. I build websites, apps, and the systems that keep them running.
                </p>
                <div className="flex flex-wrap gap-x-7 gap-y-1">
                  <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="link py-2.5">GitHub</a>
                  <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="link py-2.5">LinkedIn</a>
                  <a href={`mailto:${SITE.email}`} className="link py-2.5">Email</a>
                </div>
              </div>
              <img
                src={portrait}
                alt="Portrait of Rhenel drawn with horizontal bars"
                width={1400}
                height={1200}
                fetchPriority="high"
                className="block flex-[0_1_560px] w-[560px] min-w-[min(100%,300px)] max-w-full h-auto self-end lg:flex-[0_1_46.67%]"
                draggable={false}
              />
            </div>
          </section>

          <section aria-label="Quick facts" className="wrap lg:px-0 flex flex-wrap justify-between gap-x-10 gap-y-1 py-[18px] border-b border-line text-muted">
            {github.total !== null && (
              <span>
                <b className="font-semibold text-paper">{github.total.toLocaleString('en-US')}</b> GitHub contributions
              </span>
            )}
            <span>
              Building since <b className="font-semibold text-paper">2022</b>
            </span>
            <span>
              Open to <b className="font-semibold text-paper">remote full-time work</b>
            </span>
          </section>
        </div>
      </div>

      <section className="lg:border-t border-line">
        <div className="wrap screen pt-14 sm:pt-20 lg:py-8">
          <BarsHeading word="projects" className="mb-8 lg:mb-6" />
          <ProjectGrid projects={featuredRepos.slice(0, 6)} loading={loading}>
            <li>
              <a href="#projects" className="link inline-block py-2 text-[22px]">See all projects</a>
            </li>
          </ProjectGrid>
        </div>
      </section>

      <section className="lg:border-t border-line">
        <div className="wrap screen pt-20 sm:pt-24 lg:py-8">
          <BarsHeading word="experience" />
          {expLoading ? (
            <p className="text-muted">Loading experience…</p>
          ) : experienceItems.length === 0 ? (
            <p className="text-muted">No work experience entries found.</p>
          ) : (
            <>
              {experienceItems.map((exp) => (
                <div key={exp.id} className="row">
                  <p className="text-muted">{exp.duration}</p>
                  <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[300px_minmax(0,1fr)]">
                    <div>
                      <h3 className="text-[22px] leading-[1.3] font-bold">{exp.role}</h3>
                      <p className="text-muted">{exp.company}</p>
                    </div>
                    {exp.key_achievements && exp.key_achievements.length > 0 ? (
                      <BarList items={exp.key_achievements.slice(0, 3)} />
                    ) : (
                      <p>{exp.description}</p>
                    )}
                  </div>
                </div>
              ))}
              <a href="#experience" className="link self-start inline-block py-2">More about my experience</a>
            </>
          )}
        </div>
      </section>

      <section className="lg:border-t border-line">
        <div className="wrap screen py-20 sm:py-24 lg:py-8">
          <BarsHeading word="stack" />
          {techLoading ? (
            <p className="text-muted">Loading tech stack…</p>
          ) : (
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {Object.keys(categoryLabels).map((category) => {
                const items = techItems.filter((t) => t.category === category);
                if (items.length === 0) return null;

                return (
                  <div key={category} className="border-t border-line pt-5">
                    <h3 className="mb-4 text-muted">{categoryLabels[category]}</h3>
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-4 lg:gap-y-5">
                      {items.map((tech) => (
                        <li key={tech.id} className="flex items-center gap-3">
                          <TechLogo name={tech.name} icon={tech.icon} className="w-6 h-6 lg:w-7 lg:h-7 text-bar-4" />
                          {tech.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Closing section in the portrait's blue */}
      <section className="bg-bar-1">
        <div className="wrap screen py-16 sm:py-[72px] lg:py-8 lg:min-h-[min(calc(100svh-var(--header)-165px),875px)]">
          <div className="grid gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center">
            <div>
              <BarsHeading word="talk" className="mb-7" />
              <a href={`mailto:${SITE.email}`} className="link inline-block py-1 text-[19px] sm:text-[21px] lg:text-[24px] wrap-anywhere">
                {SITE.email}
              </a>
              <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3">
                <a href="#contacts" className="bar-button">Send a message</a>
                <button type="button" onClick={handleCopyEmail} className="link py-2.5">
                  <span aria-live="polite">{emailCopied ? 'Copied' : 'Copy email'}</span>
                </button>
              </div>
            </div>
            <dl className="border-b border-bar-3/50">
              {[
                ['Open to', 'Full-time roles and freelance'],
                ['Based in', SITE.location],
                ['Reply time', 'Usually 1–2 days'],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6 py-4 border-t border-bar-3/50">
                  <dt className="text-bar-4">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
};

export default LandingPage;
