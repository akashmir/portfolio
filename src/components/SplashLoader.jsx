import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { CSSPlugin } from 'gsap/CSSPlugin';

// Register CSSPlugin
gsap.registerPlugin(CSSPlugin);

const SplashLoader = ({ onAnimationComplete }) => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    const textElement = textRef.current;

    if (!container || !textElement) return;

    // Get all letter spans
    const letters = textElement.querySelectorAll('.letter');

    // Set initial state for letters
    gsap.set(letters, {
      opacity: 0,
      y: 50,
      rotateX: -90,
    });

    // Create main timeline
    const tl = gsap.timeline({
      onComplete: () => {
        // Fade out animation
        gsap.to(container, {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.inOut',
          onComplete: () => {
            setIsMounted(false);
            if (onAnimationComplete) onAnimationComplete();
          }
        });
      },
    });

    // Letter animation - draw effect
    tl.to(letters, {
      opacity: 1,
      y: 0,
      rotateX: 0,
      duration: 0.6,
      ease: 'back.out(1.7)',
      stagger: {
        each: 0.15,
        ease: 'power1.inOut'
      },
    })
      // Add stroke animation
      .to(letters, {
        textShadow: '0 0 20px rgba(184, 242, 230, 0.8), 0 0 40px rgba(184, 242, 230, 0.4)',
        duration: 0.4,
        ease: 'power2.out',
      }, '-=0.3')
      // Hold for a moment
      .to({}, { duration: 0.8 });

    return () => {
      tl.kill();
    };
  }, [onAnimationComplete]);

  if (!isMounted) return null;

  const name = "AKASH";

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1c1c1c',
        zIndex: 100000,
        opacity: 1,
      }}
    >
      {/* Animated background gradient */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(184, 242, 230, 0.1) 0%, transparent 70%)',
          animation: 'pulse 3s ease-in-out infinite',
          pointerEvents: 'none',
        }}
      />

      <div
        ref={textRef}
        style={{
          display: 'flex',
          gap: '8px',
          perspective: '1000px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {name.split('').map((letter, index) => (
          <span
            key={index}
            className="letter"
            style={{
              fontSize: '80px',
              fontWeight: 'bold',
              fontFamily: "'Inter', 'Segoe UI', sans-serif",
              color: '#b8f2e6',
              display: 'inline-block',
              transformStyle: 'preserve-3d',
              letterSpacing: '4px',
            }}
          >
            {letter}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.5;
            transform: translate(-50%, -50%) scale(1.1);
          }
        }
      `}</style>
    </div>
  );
};

export default SplashLoader;