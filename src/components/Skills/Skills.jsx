import resumeData from "../../data/resumeData";
import RadarChart from "./RadarChart";
import "./Skills.css";

const CATEGORY_META = {
  Programming: { icon: "</>", color: "#6366f1", level: 90 },
  "Machine Learning": { icon: "AI", color: "#a855f7", level: 70 },
  "Data & Visualization": { icon: "\u25A0\u25A0", color: "#22c55e", level: 85 },
  "Tools & Frameworks": { icon: "\u2699", color: "#eab308", level: 80 },
  Other: { icon: "+", color: "#06b6d4", level: 75 },
};

function Skills() {
  const categories = Object.entries(resumeData.skills);

  return (
    <section id="skills" className="section skills-section">
      <h2 className="section-header">
        <span className="accent">//</span> Skills & Technologies
      </h2>
      <div className="skills-grid">
        {categories.map(([category, items], index) => {
          const meta = CATEGORY_META[category] || {
            icon: "*",
            color: "#6366f1",
            level: 70,
          };
          return (
            <div
              key={category}
              className="skill-category"
              data-aos="fade-up"
              data-aos-delay={index * 100}
              style={{ "--category-color": meta.color }}
            >
              <div className="skill-category-header">
                <span className="category-icon">{meta.icon}</span>
                <h3 className="skill-category-name">{category}</h3>
              </div>
              <div className="skill-level-bar">
                <div
                  className="skill-level-fill"
                  style={{ width: `${meta.level}%` }}
                />
                <span className="skill-level-text">{meta.level}%</span>
              </div>
              <div className="skill-tags">
                {items.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
        <RadarChart />
      </div>
    </section>
  );
}

export default Skills;
