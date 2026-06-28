export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issuerLogo?: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  description: string;
  skills: string[];
  category: string;
  color: string;
  icon: string;
}

export const certifications: Certification[] = [
  {
    id: "oci-generative-ai",
    name: "OCI 2025 Generative AI Professional",
    issuer: "Oracle",
    date: "2025",
    description:
      "Certified in Oracle Cloud Infrastructure Generative AI, covering Agentic AI, LLMs, GenAI workflows, and applied prompt engineering for operational process optimisation.",
    skills: ["Generative AI", "Agentic AI", "LLM", "Prompt Engineering", "OCI GenAI"],
    category: "AI & Cloud",
    color: "from-red-500 to-orange-500",
    icon: "Brain",
  },
  {
    id: "google-data-analytics",
    name: "Google Data Analytics Professional",
    issuer: "Coursera / Google",
    date: "2024",
    description:
      "End-to-end analytics lifecycle certification covering data cleaning, analysis, visualisation, and business insight generation using industry-standard tools.",
    skills: ["Data Analytics", "SQL", "R", "Tableau", "Data Cleaning", "Business Insights"],
    category: "Data Analytics",
    color: "from-blue-500 to-cyan-500",
    icon: "BarChart3",
  },
  {
    id: "google-prompt-engineering",
    name: "Google Cloud: Prompt Engineering Guide",
    issuer: "Google",
    date: "2024",
    description:
      "Advanced prompt engineering techniques for Google Cloud AI systems, covering LLM interaction patterns and practical AI application development.",
    skills: ["Prompt Engineering", "Google Cloud AI", "LLM", "Generative AI"],
    category: "AI & Cloud",
    color: "from-green-500 to-emerald-500",
    icon: "Sparkles",
  },
  {
    id: "aws-cloud-practitioner",
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2024",
    description:
      "AWS Cloud fundamentals certification covering cloud infrastructure, S3 data services, security, and cloud architecture principles applicable to enterprise data workflows.",
    skills: ["AWS", "Cloud Infrastructure", "S3", "Data Services", "Cloud Architecture"],
    category: "Cloud",
    color: "from-orange-500 to-amber-500",
    icon: "Cloud",
  },
  {
    id: "sap-business-data-cloud",
    name: "SAP Business Data Cloud",
    issuer: "SAP",
    date: "2024",
    description:
      "SAP enterprise data governance and cloud platform certification covering data management, analytics integration, and cloud platform capabilities.",
    skills: ["SAP", "Enterprise Data", "Data Governance", "Cloud Platforms"],
    category: "Cloud",
    color: "from-blue-600 to-indigo-600",
    icon: "Database",
  },
  {
    id: "excel-skills-business",
    name: "Excel Skills for Business",
    issuer: "Coursera / Goldman Sachs",
    date: "2024",
    description:
      "Advanced Excel certification covering financial modelling, pivot tables, VLOOKUP, Power Query, and data analysis for business applications in financial services.",
    skills: ["Advanced Excel", "Financial Modelling", "Pivot Tables", "Power Query", "Data Analysis"],
    category: "Analytics",
    color: "from-emerald-500 to-teal-500",
    icon: "Table",
  },
  {
    id: "python-data-science",
    name: "Python for Data Science & Analytics",
    issuer: "Udemy",
    date: "2024",
    description:
      "Comprehensive Python programming for data science covering Pandas, NumPy, visualisation, and ML fundamentals applied to analytics workflows.",
    skills: ["Python", "Pandas", "NumPy", "Visualisation", "ML Fundamentals"],
    category: "Programming",
    color: "from-yellow-500 to-orange-500",
    icon: "Code2",
  },
  {
    id: "goldman-sachs-simulation",
    name: "Goldman Sachs Risk & Analytics Simulation",
    issuer: "Goldman Sachs — Forage",
    date: "2024",
    description:
      "Completed Goldman Sachs financial risk analytics simulation covering credit risk, portfolio analysis, and executive reporting in a financial services context — CFR core domain.",
    skills: ["Credit Risk", "Portfolio Analysis", "Financial Risk", "Executive Reporting"],
    category: "Finance",
    color: "from-slate-600 to-slate-800",
    icon: "TrendingUp",
  },
  {
    id: "standard-chartered-credit",
    name: "Standard Chartered Credit Analyst",
    issuer: "Standard Chartered — Forage",
    date: "2026",
    description:
      "Annual credit review simulation: creditworthiness assessment, financial ratio analysis, and structured executive credit presentations for financial services.",
    skills: ["Credit Analysis", "Creditworthiness Assessment", "Financial Ratios", "Risk Reporting"],
    category: "Finance",
    color: "from-teal-600 to-cyan-700",
    icon: "Shield",
  },
  {
    id: "ey-technology-risk",
    name: "EY Technology Risk & Analytics",
    issuer: "Ernst & Young — Forage",
    date: "2024",
    description:
      "Technology risk assessment simulation covering system control gaps, governance improvements, and compliance analytics workflows within financial services.",
    skills: ["Technology Risk", "Compliance Analytics", "Governance", "Risk Assessment"],
    category: "Finance",
    color: "from-yellow-600 to-amber-700",
    icon: "AlertTriangle",
  },
];
