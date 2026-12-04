import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import HeroSection from '@/components/hero-section';
import BottomNav from '@/components/bottom-nav';

export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <div className="flex flex-col min-h-full">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
      </main>
      <SiteFooter />
      <BottomNav />
    </div>
  );
}
