import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Code2,
  BarChart3,
  Brain,
  Sparkles,
  Database,
  Cloud,
  Briefcase,
  Terminal,
  TrendingUp,
  Cpu,
  Bot,
  Wrench,
  LineChart,
} from "lucide-react";
import { skillCategories } from "../data/skills";
import { fadeUp, staggerContainer, cardVariant } from "../utils/animations";

const iconComponents: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Code2,
  BarChart3,
  Brain,
  Sparkles,
  Database,
  Cloud,
  Briefcase,
  Terminal,
  TrendingUp,
  Cpu,
  Bot,
  Wrench,
  LineChart,
};

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-950">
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
            Technical Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
            Skills &{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Competencies
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit spanning data analytics, machine learning, business intelligence,
            compliance, and cloud technologies — all applied in financial services contexts.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          <motion.button
            variants={cardVariant}
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeCategory === null
                ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg"
                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-violet-400"
              }`}
          >
            All Skills
          </motion.button>
          {skillCategories.map((cat) => {
            const Icon = iconComponents[cat.icon] || Code2;
            return (
              <motion.button
                key={cat.category}
                variants={cardVariant}
                onClick={() => setActiveCategory(cat.category === activeCategory ? null : cat.category)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeCategory === cat.category
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg"
                    : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-violet-400"
                  }`}
              >
                <Icon size={14} />
                {cat.category}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skill Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {skillCategories
            .filter((cat) => !activeCategory || cat.category === activeCategory)
            .map((category) => {
              const Icon = iconComponents[category.icon] || Code2;
              return (
                <motion.div
                  key={category.category}
                  variants={cardVariant}
                  whileHover={{ y: -4 }}
                  className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-xl hover:shadow-violet-500/5 transition-shadow"
                >
                  {/* Category Header */}
                  <div className="flex items-start gap-3.5 mb-5">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center flex-shrink-0 mt-0.5`}
                    >
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-950 dark:text-white text-sm leading-tight">
                        {category.category}
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400 text-xs mt-1 leading-snug">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <motion.span
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: i * 0.03 }}
                        whileHover={{ y: -1, scale: 1.03 }}
                        className="px-2.5 py-1 bg-slate-100/60 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-lg border border-slate-200/60 dark:border-slate-700/50 hover:border-violet-500/40 hover:text-violet-600 dark:hover:text-violet-400 transition-all cursor-default"
                      >
                        {skill.name}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
        </motion.div>

        {/* Tech Stack Pills */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mt-16 text-center"
        >
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
            Technology Ecosystem
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Python", "SQL", "Power BI", "Advanced Excel", "Tableau", "GCP BigQuery",
              "XGBoost", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "SMOTE",
              "Power Automate", "AWS S3", "Oracle OCI", "SAP", "Git", "SharePoint",
              "Isolation Forest", "Prompt Engineering", "OCI GenAI", "YOLO", "OpenCV",
              "Financial Modelling", "DCF", "WACC", "Logistic Regression",
            ].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.02 }}
                whileHover={{ scale: 1.08, y: -2 }}
                className="px-3 py-1.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-400 transition-all cursor-default shadow-sm"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
