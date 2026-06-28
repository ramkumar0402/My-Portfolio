import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Brain,
  BarChart3,
  Sparkles,
  Cloud,
  Database,
  Code2,
  TrendingUp,
  Shield,
  AlertTriangle,
  Award,
} from "lucide-react";
import { certifications } from "../data/certifications";
import { fadeUp, staggerContainer, cardVariant } from "../utils/animations";

const iconComponents: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Brain,
  BarChart3,
  Sparkles,
  Cloud,
  Database,
  Code2,
  TrendingUp,
  Shield,
  AlertTriangle,
  Award,
  Table: Database,
};

export default function Certifications() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  const categories = Array.from(new Set(certifications.map((c) => c.category)));

  return (
    <section id="certifications" className="py-20 lg:py-28 bg-white dark:bg-slate-900">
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
            Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
            Certifications &{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Development
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Industry-recognised certifications from Oracle, Google, AWS, SAP, Goldman Sachs, Standard
            Chartered, EY, and Deloitte — validating expertise in AI, cloud, analytics, and financial
            services.
          </p>
        </motion.div>

        {/* Category Summary */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => {
            const count = certifications.filter((c) => c.category === category).length;
            return (
              <motion.div
                key={category}
                variants={cardVariant}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 rounded-xl border border-violet-100/50 dark:border-slate-600/50"
              >
                <span className="text-violet-600 dark:text-violet-400 font-bold text-sm">{count}</span>
                <span className="text-slate-600 dark:text-slate-400 text-sm">{category}</span>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Certification Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {certifications.map((cert) => {
            const Icon = iconComponents[cert.icon] || Award;
            return (
              <motion.div
                key={cert.id}
                variants={cardVariant}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl hover:shadow-violet-500/10 transition-all"
              >
                {/* Card Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center flex-shrink-0 shadow-lg`}
                  >
                    <Icon size={22} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-tight mb-1 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                      {cert.name}
                    </h3>
                    <p className="text-violet-600 dark:text-violet-400 text-xs font-semibold">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                {/* Meta */}
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 text-xs rounded-lg">
                    {cert.category}
                  </span>
                  <span className="text-slate-400 dark:text-slate-500 text-xs font-medium">
                    📅 {cert.date}
                  </span>
                </div>

                {/* Description */}
                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed mb-4">
                  {cert.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-violet-900/20 dark:to-indigo-900/20 text-violet-700 dark:text-violet-300 text-xs rounded-md border border-violet-200/50 dark:border-violet-700/50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Credential Link */}
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex items-center gap-1 text-xs text-violet-600 dark:text-violet-400 hover:underline"
                  >
                    View Credential →
                  </a>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Total Count */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl">
            <Award size={20} className="text-white" />
            <span className="text-white font-bold">
              {certifications.length} Certifications & Professional Development Credentials
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
