import capabilities from "@/data/capabilities";

export default function Capabilities() {
  return (
    <section id="capabilities" className="pf-section pf-capabilities">
      <div className="pf-container">
        <div className="pf-section-heading">
          <span className="pf-eyebrow">02 / CAPABILITIES</span>
          <h2>From interface to <span>intelligent systems.</span></h2>
          <p>The technical areas I work across to turn product ideas into usable digital experiences.</p>
        </div>
        <div className="pf-capability-grid">
          {capabilities.map((item) => (
            <article className="pf-glass-panel pf-capability-card" key={item.number}>
              <span className="pf-card-index">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="pf-tech-list">
                {item.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}