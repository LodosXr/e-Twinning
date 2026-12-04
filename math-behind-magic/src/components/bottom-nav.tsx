'use client';

import { usePathname } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Home, Calendar, Gamepad2, Images, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BottomNav() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();

  const navItems = [
    { key: 'home', href: '/', icon: Home },
    { key: 'weeks', href: '/haftalar', icon: Calendar },
    { key: 'games', href: '/oyunlar', icon: Gamepad2 },
    { key: 'gallery', href: '/sergi', icon: Images },
    { key: 'contact', href: '/iletisim', icon: MessageSquare },
  ];

  const getActiveIndex = () => {
    const path = pathname.replace(`/${locale}`, '') || '/';
    return navItems.findIndex(item => item.href === path);
  };

  const activeIndex = getActiveIndex();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0B1020] h-[64px] safe-area-inset-bottom">
      <div className="max-w-[1280px] mx-auto px-4 h-full flex items-center justify-around">
        {navItems.map((item, index) => {
          const isActive = index === activeIndex;
          const Icon = item.icon;

          return (
            <Link
              key={item.key}
              href={item.href}
              className="relative flex flex-col items-center justify-center flex-1 h-full"
            >
              <motion.div
                className="flex flex-col items-center gap-1"
                initial={false}
                animate={{
                  color: isActive ? '#22D3EE' : '#9CA3AF'
                }}
              >
                <Icon className="w-6 h-6" />
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs font-medium"
                  >
                    {t(item.key as any)}
                  </motion.span>
                )}
              </motion.div>
              
              {isActive && (
                <motion.div
                  layoutId="activePill"
                  className="absolute top-0 bottom-0 w-full bg-[#0B1020] border-t-2 border-[#22D3EE]"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
