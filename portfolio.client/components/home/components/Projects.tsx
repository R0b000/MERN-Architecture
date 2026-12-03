import React, { useEffect, useState } from 'react';

interface ProjectItem {
  category: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  images?: string[];
  githubUrl: string;
  liveUrl: string;
  progress?: string;
}

interface ProjectsProps {
  projects: ProjectItem[];
  onProjectClick?: () => void;
}

const getProjectImages = (project: ProjectItem): string[] => {
  const list = Array.isArray(project.images) ? project.images.filter(Boolean) : [];
  if (list.length > 0) return list;
  return project.imageUrl ? [project.imageUrl] : [];
};

const ProjectBanner: React.FC<{
  project: ProjectItem;
  onOpenFullscreen: (index: number) => void;
}> = ({ project, onOpenFullscreen }) => {
  const slides = getProjectImages(project);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setActiveIdx(0);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  if (slides.length === 0) {
    return (
      <div className="overflow-hidden aspect-video bg-white/5 flex items-center justify-center text-xs text-white/30">
        NO_PREVIEW
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpenFullscreen(activeIdx)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenFullscreen(activeIdx);
        }
      }}
      aria-label={`View ${project.title} image fullscreen`}
      className="relative overflow-hidden aspect-video bg-white/5 group/banner cursor-zoom-in"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {slides.map((src, idx) => (
        <img
          key={`${src}-${idx}`}
          src={src}
          alt={`${project.title} - view ${idx + 1}`}
          className={`card-img absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            idx === activeIdx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        />
      ))}

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
            }}
            aria-label="Previous project image"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 bg-black/70 border border-white/25 text-white text-xs flex items-center justify-center opacity-0 group-hover/banner:opacity-100 transition-opacity hover:bg-white hover:text-black"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((prev) => (prev + 1) % slides.length);
            }}
            aria-label="Next project image"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 bg-black/70 border border-white/25 text-white text-xs flex items-center justify-center opacity-0 group-hover/banner:opacity-100 transition-opacity hover:bg-white hover:text-black"
          >
            ›
          </button>

          <div className="absolute bottom-2 inset-x-3 z-20 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-1.5 bg-black/70 px-2 py-1 border border-white/15 pointer-events-auto">
              {slides.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx(dotIdx);
                  }}
                  aria-label={`Show slide ${dotIdx + 1}`}
                  className={`h-1.5 transition-all ${
                    dotIdx === activeIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] font-mono bg-black/75 border border-white/15 px-2 py-0.5 text-white/80">
              {activeIdx + 1}/{slides.length}
            </span>
          </div>
        </>
      )}
    </div>
  );
};

const renderProjectMeta = (project: ProjectItem) => {
  const isPrivate = project.tags?.some((t) => t.toLowerCase() === 'private');
  const isInProgress = project.progress?.toLowerCase() === 'in progress';

  return (
    <div className="flex flex-wrap items-center gap-2 mb-3">
      {isInProgress && (
        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5">
          In Progress
        </span>
      )}
      {isPrivate && (
        <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 bg-rose-500/10 border border-rose-500/30 px-2 py-0.5">
          Private Project
        </span>
      )}
      {project.tags.map((tag, tagIdx) => (
        <span key={tagIdx} className="text-xs border border-white/20 px-2 py-1">{tag}</span>
      ))}
    </div>
  );
};

const renderProjectLinks = (project: ProjectItem, onProjectClick?: () => void) => {
  const isPrivate = project.tags?.some((t) => t.toLowerCase() === 'private');
  return (
    <div className="flex flex-wrap gap-4">
      {project.githubUrl && (
        <a href={project.githubUrl} onClick={onProjectClick} target="_blank" rel="noreferrer" className="text-xs text-white hover:underline">
          GitHub →
        </a>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} onClick={onProjectClick} target="_blank" rel="noreferrer" className="text-xs text-white hover:underline">
          {isPrivate ? 'Private Portal →' : 'Live →'}
        </a>
      )}
    </div>
  );
};

const FEATURED_TITLE_PRIORITY = [
  'hrm & restaurant management suite',
  'himalaya online shop',
];

const getFeaturedPriority = (title: string): number => {
  const lower = title.toLowerCase();
  const idx = FEATURED_TITLE_PRIORITY.findIndex((target) => lower.includes(target));
  return idx === -1 ? Number.MAX_SAFE_INTEGER : idx;
};

export const Projects: React.FC<ProjectsProps> = ({ projects, onProjectClick }) => {
  const academicProjects = projects.filter(p => p.category === 'academic');
  const productionProjects = [...projects.filter(p => p.category !== 'academic')].sort(
    (a, b) => getFeaturedPriority(a.title) - getFeaturedPriority(b.title)
  );
  const featuredProjects = productionProjects.filter((p) => getFeaturedPriority(p.title) !== Number.MAX_SAFE_INTEGER);
  const otherProductionProjects = productionProjects.filter((p) => getFeaturedPriority(p.title) === Number.MAX_SAFE_INTEGER);
  const [lightbox, setLightbox] = useState<{ project: ProjectItem; index: number } | null>(null);

  const lightboxSlides = lightbox ? getProjectImages(lightbox.project) : [];

  useEffect(() => {
    if (!lightbox) return;
    const total = getProjectImages(lightbox.project).length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      else if (e.key === 'ArrowRight' && total > 1) {
        setLightbox((prev) => prev ? { ...prev, index: (prev.index + 1) % total } : null);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        setLightbox((prev) => prev ? { ...prev, index: (prev.index - 1 + total) % total } : null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <section id="projects" className="relative py-24 md:py-32 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="reveal flex items-center gap-4 mb-6">
          <span className="text-[#16A34A] text-sm">04 //</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">PROJECTS</h2>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>
        <div className="reveal text-sm text-[#16A34A] mb-12">
          // selected_work — production systems & academic builds
        </div>

        {/* Production & Featured Projects (First) */}
        {productionProjects.length > 0 && (
          <div className="mb-16">
            <h3 className="text-lg font-bold mb-8 flex items-center gap-3">
              <span className="text-[#16A34A]">//</span> FEATURED_&_PRODUCTION_BUILDS
            </h3>

            {featuredProjects.length > 0 && (
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {featuredProjects.map((project, idx) => (
                  <div key={`featured-${idx}`} className="reveal project-card border border-emerald-500/30 bg-black overflow-hidden group">
                    <ProjectBanner
                      project={project}
                      onOpenFullscreen={(slideIdx) => setLightbox({ project, index: slideIdx })}
                    />
                    <div className="p-6">
                      <div className="mb-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5">
                          Featured Production Build
                        </span>
                      </div>
                      {renderProjectMeta(project)}
                      <h4 className="text-xl font-bold mb-2">{project.title}</h4>
                      <p className="text-sm text-white/60 mb-4">{project.description}</p>
                      {renderProjectLinks(project, onProjectClick)}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {otherProductionProjects.length > 0 && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherProductionProjects.map((project, idx) => (
                  <div key={`prod-${idx}`} className="reveal project-card border border-white/10 bg-black overflow-hidden group">
                    <ProjectBanner
                      project={project}
                      onOpenFullscreen={(slideIdx) => setLightbox({ project, index: slideIdx })}
                    />
                    <div className="p-5">
                      {renderProjectMeta(project)}
                      <h4 className="text-lg font-bold mb-2">{project.title}</h4>
                      <p className="text-xs text-white/60 mb-3">{project.description}</p>
                      {renderProjectLinks(project, onProjectClick)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Academic Projects (After Production Builds) */}
        <div>
          {academicProjects.length > 0 && (
            <>
              <h3 className="text-lg font-bold mb-8 flex items-center gap-3">
                <span className="text-[#16A34A]">//</span> ACADEMIC_PROJECTS
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                {academicProjects.map((project, idx) => (
                  <div key={`acad-${idx}`} className="reveal project-card border border-white/10 bg-black overflow-hidden group">
                    <ProjectBanner
                      project={project}
                      onOpenFullscreen={(slideIdx) => setLightbox({ project, index: slideIdx })}
                    />
                    <div className="p-6">
                      {renderProjectMeta(project)}
                      <h4 className="text-xl font-bold mb-2">{project.title}</h4>
                      <p className="text-sm text-white/60 mb-4">{project.description}</p>
                      {renderProjectLinks(project, onProjectClick)}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {lightbox && lightboxSlides.length > 0 && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col justify-between p-4 md:p-6"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.project.title} Fullscreen Preview`}
        >
          <div
            className="flex items-center justify-between gap-4 text-xs"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-white/80 min-w-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>
              <span className="font-bold truncate text-[#16A34A]">// {lightbox.project.title}</span>
              {lightboxSlides.length > 1 && (
                <span className="text-white/50 shrink-0">
                  [{lightbox.index + 1} / {lightboxSlides.length}]
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="border border-white/30 px-3 py-1.5 text-white/80 hover:bg-white hover:text-black transition-all shrink-0"
            >
              CLOSE [ESC]
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-3 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxSlides[lightbox.index]}
              alt={`${lightbox.project.title} - view ${lightbox.index + 1}`}
              className="max-w-full max-h-[82vh] object-contain border border-white/15 bg-black"
            />

            {lightboxSlides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? { ...prev, index: (prev.index - 1 + lightboxSlides.length) % lightboxSlides.length }
                        : null
                    )
                  }
                  aria-label="Previous fullscreen image"
                  className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/80 border border-white/30 text-white text-lg flex items-center justify-center hover:bg-white hover:text-black transition-all"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev ? { ...prev, index: (prev.index + 1) % lightboxSlides.length } : null
                    )
                  }
                  aria-label="Next fullscreen image"
                  className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/80 border border-white/30 text-white text-lg flex items-center justify-center hover:bg-white hover:text-black transition-all"
                >
                  ›
                </button>
              </>
            )}
          </div>

          {lightboxSlides.length > 1 && (
            <div
              className="flex items-center justify-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              {lightboxSlides.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() =>
                    setLightbox((prev) => (prev ? { ...prev, index: dotIdx } : null))
                  }
                  aria-label={`Jump to image ${dotIdx + 1}`}
                  className={`h-2 transition-all ${
                    dotIdx === lightbox.index ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Projects;
