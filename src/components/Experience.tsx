import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { MapPin, Calendar, ChevronRight, Briefcase, Star, ExternalLink } from "lucide-react";
import { experiences, simulations } from "../data/experience";
import { fadeUp, staggerContainer, cardVariant } from "../utils/animations";

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="experience" className="py-20 lg:py-28 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <span className="text-violet-600 dark:text-violet-400 text-sm font-semibold tracking-wider uppercase">
            Career Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
            Professional{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Hands-on experience across analytics coordination, compliance reporting, and four
            prestigious financial-services simulations at Goldman Sachs, EY, Standard Chartered, and
            Deloitte.
          </p>
        </motion.div>

        {/* Professional Experience Timeline */}
        <div className="mb-20">
          <motion.h3
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            className="text-xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-2"
          >
            <Briefcase size={20} className="text-violet-500" />
            Professional Experience
          </motion.h3>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500 via-indigo-400 to-transparent" />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="space-y-8"
            >
              {experiences.map((exp) => (
                <motion.div
                  key={exp.id}
                  variants={cardVariant}
                  className="relative pl-16 md:pl-20"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-6 top-6 w-5 h-5 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 border-2 border-white dark:border-slate-900 flex items-center justify-center z-10">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>

                  {/* Content Card */}
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 hover:shadow-lg hover:shadow-violet-500/5 transition-all"
                  >
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-bold text-slate-900 dark:text-white text-base">
                            {exp.role}
                          </h3>
                          <span className="px-2 py-0.5 bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-400 text-xs font-medium rounded-full">
                            {exp.type}
                          </span>
                        </div>
                        <p className="text-violet-600 dark:text-violet-400 font-semibold text-sm mt-1">
                          {exp.company}
                        </p>
                        <div className="flex items-center gap-4 mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                          <span className="flex items-center gap-1">
                            <MapPin size={12} />
                            {exp.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {exp.startDate} — {exp.endDate}
                          </span>
                        </div>
                      </div>
                      {exp.impact && (
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200/50 dark:border-emerald-800/50 rounded-xl px-3 py-2 text-center">
                          <div className="text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                            {exp.impact}
                          </div>
                          <div className="text-slate-400 text-xs">Key Impact</div>
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Responsibilities */}
                    <div className="mb-4">
                      <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-2">
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-1.5">
                        {exp.responsibilities.map((resp, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                            <ChevronRight size={12} className="text-violet-500 mt-0.5 flex-shrink-0" />
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Achievements */}
                    <div className="mb-4">
                      <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-2">
                        Achievements
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.achievements.map((ach, i) => (
                          <span
                            key={i}
                            className="flex items-center gap-1 px-2 py-1 bg-white dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-xs rounded-lg border border-slate-200 dark:border-slate-600"
                          >
                            <Star size={10} className="text-amber-500 fill-amber-500" />
                            {ach}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-2">
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-400 text-xs font-medium rounded-md border border-violet-200/50 dark:border-violet-700/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Financial Services Simulations */}
        <div>
          <motion.h3
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            className="text-xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2"
          >
            <Star size={20} className="text-amber-500 fill-amber-500" />
            Financial Services Simulations
          </motion.h3>
          <motion.p
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            className="text-slate-500 dark:text-slate-400 text-sm mb-8"
          >
            Completed 4 prestigious industry simulations — direct exposure to credit risk, compliance,
            technology risk, and enterprise data analytics workflows.
          </motion.p>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid md:grid-cols-2 gap-6"
          >
            {simulations.map((sim) => (
              <motion.div
                key={sim.id}
                variants={cardVariant}
                whileHover={{ y: -4 }}
                className="bg-gradient-to-br from-slate-50 to-violet-50/30 dark:from-slate-800 dark:to-slate-700/50 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{sim.role}</h4>
                    <p className="text-violet-600 dark:text-violet-400 text-xs font-semibold mt-0.5">
                      {sim.company}
                    </p>
                  </div>
                  <span className="px-2 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-medium rounded-lg whitespace-nowrap">
                    {sim.startDate}
                  </span>
                </div>

                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed mb-3">
                  {sim.description}
                </p>

                {sim.impact && (
                  <div className="mb-3 px-3 py-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200/50 dark:border-emerald-800/50">
                    <p className="text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
                      💡 {sim.impact}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between flex-wrap gap-3 mt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {sim.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-white dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 text-xs rounded-md border border-slate-200 dark:border-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {sim.href && (
                    <a
                      href={sim.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-750 dark:text-violet-400 dark:hover:text-violet-300 transition-colors"
                    >
                      View Certificate
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
