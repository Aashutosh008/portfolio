import { useState, useEffect } from "react";
import "./Loader.css";

function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setHiding(true), 300);
          setTimeout(() => onComplete(), 800);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`loader-screen ${hiding ? "hide" : ""}`}>
      <div className="loader-content">
        {/* Robot */}
        <svg className="loader-robot" width="80" height="80" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          <line x1="16" y1="2" x2="16" y2="6" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="16" cy="2" r="2" fill="#22c55e">
            <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>
          </circle>
          <rect x="6" y="6" width="20" height="16" rx="4" fill="#1a1a2e" stroke="#6366f1" strokeWidth="1.5"/>
          <circle cx="12" cy="13" r="2.5" fill="#22c55e">
            <animate attributeName="r" values="2.5;2;2.5" dur="1.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="20" cy="13" r="2.5" fill="#22c55e">
            <animate attributeName="r" values="2.5;2;2.5" dur="1.5s" repeatCount="indefinite" begin="0.2s"/>
          </circle>
          <rect x="10" y="17" width="12" height="2" rx="1" fill="#6366f1"/>
          <rect x="9" y="24" width="14" height="6" rx="2" fill="#1a1a2e" stroke="#6366f1" strokeWidth="1.5"/>
          <circle cx="16" cy="27" r="1.5" fill="#a855f7">
            <animate attributeName="fill" values="#a855f7;#6366f1;#22c55e;#a855f7" dur="2s" repeatCount="indefinite"/>
          </circle>
        </svg>

        <div className="loader-text">
          <span className="loader-prompt">$</span> initializing portfolio<span className="loader-blink">_</span>
        </div>

        <div className="loader-bar">
          <div className="loader-bar-fill" style={{ width: `${Math.min(progress, 100)}%` }} />
        </div>
        <div className="loader-percent">{Math.min(Math.floor(progress), 100)}%</div>
      </div>
    </div>
  );
}

export default Loader;
