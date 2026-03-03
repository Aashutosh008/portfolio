import resumeData from "../../data/resumeData";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <h2 className="section-header">
        <span className="accent">//</span> Get In Touch
      </h2>

      <div className="contact-cta" data-aos="fade-up">
        <div className="code-snippet">
          <span className="code-kw">const</span>{" "}
          <span className="code-var">contact</span> ={" "}
          <span className="code-fn">await</span>{" "}
          <span className="code-var">reachOut</span>(
          <span className="code-str">"Aashutosh"</span>);
        </div>
        <p className="contact-intro">
          I'm always open to discussing data, automation, or Python development
          opportunities. Let's connect!
        </p>
      </div>

      <div className="contact-cards" data-aos="fade-up" data-aos-delay="100">
        <a href={`mailto:${resumeData.email}`} className="contact-card">
          <div className="contact-card-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </div>
          <span className="contact-label">Email</span>
          <span className="contact-value">{resumeData.email}</span>
          <span className="contact-arrow">&rarr;</span>
        </a>
        <a href={resumeData.linkedin} target="_blank" rel="noopener noreferrer" className="contact-card">
          <div className="contact-card-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </div>
          <span className="contact-label">LinkedIn</span>
          <span className="contact-value">aashutosh-rai85</span>
          <span className="contact-arrow">&rarr;</span>
        </a>
        <a href={`tel:${resumeData.phone}`} className="contact-card">
          <div className="contact-card-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </div>
          <span className="contact-label">Phone</span>
          <span className="contact-value">{resumeData.phone}</span>
          <span className="contact-arrow">&rarr;</span>
        </a>
      </div>
    </section>
  );
}

export default Contact;
