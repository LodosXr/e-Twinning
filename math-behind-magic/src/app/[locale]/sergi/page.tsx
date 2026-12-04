import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import BottomNav from '@/components/bottom-nav';
import PhotoGallery from '@/components/photo-gallery';
import { getTranslations } from 'next-intl/server';

export const dynamic = 'force-dynamic';

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'gallery' });

  const photos = [
    { id: 'photo-1', src: '/images/haftalar/hafta-01/1.webp', alt: 'Proje fotoğrafı 1', week: 1 },
    { id: 'photo-2', src: '/images/haftalar/hafta-01/2.webp', alt: 'Proje fotoğrafı 2', week: 1 },
    { id: 'photo-3', src: '/images/haftalar/hafta-02/1.webp', alt: 'Proje fotoğrafı 3', week: 2 },
    { id: 'photo-4', src: '/images/haftalar/hafta-02/2.webp', alt: 'Proje fotoğrafı 4', week: 2 },
    { id: 'photo-5', src: '/images/haftalar/hafta-03/1.webp', alt: 'Proje fotoğrafı 5', week: 3 },
    { id: 'photo-6', src: '/images/haftalar/hafta-03/2.webp', alt: 'Proje fotoğrafı 6', week: 3 },
    { id: 'photo-7', src: '/images/haftalar/hafta-04/1.webp', alt: 'Proje fotoğrafı 7', week: 4 },
    { id: 'photo-8', src: '/images/haftalar/hafta-04/2.webp', alt: 'Proje fotoğrafı 8', week: 4 },
  ];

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
          <PhotoGallery locale={locale} photos={photos} showFilters={true} columns={4} />
        </div>
      </main>
      <SiteFooter />
      <BottomNav />
    </div>
  );
}
