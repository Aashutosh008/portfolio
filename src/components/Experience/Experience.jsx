import resumeData from "../../data/resumeData";
import "./Experience.css";

const TECH_HIGHLIGHTS = {
  0: ["Python", "SQL", "Pandas", "OpenPyXL", "SMTP"],
  1: ["Python", "Pandas", "NumPy", "Excel"],
  2: ["Python", "Pandas", "REST APIs", "BeautifulSoup", "SQL"],
};

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <h2 className="section-header">
        <span className="accent">//</span> Experience
      </h2>
      <div className="timeline">
        {resumeData.experience.map((job, index) => (
          <div
            key={index}
            className="timeline-entry"
            data-aos="fade-left"
            data-aos-delay={index * 150}
          >
            <div className="timeline-node">
              <span className={`timeline-dot ${index === 0 ? "active" : ""}`} />
              {index < resumeData.experience.length - 1 && (
                <div className="timeline-line" />
              )}
            </div>
            <div className="timeline-content">
              <div className="timeline-header-row">
                <div>
                  <h3 className="timeline-company">{job.company}</h3>
                  <p className="timeline-role">
                    {job.role} <span className="role-type">| {job.type}</span>
                  </p>
                </div>
                <span className="timeline-period">
                  {job.period}
                  {index === 0 && <span className="present-dot" />}
                </span>
              </div>
              <ul className="timeline-bullets">
                {job.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
              <div className="timeline-tech-tags">
                {(TECH_HIGHLIGHTS[index] || []).map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
