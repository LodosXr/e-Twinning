'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const particlesRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    // Load particles.js
    const loadParticles = async () => {
      if (typeof window !== 'undefined' && (window as any).particlesJS) {
        (window as any).particlesJS('particles-js', {
          particles: {
            number: {
              value: window.innerWidth < 768 ? 55 : 100,
              density: {
                enable: true,
                value_area: 800
              }
            },
            color: {
              value: '#22D3EE'
            },
            shape: {
              type: 'circle'
            },
            opacity: {
              value: 0.5,
              random: false
            },
            size: {
              value: 3,
              random: true
            },
            line_linked: {
              enable: true,
              distance: 150,
              color: '#0EA5E9',
              opacity: 0.4,
              width: 1
            },
            move: {
              enable: true,
              speed: 1.2,
              direction: 'none',
              random: false,
              straight: false,
              out_mode: 'out',
              bounce: false
            }
          },
          interactivity: {
            detect_on: 'canvas',
            events: {
              onhover: {
                enable: true,
                mode: 'grab'
              },
              onclick: {
                enable: true,
                mode: 'push'
              },
              resize: true
            },
            modes: {
              grab: {
                distance: 140,
                line_linked: {
                  opacity: 1
                }
              }
            }
          },
          retina_detect: true
        });
      }
    };

    // Load particles.js from CDN
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js';
    script.async = true;
    script.onload = loadParticles;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const newRipple = {
      id: Date.now(),
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
    setRipples(prev => [...prev, newRipple]);
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== newRipple.id));
    }, 1000);
  };

  const titleWords = locale === 'tr'
    ? ['Sihrin', 'Ardındaki', 'Matematik']
    : ['Math', 'Behind', 'the', 'Magic'];

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0B1020] to-[#071526] overflow-hidden">
      {/* Particles Container */}
      <div
        ref={particlesRef}
        id="particles-js"
        className="absolute inset-0"
      />

      {/* Dark Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0B1020]/80 pointer-events-none" />

      {/* SVG Grid Overlay */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="hero-grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>

      {/* Mouse Gradient Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(34, 211, 238, 0.1), transparent 40%)`
        }}
      />

      {/* Click Ripples */}
      {ripples.map(ripple => (
        <motion.div
          key={ripple.id}
          initial={{ scale: 0, opacity: 0.5 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute rounded-full border border-[#22D3EE]/30 pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: '100px',
            height: '100px',
            transform: 'translate(-50%, -50%)'
          }}
        />
      ))}

      {/* Content */}
      <div
        className="relative z-10 max-w-[1280px] mx-auto px-4 text-center"
        onMouseMove={handleMouseMove}
        onClick={handleClick}
      >
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[#22D3EE] font-jetbrains text-sm tracking-widest uppercase mb-6"
        >
          {t('eyebrow')}
        </motion.p>

        {/* Title */}
        <h1 className="font-fraunces text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight">
          {titleWords.map((word, index) => (
            <span
              key={index}
              className="inline-block word-appear"
              style={{ animationDelay: `${0.4 + index * 0.15}s` }}
            >
              {word}
              {index < titleWords.length - 1 && ' '}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          {t('subtitle')}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/haftalar"
            className="group flex items-center gap-2 bg-[#E8A33D] text-[#0B1020] px-8 py-4 rounded-full font-medium transition-all hover:bg-[#E8A33D]/90 hover:scale-105"
          >
            {t('cta_primary')}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/sergi"
            className="px-8 py-4 rounded-full font-medium border-2 border-white/30 text-white transition-all hover:bg-white/10 hover:border-white/50"
          >
            {t('cta_secondary')}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
