export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  metric?: string;
  icon: string;
  color: string;
}

export const achievements: Achievement[] = [
  {
    id: "four-forage-simulations",
    title: "4 Financial Services Simulations Completed",
    description:
      "Only candidate with direct, documented exposure to credit review, technology risk, risk analytics, and enterprise data quality workflows prior to joining AmEx — completed Goldman Sachs, EY, Standard Chartered, and Deloitte simulations.",
    date: "2024–2026",
    category: "Professional",
    metric: "4 Simulations",
    icon: "Award",
    color: "from-violet-500 to-purple-600",
  },
  {
    id: "auc-roc-091",
    title: "AUC-ROC 0.91 on Production-Grade Credit Risk Model",
    description:
      "Built from scratch: credit scoring model (XGBoost + feature engineering on simulated financial transaction data) achieving AUC-ROC 0.91 for default prediction — production-grade credit risk model performance directly applicable to AmEx credit decisioning.",
    date: "2025",
    category: "Technical",
    metric: "AUC-ROC 0.91",
    icon: "TrendingUp",
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "annual-credit-review",
    title: "Annual Credit Review — Standard Chartered Simulation",
    description:
      "Conducted full annual credit review under Standard Chartered simulation: comprehensive quantitative + qualitative creditworthiness assessment, financial ratio analysis, and executive credit risk presentation.",
    date: "Jun 2026",
    category: "Finance",
    metric: "Full Credit Review",
    icon: "FileCheck",
    color: "from-blue-500 to-cyan-600",
  },
  {
    id: "smart-india-hackathon",
    title: "Top 30 Nationally — Smart India Hackathon 2023 & 2024",
    description:
      "Top 30 out of thousands of competing teams — led risk analytics and data modelling workstream both years. Demonstrated cross-functional collaboration, structured problem-solving, and analytical performance under pressure.",
    date: "2023 & 2024",
    category: "Competition",
    metric: "Top 30 Nationally",
    icon: "Trophy",
    color: "from-amber-500 to-orange-600",
  },
  {
    id: "data-integrity-98",
    title: "98% Data Integrity via Automated Governance Controls",
    description:
      "Built compliance risk monitoring dashboard achieving 98% data integrity across 500+ entity records; 40% reduction in manual QA effort via RPA-adjacent Python automation.",
    date: "2024",
    category: "Technical",
    metric: "98% Data Integrity",
    icon: "Shield",
    color: "from-rose-500 to-pink-600",
  },
  {
    id: "150-dsa-problems",
    title: "150+ DSA Problems Solved",
    description:
      "Solved 150+ Data Structures & Algorithms problems on LeetCode & Code360 — strong SQL and algorithmic problem-solving foundation directly applicable to data pipeline and analytics work.",
    date: "2023–2025",
    category: "Technical",
    metric: "150+ Problems",
    icon: "Code2",
    color: "from-indigo-500 to-violet-600",
  },
  {
    id: "cfr-compliance-coordinator",
    title: "Analytics & Compliance Reporting Coordinator",
    description:
      "Led compliance reporting operations at E-Cell managing 4 stakeholder-facing dashboards, coordinating with 3+ internal teams, and enforcing enterprise-grade data governance — reducing manual reporting effort by 25%.",
    date: "Oct 2024 – Feb 2025",
    category: "Leadership",
    metric: "25% Effort Reduction",
    icon: "Users",
    color: "from-sky-500 to-blue-600",
  },
  {
    id: "3m-records-automation",
    title: "Automated 3M+ Record Risk Classification Pipeline",
    description:
      "Built end-to-end AI workflow pipeline classifying 3M+ CFPB records by risk tier and product category; 35% improvement in detection recall and 40% reduction in processing time via automated handoff.",
    date: "2024",
    category: "Technical",
    metric: "3M+ Records",
    icon: "Zap",
    color: "from-yellow-500 to-orange-500",
  },
];

export const stats = [
  { label: "Financial Simulations", value: "4", icon: "Award" },
  { label: "Projects Completed", value: "10+", icon: "FolderKanban" },
  { label: "AUC-ROC Score", value: "0.91", icon: "TrendingUp" },
  { label: "Data Integrity", value: "98%", icon: "Shield" },
  { label: "Records Processed", value: "3M+", icon: "Database" },
  { label: "DSA Problems Solved", value: "150+", icon: "Code2" },
];
