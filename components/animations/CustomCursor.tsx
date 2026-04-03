'use client';
import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [showView, setShowView] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let animFrame: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;
      animFrame = requestAnimationFrame(animate);
    };

    const onMouseEnterInteractive = (e: Event) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setIsHovering(true);
      }
      if (target.classList.contains('product-image') || target.closest('.product-image')) {
        setShowView(true);
        setIsHovering(true);
      }
    };

    const onMouseLeaveInteractive = () => {
      setIsHovering(false);
      setShowView(false);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseEnterInteractive);
    document.addEventListener('mouseout', onMouseLeaveInteractive);
    animFrame = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseEnterInteractive);
      document.removeEventListener('mouseout', onMouseLeaveInteractive);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-amber pointer-events-none z-[10000] mix-blend-difference"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none z-[10000] flex items-center justify-center rounded-full border border-amber transition-all duration-200 ${
          isHovering ? 'w-10 h-10 bg-amber/10' : 'w-10 h-10'
        }`}
        style={{ willChange: 'transform' }}
      >
        {showView && (
          <span className="text-[8px] text-amber font-sans uppercase tracking-widest">View</span>
        )}
      </div>
    </>
  );
}
