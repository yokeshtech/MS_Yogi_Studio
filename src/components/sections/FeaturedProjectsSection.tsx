import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { FEATURED_PROJECTS } from '../../data/studioData';
import { EditorialReveal, SectionHeading, Tilt3D } from '../MotionPrimitives';
import { LazyImage } from '../LazyImage';

export function FeaturedProjectsSection() {
  return (
    <section
      id="featured-projects"
      className="py-24 sm:py-32 bg-[var(--bg-primary)] theme-surface border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Featured Projects"
            title="STORIES BEYOND ORDINARY FRAMES."
            subtitle="Selected works spanning all our services — Weddings, Pre-Wedding, Fashion, Portraits, Commercial, and Cinema."
          />
          <EditorialReveal>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-3 px-7 py-4 text-[11px] uppercase tracking-[0.24em] font-medium border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] hover:border-[var(--accent)] transition-all"
            >
              <span>Explore All Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </EditorialReveal>
        </div>

        {/* Full-width Editorial Project Spreads */}
        <div className="space-y-14 sm:space-y-20">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isLandscape = project.image.aspect === 'landscape';
            const reverse = idx % 2 === 1;

            return (
              <EditorialReveal key={project.id} delay={0.05}>
                <div className="group border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden">
                  {isLandscape ? (
                    /* Native 2:1 Panoramic Full-Width Spread */
                    <div>
                      <Tilt3D maxTilt={2.5} scaleOnHover={1.008}>
                        <LazyImage
                          src={project.image.src}
                          alt={project.image.alt}
                          width={project.image.width}
                          height={project.image.height}
                          objectPosition={project.image.objectPosition}
                          className="w-full aspect-[2/1] max-h-[580px]"
                          imgClassName="group-hover:scale-[1.03] transition-transform duration-700"
                        />
                      </Tilt3D>
                      <div className="p-6 sm:p-10 grid md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-8 space-y-2.5">
                          <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
                            <span>{project.categoryLabel}</span>
                            <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                              <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
                              {project.location}
                            </span>
                          </div>
                          <h3 className="font-editorial text-3xl sm:text-4xl text-[var(--text-primary)]">
                            {project.title}
                          </h3>
                          <p className="text-sm sm:text-base text-[var(--text-secondary)] font-light max-w-2xl">
                            {project.subtitle}
                          </p>
                        </div>
                        <div className="md:col-span-4 flex md:justify-end">
                          <Link
                            to={`/stories/${project.storySlug}`}
                            className="inline-flex items-center gap-2.5 px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] hover:border-[var(--accent)] transition-all"
                          >
                            <span>View Project</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Wide Split Editorial Spread for Portrait Photography */
                    <div className="grid lg:grid-cols-12 items-stretch">
                      <div
                        className={`lg:col-span-7 p-4 sm:p-8 bg-[var(--bg-gallery)] flex items-center justify-center gap-4 ${
                          reverse ? 'lg:order-2' : ''
                        }`}
                      >
                        <div className={project.secondaryImage ? 'w-7/12' : 'w-full max-w-md'}>
                          <Tilt3D maxTilt={4}>
                            <LazyImage
                              src={project.image.src}
                              alt={project.image.alt}
                              width={project.image.width}
                              height={project.image.height}
                              objectPosition={project.image.objectPosition}
                              className="aspect-[4/5] shadow-[var(--card-shadow)]"
                              imgClassName="group-hover:scale-[1.03] transition-transform duration-700"
                            />
                          </Tilt3D>
                        </div>
                        {project.secondaryImage && (
                          <div className="w-5/12 hidden sm:block pt-10">
                            <Tilt3D maxTilt={5}>
                              <LazyImage
                                src={project.secondaryImage.src}
                                alt={project.secondaryImage.alt}
                                width={project.secondaryImage.width}
                                height={project.secondaryImage.height}
                                objectPosition={project.secondaryImage.objectPosition}
                                className="aspect-[4/5] border border-[var(--border-subtle)] shadow-[var(--card-shadow)]"
                              />
                            </Tilt3D>
                          </div>
                        )}
                      </div>

                      <div
                        className={`lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between gap-8 ${
                          reverse ? 'lg:order-1' : ''
                        }`}
                      >
                        <div className="space-y-4">
                          <span className="text-[11px] uppercase tracking-[0.26em] text-[var(--accent)] block">
                            {project.categoryLabel}
                          </span>
                          <h3 className="font-editorial text-3xl sm:text-5xl leading-[1.06] text-[var(--text-primary)]">
                            {project.title}
                          </h3>
                          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
                            <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
                            <span>{project.location}</span>
                          </p>
                          <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] font-light pt-2">
                            {project.subtitle}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                          <Link
                            to={`/stories/${project.storySlug}`}
                            className="inline-flex items-center gap-2.5 px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors"
                          >
                            <span>Explore Story</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                          <Link
                            to={`/services/${project.category}`}
                            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                          >
                            <span>Service Page</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
