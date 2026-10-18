import { useState } from 'react';
import {
  CheckCircle,
  Eye,
  Layers,
  ArrowUpRight,
  Sparkles,
  School,
  UtensilsCrossed,
  Building2,
  Home,
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', 'School Websites', 'Food & Ordering', 'Construction', 'Real Estate'];

  const filteredProjects = FEATURED_PROJECTS.filter((project) => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'School Websites') return project.category.includes('School');
    if (selectedFilter === 'Food & Ordering') return project.category.includes('Food');
    if (selectedFilter === 'Construction') return project.category.includes('Construction');
    if (selectedFilter === 'Real Estate') return project.category.includes('Real Estate');
    return true;
  });

  const getCategoryIcon = (category) => {
    if (category.includes('School')) return <School className="w-4 h-4 text-blue-400" />;
    if (category.includes('Food')) return <UtensilsCrossed className="w-4 h-4 text-amber-400" />;
    if (category.includes('Construction')) return <Building2 className="w-4 h-4 text-emerald-400" />;
    if (category.includes('Real Estate')) return <Home className="w-4 h-4 text-violet-400" />;
    return <Layers className="w-4 h-4 text-indigo-400" />;
  };

  return (
    <section id="work" className="py-24 sm:py-32 relative scroll-mt-20">
      <div
        className="absolute top-1/3 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono uppercase tracking-wider text-indigo-400 font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Selected Works</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-white">
              Purpose-built websites for industry &amp; commerce.
            </h2>
            <p className="font-body text-base sm:text-lg text-slate-300">
              A curated showcase of client-focused web platforms, from institutional portals to commercial food ordering and property solutions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedFilter(cat)}
                className={`text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 border ${
                  selectedFilter === cat
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
                    : 'bg-white/[0.03] text-slate-400 border-white/[0.08] hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-16 sm:space-y-24">
          {filteredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <article
                key={project.id}
                className="group relative rounded-3xl p-6 sm:p-8 lg:p-10 bg-gradient-to-b from-white/[0.03] to-white/[0.01] border border-white/[0.08] hover:border-white/[0.16] transition-all duration-300 shadow-2xl"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    isReversed ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono font-medium text-slate-200">
                        {getCategoryIcon(project.category)}
                        <span>{project.category}</span>
                      </div>
                      <span className="text-xs font-mono text-slate-400">
                        {project.badge}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-white group-hover:text-indigo-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-cyan-400">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="font-body text-slate-300 text-sm sm:text-base leading-relaxed">
                      {project.description}
                    </p>

                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-medium">
                        Key Features Implemented:
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-300">
                        {project.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-300 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 pt-4 border-t border-white/[0.08]">
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(project)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Inspect Prototype Details</span>
                      </button>

                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors"
                      >
                        <span>Discuss Similar Project</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                      </a>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0c0f17] shadow-2xl">
                      <div className="flex items-center justify-between px-4 py-2.5 bg-[#090b10] border-b border-white/[0.08]">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                        </div>
                        <div className="flex-1 max-w-xs mx-4 text-center">
                          <div className="px-3 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-[11px] font-mono text-slate-400 truncate">
                            {project.mockupData.url}
                          </div>
                        </div>
                        <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider font-semibold">
                          Preview
                        </span>
                      </div>

                      <div className="p-5 sm:p-7 min-h-[310px] flex flex-col justify-between bg-gradient-to-br from-[#0c0f17] via-[#111624] to-[#0a0d14]">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                              {project.mockupData.stat1}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                              {project.mockupData.stat2}
                            </span>
                          </div>

                          <h4 className="font-display font-bold text-lg sm:text-xl text-white">
                            {project.mockupData.headline}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-300">
                            {project.mockupData.subline}
                          </p>
                        </div>

                        {project.id === 'school-portal' && (
                          <div className="grid grid-cols-2 gap-3 mt-4">
                            <div className="p-3 rounded-lg bg-blue-950/30 border border-blue-500/20 space-y-1">
                              <span className="text-[11px] font-mono text-blue-400">Admissions Portal</span>
                              <div className="text-xs text-white font-medium">Fall 2026 Registration</div>
                              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mt-2">
                                <div className="bg-blue-400 h-full w-3/4 rounded-full" />
                              </div>
                            </div>
                            <div className="p-3 rounded-lg bg-indigo-950/30 border border-indigo-500/20 space-y-1">
                              <span className="text-[11px] font-mono text-indigo-400">Academic Calendar</span>
                              <div className="text-xs text-white font-medium">Upcoming Exams &amp; Events</div>
                              <span className="text-[10px] text-slate-400">12 Scheduled Milestones</span>
                            </div>
                          </div>
                        )}

                        {project.id === 'food-ordering' && (
                          <div className="mt-4 p-3 rounded-xl bg-amber-950/20 border border-amber-500/20 space-y-2">
                            <div className="flex justify-between items-center text-xs">
                              <span className="font-medium text-amber-300">Artisan Sourdough Loaf (Box of 12)</span>
                              <span className="font-mono text-white">$48.00</span>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] text-slate-300">
                              <span className="px-1.5 py-0.5 rounded bg-white/10">Gluten-Free Option</span>
                              <span className="px-1.5 py-0.5 rounded bg-white/10">Organic Rye</span>
                              <span className="text-emerald-400 ml-auto">In Stock for Delivery</span>
                            </div>
                          </div>
                        )}

                        {project.id === 'construction-development' && (
                          <div className="mt-4 grid grid-cols-3 gap-2">
                            <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-center">
                              <div className="text-xs font-bold text-white">Commercial</div>
                              <div className="text-[10px] text-slate-400">Build Sector</div>
                            </div>
                            <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-center">
                              <div className="text-xs font-bold text-emerald-400">ISO 9001</div>
                              <div className="text-[10px] text-slate-400">Safety Compliant</div>
                            </div>
                            <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-center">
                              <div className="text-xs font-bold text-white">RFP Tender</div>
                              <div className="text-[10px] text-slate-400">Estimator</div>
                            </div>
                          </div>
                        )}

                        {project.id === 'real-estate-platform' && (
                          <div className="mt-4 p-3 rounded-xl bg-violet-950/20 border border-violet-500/20 space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-violet-300">The Glasshouse Penthouse</span>
                              <span className="font-mono text-white">$1,450,000</span>
                            </div>
                            <div className="flex items-center gap-3 text-[11px] text-slate-300">
                              <span>3 Beds</span>
                              <span>•</span>
                              <span>3.5 Baths</span>
                              <span>•</span>
                              <span>3,200 sq.ft</span>
                              <span className="ml-auto text-violet-400 font-medium">Virtual Tour Ready</span>
                            </div>
                          </div>
                        )}

                        <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
                          <span className="truncate max-w-[240px]">Component: {project.id}.jsx</span>
                          <span className="text-indigo-400">React + REST API</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeModalProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="relative w-full max-w-2xl bg-[#0e121b] border border-white/20 rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between pb-4 border-b border-white/10">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-semibold">
                  {activeModalProject.category}
                </span>
                <h3 id="modal-title" className="font-display font-bold text-xl sm:text-2xl text-white mt-1">
                  {activeModalProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <div className="py-5 space-y-5">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-medium mb-2">
                  Project Architectural Overview
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeModalProject.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-medium mb-2">
                  Component Preview Snippet
                </h4>
                <pre className="p-4 rounded-xl bg-black/50 border border-white/10 text-xs font-mono text-cyan-300 overflow-x-auto">
                  {activeModalProject.mockupData.previewSnippet}
                </pre>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-medium mb-2">
                  Technologies Employed
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs font-mono text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400">
                Status: {activeModalProject.status}
              </span>
              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
