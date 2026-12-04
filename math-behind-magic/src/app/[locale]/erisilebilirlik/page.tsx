import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import BottomNav from '@/components/bottom-nav';

export const dynamic = 'force-dynamic';

export default function AccessibilityPage() {
  return (
    <div className="flex flex-col min-h-full">
      <SiteHeader />
      <main className="flex-1 bg-[#F7F5F0]">
        <div className="max-w-[1280px] mx-auto px-4 py-[120px]">
          <h1 className="font-fraunces text-4xl md:text-5xl text-[#14181F] mb-8">
            Erişilebilirlik
          </h1>
          <div className="prose prose-lg max-w-none">
            <p className="text-[#14181F]/70 text-lg">
              Web sitemizin erişilebilirlik özellikleri hakkında bilgi.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
      <BottomNav />
    </div>
  );
}
