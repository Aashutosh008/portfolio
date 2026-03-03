import resumeData from "../../data/resumeData";
import ParticleCanvas from "./ParticleCanvas";
import TypingEffect from "./TypingEffect";
import "./Hero.css";

const ROLES = [
  "Data Analyst",
  "Python Developer",
  "ML Enthusiast",
  "Automation Builder",
  "ETL Engineer",
];

function Hero() {
  return (
    <section id="hero" className="hero-section">
      <ParticleCanvas />
      <div className="hero-bg" />
      <div className="hero-content">
        <div className="terminal-line" data-aos="fade-up">
          <span className="terminal-prompt">$</span>
          <span className="terminal-cmd">python</span>
          <span className="terminal-file">portfolio.py</span>
        </div>
        <p className="hero-greeting" data-aos="fade-up" data-aos-delay="100">
          Hi, I'm
        </p>
        <h1 className="hero-name" data-aos="fade-up" data-aos-delay="150">
          <span className="gradient-text">{resumeData.name}</span>
        </h1>
        <div className="hero-title" data-aos="fade-up" data-aos-delay="200">
          <TypingEffect texts={ROLES} speed={100} deleteSpeed={50} pause={2000} />
        </div>
        <p className="hero-location" data-aos="fade-up" data-aos-delay="250">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {resumeData.location}
        </p>

        <div className="hero-tags" data-aos="fade-up" data-aos-delay="300">
          <span className="hero-tag">
            <span className="tag-icon">{'{ }'}</span> Python
          </span>
          <span className="hero-tag">
            <span className="tag-icon">&#x2699;</span> SQL
          </span>
          <span className="hero-tag">
            <span className="tag-icon">&#x25B2;</span> ML
          </span>
          <span className="hero-tag">
            <span className="tag-icon">&#x2261;</span> Data
          </span>
        </div>

        <div className="hero-ctas" data-aos="fade-up" data-aos-delay="350">
          <a href="#experience" className="btn btn-outline">
            <span className="btn-icon">&lt;/&gt;</span> View My Work
          </a>
          <a href="#contact" className="btn btn-primary">
            Get In Touch
          </a>
          <a href="/Aashutosh_Rai_Resume.pdf" download className="btn btn-download">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CV
          </a>
        </div>
        <div className="hero-socials" data-aos="fade-up" data-aos-delay="400">
          <a
            href={resumeData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a href={`mailto:${resumeData.email}`} aria-label="Email">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </a>
          <a href={`tel:${resumeData.phone}`} aria-label="Phone">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Floating code symbols */}
      <div className="floating-symbols">
        <span className="float-symbol" style={{ top: '15%', left: '8%', animationDelay: '0s' }}>def</span>
        <span className="float-symbol" style={{ top: '25%', right: '10%', animationDelay: '2s' }}>pd.DataFrame()</span>
        <span className="float-symbol" style={{ top: '60%', left: '5%', animationDelay: '4s' }}>import numpy</span>
        <span className="float-symbol" style={{ top: '70%', right: '8%', animationDelay: '1s' }}>SELECT *</span>
        <span className="float-symbol" style={{ top: '40%', left: '3%', animationDelay: '3s' }}>model.fit()</span>
        <span className="float-symbol" style={{ top: '80%', right: '15%', animationDelay: '5s' }}>{'{ }'}</span>
        <span className="float-symbol" style={{ top: '10%', right: '25%', animationDelay: '1.5s' }}>sklearn</span>
        <span className="float-symbol" style={{ top: '50%', right: '3%', animationDelay: '3.5s' }}>lambda x:</span>
      </div>
    </section>
  );
}

export default Hero;
