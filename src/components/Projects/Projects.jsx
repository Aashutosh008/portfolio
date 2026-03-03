import "./Projects.css";

const PROJECTS = [
  {
    title: "Restaurant Reconciliation Engine",
    description:
      "Built a full SaaS reconciliation product that automates settlement verification for 50+ restaurants across Swiggy & Zomato.",
    tech: ["Python", "Pandas", "REST APIs", "BeautifulSoup"],
    highlight: "Reduced 3-4 hours → 10 minutes",
    icon: "{}",
    color: "#6366f1",
  },
  {
    title: "Automated Data Pipeline",
    description:
      "End-to-end pipeline that collects, cleans, and analyzes market performance data across multiple brands with daily automated reports.",
    tech: ["Python", "SQL", "OpenPyXL", "SMTP"],
    highlight: "80% time reduction, 100% accuracy",
    icon: ">>",
    color: "#22c55e",
  },
  {
    title: "Market Research Automation",
    description:
      "Python scripts to automate data extraction from surveys and market databases, with statistical analysis and trend identification.",
    tech: ["Python", "Pandas", "NumPy", "Excel"],
    highlight: "60% less manual data entry",
    icon: "AI",
    color: "#a855f7",
  },
];

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <h2 className="section-header">
        <span className="accent">//</span> Key Projects
      </h2>
      <div className="projects-grid">
        {PROJECTS.map((project, index) => (
          <div
            key={index}
            className="project-card"
            data-aos="fade-up"
            data-aos-delay={index * 150}
            style={{ "--project-color": project.color }}
          >
            <div className="project-card-top">
              <span className="project-icon">{project.icon}</span>
              <span className="project-highlight">{project.highlight}</span>
            </div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            <div className="project-tech">
              {project.tech.map((t) => (
                <span key={t} className="project-tech-tag">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
