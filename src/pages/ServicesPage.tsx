import React, { useState } from 'react';
import { useRouter } from '../context/RouterContext';
import { SERVICES_DATA, COMPANY_INFO, CATALOGUE_CATEGORIES, createWhatsAppEnquiryUrl } from '../data/companyData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CheckCircle2, ArrowRight, MessageSquare, Layers } from 'lucide-react';
import { OptimizedImage } from '../components/OptimizedImage';

const SERVICE_TO_CATEGORY: Record<string, string> = {
  'custom-printing': 'custom-apparel-promotional',
  'apparel-production': 'corporate-office-wear',
  'reflective-overalls': 'ppe-industrial-workwear',
  'ppe-safety': 'ppe-industrial-workwear',
  'corporate-uniforms': 'corporate-office-wear',
  'corporate-gifts': 'corporate-printing-stationery',
};

export const ServicesPage: React.FC = () => {
  const { openQuoteModal, navigateTo } = useRouter();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'Printing & Branding', label: 'Printing & Branding' },
    { id: 'Apparel Manufacturing', label: 'Apparel Manufacturing' },
    { id: 'Industrial Workwear', label: 'Reflective Overalls & Workwear' },
    { id: 'Safety & Protection', label: 'PPE & Safety' },
    { id: 'Corporate Uniforms', label: 'Corporate Uniforms' },
    { id: 'Corporate Gifts', label: 'Corporate Gifts & Stationery' },
  ];

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === activeCategory);

  return (
    <div className="pb-16 space-y-12">
      <Breadcrumbs items={[{ label: 'Our Services' }]} />

      {/* Editorial Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-neutral-900 text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden border border-neutral-800 text-center sm:text-left">
          <div className="max-w-3xl mx-auto sm:mx-0 space-y-4 relative z-10">
            <div className="text-xs font-mono uppercase tracking-widest text-[#F95700] font-semibold">
              Specialist Production · Push Vantage Ltd
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Comprehensive Printing, Apparel &amp; Workwear Solutions
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
              From heavy-duty reflective boiler suits and school uniforms to executive corporate polos, hospitality wear, stationery, and signage — produced to order at {COMPANY_INFO.location}.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <button
                type="button"
                onClick={() => navigateTo('shop')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-neutral-900 bg-white hover:bg-neutral-100 rounded-xl transition-colors cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-[#F95700]" />
                <span>Explore 8 Product Categories</span>
              </button>
              <button
                type="button"
                onClick={() => openQuoteModal('Custom Printing & Apparel Services')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#F95700] hover:bg-[#E04D00] rounded-xl transition-colors cursor-pointer"
              >
                <span>Request a Service Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-neutral-900 text-white shadow-xs'
                    : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Services List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {filteredServices.map((service, index) => {
          const isEven = index % 2 === 0;
          const matchingCatId = SERVICE_TO_CATEGORY[service.id];
          return (
            <div
              key={service.id}
              id={service.id}
              className="bg-white rounded-3xl border border-[#E8E2D8] overflow-hidden shadow-xs hover:shadow-md transition-shadow p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Visual Image Column (5 cols) */}
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative rounded-2xl overflow-hidden bg-neutral-100 aspect-[4/3]">
                    <OptimizedImage
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                      containerClassName="w-full h-full"
                    />
                  </div>
                </div>

                {/* Details Column (7 cols) */}
                <div className={`lg:col-span-7 space-y-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[#F95700] font-bold">
                      Service 0{index + 1} · {service.category}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight mt-1">
                      {service.title}
                    </h2>
                  </div>

                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {service.fullDesc}
                  </p>

                  {/* Capabilities List */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800 mb-2 font-mono">
                      Capabilities &amp; Methods
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-700">
                      {service.capabilities.map((cap, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 bg-[#FAF8F5] px-3 py-2 rounded-lg border border-[#E8E2D8]/80"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#F95700] shrink-0" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Key Benefits */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800 mb-2 font-mono">
                      Key Client Benefits
                    </h3>
                    <div className="space-y-1.5">
                      {service.benefits.map((b, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-neutral-600">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openQuoteModal(service.title)}
                      className="px-5 py-2.5 text-xs font-bold text-white bg-[#F95700] hover:bg-[#E04D00] rounded-lg shadow-sm transition-colors cursor-pointer inline-flex items-center gap-2"
                    >
                      <span>Request a Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    {matchingCatId && (
                      <button
                        type="button"
                        onClick={() => navigateTo('shop', { category: matchingCatId })}
                        className="px-4 py-2.5 text-xs font-semibold text-neutral-800 bg-[#FAF8F5] hover:bg-neutral-100 border border-[#E8E2D8] rounded-lg transition-colors cursor-pointer"
                      >
                        Explore Matching Products
                      </button>
                    )}

                    <a
                      href={createWhatsAppEnquiryUrl(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors inline-flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Quick Link Strip Across All 8 Catalogue Divisions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl border border-[#E8E2D8] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#111827]">
                Explore Products by Division
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                Jump straight into any of our eight structured product categories, including School &amp; Kids Wear, Hospitality, Stationery, and Large-Format Signage.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('shop')}
              className="text-xs font-bold text-[#F95700] hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
            >
              <span>Open Full Catalogue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CATALOGUE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigateTo('shop', { category: cat.id })}
                className="text-left p-3.5 rounded-xl border border-[#E8E2D8] bg-[#FAF8F5]/60 hover:bg-white hover:border-[#F95700] transition-colors cursor-pointer group"
              >
                <div className="text-[11px] font-semibold text-[#F95700]">
                  Category {cat.code}
                </div>
                <div className="text-sm font-bold text-neutral-900 group-hover:text-[#F95700] transition-colors mt-0.5">
                  {cat.title}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
