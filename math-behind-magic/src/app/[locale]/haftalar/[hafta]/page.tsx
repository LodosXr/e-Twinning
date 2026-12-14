import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import BottomNav from '@/components/bottom-nav';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { notFound } from 'next/navigation';

const weekData: Record<string, any> = {
  'hafta-01': () => import('../../../../../content/haftalar/hafta-01.json'),
  'hafta-02': () => import('../../../../../content/haftalar/hafta-02.json'),
  'hafta-03': () => import('../../../../../content/haftalar/hafta-03.json'),
  'hafta-04': () => import('../../../../../content/haftalar/hafta-04.json'),
};

export const dynamic = 'force-dynamic';

export default async function WeekDetailPage({
  params,
}: {
  params: Promise<{ locale: string; hafta: string }>;
}) {
  const { locale, hafta } = await params;

  const loadWeekData = weekData[hafta];
  if (!loadWeekData) {
    notFound();
  }

  const week = (await loadWeekData()).default;

  const suffix = locale === 'en' ? 'EN' : 'TR';
  const field = (obj: any, key: string) => obj[`${key}${suffix}`];

  const detailedDescription = field(week, 'detailedDescription') || '';
  const youtubeUrl = week.youtubeUrl || '';
  const gameLink = week.gameLink || '';
  const gameLinkLabel = field(week, 'gameLinkLabel') || '';
  const galleryImages = week.galleryImages || [];

  return (
    <div className="flex flex-col min-h-full">
      <SiteHeader />
      <main className="flex-1 bg-[#F7F5F0]">
        <div className="max-w-[1280px] mx-auto px-4 py-[120px]">
          <Link
            href="/haftalar"
            className="inline-flex items-center text-[#14181F]/60 hover:text-[#14181F] mb-6 transition-colors"
          >
            ← {locale === 'tr' ? 'Haftalara Dön' : 'Back to Weeks'}
          </Link>

          <div className="mb-8">
            <div className="text-[#10B981] text-sm font-jetbrains mb-2">
              {locale === 'tr' ? 'Hafta' : 'Week'} {week.week} · {field(week, 'date')}
            </div>
            <h1 className="font-fraunces text-4xl md:text-5xl text-[#14181F] mb-4">
              {field(week, 'title')}
            </h1>
            <p className="text-[#14181F]/70 text-lg">
              {field(week, 'summary')}
            </p>
          </div>

          {gameLink && (
            <div className="mb-8">
              <a
                href={gameLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#10B981] hover:bg-[#059669] text-white px-6 py-3 rounded-xl font-medium transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {gameLinkLabel}
              </a>
            </div>
          )}

          {detailedDescription && (
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
              <h2 className="font-fraunces text-xl text-[#14181F] mb-3">
                {locale === 'tr' ? 'Neler Yaptık?' : 'What We Did?'}
              </h2>
              <p className="text-[#14181F]/70 leading-relaxed">
                {detailedDescription}
              </p>
            </div>
          )}

          {youtubeUrl && (
            <div className="mb-8">
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#FF0000] hover:bg-[#CC0000] text-white px-6 py-3 rounded-xl font-medium transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                {locale === 'tr' ? 'YouTube Kanalımız' : 'Our YouTube Channel'}
              </a>
            </div>
          )}

          {galleryImages.length > 0 && (
            <div>
              <h2 className="font-fraunces text-xl text-[#14181F] mb-4">
                {locale === 'tr' ? 'Galeri' : 'Gallery'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {galleryImages.map((imageSrc: string, index: number) => (
                  <div key={index} className="relative aspect-video rounded-xl overflow-hidden bg-[#E5E1D8]">
                    <Image
                      src={imageSrc}
                      alt={`${field(week, 'title')} - ${index + 1}`}
                      width={800}
                      height={600}
                      className="rounded-xl object-cover w-full h-full aspect-video"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 pt-8 border-t border-[#14181F]/10">
            <h3 className="font-fraunces text-lg text-[#14181F] mb-4">
              {locale === 'tr' ? 'Öğrendiklerimiz' : 'What We Learned'}
            </h3>
            <p className="text-[#14181F]/70 mb-4">{field(week, 'learned')}</p>
            <div className="flex items-center gap-2 text-sm text-[#14181F]/60">
              <span className="font-medium">
                {locale === 'tr' ? 'Öğrendiler:' : 'Learned by:'}
              </span>
              {week.learnedBy}
            </div>
          </div>

          {week.products && week.products.length > 0 && (
            <div className="mt-8">
              <h3 className="font-fraunces text-lg text-[#14181F] mb-4">
                {locale === 'tr' ? 'Ürünler' : 'Products'}
              </h3>
              <div className="flex flex-wrap gap-3">
                {week.products.map((product: any, index: number) => (
                  <a
                    key={index}
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-white border border-[#14181F]/10 px-4 py-2 rounded-lg text-sm text-[#14181F] hover:border-[#10B981] hover:text-[#10B981] transition-colors"
                  >
                    {field(product, 'label')}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
      <BottomNav />
    </div>
  );
}
