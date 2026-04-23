'use client';

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.innerWidth < 1200) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const onEnter = () => setIsVisible(true);
    const onLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseenter', onEnter);
    document.addEventListener('mouseleave', onLeave);

    // Magnetic hover detection
    const detectHover = () => {
      const hoverables = document.querySelectorAll('a, button, [role="button"], input, textarea, select, .hover-magnetic');
      hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => setIsHovering(true));
        el.addEventListener('mouseleave', () => setIsHovering(false));
      });
    };

    detectHover();
    const observer = new MutationObserver(detectHover);
    observer.observe(document.body, { childList: true, subtree: true });

    // Animation loop
    let raf: number;
    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.12;
      pos.current.y += (target.current.y - pos.current.y) * 0.12;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${pos.current.x - 20}px, ${pos.current.y - 20}px)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${target.current.x - 4}px, ${target.current.y - 4}px)`;
      }

      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mouseleave', onLeave);
      observer.disconnect();
    };
  }, [isVisible]);

  if (typeof window !== 'undefined' && window.innerWidth < 1200) return null;

  return (
    <>
      {/* Outer ring */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 z-[10001] pointer-events-none transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        aria-hidden="true"
      >
        <div
          className={`w-10 h-10 rounded-full border-2 transition-all duration-300 ease-out ${
            isHovering
              ? 'border-kraft-400 scale-150 bg-kraft-400/10'
              : 'border-kraft-400/60 scale-100'
          }`}
          style={{
            backdropFilter: isHovering ? 'blur(2px)' : 'none',
          }}
        />
      </div>
      {/* Inner dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 z-[10002] pointer-events-none transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        aria-hidden="true"
      >
        <div
          className={`w-2 h-2 rounded-full transition-all duration-200 ${
            isHovering
              ? 'bg-kraft-400 scale-0'
              : 'bg-kraft-500 scale-100'
          }`}
        />
      </div>
    </>
  );
}
