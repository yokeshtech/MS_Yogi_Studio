import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Expand } from 'lucide-react';
import { MEDIA_ASSETS, type MediaAsset, type ServiceSlug } from '../../data/mediaConfig';
import { SERVICES } from '../../data/studioData';
import { EditorialReveal, SectionHeading, Tilt3D } from '../MotionPrimitives';
import { LazyImage } from '../LazyImage';
import { Lightbox } from '../Lightbox';

type FilterValue = 'all' | ServiceSlug;

interface GallerySectionProps {
  title?: string;
  eyebrow?: string;
  subtitle?: string;
  initialFilter?: FilterValue;
  items?: MediaAsset[];
  hideFilters?: boolean;
  initialVisibleCount?: number;
}

export function GallerySection({
  eyebrow = 'Editorial Gallery',
  title = 'CURATED FRAMES FROM OUR ARCHIVE.',
  subtitle = 'Filter across Weddings, Pre-Wedding, Fashion, Portraits, Commercial, and Cinema — click any frame to enter full-screen lightbox view.',
  initialFilter = 'all',
  items = MEDIA_ASSETS,
  hideFilters = false,
  initialVisibleCount,
}: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>(initialFilter);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return items;
    return items.filter((item) => item.category === activeFilter);
  }, [activeFilter, items]);

  const hasLimit =
    typeof initialVisibleCount === 'number' && filteredItems.length > initialVisibleCount;
  const visibleItems =
    hasLimit && !showAll ? filteredItems.slice(0, initialVisibleCount) : filteredItems;

  const filterButtons: { value: FilterValue; label: string }[] = [
    { value: 'all', label: `All (${items.length})` },
    ...SERVICES.map((s) => ({
      value: s.slug as FilterValue,
      label: s.name,
    })),
  ];

  return (
    <section
      id="gallery"
      className="py-24 sm:py-32 bg-[var(--bg-primary)] theme-surface border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

          {!hideFilters && (
            <div
              role="tablist"
              aria-label="Filter gallery by service category"
              className="flex flex-wrap gap-2"
            >
              {filterButtons.map((btn) => {
                const active = activeFilter === btn.value;
                return (
                  <button
                    key={btn.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveFilter(btn.value);
                      setShowAll(false);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 font-lemon text-[9.5px] uppercase tracking-[0.16em] border transition-all cursor-pointer ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                        : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* True Masonry Layout when showing all; clean 3-column preview row when collapsed */}
        <div
          className={
            hasLimit && !showAll
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6'
          }
        >
          {visibleItems.map((photo, idx) => (
            <EditorialReveal key={photo.id} delay={(idx % 3) * 0.04} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative w-full block text-left overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-gallery)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Tilt3D maxTilt={4}>
                  <LazyImage
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    objectPosition={photo.objectPosition}
                    className={photo.aspect === 'landscape' ? 'aspect-[2/1]' : 'aspect-[4/5]'}
                    imgClassName="group-hover:scale-[1.04] transition-transform duration-700"
                  />
                </Tilt3D>

                {/* Hover Editorial Caption Bar */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                  <div className="flex justify-end">
                    <span className="w-9 h-9 flex items-center justify-center bg-black/60 border border-white/25 text-[#F4EFE6]">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="font-lemon text-[9px] uppercase tracking-[0.2em] text-[#E4C388] block">
                      {photo.category.replace('-', ' ')}
                    </span>
                    <h3 className="font-editorial text-xl sm:text-2xl text-[#F7F1E7]">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-[#D5CEC2] line-clamp-2 font-light">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            </EditorialReveal>
          ))}
        </div>

        {hasLimit && (
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 font-lemon text-[10px] uppercase tracking-[0.2em] font-medium border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] hover:border-[var(--accent)] transition-all duration-300 cursor-pointer"
            >
              <span>{showAll ? 'Show Less' : 'Show More'}</span>
              {showAll ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        )}
      </div>

      <Lightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
          )
        }
        onNext={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % visibleItems.length
          )
        }
      />
    </section>
  );
}
