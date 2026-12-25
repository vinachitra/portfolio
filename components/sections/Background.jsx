import { education, experience, leadership, recognition } from "@/data/background";

export default function Background() {
  return (
    <section id="background" className="pf-section pf-background">
      <div className="pf-container">
        <div className="pf-section-heading">
          <span className="pf-eyebrow">03 / BACKGROUND</span>
          <h2>A foundation shaped by <span>science and execution.</span></h2>
          <p>My academic and professional journey informs how I approach technology, collaboration, and problem-solving.</p>
        </div>

        <div className="pf-background-grid">
          <div className="pf-glass-panel pf-timeline-panel">
            <div className="pf-panel-heading">
              <span className="pf-eyebrow">EXPERIENCE</span>
              <h3>Professional journey</h3>
            </div>
            <div className="pf-timeline">
              {experience.map((item) => (
                <article className="pf-timeline-item" key={`${item.position}-${item.period}`}>
                  <span className="pf-timeline-period">{item.period}</span>
                  <h4>{item.position}</h4>
                  <span className="pf-item-organization">{item.organization}</span>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="pf-background-side">
            <div className="pf-glass-panel pf-education-panel">
              <span className="pf-eyebrow">ACADEMIC FOUNDATION</span>
              {education.map((item) => (
                <div className="pf-education-item" key={item.field}>
                  <span>{item.degree} · {item.period}</span>
                  <h4>{item.field}</h4>
                  <p>{item.institution}</p>
                </div>
              ))}
            </div>

            <div className="pf-glass-panel pf-leadership-panel">
              <span className="pf-eyebrow">PROJECT LEADERSHIP</span>
              {leadership.map((item) => (
                <article className="pf-leadership-item" key={item.title}>
                  <div className="pf-item-topline"><h4>{item.title}</h4><span>{item.year}</span></div>
                  <p className="pf-item-organization">{item.program}</p>
                  <p>{item.contribution}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="pf-recognition">
          <div className="pf-recognition-heading">
            <span className="pf-eyebrow">SELECTED RECOGNITION & LEARNING</span>
            <p>Selected programs that support my ongoing development across software, AI, and data.</p>
          </div>
          <div className="pf-recognition-grid">
            {recognition.map((item) => (
              <article className="pf-recognition-item" key={item.title}>
                <span>{item.year}</span>
                <h4>{item.title}</h4>
                <p>{item.provider}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}