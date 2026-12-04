'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function SiteHeader() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isHomePage, setIsHomePage] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    setIsHomePage(pathname === `/${locale}` || pathname === '/');
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname, locale]);

  const navLinks = [
    { key: 'home', href: '/' },
    { key: 'weeks', href: '/haftalar' },
    { key: 'games', href: '/oyunlar' },
    { key: 'gallery', href: '/sergi' },
    { key: 'about', href: '/hakkinda' },
    { key: 'contact', href: '/iletisim' },
  ];

  const toggleLocale = () => {
    const newLocale = locale === 'tr' ? 'en' : 'tr';
    const currentPath = pathname.replace(`/${locale}`, '');
    window.location.href = `/${newLocale}${currentPath}`;
  };

  const titleWords = locale === 'tr' 
    ? ['Sihrin', 'Ardındaki', 'Matematik']
    : ['Math', 'Behind', 'the', 'Magic'];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || !isHomePage
            ? 'h-[68px] bg-[#0B1020]/95 backdrop-blur-md shadow-lg'
            : 'h-[88px] bg-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 h-full flex items-center justify-between">
          {/* Left: Logos */}
                   {/* Left: Logos */}
          <div className="flex items-center gap-4">
            <Link href="/" className="relative w-12 h-12 flex items-center justify-center bg-white/5 rounded-lg p-1 hover:bg-white/10 transition-colors">
              <Image
                src="/images/logos/okul-logo.png" // Yolun doğru olduğundan emin ol
                alt="Okul Logosu"
                width={40}
                height={40}
                className="object-contain"
              />
            </Link>
            <div className="w-px h-6 bg-white/20"></div> {/* Araya ince bir çizgi */}
            <a href="https://www.etwinning.net" target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 flex items-center justify-center bg-white/5 rounded-lg p-1 hover:bg-white/10 transition-colors">
              <Image
                src="/images/logos/etwinning-logo.png" // Yolun doğru olduğundan emin ol
                alt="eTwinning Logosu"
                width={40}
                height={40}
                className="object-contain"
              />
            </a>
          </div>

          {/* Center: Title */}
          <div className="hidden lg:flex items-center">
            <h1 className="font-fraunces text-white text-xl tracking-wide">
              {titleWords.map((word, index) => (
                <span
                  key={index}
                  className="inline-block word-appear"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {word}
                  {index < titleWords.length - 1 && ' '}
                </span>
              ))}
            </h1>
          </div>

          {/* Right: Nav + Locale Toggle */}
          <div className="flex items-center gap-6">
            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  className="text-white/80 hover:text-white transition-colors text-sm font-medium"
                >
                  {t(link.key as any)}
                </Link>
              ))}
            </nav>

            {/* Locale Toggle */}
            <button
              onClick={toggleLocale}
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              aria-label="Switch language"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">{locale.toUpperCase()}</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* SVG Grid Overlay */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[88px] left-0 right-0 z-40 bg-[#0B1020]/98 backdrop-blur-md lg:hidden"
          >
            <nav className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white/80 hover:text-white transition-colors py-2 text-lg"
                >
                  {t(link.key as any)}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
