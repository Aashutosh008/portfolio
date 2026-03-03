import { useEffect, useRef } from "react";
import "./RobotTrail.css";

function RobotTrail() {
  const trailRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const animIdRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.15;
      pos.current.y += (target.current.y - pos.current.y) * 0.15;

      if (trailRef.current) {
        trailRef.current.style.left = `${pos.current.x}px`;
        trailRef.current.style.top = `${pos.current.y}px`;
      }

      animIdRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    animIdRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(animIdRef.current);
    };
  }, []);

  return <div ref={trailRef} className="robot-trail" />;
}

export default RobotTrail;
