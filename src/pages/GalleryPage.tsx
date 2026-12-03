import React, { useState } from 'react';
import { useRouter } from '../context/RouterContext';
import { GALLERY_PROJECTS, createWhatsAppEnquiryUrl } from '../data/companyData';
import { GalleryProject } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { X, ZoomIn, ArrowRight, MessageSquare } from 'lucide-react';
import { OptimizedImage } from '../components/OptimizedImage';

export const GalleryPage: React.FC = () => {
  const { openQuoteModal } = useRouter();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'apparel', label: 'Apparel & Uniforms' },
    { id: 'reflective', label: 'Reflective Overalls & PPE' },
    { id: 'printing', label: 'Custom Printing & Screen' },
    { id: 'gifts', label: 'Corporate Gifts & Branding' },
  ];

  const filteredProjects =
    activeCategory === 'all'
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="pb-16 space-y-8 sm:space-y-10">
      <Breadcrumbs items={[{ label: 'Our Work & Gallery' }]} />

      {/* Clean Minimal Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-neutral-900 text-white rounded-2xl sm:rounded-3xl px-5 py-7 sm:px-12 sm:py-10 border border-neutral-800 text-center sm:text-left">
          <div className="max-w-2xl mx-auto sm:mx-0 space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-[#F95700] font-semibold">
              Project Showcase · Push Vantage Ltd
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Our Work &amp; Production Gallery
            </h1>
          </div>
        </div>
      </section>

      {/* Responsive Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none -mx-1 px-1">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-neutral-900 text-white shadow-2xs'
                      : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-medium text-neutral-500 shrink-0">
            {filteredProjects.length} photos
          </span>
        </div>
      </section>

      {/* Clean Responsive Photo-First Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProjects.map((project, index) => {
            const isContain = project.fitMode === 'contain';
            return (
              <div
                key={project.id}
                className="bg-white rounded-2xl border border-[#E8E2D8] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                {/* Explicit 4:3 Photo Frame for guaranteed phone & desktop sizing */}
                <div
                  className={`relative w-full aspect-[4/3] overflow-hidden ${
                    isContain ? 'bg-white p-2.5 sm:p-3' : 'bg-neutral-100'
                  }`}
                >
                  <OptimizedImage
                    src={project.image}
                    alt={project.title}
                    priority={index < 9}
                    eager={true}
                    className={`w-full h-full ${
                      isContain ? 'object-contain object-center' : 'object-cover object-center'
                    } group-hover:scale-105 transition-transform duration-300`}
                    containerClassName="w-full h-full"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title}`}
                    className="absolute inset-0 z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F95700]"
                  >
                    <span className="hidden sm:flex w-full h-full bg-neutral-900/20 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900/85 text-white text-xs font-medium rounded-lg backdrop-blur-xs">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>View Photo</span>
                      </span>
                    </span>
                  </button>
                </div>

                {/* Minimal Card Footer */}
                <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 border-t border-[#E8E2D8]/80 flex items-center justify-between gap-2.5 bg-white">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left text-xs sm:text-sm font-bold text-[#111827] hover:text-[#F95700] transition-colors truncate cursor-pointer min-w-0"
                  >
                    {project.title}
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuoteModal(project.title)}
                    className="shrink-0 text-[11px] font-bold text-[#F95700] hover:text-[#E04D00] cursor-pointer whitespace-nowrap py-1"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Responsive Clean Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden my-4 max-h-[92vh] flex flex-col"
          >
            <div className="flex items-center justify-between px-4 py-3 sm:px-5 sm:py-4 bg-neutral-900 text-white border-b border-neutral-800 shrink-0">
              <div className="min-w-0 pr-3">
                <span className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#F95700] font-bold">
                  {selectedProject.categoryLabel}
                </span>
                <h2 className="text-sm sm:text-base font-bold text-white truncate">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close lightbox"
                className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto">
              <div className="w-full h-[50vh] sm:h-[460px] rounded-xl overflow-hidden bg-neutral-50 border border-neutral-200 p-2 flex items-center justify-center">
                <OptimizedImage
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  priority={true}
                  className="w-full h-full object-contain"
                  containerClassName="w-full h-full"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3">
                <a
                  href={createWhatsAppEnquiryUrl(selectedProject.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.title;
                    setSelectedProject(null);
                    openQuoteModal(title);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#F95700] hover:bg-[#E04D00] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
