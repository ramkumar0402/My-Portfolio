export interface Skill {
  name: string;
  level?: number; // 0-100 (optional)
  icon?: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  icon: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    description: "Core languages for analytics, scripting, and ML pipelines.",
    icon: "Code2",
    color: "from-violet-500 to-purple-600",
    skills: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 88 },
      { name: "DAX", level: 80 },
      { name: "M (Power Query)", level: 78 },
      { name: "Markdown", level: 85 },
    ],
  },
  {
    category: "Data Analytics",
    description: "End-to-end analysis, statistical inference, and KPI design.",
    icon: "BarChart3",
    color: "from-blue-500 to-cyan-600",
    skills: [
      { name: "Exploratory Data Analysis (EDA)", level: 92 },
      { name: "Statistical & Trend Analysis", level: 90 },
      { name: "KPI Framework Design", level: 85 },
      { name: "Credit Risk Monitoring", level: 90 },
      { name: "Fraud Risk Analytics", level: 88 },
      { name: "Compliance & Regulatory Reporting", level: 87 },
    ],
  },
  {
    category: "Business Intelligence",
    description: "Executive dashboards and decision-support tools.",
    icon: "LineChart",
    color: "from-emerald-500 to-teal-600",
    skills: [
      { name: "Power BI", level: 92 },
      { name: "DAX", level: 80 },
      { name: "Tableau", level: 80 },
      { name: "Looker", level: 72 },
      { name: "Power Query", level: 85 },
      { name: "Advanced Excel", level: 95 },
    ],
  },
  {
    category: "Machine Learning",
    description: "Supervised, unsupervised, and applied ML techniques.",
    icon: "Brain",
    color: "from-rose-500 to-pink-600",
    skills: [
      { name: "Logistic Regression", level: 90 },
      { name: "XGBoost", level: 85 },
      { name: "Isolation Forest", level: 82 },
      { name: "Random Forest", level: 83 },
      { name: "Feature Engineering", level: 88 },
      { name: "Model Evaluation (AUC-ROC, KS)", level: 87 },
      { name: "Anomaly Detection", level: 85 },
    ],
  },
  {
    category: "Deep Learning",
    description: "Neural architectures for vision and sequence data.",
    icon: "Cpu",
    color: "from-purple-500 to-fuchsia-600",
    skills: [
      { name: "CNNs (YOLO)", level: 72 },
      { name: "RNN/LSTM (foundational)", level: 65 },
      { name: "Pattern Recognition", level: 78 },
    ],
  },
  {
    category: "Artificial Intelligence",
    description: "Applied AI for analytics, classification, and automation.",
    icon: "Bot",
    color: "from-indigo-500 to-violet-600",
    skills: [
      { name: "Anomaly Detection AI", level: 80 },
      { name: "Computer Vision (YOLO)", level: 72 },
      { name: "AI Workflow Design", level: 83 },
    ],
  },
  {
    category: "Generative AI",
    description: "LLMs and prompt engineering for enterprise workflows.",
    icon: "Sparkles",
    color: "from-orange-500 to-amber-600",
    skills: [
      { name: "Prompt Engineering", level: 88 },
      { name: "LLM Workflows", level: 80 },
      { name: "GenAI Workflows", level: 80 },
      { name: "OCI Generative AI", level: 82 },
    ],
  },
  {
    category: "Databases",
    description: "Relational, cloud, and big-data query engines.",
    icon: "Database",
    color: "from-cyan-500 to-blue-600",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "BigQuery (GCP)", level: 78 },
      { name: "MS SQL Server", level: 80 },
      { name: "Joins, Aggregations, CTEs", level: 90 },
      { name: "Window Functions", level: 88 },
    ],
  },
  {
    category: "Cloud Platforms",
    description: "Cloud data & AI services used in production.",
    icon: "Cloud",
    color: "from-sky-500 to-blue-600",
    skills: [
      { name: "Google Cloud Platform (GCP)", level: 78 },
      { name: "AWS (Practitioner)", level: 78 },
      { name: "Oracle Cloud (OCI)", level: 72 },
      { name: "BigQuery", level: 82 },
    ],
  },
  {
    category: "Visualization",
    description: "Storytelling through charts and executive visuals.",
    icon: "TrendingUp",
    color: "from-teal-500 to-emerald-600",
    skills: [
      { name: "Power BI Dashboards", level: 92 },
      { name: "Tableau", level: 80 },
      { name: "Looker", level: 72 },
      { name: "Executive Storytelling", level: 85 },
    ],
  },
  {
    category: "Developer Tools",
    description: "Engineering, version control, and productivity stack.",
    icon: "Wrench",
    color: "from-slate-500 to-slate-600",
    skills: [
      { name: "Git", level: 80 },
      { name: "GitHub", level: 82 },
      { name: "VS Code", level: 90 },
      { name: "Jupyter / Colab", level: 88 },
      { name: "MS Office Suite", level: 88 },
      { name: "SharePoint", level: 75 },
    ],
  },
  {
    category: "Business Analysis",
    description: "Translating business needs into analytical solutions.",
    icon: "Briefcase",
    color: "from-rose-500 to-red-600",
    skills: [
      { name: "Requirements Gathering", level: 88 },
      { name: "Functional Specification Writing", level: 85 },
      { name: "Stakeholder Reporting", level: 90 },
      { name: "Process Reengineering", level: 80 },
    ],
  },
];

export const coreCompetencies = [
  "Credit Risk Analytics",
  "ML Model Development",
  "Compliance Monitoring",
  "Power BI Dashboards",
  "Data Governance",
  "Prompt Engineering",
  "ETL/ELT Pipelines",
  "Executive Reporting",
  "Process Automation",
  "Financial Modelling",
  "Disparate Impact Analysis",
  "Stakeholder Communication",
];
