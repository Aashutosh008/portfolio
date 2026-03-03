import { useEffect, useState } from "react";
import "./EasterEgg.css";

const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

function EasterEgg() {
  const [triggered, setTriggered] = useState(false);
  const [seq, setSeq] = useState([]);

  useEffect(() => {
    const handleKey = (e) => {
      setSeq((prev) => {
        const next = [...prev, e.key].slice(-KONAMI.length);
        if (next.length === KONAMI.length && next.every((k, i) => k === KONAMI[i])) {
          setTriggered(true);
          setTimeout(() => setTriggered(false), 5000);
        }
        return next;
      });
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  if (!triggered) return null;

  return (
    <div className="easter-egg-overlay">
      <div className="easter-egg-content">
        <svg className="ee-robot" width="120" height="120" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
          <line x1="16" y1="2" x2="16" y2="6" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="16" cy="2" r="2" fill="#22c55e">
            <animate attributeName="opacity" values="1;0.3;1" dur="0.5s" repeatCount="indefinite"/>
          </circle>
          <rect x="6" y="6" width="20" height="16" rx="4" fill="#1a1a2e" stroke="#6366f1" strokeWidth="1.5"/>
          <circle cx="12" cy="13" r="3" fill="#22c55e"/>
          <circle cx="20" cy="13" r="3" fill="#22c55e"/>
          <circle cx="11" cy="12" r="1" fill="white"/>
          <circle cx="19" cy="12" r="1" fill="white"/>
          <path d="M10 18 Q16 23 22 18" fill="none" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round"/>
          <rect x="9" y="24" width="14" height="6" rx="2" fill="#1a1a2e" stroke="#6366f1" strokeWidth="1.5"/>
          <text x="16" y="28.5" textAnchor="middle" fill="#a855f7" fontSize="4" fontFamily="monospace">&#9829;</text>
        </svg>
        <p className="ee-title">You found me!</p>
        <p className="ee-text">
          Built with Python brain & JavaScript heart
        </p>
        <div className="ee-confetti">
          {Array.from({ length: 20 }).map((_, i) => (
            <span
              key={i}
              className="confetti-piece"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                backgroundColor: ["#6366f1", "#a855f7", "#22c55e", "#eab308", "#f472b6"][i % 5],
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default EasterEgg;
