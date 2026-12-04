'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';

export default function SiteFooter() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const locale = useLocale();

  const titleWords = locale === 'tr' 
    ? ['Sihrin', 'Ardındaki', 'Matematik']
    : ['Math', 'Behind', 'the', 'Magic'];

  return (
    <footer className="bg-[#0B1020] text-[#E8ECF5] py-16 mt-auto">
      <div className="max-w-[1280px] mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="font-fraunces text-3xl md:text-4xl mb-4">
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
          </h2>
          <p className="text-white/60 text-sm">{t('copyright')}</p>
        </div>

        {/* Logos */}
        <div className="flex justify-center gap-8 mb-12 items-center">
          {/* Okul Logosu */}
          <div className="w-16 h-16 relative flex items-center justify-center p-2 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300">
            <Image
              src="/images/logos/okul-logo.png"
              alt="Okul Logosu"
              width={64}
              height={64}
              className="object-contain w-full h-full"
            />
          </div>

          {/* eTwinning Logosu */}
          <a 
            href="https://www.etwinning.net" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-16 h-16 relative flex items-center justify-center p-2 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300"
          >
            <Image
              src="/images/logos/etwinning-logo.png"
              alt="eTwinning Logosu"
              width={64}
              height={64}
              className="object-contain w-full h-full"
            />
          </a>

          {/* Erasmus+ Logosu */}
          <a 
            href="https://erasmus-plus.ec.europa.eu" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-16 h-16 relative flex items-center justify-center p-2 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300"
          >
            <Image
              src="/images/logos/erasmus-logo.png"
              alt="Erasmus+ Logosu"
              width={64}
              height={64}
              className="object-contain w-full h-full"
            />
          </a>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div>
            <h3 className="font-fraunces text-lg mb-4 text-[#22D3EE]">{tNav('about')}</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              {locale === 'tr' 
                ? 'Modern teknolojinin matematiksel temellerini keşfeden 9 haftalık uluslararası öğrenci projesi.'
                : 'A 9-week international student project discovering the mathematical foundations of modern technology.'}
            </p>
          </div>
          <div>
            <h3 className="font-fraunces text-lg mb-4 text-[#22D3EE]">{tNav('contact')}</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              {locale === 'tr'
                ? 'Projemiz hakkında daha fazla bilgi almak için bizimle iletişime geçin.'
                : 'Contact us for more information about our project.'}
            </p>
          </div>
          <div>
            <h3 className="font-fraunces text-lg mb-4 text-[#22D3EE]">{t('legal')}</h3>
            <div className="flex flex-col gap-2">
              <Link href="/kvkk" className="text-white/60 hover:text-white text-sm transition-colors">
                {t('privacy')}
              </Link>
              <Link href="/erisilebilirlik" className="text-white/60 hover:text-white text-sm transition-colors">
                {t('accessibility')}
              </Link>
              <Link href="/kunye" className="text-white/60 hover:text-white text-sm transition-colors">
                {t('credits')}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/40 text-xs">{t('copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
