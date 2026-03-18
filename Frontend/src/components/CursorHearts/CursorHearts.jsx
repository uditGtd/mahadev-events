import { useEffect, useRef, useCallback } from 'react';
import './CursorHearts.css';

const CursorHearts = () => {
  const containerRef = useRef(null);
  const throttleRef = useRef(false);

  const createHeart = useCallback((x, y) => {
    if (!containerRef.current) return;

    const heart = document.createElement('div');
    heart.className = 'cursor-heart';

    // Random size variation
    const size = Math.random() * 14 + 10; // 10px to 24px
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;

    // Random drift direction
    const driftX = (Math.random() - 0.5) * 60;
    const driftY = -(Math.random() * 40 + 20); // always float upward
    heart.style.setProperty('--drift-x', `${driftX}px`);
    heart.style.setProperty('--drift-y', `${driftY}px`);

    // Random rotation
    const rotation = (Math.random() - 0.5) * 90;
    heart.style.setProperty('--rotation', `${rotation}deg`);

    // Random opacity
    heart.style.opacity = Math.random() * 0.4 + 0.5;

    containerRef.current.appendChild(heart);

    // Cleanup after animation
    setTimeout(() => {
      if (heart.parentNode) heart.parentNode.removeChild(heart);
    }, 1200);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (throttleRef.current) return;
      throttleRef.current = true;

      createHeart(e.clientX, e.clientY);

      setTimeout(() => {
        throttleRef.current = false;
      }, 80); // throttle: one heart every 80ms
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [createHeart]);

  return <div className="cursor-hearts-container" ref={containerRef}></div>;
};

export default CursorHearts;
