import { useState, useEffect } from "react";
import "./BackToTop.css";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      className={`back-to-top ${visible ? "show" : ""}`}
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      <svg width="28" height="28" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        {/* Robot head */}
        <line x1="16" y1="4" x2="16" y2="8" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="16" cy="3.5" r="1.5" fill="#22c55e"/>
        <rect x="8" y="8" width="16" height="12" rx="3" fill="#1a1a2e" stroke="#6366f1" strokeWidth="1.5"/>
        <circle cx="13" cy="13.5" r="2" fill="#22c55e"/>
        <circle cx="19" cy="13.5" r="2" fill="#22c55e"/>
        {/* Up arrow */}
        <path d="M12 24 L16 20 L20 24" stroke="#6366f1" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="16" y1="20" x2="16" y2="29" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    </button>
  );
}

export default BackToTop;
