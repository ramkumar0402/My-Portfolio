import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap, Target, Lightbulb, Heart, MapPin, Calendar, BookOpen } from "lucide-react";
import { personal } from "../data/personal";
import { education } from "../data/education";
import { stats } from "../data/achievements";
import { coreCompetencies } from "../data/skills";
import { fadeUp, staggerContainer, cardVariant } from "../utils/animations";

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const edu = education[0];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <span className="text-violet-600 dark:text-violet-400 text-sm font-semibold tracking-wider uppercase">
            Who I Am
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
            About{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Data Analytics & AI professional passionate about transforming complex data into strategic
            business insights for financial services.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={cardVariant}
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 rounded-2xl p-4 text-center border border-violet-100/50 dark:border-slate-600/50"
            >
              <div className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-tight">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Story */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <motion.div variants={fadeUp} className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-violet-100 dark:bg-violet-900/40 rounded-xl flex items-center justify-center">
                  <Lightbulb className="text-violet-600 dark:text-violet-400" size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">My Journey</h3>
              </div>
              <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                {personal.about.split("\n\n").map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            {/* Values & Goals */}
            <motion.div variants={cardVariant} className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  Icon: Target,
                  title: "Career Goal",
                  text: "Join a world-class financial services firm as a Data Analytics / AI professional, driving compliance, credit risk, and business intelligence at scale.",
                  color: "text-violet-500",
                  bg: "bg-violet-50 dark:bg-violet-900/20",
                },
                {
                  Icon: Heart,
                  title: "Passion",
                  text: "Building end-to-end analytical pipelines, ML risk models, and RPA automation that solve real business problems in regulated financial environments.",
                  color: "text-rose-500",
                  bg: "bg-rose-50 dark:bg-rose-900/20",
                },
                {
                  Icon: BookOpen,
                  title: "Learning",
                  text: "Continuously upskilling in Generative AI, advanced financial modelling, and cloud-native data platforms to stay at the frontier of analytics.",
                  color: "text-emerald-500",
                  bg: "bg-emerald-50 dark:bg-emerald-900/20",
                },
                {
                  Icon: GraduationCap,
                  title: "Education",
                  text: "B.Tech Computer Science & Engineering | Minor: Data Science | Sharda University | CGPA: 7.6",
                  color: "text-amber-500",
                  bg: "bg-amber-50 dark:bg-amber-900/20",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className={`${item.bg} rounded-xl p-4 border border-slate-100 dark:border-slate-700/50`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <item.Icon size={18} className={item.color} />
                    <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">{item.text}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Education & Competencies */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-6"
          >
            {/* Education Card */}
            <motion.div
              variants={cardVariant}
              className="bg-gradient-to-br from-slate-50 to-violet-50/50 dark:from-slate-800 dark:to-slate-700/50 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-600/50"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-violet-100 dark:bg-violet-900/40 rounded-xl flex items-center justify-center">
                  <GraduationCap className="text-violet-600 dark:text-violet-400" size={20} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Education</h3>
              </div>

              <div className="space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{edu.degree}</h4>
                    <p className="text-violet-600 dark:text-violet-400 text-sm font-medium">{edu.major}</p>
                    {edu.specialization && (
                      <p className="text-slate-500 dark:text-slate-400 text-xs">Specialization: {edu.specialization}</p>
                    )}
                  </div>
                  <span className="bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 text-xs font-bold px-2 py-1 rounded-lg whitespace-nowrap">
                    CGPA: {edu.cgpa}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs mt-2">
                  <MapPin size={12} />
                  {edu.institution}, {edu.location}
                </div>
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs">
                  <Calendar size={12} />
                  {edu.startDate} — {edu.endDate}
                </div>

                <div className="mt-3">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Key Coursework:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.relevantCoursework.map((course) => (
                      <span
                        key={course}
                        className="px-2 py-0.5 bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-md border border-slate-200 dark:border-slate-600"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Core Competencies */}
            <motion.div
              variants={cardVariant}
              className="bg-gradient-to-br from-slate-50 to-indigo-50/50 dark:from-slate-800 dark:to-slate-700/50 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-600/50"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Core Competencies
              </h3>
              <div className="flex flex-wrap gap-2">
                {coreCompetencies.map((comp, i) => (
                  <motion.span
                    key={comp}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1.5 bg-gradient-to-r from-violet-600/10 to-indigo-600/10 dark:from-violet-600/20 dark:to-indigo-600/20 text-violet-700 dark:text-violet-300 text-xs font-semibold rounded-lg border border-violet-200/50 dark:border-violet-700/50 cursor-default"
                  >
                    {comp}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Quick Facts */}
            <motion.div
              variants={cardVariant}
              className="bg-gradient-to-br from-slate-50 to-violet-50/50 dark:from-slate-800 dark:to-slate-700/50 rounded-2xl p-6 border border-slate-200/50 dark:border-slate-600/50"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Quick Facts</h3>
              <div className="space-y-3">
                {[
                  { label: "Location", value: personal.location },
                  { label: "Status", value: "B.Tech" },
                  { label: "Specialisation", value: "Data Analytics, AI & Credit Risk" },
                  {
                    label: "Financial Simulations",
                    value: "Goldman Sachs, EY, Standard Chartered, Deloitte",
                  },
                  { label: "Email", value: personal.email },
                ].map((fact) => (
                  <div key={fact.label} className="flex items-start gap-3">
                    <span className="text-violet-500 text-sm mt-0.5">▸</span>
                    <div>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                        {fact.label}:{" "}
                      </span>
                      <span className="text-sm text-slate-700 dark:text-slate-300">{fact.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
