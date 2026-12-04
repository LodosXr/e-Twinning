import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import BottomNav from '@/components/bottom-nav';
import { getTranslations } from 'next-intl/server';

export const dynamic = 'force-dynamic';

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });

  const trans = (key: string) => t(key as any);

  const topics = [
    { key: 'cryptology', icon: '🔐' },
    { key: 'ai', icon: '🤖' },
    { key: 'graphTheory', icon: '🕸️' },
    { key: 'numberTheory', icon: '🔢' },
  ];

  const partners = [
    { key: 'partner1', flag: '🇹🇷' },
    { key: 'partner2', flag: '🇹🇷' },
    { key: 'partner3', flag: '🇫🇷' },
    { key: 'partner4', flag: '🇮🇹' },
  ];

  return (
    <div className="flex flex-col min-h-full">
      <SiteHeader />
      <main className="flex-1 bg-[#F7F5F0]">
        <div className="max-w-[1280px] mx-auto px-4 py-[120px]">
          {/* Overview */}
          <section className="mb-16">
            <h2 className="font-fraunces text-3xl md:text-4xl text-[#14181F] mb-6">
              {trans('overviewTitle')}
            </h2>
            <p className="text-[#14181F]/70 text-lg leading-relaxed">
              {trans('overview')}
            </p>
          </section>

          {/* What we will do */}
          <section className="mb-16">
            <h2 className="font-fraunces text-3xl md:text-4xl text-[#14181F] mb-6">
              {trans('whatWeWillDoTitle')}
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topics.map((topic) => (
                <li
                  key={topic.key}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#14181F]/10"
                >
                  <span className="text-2xl shrink-0 mt-0.5">{topic.icon}</span>
                  <p className="text-[#14181F]/70 text-lg leading-relaxed">
                    {trans(topic.key)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* Partner schools */}
          <section>
            <h2 className="font-fraunces text-3xl md:text-4xl text-[#14181F] mb-6">
              {trans('partnerSchoolsTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {partners.map((partner) => (
                <div
                  key={partner.key}
                  className="flex flex-col items-center p-6 rounded-xl bg-white border border-[#14181F]/10"
                >
                  <span className="text-4xl mb-3">{partner.flag}</span>
                  <p className="text-[#14181F]/70 text-sm font-medium text-center leading-relaxed">
                    {trans(partner.key)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
      <BottomNav />
    </div>
  );
}