import resumeData from "../../data/resumeData";
import AnimatedCounter from "./AnimatedCounter";
import "./About.css";

function About() {
  return (
    <section id="about" className="section about-section">
      <h2 className="section-header">
        <span className="accent">//</span> About Me
      </h2>

      {/* Stats bar */}
      <div className="stats-bar" data-aos="fade-up">
        <div className="stat-item">
          <AnimatedCounter end={2} suffix="+" />
          <span className="stat-label">Years Experience</span>
        </div>
        <div className="stat-item">
          <AnimatedCounter end={50} suffix="+" />
          <span className="stat-label">Clients Served</span>
        </div>
        <div className="stat-item">
          <AnimatedCounter end={80} suffix="%" />
          <span className="stat-label">Time Saved</span>
        </div>
        <div className="stat-item">
          <AnimatedCounter end={100} suffix="K+" />
          <span className="stat-label">Records Processed</span>
        </div>
      </div>

      <div className="about-grid">
        <div className="about-summary" data-aos="fade-right">
          <div className="code-block">
            <div className="code-header">
              <span className="code-dot red" />
              <span className="code-dot yellow" />
              <span className="code-dot green" />
              <span className="code-filename">about_me.py</span>
            </div>
            <div className="code-body">
              <p className="code-comment"># Professional Summary</p>
              <p>{resumeData.summary}</p>
            </div>
          </div>
        </div>
        <div className="about-card" data-aos="fade-left" data-aos-delay="100">
          <div className="about-card-item">
            <span className="about-card-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <div>
              <span className="about-card-label">Location</span>
              <span className="about-card-value">{resumeData.location}</span>
            </div>
          </div>
          <div className="about-card-item">
            <span className="about-card-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
            </span>
            <div>
              <span className="about-card-label">Experience</span>
              <span className="about-card-value">2+ Years</span>
            </div>
          </div>
          <div className="about-card-item">
            <span className="about-card-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 6 3 6 3s3 0 6-3v-5" />
              </svg>
            </span>
            <div>
              <span className="about-card-label">Education</span>
              <span className="about-card-value">{resumeData.education.degree}</span>
              <span className="about-card-sub">{resumeData.education.university}</span>
            </div>
          </div>
          <div className="about-card-item">
            <span className="about-card-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="7" />
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
              </svg>
            </span>
            <div>
              <span className="about-card-label">Certifications</span>
              <div className="cert-badges">
                {resumeData.certifications.map((cert, i) => (
                  <span key={i} className="cert-badge">{cert.name}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
