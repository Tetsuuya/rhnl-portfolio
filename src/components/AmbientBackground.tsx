import React, { useEffect, useRef } from 'react';

export const AmbientBackground: React.FC = () => {
  const cursorOrbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip mouse-tracking light completely on touch / mobile devices
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    let animationFrameId: number;
    const handleMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => {
        if (cursorOrbRef.current) {
          cursorOrbRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
          cursorOrbRef.current.style.opacity = '1';
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#07080c]"
      style={{
        backgroundImage: [
          'radial-gradient(600px circle at 85% 8%, rgba(6, 182, 212, 0.08), transparent 70%)',
          'radial-gradient(520px circle at 8% 28%, rgba(147, 51, 234, 0.06), transparent 70%)',
          'radial-gradient(560px circle at 70% 68%, rgba(59, 130, 246, 0.05), transparent 70%)',
          'radial-gradient(560px circle at 28% 92%, rgba(124, 58, 237, 0.05), transparent 70%)',
          'radial-gradient(ellipse at center, transparent 35%, #07080c 85%)',
          'radial-gradient(rgba(255, 255, 255, 0.13) 1px, transparent 1px)',
        ].join(', '),
        backgroundSize: '100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 22px 22px',
      }}
    >
      {/* Subtle Interactive Cursor Light on desktop only (zero filter:blur texture overhead) */}
      <div
        ref={cursorOrbRef}
        className="hidden md:block fixed top-0 left-0 w-[400px] h-[400px] -ml-[200px] -mt-[200px] rounded-full opacity-0 pointer-events-none transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(34, 211, 238, 0.045) 0%, rgba(59, 130, 246, 0.02) 40%, transparent 70%)',
        }}
      />
    </div>
  );
};

export default AmbientBackground;
