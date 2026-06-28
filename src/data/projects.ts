export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  category: string[];
  tags: string[];
  technologies: string[];
  year: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  results: string[];
  metrics: { label: string; value: string }[];
  image: string;
  github?: string;
  liveDemo?: string;
  featured: boolean;
  status: "completed" | "in-progress";
}

export const projects: Project[] = [
  {
    id: "credit-scoring-fraud-detection",
    title: "Credit Scoring & Fraud Risk Detection Engine",
    shortTitle: "Credit Scoring Engine",
    category: ["Machine Learning", "Finance", "Risk Analytics"],
    tags: ["Credit Risk", "Fraud Detection", "ML", "Python", "XGBoost"],
    technologies: ["Python", "XGBoost", "Isolation Forest", "Scikit-learn", "SQL", "SMOTE", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    year: "2025",
    description:
      "End-to-end credit scoring model using Logistic Regression + XGBoost on simulated financial transaction data. Engineered 12 behavioural features and applied SMOTE for class imbalance. Delivered Green/Amber/Red risk-tiered scoring bands with configurable decision thresholds — mirroring production credit risk decisioning logic used by firms like AmEx.",
    problem:
      "Financial institutions face significant challenges in accurately assessing creditworthiness and detecting fraudulent transactions in real time. Traditional rule-based systems lack the sophistication to handle complex behavioural patterns across large transaction datasets.",
    solution:
      "Built an end-to-end credit scoring model combining Logistic Regression and XGBoost on simulated financial transaction data. Engineered 12 behavioural features (transaction velocity, spend deviation, account age) and applied SMOTE for class imbalance. Added an Isolation Forest fraud detection module for real-time anomaly flagging.",
    features: [
      "End-to-end credit scoring pipeline (Logistic Regression + XGBoost)",
      "12 engineered behavioural features (transaction velocity, spend deviation, account age)",
      "SMOTE implementation for class imbalance handling",
      "Green/Amber/Red risk-tiered scoring bands with configurable thresholds",
      "Isolation Forest fraud detection module for real-time anomaly flagging",
      "Precision-Recall AUC and KS statistic evaluation",
      "Model assumptions, evaluation methodology, and monitoring plan in audit-ready format",
      "Directly mirrors production credit risk decisioning logic (AmEx-style)",
    ],
    results: [
      "Achieved AUC-ROC of 0.91 for default prediction — production-grade credit risk model performance",
      "Delivered Green/Amber/Red risk-tiered scoring bands mirroring AmEx-style decisioning",
      "Real-time anomaly flagging evaluated with Precision-Recall AUC and KS statistic",
      "Audit-ready monitoring plan aligned with CFR model review and oversight requirements",
    ],
    metrics: [
      { label: "AUC-ROC Score", value: "0.91" },
      { label: "Features Engineered", value: "12" },
      { label: "Risk Tiers", value: "3" },
      { label: "Class Imbalance Method", value: "SMOTE" },
    ],
    image: "/images/projects/credit-scoring.jpg",
    github: "https://github.com/ramkumar0402/credit-scoring-fraud-platform",
    liveDemo: "https://credit-scoring-fraud-platform.vercel.app/",
    featured: true,
    status: "completed",
  },
  {
    id: "disparate-impact-analysis",
    title: "Disparate Impact Analysis — ML Model Fairness & Compliance Audit",
    shortTitle: "ML Fairness & Compliance Audit",
    category: ["Machine Learning", "Compliance", "Analytics"],
    tags: ["Model Fairness", "Compliance", "Python", "Regulatory", "CFR"],
    technologies: ["Python", "Pandas", "SciPy", "Excel", "PowerPoint", "Statistical Analysis"],
    year: "2025",
    description:
      "Conducted disparate impact analysis on a simulated credit scoring ML model across demographic groups; applied the 4/5ths rule and statistical significance testing to identify potential bias in model outputs — directly replicating regulatory fair-lending and model oversight workflows required by CFR compliance teams.",
    problem:
      "Regulatory fair-lending requirements mandate that ML models used in credit decisioning do not produce disparate outcomes for protected demographic groups. CFR compliance teams require rigorous analysis aligned with 4/5ths rule and statistical significance standards.",
    solution:
      "Applied the 4/5ths rule and statistical significance testing across demographic groups on simulated credit scoring model outputs. Documented findings in a structured compliance review report with risk-tiered remediation recommendations and an executive PowerPoint summary.",
    features: [
      "4/5ths rule application across demographic groups",
      "Statistical significance testing for bias identification",
      "Structured compliance review report with risk-tiered remediation recommendations",
      "Executive PowerPoint summary mirroring CFR LOBCO senior leadership reporting",
      "Thematic trend analysis across model output distributions",
      "Cross-segment risk pattern identification",
      "Framework enhancement opportunities documentation",
    ],
    results: [
      "Directly replicating regulatory fair-lending workflows required by CFR compliance teams",
      "Structured compliance report with risk-tiered remediation recommendations",
      "Executive PowerPoint summary mirroring CFR LOBCO senior leadership deliverables",
      "Thematic trend analysis surfacing cross-segment risk patterns",
    ],
    metrics: [
      { label: "Demographic Groups Analysed", value: "Multiple" },
      { label: "Regulatory Standard", value: "4/5ths Rule" },
      { label: "Report Type", value: "Audit-Ready" },
      { label: "Compliance Standard", value: "CFR" },
    ],
    image: "/images/projects/disparate-impact.jpg",
    github: "https://github.com/ramkumar0402/Disparate-Impact-Analysis-Credit-Scoring-Model",
    liveDemo: "https://disparate-impact-analysis-credit-sc.vercel.app/",
    featured: true,
    status: "completed",
  },
  {
    id: "credit-compliance-monitoring-dashboard",
    title: "Credit & Compliance Risk Monitoring Dashboard",
    shortTitle: "Compliance Risk Dashboard",
    category: ["Business Intelligence", "Finance", "Compliance"],
    tags: ["Power BI", "Compliance", "Risk Monitoring", "AWS S3", "Dashboard"],
    technologies: ["Excel", "Python", "Power BI", "AWS S3", "Git", "SQL"],
    year: "2024",
    description:
      "Designed compliance risk monitoring system across 500+ entity records; implemented data governance framework (schema validation, null/duplicate checks, data lineage tracking, 4 documented quality workflows) achieving 98% data integrity. AWS S3 + Git for SDLC-compliant version control.",
    problem:
      "Financial compliance teams require real-time monitoring across hundreds of entity records with rigorous data governance, audit trails, and automated risk-tiered reporting to reduce manual review effort.",
    solution:
      "Designed a comprehensive compliance risk monitoring system with automated risk-tiered scoring, data governance framework, and executive dashboard for monthly performance reporting. Implemented AWS S3 + Git for SDLC-compliant version control.",
    features: [
      "Risk monitoring across 500+ entity records",
      "Data governance framework (schema validation, null/duplicate checks, data lineage tracking)",
      "4 documented quality workflows achieving 98% data integrity",
      "AWS S3 + Git for SDLC-compliant version control",
      "Automated risk-tiered scoring to simulate credit exposure monitoring",
      "Executive dashboard and monthly performance reports for stakeholder review",
      "Consistent with CFR model review records and documentation management standards",
    ],
    results: [
      "98% data integrity achieved across compliance monitoring system",
      "30% reduction in manual monitoring effort via automated risk-tiered scoring",
      "Replicates CFR team reporting and senior leadership update preparation workflows",
      "SDLC-compliant version control with AWS S3 + Git",
    ],
    metrics: [
      { label: "Entity Records", value: "500+" },
      { label: "Data Integrity", value: "98%" },
      { label: "Manual Effort Reduction", value: "30%" },
      { label: "Quality Workflows", value: "4" },
    ],
    image: "/images/projects/compliance-dashboard.jpg",
    github: "https://github.com/ramkumar0402/CFSB---RISKFORGE",
    liveDemo: "https://compliance-risk-dashboard.vercel.app",
    featured: true,
    status: "completed",
  },
  {
    id: "process-automation-pipeline",
    title: "Process Automation Pipeline — Risk Triage & AI Workflow",
    shortTitle: "Risk Triage AI Pipeline",
    category: ["Automation", "AI", "Finance"],
    tags: ["Power Automate", "AI", "RPA", "CFPB", "Workflow Automation"],
    technologies: ["Power Automate", "Prompt Engineering", "Power BI", "SQL", "Python", "SharePoint"],
    year: "2024",
    description:
      "Designed end-to-end automated business workflow: requirements gathering → functional specification → AI-powered risk classification → Power Automate escalation routing → SharePoint audit logging → Power BI governance dashboard; directly replicates Deutsche Bank BA-to-automation pipeline. Built for 3M+ CFPB records.",
    problem:
      "Manual complaint triage and risk classification across millions of consumer records creates bottlenecks, reduces detection accuracy, and requires excessive manual routing steps — hindering compliance team responsiveness.",
    solution:
      "Engineered a fully automated AI workflow pipeline: structured AI prompts to classify 3M+ records by risk tier and product category, automated complaint handoff using Power Automate eliminating manual routing steps, and built a Power BI governance dashboard for monitoring.",
    features: [
      "End-to-end automated business workflow (3M+ CFPB records)",
      "AI-powered risk classification by risk tier and product category",
      "Power Automate escalation routing → SharePoint audit logging",
      "Power BI governance dashboard",
      "Requirement gathering → functional specification → implementation pipeline",
      "Automated complaint handoff eliminating manual routing steps",
      "Evaluated and prioritised 5 further automation opportunities using effort-vs-impact RPA analysis",
    ],
    results: [
      "35% improvement in detection recall by detecting rule-only baseline",
      "40% reduction in processing time via automated handoff",
      "Eliminates manual routing steps across 3M+ records",
      "Directly replicates Deutsche Bank BA-to-automation pipeline",
    ],
    metrics: [
      { label: "Records Processed", value: "3M+" },
      { label: "Detection Improvement", value: "35%" },
      { label: "Processing Time Reduction", value: "40%" },
      { label: "Automation Opportunities", value: "5" },
    ],
    image: "/images/projects/automation-pipeline.jpg",
    github: "https://github.com/ramkumar0402/Process-Automation-Pipeline--Risk-Triage-AI-Workflow",
    liveDemo: "https://process-automation-pipeline-risk-tr.vercel.app/",
    featured: true,
    status: "completed",
  },
  {
    id: "monthly-spotlight-dashboard",
    title: "Monthly Spotlight — Executive Dashboard & MI Reporting",
    shortTitle: "Executive MI Dashboard",
    category: ["Business Intelligence", "Analytics", "Finance"],
    tags: ["Power BI", "Excel", "MI Reporting", "CFPB", "Executive Dashboard"],
    technologies: ["Power BI", "Advanced Excel", "Power Query", "SQL", "PowerPoint"],
    year: "2024",
    description:
      "Gathered reporting requirements from simulated stakeholders; translated to functional dashboard spec; built Power BI dashboard tracking complaint volume, resolution status, and risk-tier flags across 3M+ records. Produced structured PowerPoint Monthly Spotlight with leadership-ready narrative.",
    problem:
      "Senior leadership requires monthly executive reporting with structured narrative, anomaly analysis, and trend visualisations across millions of complaint records — directly mirroring Deutsche Bank BA analyst MI preparation requirements.",
    solution:
      "Built a comprehensive Power BI dashboard tracking complaint volume, resolution status, and risk-tier flags. Reconciled outputs via Advanced Excel Power Query and produced structured PowerPoint Monthly Spotlight with leadership-ready narrative.",
    features: [
      "Power BI dashboard tracking 3M+ CFPB records",
      "Complaint volume, resolution status, and risk-tier flags visualisation",
      "Anomaly callouts and trend visualisations",
      "Structured PowerPoint Monthly Spotlight with leadership-ready narrative",
      "Advanced Excel Power Query reconciliation",
      "Directly mirrors Deutsche Bank PMO MI preparation requirements",
    ],
    results: [
      "Leadership-ready Monthly Spotlight report mirroring Deutsche Bank BA analyst deliverables",
      "Anomaly callouts and trend visualisations across 3M+ records",
      "Reconciled outputs via Advanced Excel Power Query",
      "Reusable reporting framework for ongoing monthly delivery",
    ],
    metrics: [
      { label: "Records Tracked", value: "3M+" },
      { label: "Report Frequency", value: "Monthly" },
      { label: "Stakeholders Served", value: "Senior Leadership" },
      { label: "Data Sources", value: "Multi-source" },
    ],
    image: "/images/projects/executive-dashboard.jpg",
    github: "https://github.com/ramkumar0402/Monthly-Spotlight---Executive-Dashboard-MI-Reporting",
    liveDemo: "https://monthly-spotlight-executive-dashboa.vercel.app/",
    featured: false,
    status: "completed",
  },
  {
    id: "data-stewardship-automation",
    title: "Data Stewardship & Quality Automation Framework",
    shortTitle: "Data Quality Framework",
    category: ["Data Engineering", "Analytics", "Automation"],
    tags: ["Python", "SQL", "BigQuery", "Power BI", "Data Quality"],
    technologies: ["Python", "SQL", "GCP BigQuery", "Power BI", "RPA Concepts"],
    year: "2024",
    description:
      "Built reusable data quality and stewardship toolkit: automated null/duplicate/schema validation, referential integrity checks, Z-score anomaly flagging, and data lineage documentation across 15,000+ records; produced data quality scorecard (completeness, accuracy, consistency, timeliness) via Power BI; RPA-adjacent automation reduced manual QA effort by 40%.",
    problem:
      "Manual data quality assurance across thousands of records is time-consuming, error-prone, and lacks the structured documentation required for audit-ready reporting and regulatory compliance.",
    solution:
      "Built a comprehensive reusable data quality and stewardship toolkit with automated validation, anomaly detection, and data lineage documentation. Produced a Power BI data quality scorecard and implemented RPA-adjacent automation.",
    features: [
      "Automated null/duplicate/schema validation",
      "Referential integrity checks across 15,000+ records",
      "Z-score anomaly flagging",
      "Data lineage documentation",
      "Power BI data quality scorecard (completeness, accuracy, consistency, timeliness)",
      "RPA-adjacent automation",
      "Reusable toolkit architecture",
    ],
    results: [
      "40% reduction in manual QA effort via RPA-adjacent automation",
      "Data quality scorecard across 15,000+ records",
      "Automated governance controls with 98% data integrity",
      "Reusable framework applicable across multiple projects",
    ],
    metrics: [
      { label: "Records Processed", value: "15,000+" },
      { label: "Manual QA Reduction", value: "40%" },
      { label: "Data Integrity", value: "98%" },
      { label: "Scorecard Dimensions", value: "4" },
    ],
    image: "/images/projects/data-stewardship.jpg",
    github: "https://github.com/ramkumar0402/Data-Stewardship-Quality-Automation-Framework",
    liveDemo: "https://data-stewardship-quality-automation.vercel.app/",
    featured: false,
    status: "completed",
  },
  {
    id: "guardian-x-detection",
    title: "Guardian X — Real-Time Emergency Detection System",
    shortTitle: "Guardian X Detection System",
    category: ["Machine Learning", "AI", "Computer Vision"],
    tags: ["ML Pipelines", "Pattern Recognition", "Anomaly Detection", "Real-Time"],
    technologies: ["ML Pipelines", "Pattern Recognition", "Structured Data", "Python", "Scikit-learn"],
    year: "2021",
    description:
      "Developed predictive analytics workflows using structured data pipelines, ML algorithms, and pattern recognition models to detect emergency events in real time, reducing simulated response time by 20%; the anomaly detection approach is directly transferable to fraud signal detection and risk alerting workflows.",
    problem:
      "Emergency detection systems require real-time anomaly identification across structured data streams. The approach directly transfers to fraud signal detection and risk alerting in financial services.",
    solution:
      "Designed and documented 3 pipeline processes (data ingestion, feature extraction, model inference) demonstrating ETL workflow design, data orchestration, and technical documentation aligned with SDLC standards.",
    features: [
      "Real-time emergency event detection",
      "ML algorithms and pattern recognition models",
      "3 pipeline processes (data ingestion, feature extraction, model inference)",
      "ETL workflow design and data orchestration",
      "Anomaly detection approach transferable to fraud signal detection",
      "SDLC-aligned technical documentation",
    ],
    results: [
      "20% reduction in simulated response time",
      "Directly transferable approach to fraud signal detection",
      "3 pipeline processes documented to SDLC standards",
      "Real-time anomaly detection across structured data streams",
    ],
    metrics: [
      { label: "Response Time Reduction", value: "20%" },
      { label: "Pipelines Documented", value: "3" },
      { label: "Standard", value: "SDLC-Aligned" },
      { label: "Application", value: "Fraud Detection" },
    ],
    image: "/images/projects/guardian-x.jpg",
    github: "https://github.com/ramkumar0402/Elder-Shield--Emergency-System",
    liveDemo: "https://guardian-x-detection.vercel.app",
    featured: false,
    status: "completed",
  },
  {
    id: "credit-risk-equity-valuation",
    title: "Credit Risk Stress & Equity Valuation Model",
    shortTitle: "Credit Risk Valuation Model",
    category: ["Finance", "Analytics", "Modelling"],
    tags: ["Financial Modelling", "DCF", "Credit Risk", "Scenario Analysis", "Excel"],
    technologies: ["Excel", "Financial Modelling", "DCF", "WACC", "Comparable Company Analysis"],
    year: "2024",
    description:
      "Constructed DCF model with WACC estimation and sensitivity/scenario stress analysis across 3 economic scenarios (base, downside, severe); performed Comparable Company Analysis (EV/EBITDA, P/E) — directly applicable to CFR credit risk strategy and ongoing model performance monitoring.",
    problem:
      "Credit risk strategy teams require robust stress testing and equity valuation frameworks to assess portfolio risk across multiple economic scenarios and benchmark against comparable companies.",
    solution:
      "Built a comprehensive DCF model with WACC estimation, conducted sensitivity/scenario stress analysis across 3 economic scenarios, and performed Comparable Company Analysis using EV/EBITDA and P/E multiples.",
    features: [
      "DCF model with WACC estimation",
      "Sensitivity/scenario stress analysis across 3 economic scenarios (base, downside, severe)",
      "Comparable Company Analysis (EV/EBITDA, P/E)",
      "Directly applicable to CFR credit risk strategy",
      "Ongoing model performance monitoring framework",
    ],
    results: [
      "Comprehensive stress testing across 3 economic scenarios",
      "Directly applicable to CFR credit risk strategy",
      "EV/EBITDA and P/E comparable analysis",
      "WACC-based DCF valuation model",
    ],
    metrics: [
      { label: "Economic Scenarios", value: "3" },
      { label: "Valuation Methods", value: "2" },
      { label: "Application", value: "CFR Credit Risk" },
      { label: "Modelling Tool", value: "Excel" },
    ],
    image: "/images/projects/credit-risk-valuation.jpg",
    github: "https://github.com/ramkumar0402/Credit-Risk-Stress-Equity-Valuation-Model",
    liveDemo: "https://credit-risk-stress-equity-valuation.vercel.app/",
    featured: false,
    status: "completed",
  },
  {
    id: "video-surveillance-detection",
    title: "Video Surveillance System — Person Detection & Threat Classification",
    shortTitle: "Video Surveillance ML System",
    category: ["Machine Learning", "Computer Vision", "AI"],
    tags: ["YOLO", "Computer Vision", "Deep Learning", "Feature Engineering", "OpenCV"],
    technologies: ["YOLO", "Feature Engineering", "OpenCV", "Python", "Deep Learning"],
    year: "2023",
    description:
      "Built an end-to-end ML classification pipeline using YOLO on 10,000+ annotated image samples achieving 92% detection accuracy; performed full data preprocessing, feature engineering, and model evaluation — the underlying pattern recognition and anomaly classification logic is applicable to fraud pattern detection and behavioural risk scoring.",
    problem:
      "Surveillance systems require accurate person detection and threat classification across large volumes of annotated image data, with pattern recognition logic transferable to financial fraud detection.",
    solution:
      "Built an end-to-end ML classification pipeline using YOLO on 10,000+ annotated image samples. Performed full data preprocessing, feature engineering, and model evaluation.",
    features: [
      "YOLO-based ML classification pipeline",
      "10,000+ annotated image samples",
      "Full data preprocessing and feature engineering",
      "Model evaluation and performance optimisation",
      "Pattern recognition applicable to fraud detection",
      "Anomaly classification logic for behavioural risk scoring",
    ],
    results: [
      "92% detection accuracy on 10,000+ annotated samples",
      "End-to-end ML pipeline from data to deployment",
      "Pattern recognition logic transferable to fraud detection",
      "Robust model evaluation framework",
    ],
    metrics: [
      { label: "Detection Accuracy", value: "92%" },
      { label: "Training Samples", value: "10,000+" },
      { label: "Architecture", value: "YOLO" },
      { label: "Application", value: "Fraud Pattern Detection" },
    ],
    image: "/images/projects/surveillance.jpg",
    github: "https://github.com/ramkumar0402/Video-Surveillance-System-Person-Detection-Threat-Classification",
    liveDemo: "https://video-surveillance-system-person-de.vercel.app/",
    featured: false,
    status: "completed",
  },
  // {
  //   id: "autonomous-vehicle-navigation",
  //   title: "Autonomous Vehicle Navigation — Sensor Fusion & Predictive Modelling",
  //   shortTitle: "Autonomous Vehicle Navigation",
  //   category: ["Machine Learning", "AI", "Predictive Modelling"],
  //   tags: ["LiDAR", "Sensor Fusion", "Supervised Learning", "Time Series", "Predictive Modelling"],
  //   technologies: ["LiDAR", "Camera Sensors", "Supervised Learning", "Statistical Modelling", "Python", "NumPy"],
  //   year: "2023",
  //   description:
  //     "Achieved 87% prediction accuracy using multi-source sensor data (LiDAR + Camera) via supervised learning and statistical modelling on 50,000+ time series data points — production-scale predictive analytics applicable to credit & fraud risk forecasting.",
  //   problem:
  //     "Autonomous navigation requires fusion of multiple sensor data streams and accurate prediction of vehicle state across thousands of time series data points, with the modelling approach directly applicable to financial risk forecasting.",
  //   solution:
  //     "Implemented supervised learning and statistical modelling on 50,000+ time series data points using multi-source sensor fusion (LiDAR + Camera). The production-scale predictive analytics approach is applicable to credit and fraud risk forecasting.",
  //   features: [
  //     "Multi-source sensor fusion (LiDAR + Camera)",
  //     "Supervised learning on 50,000+ time series data points",
  //     "Time-series prediction with sensor inputs",
  //     "Production-scale predictive analytics",
  //     "Applicable to credit & fraud risk forecasting",
  //   ],
  //   results: [
  //     "87% prediction accuracy on 50,000+ time series data points",
  //     "Production-scale predictive analytics framework",
  //     "Approach applicable to credit & fraud risk forecasting",
  //     "Robust multi-sensor data fusion pipeline",
  //   ],
  //   metrics: [
  //     { label: "Prediction Accuracy", value: "87%" },
  //     { label: "Data Points", value: "50,000+" },
  //     { label: "Sensor Sources", value: "2 (LiDAR + Camera)" },
  //     { label: "Application", value: "Risk Forecasting" },
  //   ],
  //   image: "/images/projects/autonomous-vehicle.jpg",
  //   github: "https://github.com/ramkumarrk0402/autonomous-vehicle-navigation",
  //   liveDemo: "https://autonomous-vehicle-nav.vercel.app",
  //   featured: false,
  //   status: "completed",
  // },
  //   {
  //     id: "smart-india-hackathon",
  //     title: "Smart India Hackathon — National Risk Analytics Challenge",
  //     shortTitle: "Smart India Hackathon",
  //     category: ["Analytics", "ML", "Competition"],
  //     tags: ["Python", "SQL", "Power BI", "ML", "Hackathon"],
  //     technologies: ["Python", "SQL", "Power BI", "ML", "Feature Engineering", "Data Modelling"],
  //     year: "2023 & 2024",
  //     description:
  //       "Top 30 nationally (2023 & 2024) out of thousands of teams; led the data analytics and risk modelling workstream under 36-hour sprint conditions: rapid EDA, feature engineering, ML modelling, and executive dashboard delivery.",
  //     problem:
  //       "National-level competition requiring rapid data analytics and risk modelling under extreme time pressure, demonstrating cross-functional collaboration and analytical performance under pressure.",
  //     solution:
  //       "Led the data analytics and risk modelling workstream across two consecutive years, delivering rapid EDA, feature engineering, ML modelling, and executive dashboard under 36-hour sprint conditions.",
  //     features: [
  //       "Rapid EDA and feature engineering under time pressure",
  //       "ML modelling and executive dashboard delivery",
  //       "Cross-functional collaboration and structured problem-solving",
  //       "36-hour sprint conditions",
  //       "Data analytics and risk modelling workstream leadership",
  //     ],
  //     results: [
  //       "Top 30 Nationally in 2023 & 2024 out of thousands of teams",
  //       "Demonstrated analytical performance under pressure",
  //       "Core competencies applicable to AmEx CFR's fast-paced environment",
  //       "Led complete analytics workstream both years",
  //     ],
  //     metrics: [
  //       { label: "National Ranking", value: "Top 30" },
  //       { label: "Years", value: "2023 & 2024" },
  //       { label: "Sprint Duration", value: "36 Hours" },
  //       { label: "Competition", value: "National Level" },
  //     ],
  //     image: "/images/projects/hackathon.jpg",
  //     github: "https://github.com/ramkumarrk0402/smart-india-hackathon",
  //     liveDemo: "https://sih-risk-analytics.vercel.app",
  //     featured: false,
  //     status: "completed",
  //   },
];

export const projectCategories = [
  "All",
  "Machine Learning",
  "Business Intelligence",
  "Finance",
  "Compliance",
  "Automation",
  "Data Engineering",
  "Computer Vision",
  "AI",
  "Analytics",
];
