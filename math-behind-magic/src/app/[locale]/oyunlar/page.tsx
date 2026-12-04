import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import BottomNav from '@/components/bottom-nav';
import { getTranslations } from 'next-intl/server';
import games from '../../../../content/oyunlar.json';

export const dynamic = 'force-dynamic';

export default async function GamesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'games' });

  const suffix = locale === 'en' ? 'EN' : 'TR';
  const title = (g: any) => g[`title${suffix}`];
  const description = (g: any) => g[`description${suffix}`];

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
            {games.map((game) => (
              <a
                key={game.id}
                href={game.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                  <div className="aspect-video bg-gradient-to-br from-[#1F5C8B] to-[#3B82F6] flex items-center justify-center">
                    <span className="text-white text-4xl">🎮</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-fraunces text-xl mb-2">{title(game)}</h3>
                    <p className="text-[#14181F]/60 text-sm mb-6">
                      {description(game)}
                    </p>
                    <div
                      className="w-full bg-[#0B1020] text-[#0B1020] px-6 py-3 rounded-xl font-medium text-center transition-all group-hover:bg-[#14181F] group-hover:text-white flex items-center justify-center gap-2"
                    >
                      {t('play')}
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
      <BottomNav />
    </div>
  );
}
