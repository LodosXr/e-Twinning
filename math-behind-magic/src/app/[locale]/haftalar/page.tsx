import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import BottomNav from '@/components/bottom-nav';
import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import hafta01 from '../../../../content/haftalar/hafta-01.json';
import hafta02 from '../../../../content/haftalar/hafta-02.json';
import hafta03 from '../../../../content/haftalar/hafta-03.json';
import hafta04 from '../../../../content/haftalar/hafta-04.json';

const WEEKS = [hafta01, hafta02, hafta03, hafta04];

export const dynamic = 'force-dynamic';

export default async function WeeksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'weeks' });

  const suffix = locale === 'en' ? 'EN' : 'TR';
  const field = (obj: any, key: string) => obj[`${key}${suffix}`];

  return (
    <div className="flex flex-col min-h-full">
      <SiteHeader />
      <main className="flex-1 bg-[#F7F5F0]">
        <div className="max-w-[1280px] mx-auto px-4 py-[120px]">
          <h1 className="font-fraunces text-4xl md:text-5xl text-[#14181F] mb-8">
            {t('title')}
          </h1>
          <p className="text-[#14181F]/70 text-lg mb-12">
            {t('description')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEEKS.map((week) => (
              <Link
                key={week.week}
                href={`/haftalar/hafta-${String(week.week).padStart(2, '0')}`}
                className="block"
              >
                <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group">
                  <div className="text-[#10B981] text-sm font-jetbrains mb-2">
                    {t('week')} {week.week} · {field(week, 'date')}
                  </div>
                  <h3 className="font-fraunces text-xl mb-2">
                    {field(week, 'title')}
                  </h3>
                  <p className="text-[#14181F]/60 text-sm mb-4">
                    {field(week, 'summary')}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm text-[#14181F]/60">
                      <span className="font-medium">{t('learnedBy')}:</span>{' '}
                      {field(week, 'learnedBy')}
                    </div>
                    <span className="text-[#10B981] text-sm font-medium group-hover:underline">
                      {t('viewDetail')} →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
      <BottomNav />
    </div>
  );
}
