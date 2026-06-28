import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Search, Filter, TrendingUp, Star } from "lucide-react";
import { projects, projectCategories } from "../data/projects";
import { fadeUp, staggerContainer, cardVariant } from "../utils/animations";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === "All" || project.category.includes(selectedCategory);
    const matchesSearch =
      searchQuery === "" ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      project.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFeatured = !showFeaturedOnly || project.featured;
    return matchesCategory && matchesSearch && matchesFeatured;
  });

  const openProject = projects.find((p) => p.id === selectedProject);

  return (
    <section id="projects" className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          className="text-center mb-12"
        >
          <span className="text-violet-600 dark:text-violet-400 text-sm font-semibold tracking-wider uppercase">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
            Featured{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            End-to-end analytical pipelines, ML models, compliance dashboards, and automation
            frameworks — all built with real financial services applications in mind.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mb-8 space-y-4"
        >
          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search projects, technologies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 transition-all"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md"
                    : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-violet-400"
                }`}
              >
                {cat}
              </button>
            ))}
            <button
              onClick={() => setShowFeaturedOnly(!showFeaturedOnly)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                showFeaturedOnly
                  ? "bg-amber-500 text-white shadow-md"
                  : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-amber-400"
              }`}
            >
              <Star size={12} className={showFeaturedOnly ? "fill-white" : ""} />
              Featured
            </button>
          </div>

          <p className="text-center text-xs text-slate-400">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
        </motion.div>

        {/* Project Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariant}
                layout
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -6 }}
                className="group bg-white dark:bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-xl hover:shadow-violet-500/10 transition-all cursor-pointer"
                onClick={() => setSelectedProject(project.id)}
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-slate-700 dark:to-slate-600">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                    }}
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    {project.featured && (
                      <span className="flex items-center gap-1 px-2 py-1 bg-amber-500 text-white text-xs font-bold rounded-lg">
                        <Star size={10} className="fill-white" />
                        Featured
                      </span>
                    )}
                    <span className="px-2 py-1 bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-lg">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Categories */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.category.slice(0, 3).map((cat) => (
                      <span
                        key={cat}
                        className="px-2 py-0.5 bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400 text-xs font-medium rounded-md"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2 line-clamp-2 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Key Metrics */}
                  {project.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.metrics.slice(0, 2).map((metric) => (
                        <div
                          key={metric.label}
                          className="flex items-center gap-1 px-2 py-1 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg"
                        >
                          <TrendingUp size={10} className="text-emerald-500" />
                          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                            {metric.value}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {metric.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 text-xs rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700/50 text-slate-500 dark:text-slate-500 text-xs rounded-md">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Card Actions Footer */}
                  {(project.github || project.liveDemo) && (
                    <div className="flex gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/50 justify-end">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-lg transition-colors"
                        >
                          <GithubIcon />
                          Code
                        </a>
                      )}
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold rounded-lg transition-colors"
                        >
                          <ExternalLink size={12} className="text-white" />
                          Demo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Filter size={48} className="text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <p className="text-slate-500 dark:text-slate-400">
              No projects found matching your criteria. Try adjusting the filters.
            </p>
          </motion.div>
        )}
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && openProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-800 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              {/* Modal Image */}
              <div className="relative h-56 bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-slate-700 dark:to-slate-600 rounded-t-3xl overflow-hidden">
                <img
                  src={openProject.image}
                  alt={openProject.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white transition-colors"
                >
                  ✕
                </button>
                <div className="absolute bottom-4 left-6">
                  <div className="flex gap-2 mb-2">
                    {openProject.featured && (
                      <span className="flex items-center gap-1 px-2 py-1 bg-amber-500 text-white text-xs font-bold rounded-lg">
                        <Star size={10} className="fill-white" />
                        Featured
                      </span>
                    )}
                    <span className="px-2 py-1 bg-white/20 text-white text-xs rounded-lg">
                      {openProject.year}
                    </span>
                  </div>
                  <h2 className="text-white font-bold text-xl">{openProject.title}</h2>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                {/* Categories & Links */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex flex-wrap gap-2">
                    {openProject.category.map((cat) => (
                      <span
                        key={cat}
                        className="px-2 py-1 bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400 text-xs font-medium rounded-lg"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {openProject.github && (
                      <a
                        href={openProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white text-xs font-medium rounded-lg transition-colors"
                      >
                        <GithubIcon />
                        GitHub
                      </a>
                    )}
                    {openProject.liveDemo && (
                      <a
                        href={openProject.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-violet-600 hover:bg-violet-700 text-white text-xs font-medium rounded-lg transition-colors"
                      >
                        <ExternalLink size={12} className="text-white" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-2">Overview</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {openProject.description}
                  </p>
                </div>

                {/* Problem & Solution */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-rose-50 dark:bg-rose-900/10 rounded-xl p-4 border border-rose-100 dark:border-rose-900/30">
                    <h4 className="font-bold text-rose-700 dark:text-rose-400 text-sm mb-2">
                      🎯 Problem Statement
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                      {openProject.problem}
                    </p>
                  </div>
                  <div className="bg-emerald-50 dark:bg-emerald-900/10 rounded-xl p-4 border border-emerald-100 dark:border-emerald-900/30">
                    <h4 className="font-bold text-emerald-700 dark:text-emerald-400 text-sm mb-2">
                      💡 Solution
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                      {openProject.solution}
                    </p>
                  </div>
                </div>

                {/* Metrics */}
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-3">
                    Key Metrics
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {openProject.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-3 text-center border border-violet-100/50 dark:border-slate-600"
                      >
                        <div className="text-lg font-bold text-violet-700 dark:text-violet-400">
                          {metric.value}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-3">
                    Key Features
                  </h4>
                  <ul className="space-y-1.5">
                    {openProject.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400"
                      >
                        <span className="text-violet-500 mt-0.5">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Results */}
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-3">
                    Results & Impact
                  </h4>
                  <div className="space-y-2">
                    {openProject.results.map((result, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 px-3 py-2 bg-emerald-50 dark:bg-emerald-900/10 rounded-lg border border-emerald-100 dark:border-emerald-900/30"
                      >
                        <span className="text-emerald-500 text-sm mt-0.5">📈</span>
                        <p className="text-xs text-slate-700 dark:text-slate-300">{result}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-3">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {openProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300 text-xs font-medium rounded-lg border border-violet-200/50 dark:border-violet-700/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
