import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useRouter } from '../context/RouterContext';
import {
  CATALOGUE_CATEGORIES,
  WHO_WE_SERVE_SEGMENTS,
  PRODUCTS_CATALOGUE,
  createWhatsAppEnquiryUrl,
} from '../data/companyData';
import { CatalogueCategory, TargetCustomerSegment } from '../types';
import {
  Search,
  X,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  MessageSquare,
  FileText,
  Palette,
  Building2,
  Factory,
  HardHat,
  Stethoscope,
  Hotel,
  Utensils,
  GraduationCap,
  BookOpen,
  Trophy,
  HeartHandshake,
  Globe,
  Users,
  Baby,
  Sparkles,
} from 'lucide-react';
import { OptimizedImage } from '../components/OptimizedImage';

const SEGMENT_ICONS: Record<TargetCustomerSegment['iconKey'], React.ComponentType<{ className?: string }>> = {
  building: Building2,
  factory: Factory,
  hardhat: HardHat,
  stethoscope: Stethoscope,
  hotel: Hotel,
  utensils: Utensils,
  graduation: GraduationCap,
  book: BookOpen,
  trophy: Trophy,
  church: HeartHandshake,
  globe: Globe,
  users: Users,
  baby: Baby,
  sparkles: Sparkles,
};

function countCategoryProducts(category: CatalogueCategory): number {
  return category.subcategories.reduce((sum, sub) => sum + sub.items.length, 0);
}

export const ShopPage: React.FC = () => {
  const {
    routeParams,
    openQuoteModal,
    openStudioWithProduct,
  } = useRouter();

  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    routeParams.category || null
  );
  const [expandedSubIds, setExpandedSubIds] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const explorerRef = useRef<HTMLDivElement | null>(null);

  // Sync URL query param (?category=...)
  useEffect(() => {
    if (routeParams.category) {
      const exists = CATALOGUE_CATEGORIES.some((c) => c.id === routeParams.category);
      if (exists) {
        setSelectedCategoryId(routeParams.category);
      }
    }
  }, [routeParams.category]);

  const activeCategory = useMemo(
    () => CATALOGUE_CATEGORIES.find((c) => c.id === selectedCategoryId) || null,
    [selectedCategoryId]
  );

  // Expand all subcategories cleanly whenever switching into a category view
  useEffect(() => {
    if (!activeCategory) return;
    const next: Record<string, boolean> = {};
    activeCategory.subcategories.forEach((sub) => {
      next[sub.id] = true;
    });
    setExpandedSubIds(next);
  }, [activeCategory]);

  const handleOpenCategory = (categoryId: string, focusSubId?: string) => {
    setSearchQuery('');
    setSelectedCategoryId(categoryId);

    const targetCat = CATALOGUE_CATEGORIES.find((c) => c.id === categoryId);
    if (targetCat) {
      const next: Record<string, boolean> = {};
      targetCat.subcategories.forEach((sub) => {
        next[sub.id] = focusSubId ? sub.id === focusSubId : true;
      });
      setExpandedSubIds(next);
    }

    setTimeout(() => {
      if (explorerRef.current) {
        explorerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  const toggleSubcategory = (subId: string) => {
    setExpandedSubIds((prev) => ({ ...prev, [subId]: !prev[subId] }));
  };

  const setAllSubcategories = (expanded: boolean) => {
    if (!activeCategory) return;
    const next: Record<string, boolean> = {};
    activeCategory.subcategories.forEach((sub) => {
      next[sub.id] = expanded;
    });
    setExpandedSubIds(next);
  };

  // Global search across all 8 categories and every item
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    return CATALOGUE_CATEGORIES.map((category) => {
      const categoryMatch =
        category.title.toLowerCase().includes(q) ||
        category.shortDesc.toLowerCase().includes(q) ||
        category.audienceNote.toLowerCase().includes(q);

      const matchedItems: { subcategoryTitle: string; subcategoryId: string; item: string }[] = [];

      category.subcategories.forEach((sub) => {
        const subMatch = sub.title.toLowerCase().includes(q);
        sub.items.forEach((item) => {
          if (categoryMatch || subMatch || item.toLowerCase().includes(q)) {
            matchedItems.push({
              subcategoryTitle: sub.title,
              subcategoryId: sub.id,
              item,
            });
          }
        });
      });

      return { category, matchedItems };
    }).filter((entry) => entry.matchedItems.length > 0);
  }, [searchQuery]);

  const schoolCategory = useMemo(
    () => CATALOGUE_CATEGORIES.find((c) => c.id === 'school-kids-wear')!,
    []
  );

  const studioQuickItems = useMemo(() => PRODUCTS_CATALOGUE.slice(0, 6), []);

  return (
    <div className="pb-24 pt-6 space-y-16">
      {/* 1. EDITORIAL HEADER & CATALOGUE SEARCH */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-2">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E8E2D8] pb-8">
          <div className="max-w-2xl space-y-3 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#F95700]">
              <span className="w-5 h-[1.5px] bg-[#F95700]" />
              <span>Products & Services Catalogue</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight leading-[1.12]">
              Tailored uniforms, workwear &amp;{' '}
              <em className="font-serif italic font-bold text-[#F95700]">custom branding</em>
            </h1>

            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-normal">
              Explore our eight specialised product divisions — from industrial PPE and corporate wear to school uniforms, sportswear, stationery, and large-format signage.
            </p>
          </div>

          {/* Catalogue Search Input */}
          <div className="w-full lg:w-80 shrink-0">
            <label htmlFor="catalogue-search" className="sr-only">
              Search products or categories
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="catalogue-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search overalls, school sweaters, banners..."
                className="w-full pl-10 pr-9 py-2.5 text-sm border border-[#E8E2D8] rounded-xl bg-white text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#F95700]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH RESULTS MODE */}
      {searchQuery.trim() ? (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#111827]">
                Search results for “{searchQuery.trim()}”
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                {searchResults.reduce((acc, g) => acc + g.matchedItems.length, 0)} matching items across{' '}
                {searchResults.length} {searchResults.length === 1 ? 'category' : 'categories'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="self-start sm:self-auto px-4 py-2 text-xs font-semibold text-neutral-800 bg-white border border-[#E8E2D8] hover:bg-neutral-50 rounded-lg cursor-pointer"
            >
              Clear Search &amp; View All Categories
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E8E2D8] p-10 text-center space-y-3">
              <p className="text-base font-bold text-neutral-900">
                No exact product match for “{searchQuery.trim()}”
              </p>
              <p className="text-xs text-neutral-600 max-w-md mx-auto">
                We produce bespoke garments and custom print items to specification. Tell our Nairobi team what you need for a fast quote.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => openQuoteModal(searchQuery.trim())}
                  className="px-4 py-2 text-xs font-bold text-white bg-[#F95700] hover:bg-[#E04D00] rounded-lg cursor-pointer"
                >
                  Request a Custom Quote
                </button>
                <a
                  href={createWhatsAppEnquiryUrl(searchQuery.trim())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {searchResults.map(({ category, matchedItems }) => (
                <div
                  key={category.id}
                  className="bg-white rounded-2xl border border-[#E8E2D8] overflow-hidden"
                >
                  <div className="px-5 py-4 border-b border-[#E8E2D8] flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#FAF8F5]">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#F95700]">
                        Category {category.code}
                      </span>
                      <h3 className="text-lg font-bold text-[#111827]">{category.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleOpenCategory(category.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F95700] hover:underline cursor-pointer"
                    >
                      <span>Open Full Category</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-[#E8E2D8]/70">
                    {matchedItems.map((entry, idx) => (
                      <div
                        key={`${entry.subcategoryId}-${entry.item}-${idx}`}
                        className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-neutral-50/70 transition-colors"
                      >
                        <div>
                          <div className="text-sm font-semibold text-neutral-900">{entry.item}</div>
                          <div className="text-xs text-neutral-500">{entry.subcategoryTitle}</div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => openQuoteModal(`${category.title} — ${entry.item}`)}
                            className="px-3 py-1.5 text-xs font-semibold text-white bg-[#F95700] hover:bg-[#E04D00] rounded-lg transition-colors cursor-pointer"
                          >
                            Enquire About This Product
                          </button>
                          <a
                            href={createWhatsAppEnquiryUrl(
                              entry.item,
                              `Category: ${category.title} (${entry.subcategoryTitle})`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg inline-flex items-center gap-1"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ) : activeCategory ? (
        /* 2A. DEDICATED CATEGORY EXPLORER VIEW */
        <section ref={explorerRef} id="catalogue-explorer" className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 scroll-mt-24">
          {/* Top Navigation Bar: Back + Category Switcher */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedCategoryId(null)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-neutral-800 bg-white border border-[#E8E2D8] hover:bg-neutral-50 rounded-xl transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#F95700]" />
                <span>All 8 Product Categories</span>
              </button>

              <span className="text-xs font-medium text-neutral-500">
                Category {activeCategory.code} · {countCategoryProducts(activeCategory)} products across{' '}
                {activeCategory.subcategories.length}{' '}
                {activeCategory.subcategories.length === 1 ? 'group' : 'subcategories'}
              </span>
            </div>

            {/* Clean Category Quick-Switcher Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {CATALOGUE_CATEGORIES.map((cat) => {
                const isSelected = cat.id === activeCategory.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleOpenCategory(cat.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      isSelected
                        ? 'bg-[#111827] text-white border-[#111827]'
                        : 'bg-white text-neutral-700 border-[#E8E2D8] hover:border-neutral-400'
                    }`}
                  >
                    {cat.code}. {cat.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Hero Summary Card */}
          <div className="bg-white rounded-2xl border border-[#E8E2D8] overflow-hidden shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-neutral-100 overflow-hidden">
                <OptimizedImage
                  src={activeCategory.image}
                  alt={activeCategory.imageAlt}
                  priority={true}
                  className="w-full h-full object-cover object-center"
                  containerClassName="w-full h-full"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#F95700]">
                    Category {activeCategory.code} · {activeCategory.audienceNote}
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
                    {activeCategory.title}
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {activeCategory.longDesc}
                  </p>
                  <p className="text-xs text-neutral-500 pt-1">
                    <span className="font-semibold text-neutral-700">Available branding:</span>{' '}
                    {activeCategory.brandingMethods.join(' · ')}
                  </p>
                </div>

                {/* Category-level Enquiries */}
                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E8E2D8]/80">
                  <button
                    type="button"
                    onClick={() => openQuoteModal(`${activeCategory.title} (Category Enquiry)`)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#F95700] hover:bg-[#E04D00] rounded-xl transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Request a Quote</span>
                  </button>

                  <a
                    href={createWhatsAppEnquiryUrl(
                      activeCategory.title,
                      `Enquiring about products under ${activeCategory.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Contact Us on WhatsApp</span>
                  </a>

                  {activeCategory.studioProductId && (
                    <button
                      type="button"
                      onClick={() => openStudioWithProduct(activeCategory.studioProductId!)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-neutral-800 bg-[#FAF8F5] hover:bg-neutral-100 border border-[#E8E2D8] rounded-xl transition-colors cursor-pointer"
                    >
                      <Palette className="w-3.5 h-3.5 text-[#F95700]" />
                      <span>Customise Your Order</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Expandable Subcategories & Products List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#111827]">
                Organised Products in {activeCategory.title}
              </h3>
              {activeCategory.subcategories.length > 1 && (
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setAllSubcategories(true)}
                    className="text-neutral-700 hover:text-[#F95700] cursor-pointer"
                  >
                    Expand All
                  </button>
                  <span className="text-neutral-300">|</span>
                  <button
                    type="button"
                    onClick={() => setAllSubcategories(false)}
                    className="text-neutral-700 hover:text-[#F95700] cursor-pointer"
                  >
                    Collapse All
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              {activeCategory.subcategories.map((sub) => {
                const isExpanded = Boolean(expandedSubIds[sub.id]);
                return (
                  <div
                    key={sub.id}
                    className="bg-white rounded-2xl border border-[#E8E2D8] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleSubcategory(sub.id)}
                      aria-expanded={isExpanded}
                      className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FAF8F5]/70 transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center gap-2.5">
                          <h4 className="text-base sm:text-lg font-bold text-[#111827]">
                            {sub.title}
                          </h4>
                          <span className="text-xs font-medium text-neutral-500">
                            · {sub.items.length} items
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
                          {sub.description}
                        </p>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-neutral-500 shrink-0 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="border-t border-[#E8E2D8] px-5 sm:px-6 py-4 bg-[#FAF8F5]/40">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {sub.items.map((item) => (
                            <div
                              key={item}
                              className="bg-white rounded-xl border border-[#E8E2D8] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                            >
                              <span className="text-sm font-semibold text-neutral-900">
                                {item}
                              </span>

                              <div className="flex flex-wrap items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  onClick={() =>
                                    openQuoteModal(`${activeCategory.title} — ${sub.title}: ${item}`)
                                  }
                                  className="px-2.5 py-1.5 text-[11px] font-bold text-white bg-[#F95700] hover:bg-[#E04D00] rounded-lg transition-colors cursor-pointer"
                                >
                                  Request a Quote
                                </button>
                                <a
                                  href={createWhatsAppEnquiryUrl(
                                    item,
                                    `Category: ${activeCategory.title} | Group: ${sub.title}`
                                  )}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-2.5 py-1.5 text-[11px] font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg inline-flex items-center gap-1"
                                >
                                  <MessageSquare className="w-3 h-3" />
                                  <span>WhatsApp</span>
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : (
        /* 2B. MAIN CLEAN 8-CATEGORY OVERVIEW + SCHOOL & KIDS SPOTLIGHT */
        <div className="space-y-14">
          {/* Dedicated Featured Section: School & Kids Wear (Prominent Position) */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6" aria-labelledby="school-kids-spotlight">
            <div className="bg-white rounded-2xl border border-[#E8E2D8] overflow-hidden shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-neutral-100 overflow-hidden">
                  <OptimizedImage
                    src={schoolCategory.image}
                    alt={schoolCategory.imageAlt}
                    priority={true}
                    className="w-full h-full object-cover object-center"
                    containerClassName="w-full h-full"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-[0.15em] text-[#F95700]">
                      Dedicated School &amp; Kids Division · Category D
                    </div>
                    <h2
                      id="school-kids-spotlight"
                      className="font-editorial text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight"
                    >
                      School &amp; Kids Wear
                    </h2>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      Trusted by Kenyan schools, academies, administrators, and parents for uniform durability, house sportswear, leavers’ hoodies, and personalised children’s &amp; baby outfits.
                    </p>
                  </div>

                  {/* 4 Organised Subcategories Preview */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {schoolCategory.subcategories.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => handleOpenCategory(schoolCategory.id, sub.id)}
                        className="text-left p-3 rounded-xl border border-[#E8E2D8] bg-[#FAF8F5]/70 hover:bg-white hover:border-[#F95700] transition-colors cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#111827] group-hover:text-[#F95700] transition-colors">
                            {sub.title}
                          </span>
                          <span className="text-[11px] font-medium text-neutral-500">
                            {sub.items.length} items
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-500 mt-1 line-clamp-1">
                          {sub.items.slice(0, 3).join(', ')}
                        </p>
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E8E2D8]/80">
                    <button
                      type="button"
                      onClick={() => handleOpenCategory(schoolCategory.id)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#111827] hover:bg-[#F95700] rounded-xl transition-colors cursor-pointer"
                    >
                      <span>Explore School &amp; Kids Wear</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => openQuoteModal('School & Kids Wear — Uniforms & Sportswear')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-neutral-800 bg-white hover:bg-neutral-50 border border-[#E8E2D8] rounded-xl transition-colors cursor-pointer"
                    >
                      <span>Request a Quote</span>
                    </button>

                    <a
                      href={createWhatsAppEnquiryUrl('School & Kids Wear')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Contact Us on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 8 Main Product Category Cards */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6" aria-labelledby="main-categories-heading">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2
                  id="main-categories-heading"
                  className="font-editorial text-2xl sm:text-3xl font-extrabold text-[#111827]"
                >
                  Browse All 8 Product Categories
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                  Select a category below to open organised subcategories and request instant quotations.
                </p>
              </div>
              <span className="text-xs font-medium text-neutral-500">
                8 divisions · 119+ products
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CATALOGUE_CATEGORIES.map((category) => {
                const productCount = countCategoryProducts(category);
                return (
                  <article
                    key={category.id}
                    className={`group bg-white rounded-2xl border overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between hover:-translate-y-0.5 ${
                      category.featured ? 'border-[#F95700]/60' : 'border-[#E8E2D8]'
                    }`}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => handleOpenCategory(category.id)}
                        className="block w-full aspect-[4/3] bg-neutral-100 overflow-hidden cursor-pointer focus:outline-none"
                        aria-label={`Explore ${category.title}`}
                      >
                        <OptimizedImage
                          src={category.image}
                          alt={category.imageAlt}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                          containerClassName="w-full h-full"
                        />
                      </button>

                      <div className="p-5 space-y-2">
                        <div className="text-[11px] font-semibold text-neutral-500">
                          Category {category.code} · {productCount} products
                        </div>

                        <h3 className="font-sans text-base font-bold text-[#111827] group-hover:text-[#F95700] transition-colors leading-snug">
                          {category.title}
                        </h3>

                        <p className="text-xs text-neutral-600 leading-relaxed line-clamp-3">
                          {category.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2 border-t border-[#E8E2D8]/60">
                      <button
                        type="button"
                        onClick={() => handleOpenCategory(category.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F95700] hover:text-[#E04D00] cursor-pointer py-1"
                      >
                        <span>Explore Category</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => openQuoteModal(category.title)}
                        className="text-[11px] font-semibold text-neutral-600 hover:text-neutral-900 cursor-pointer py-1"
                      >
                        Request Quote
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Interactive Design Studio Quick-Launch Strip */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="bg-white rounded-2xl border border-[#E8E2D8] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1 max-w-xl">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F95700]">
                  Interactive Design Studio
                </div>
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#111827]">
                  Want to preview your logo on a garment right now?
                </h3>
                <p className="text-xs text-neutral-600">
                  Launch a blank product in our browser studio to position your crest or artwork before requesting a quote.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {studioQuickItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openStudioWithProduct(item.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-neutral-800 bg-[#FAF8F5] hover:bg-neutral-100 border border-[#E8E2D8] rounded-lg transition-colors cursor-pointer"
                  >
                    <Palette className="w-3.5 h-3.5 text-[#F95700]" />
                    <span>{item.categoryLabel}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 3. SEPARATE TARGET CUSTOMERS SECTION: WHO WE SERVE */}
      <section
        id="who-we-serve"
        className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 border-t border-[#E8E2D8]"
        aria-labelledby="who-we-serve-heading"
      >
        <div className="max-w-2xl space-y-2.5 mb-8 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#F95700]">
            <span className="w-5 h-[1.5px] bg-[#F95700]" />
            <span>Target Customers</span>
          </div>
          <h2
            id="who-we-serve-heading"
            className="font-editorial text-2xl sm:text-4xl font-extrabold text-[#111827] tracking-tight"
          >
            WHO WE SERVE
          </h2>
          <p className="text-sm text-neutral-600 leading-relaxed">
            From large industrial facilities and corporate enterprises to schools, churches, families, and individual creators across Kenya.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {WHO_WE_SERVE_SEGMENTS.map((segment) => {
            const IconComponent = SEGMENT_ICONS[segment.iconKey];
            return (
              <button
                key={segment.id}
                type="button"
                onClick={() => handleOpenCategory(segment.categoryId)}
                className="group text-left bg-white rounded-xl border border-[#E8E2D8] p-4 hover:border-[#F95700] hover:shadow-xs transition-all cursor-pointer flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-lg bg-[#FAF8F5] border border-[#E8E2D8] flex items-center justify-center shrink-0 text-[#F95700] group-hover:bg-[#F95700] group-hover:text-white group-hover:border-[#F95700] transition-colors">
                  <IconComponent className="w-4 h-4" />
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="text-sm font-bold text-[#111827] group-hover:text-[#F95700] transition-colors leading-snug">
                    {segment.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    {segment.offering}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
