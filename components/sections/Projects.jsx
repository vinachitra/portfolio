import projects from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="pf-section pf-projects">
      <div className="pf-container">
        <div className="pf-section-heading">
          <span className="pf-eyebrow">01 / SELECTED WORK</span>
          <h2>Projects built to <span>solve real problems.</span></h2>
          <p>A closer look at digital products I&apos;ve helped shape, from AI-powered experiences to full-stack platforms.</p>
        </div>

        <div className="pf-project-list">
          {projects.map((project) => (
            <article className="pf-project-card" key={project.title}>
              <div className="pf-project-visual">
                <img src={project.image} alt={`${project.title} application preview`} loading="lazy" />
                <span className="pf-project-index">{project.number} / 03</span>
              </div>
              <div className="pf-project-detail">
                <div className="pf-project-topline">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h3>{project.title}</h3>
                <h4>{project.subtitle}</h4>
                <p className="pf-project-summary">{project.summary}</p>
                <div className="pf-contribution">
                  <span>MY ROLE & CONTRIBUTION</span>
                  <p>{project.role}. {project.contribution}</p>
                </div>
                <div className="pf-tech-list" aria-label={`${project.title} technologies`}>
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}