'use client';

import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import BottomNav from '@/components/bottom-nav';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export default function ContactPage() {
  const t = useTranslations('contact');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-full">
      <SiteHeader />
      <main className="flex-1 bg-[#F7F5F0]">
        <div className="max-w-[1280px] mx-auto px-4 py-[120px]">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact info */}
            <div className="flex flex-col gap-6">
              <h1 className="font-fraunces text-4xl md:text-5xl text-[#14181F] mb-2">
                {t('title')}
              </h1>
              <p className="text-[#14181F]/70 text-lg">
                {t('description')}
              </p>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#14181F]/10">
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-[#10B981] text-lg shrink-0">📞</span>
                  <p className="text-[#14181F]/70 text-lg leading-relaxed">
                    {t('phone')}
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#10B981] text-lg shrink-0">✉️</span>
                  <p className="text-[#14181F]/70 text-lg leading-relaxed">
                    {t('email')}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#14181F]/10 space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[#14181F] mb-1"
                  >
                    {t('formName')}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[#14181F]/20 bg-[#F7F5F0]/50 text-[#14181F] focus:outline-none focus:ring-2 focus:ring-[#22D3EE] transition-all"
                    placeholder={t('formName')}
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[#14181F] mb-1"
                  >
                    {t('formEmail')}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[#14181F]/20 bg-[#F7F5F0]/50 text-[#14181F] focus:outline-none focus:ring-2 focus:ring-[#22D3EE] transition-all"
                    placeholder={t('formEmail')}
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[#14181F] mb-1"
                  >
                    {t('formMessage')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[#14181F]/20 bg-[#F7F5F0]/50 text-[#14181F] focus:outline-none focus:ring-2 focus:ring-[#22D3EE] transition-all"
                    placeholder={t('formMessage')}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#0B1020] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#14181F] transition-colors"
                >
                  {t('formSubmit')}
                </button>
              </div>
            </form>
          </div>

          {/* Success state */}
          {submitted && (
            <div className="mt-8 bg-[#10B981]/10 border border-[#10B981]/20 text-[#10B981] px-6 py-4 rounded-xl text-lg font-medium text-center">
              {t('successMessage')}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
      <BottomNav />
    </div>
  );
}
