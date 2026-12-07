import BarList from '../../components/BarList';
import BarsHeading from '../../components/BarsHeading';
import { useExperience } from '../../hooks/useExperience';

const ExperienceSubtab = () => {
  const { experienceItems, loading } = useExperience();

  return (
    <div className="wrap py-10 sm:py-16">
      <BarsHeading word="experience" as="h1" className="mb-5" />
      <p className="mb-10 max-w-[62ch] text-[19px]">
        Where I’ve worked, what I built, and the tools I used to ship it.
      </p>

      {loading ? (
        <p className="text-muted">Loading experience…</p>
      ) : experienceItems.length === 0 ? (
        <p className="text-muted">No work experience entries yet.</p>
      ) : (
        <>
          <ol>
            {experienceItems.map((exp) => (
              <li key={exp.id} className="row py-8">
                <div className="text-muted mb-3 md:mb-0">
                  <p className="text-paper">{exp.duration}</p>
                  {exp.job_type && <p>{exp.job_type}</p>}
                  {exp.location && <p>{exp.location}</p>}
                </div>
                <div className="max-w-[68ch]">
                  <h2 className="text-[22px] leading-[1.3] font-bold">{exp.role}</h2>
                  <p className="text-muted">{exp.company}</p>
                  {exp.description && <p className="mt-3">{exp.description}</p>}
                  {exp.key_achievements && exp.key_achievements.length > 0 && (
                    <BarList items={exp.key_achievements} className="mt-4" />
                  )}
                  {exp.tech_stack && exp.tech_stack.length > 0 && (
                    <p className="mt-4 text-muted">{exp.tech_stack.join(', ')}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="row py-8">
            <h2 className="text-muted">Want me on your team?</h2>
            <div>
              <p>I’m open to full-time roles and freelance work.</p>
              <div className="mt-1 flex flex-wrap gap-x-7">
                <a href="#contacts" className="link py-2">Let’s talk</a>
                <a href="#projects" className="link py-2">See projects</a>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ExperienceSubtab;
