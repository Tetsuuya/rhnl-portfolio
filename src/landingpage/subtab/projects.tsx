import BarsHeading from '../../components/BarsHeading';
import ProjectGrid from '../../components/ProjectGrid';
import { useGitHubRepos } from '../../hooks/useGitHubRepos';

const Projects = () => {
  const { repos, loading, error } = useGitHubRepos();

  return (
    <div className="wrap py-10 sm:py-16">
      <BarsHeading word="projects" as="h1" className="mb-10" />
      {error ? (
        <p role="alert">{error}</p>
      ) : !loading && repos.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        <ProjectGrid projects={repos} loading={loading} placeholders={6} detailed headingLevel="h2" />
      )}
    </div>
  );
};

export default Projects;
