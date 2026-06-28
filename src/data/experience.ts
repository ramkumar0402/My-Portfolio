export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  href?: string;
  type: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  impact?: string;
}


export const experiences: Experience[] = [
  {
    id: "ecell-analytics-manager",
    role: "Analytics & Compliance Reporting Coordinator",
    company: "E-Cell, Sharda University",
    type: "Part-time / Leadership",
    location: "Greater Noida, India",
    startDate: "Oct 2024",
    endDate: "Feb 2025",
    current: false,
    description:
      "Led analytics and compliance reporting operations for the university's entrepreneurship cell, managing 4 stakeholder-facing compliance dashboards and enforcing enterprise-grade data governance standards.",
    responsibilities: [
      "Maintained documentation and records for 4 stakeholder-facing compliance reporting dashboards; coordinated with 3+ internal teams to monitor KPI implementation progress and escalate issues",
      "Prepared monthly performance reports and executive PowerPoint presentations summarising trend analysis, compliance insights, and risk metric updates for senior leadership review — mirroring CFR LOBCO reporting responsibilities",
      "Enforced data governance controls across 10,000+ CRM records (schema validation, deduplication, completeness checks)",
      "Documented 4 audit-ready quality workflows reducing data errors by 15%; identified process inefficiencies and implemented automation-adjacent improvements reducing manual reporting effort by 25%",
    ],
    achievements: [
      "Reduced manual reporting effort by 25% through process automation",
      "Achieved 15% reduction in data errors via automated governance controls",
      "Managed 10,000+ CRM records with 98% data integrity",
      "Built 4 audit-ready quality workflows",
    ],
    technologies: ["Power BI", "Advanced Excel", "Python", "SQL", "SharePoint", "MS 365"],
    impact: "25% reduction in manual reporting effort",
  },

  {
    id: "deloitte-simulation",
    role: "Data Analytics Virtual Simulation",
    company: "Deloitte Australia — Forage",
    type: "Virtual Simulation",
    location: "Remote",
    startDate: "Sep 2024",
    endDate: "Sep2024",
    current: false,
    description:
      "Completed Deloitte's data analytics simulation focusing on enterprise-scale data analysis, dashboard development, and analytical workflow documentation.",
    responsibilities: [
      "Analysed 8,000+ records using SQL on GCP BigQuery",
      "Built 2 executive dashboards (Power BI, Tableau) improving reporting accuracy by 20% via data classification and validation",
      "Documented 4 audit-ready analytical workflows for stakeholder review",
      "Applied data classification and validation techniques for enterprise data quality",
    ],
    achievements: [
      "Improved reporting accuracy by 20%",
      "Analysed 8,000+ records on GCP BigQuery",
      "Built 2 executive dashboards (Power BI, Tableau)",
      "Documented 4 audit-ready analytical workflows",
    ],
    technologies: ["SQL", "GCP BigQuery", "Power BI", "Tableau"],
    impact: "20% improvement in reporting accuracy",
  },
];

export const simulations: Experience[] = [
  {
    id: "goldman-sachs-simulation",
    role: "Goldman Sachs Risk Analytics Simulation",
    company: "Goldman Sachs — Forage",
    type: "Financial Services Simulation",
    location: "Remote",
    startDate: "2024",
    endDate: "2024",
    current: false,
    description:
      "Completed quantitative risk assessment, credit exposure modelling, portfolio analysis, and executive-ready risk reports; applied financial risk frameworks directly replicating CFR credit risk strategy and analytics workflows.",
    responsibilities: [
      "Completed quantitative risk assessment and portfolio analysis",
      "Modelled credit exposure scenarios",
      "Applied financial risk frameworks — directly replicating CFR credit risk strategy",
      "Developed risk monitoring and compliance analytics workflows within a financial services context",
      "Identified data system control gaps and recommended governance improvements",
    ],
    achievements: [
      "Produced executive-ready risk reports",
      "Applied CFR credit risk strategy frameworks",
      "Identified system control gaps and governance recommendations",
    ],
    technologies: ["Excel", "Financial Modelling", "Risk Analytics", "Python"],
    impact: "Direct application to CFR credit risk strategy",
  },
  {
    id: "standard-chartered-simulation",
    role: "Standard Chartered Banking & Coverage Simulation",
    company: "Standard Chartered — Forage",
    type: "Financial Services Simulation",
    location: "Remote",
    startDate: "Jun 2026",
    endDate: "Jun 2026",
    current: false,
    description:
      "Conducted an annual credit review for a sustainable manufacturer seeking expansion financing; performed comprehensive quantitative and qualitative credit assessment including financial ratio analysis, market trend evaluation, and holistic creditworthiness scoring.",
    responsibilities: [
      "Conducted annual credit review for a sustainable manufacturer",
      "Performed comprehensive quantitative and qualitative credit assessment",
      "Financial ratio analysis, market trend evaluation, holistic creditworthiness scoring",
      "Synthesised findings into a structured executive presentation to a credit officer",
      "Delivered key risk insights, risk-tiered recommendations, and exposure summary",
    ],
    achievements: [
      "Delivered structured executive credit presentation",
      "Applied AmEx CFR life cycle risk management workflow",
      "Comprehensive creditworthiness assessment and financial ratio analysis",
    ],
    technologies: ["Excel", "Financial Modelling", "Credit Analysis", "PowerPoint"],
    impact: "Directly replicates AmEx CFR life cycle risk management",
  },
  {
    id: "ey-simulation",
    role: "EY Technology Risk & Analytics Simulation",
    company: "Ernst & Young — Forage",
    type: "Financial Services Simulation",
    location: "Remote",
    startDate: "2024",
    endDate: "2024",
    current: false,
    description:
      "Applied technology risk assessment frameworks; identified data system control gaps, recommended governance improvements, and developed risk monitoring and compliance analytics workflows within a financial services context.",
    responsibilities: [
      "Applied technology risk assessment frameworks",
      "Identified data system control gaps",
      "Recommended governance improvements",
      "Developed risk monitoring and compliance analytics workflows",
    ],
    achievements: [
      "Developed comprehensive risk monitoring frameworks",
      "Identified and documented system control gaps",
      "Recommended actionable governance improvements",
    ],
    technologies: ["Risk Frameworks", "Compliance Analytics", "Excel", "Documentation"],
    impact: "Technology risk assessment aligned with financial services standards",
  },
  {
    id: "deloitte-analytics-simulation",
    role: "Deloitte Data Analytics Simulation",
    company: "Deloitte Australia — Forage",
    type: "Financial Services Simulation",
    location: "Remote",
    startDate: "Sep 2021",
    endDate: "Sep 2021",
    current: false,
    description:
      "SQL, dashboards, data quality at enterprise scale. Analysed 8,000+ records using SQL on GCP BigQuery; built 2 executive dashboards improving reporting accuracy by 20%.",
    responsibilities: [
      "Analysed 8,000+ records using SQL on GCP BigQuery",
      "Built 2 executive dashboards (Power BI, Tableau)",
      "Improved reporting accuracy by 20% via data classification and validation",
      "Documented 4 audit-ready analytical workflows",
    ],
    achievements: [
      "20% improvement in reporting accuracy",
      "8,000+ records analysed",
      "4 audit-ready analytical workflows documented",
    ],
    technologies: ["SQL", "GCP BigQuery", "Power BI", "Tableau"],
    impact: "20% improvement in reporting accuracy",
  },
];
