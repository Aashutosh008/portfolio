import { useRef, useEffect, useState } from "react";
import "./RadarChart.css";

const SKILLS_DATA = [
  { label: "Python", value: 92 },
  { label: "SQL", value: 85 },
  { label: "ML/AI", value: 70 },
  { label: "Visualization", value: 80 },
  { label: "ETL", value: 88 },
  { label: "Web Scraping", value: 82 },
];

function RadarChart() {
  const canvasRef = useRef(null);
  const [animated, setAnimated] = useState(false);
  const progressRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const size = 280;
    canvas.width = size * 2;
    canvas.height = size * 2;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(2, 2);

    const cx = size / 2;
    const cy = size / 2;
    const maxR = size / 2 - 40;
    const levels = 5;
    const count = SKILLS_DATA.length;
    const angleStep = (Math.PI * 2) / count;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setAnimated(true);
          animateChart();
        }
      },
      { threshold: 0.3 }
    );

    if (canvas) observer.observe(canvas);

    function drawFrame(progress) {
      ctx.clearRect(0, 0, size, size);

      // Grid
      for (let l = 1; l <= levels; l++) {
        const r = (maxR / levels) * l;
        ctx.beginPath();
        for (let i = 0; i <= count; i++) {
          const angle = angleStep * i - Math.PI / 2;
          const x = cx + r * Math.cos(angle);
          const y = cy + r * Math.sin(angle);
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = "rgba(39, 39, 42, 0.6)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Axes
      for (let i = 0; i < count; i++) {
        const angle = angleStep * i - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + maxR * Math.cos(angle), cy + maxR * Math.sin(angle));
        ctx.strokeStyle = "rgba(39, 39, 42, 0.4)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Data shape
      ctx.beginPath();
      for (let i = 0; i <= count; i++) {
        const idx = i % count;
        const angle = angleStep * idx - Math.PI / 2;
        const r = (SKILLS_DATA[idx].value / 100) * maxR * progress;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(99, 102, 241, 0.15)";
      ctx.fill();
      ctx.strokeStyle = "#6366f1";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Points
      for (let i = 0; i < count; i++) {
        const angle = angleStep * i - Math.PI / 2;
        const r = (SKILLS_DATA[i].value / 100) * maxR * progress;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);

        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#6366f1";
        ctx.fill();
        ctx.strokeStyle = "#0a0a0f";
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Labels
      ctx.font = "11px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      for (let i = 0; i < count; i++) {
        const angle = angleStep * i - Math.PI / 2;
        const labelR = maxR + 22;
        const x = cx + labelR * Math.cos(angle);
        const y = cy + labelR * Math.sin(angle);
        ctx.fillStyle = "#a1a1aa";
        ctx.fillText(SKILLS_DATA[i].label, x, y + 4);
      }
    }

    function animateChart() {
      const duration = 1500;
      const start = performance.now();

      function frame(now) {
        const elapsed = now - start;
        progressRef.current = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progressRef.current, 3);
        drawFrame(eased);
        if (progressRef.current < 1) requestAnimationFrame(frame);
      }

      requestAnimationFrame(frame);
    }

    // Draw initial empty state
    drawFrame(0);

    return () => observer.disconnect();
  }, [animated]);

  return (
    <div className="radar-chart-wrapper" data-aos="fade-up" data-aos-delay="200">
      <h3 className="radar-title">Core Competency</h3>
      <canvas ref={canvasRef} className="radar-canvas" />
    </div>
  );
}

export default RadarChart;
