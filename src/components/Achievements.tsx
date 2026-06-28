import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Award,
  TrendingUp,
  FileCheck,
  Trophy,
  Shield,
  Code2,
  Users,
  Zap,
} from "lucide-react";
import { achievements } from "../data/achievements";
import { fadeUp, staggerContainer, cardVariant } from "../utils/animations";

const iconComponents: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Award,
  TrendingUp,
  FileCheck,
  Trophy,
  Shield,
  Code2,
  Users,
  Zap,
};

export default function Achievements() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="achievements" className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-950">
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
            Milestones
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
            Key{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Achievements
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Quantifiable results, competition wins, and professional milestones that demonstrate
            real-world analytical impact in financial services contexts.
          </p>
        </motion.div>

        {/* Achievement Cards — Timeline style */}
        <div className="relative">
          {/* Center line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500 via-indigo-400 to-transparent transform -translate-x-1/2" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-8"
          >
            {achievements.map((achievement, index) => {
              const Icon = iconComponents[achievement.icon] || Award;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={achievement.id}
                  variants={cardVariant}
                  className={`relative md:flex ${isLeft ? "md:justify-end md:pr-12" : "md:justify-start md:pl-12"} md:w-1/2 ${isLeft ? "md:ml-0" : "md:ml-auto"}`}
                >
                  {/* Timeline dot (desktop) */}
                  <div
                    className={`hidden md:flex absolute top-6 ${isLeft ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"} w-6 h-6 rounded-full bg-gradient-to-br ${achievement.color} border-2 border-white dark:border-slate-950 items-center justify-center z-10`}
                  >
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-lg hover:shadow-violet-500/5 transition-all w-full"
                  >
                    {/* Icon & Date */}
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center`}
                      >
                        <Icon size={18} className="text-white" />
                      </div>
                      <div className="flex items-center gap-2">
                        {achievement.metric && (
                          <span className="px-3 py-1 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold rounded-lg">
                            {achievement.metric}
                          </span>
                        )}
                        <span className="text-slate-400 dark:text-slate-500 text-xs">
                          {achievement.date}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex items-start gap-2 mb-2">
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 text-xs rounded-md whitespace-nowrap">
                        {achievement.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                      {achievement.description}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Summary */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: "4", label: "Finance Simulations", color: "from-violet-500 to-purple-600" },
            { value: "0.91", label: "AUC-ROC Score", color: "from-emerald-500 to-teal-600" },
            { value: "Top 30", label: "SIH 2023 & 2024", color: "from-amber-500 to-orange-600" },
            { value: "98%", label: "Data Integrity", color: "from-blue-500 to-cyan-600" },
          ].map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -4 }}
              className="bg-white dark:bg-slate-800/50 rounded-2xl p-6 text-center border border-slate-200/50 dark:border-slate-700/50"
            >
              <div
                className={`text-3xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-1`}
              >
                {item.value}
              </div>
              <div className="text-slate-500 dark:text-slate-400 text-sm">{item.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
