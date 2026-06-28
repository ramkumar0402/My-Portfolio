export interface Education {
  id: string;
  degree: string;
  major: string;
  specialization?: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  cgpa: string;
  description: string;
  relevantCoursework: string[];
  activities: string[];
  achievements: string[];
}

export const education: Education[] = [
  {
    id: "sharda-university",
    degree: "Bachelor of Technology (B.Tech)",
    major: "Computer Science & Engineering",
    specialization: "Data Science",
    institution: "Sharda University",
    location: "Greater Noida, India",
    startDate: "Nov 2022",
    endDate: "June 2026",
    cgpa: "7.6",
    description:
      "Computer Science & Engineering graduate with specialization in Data Science from Sharda University. Experienced in Data Analytics, Business Intelligence, Machine Learning, and Financial Risk Analytics, with hands-on expertise in building data-driven solutions and executive KPI dashboards. Passionate about transforming complex data into actionable business insights and developing scalable analytics solutions for the financial services industry."
    ,
    relevantCoursework: [
      "Machine Learning",
      "Database Management Systems (DBMS)",
      "Statistical Methods",
      "Data Mining",
      "Business Intelligence",
      "Algorithms & Data Structures",
      "Linear Algebra & Statistics",
      "Operations Research",
    ],
    activities: [
      "Led analytics function at E-Cell (Entrepreneurship Cell)",
      "Mentored junior analysts on data governance and KPI dashboards",
      "Stakeholder reporting and dashboard development",
      "Participated in Smart India Hackathon (Top 30 Nationally, 2023 & 2024)",
    ],
    achievements: [
      "CGPA: 7.6",
      "Top 30 Nationally — Smart India Hackathon 2023 & 2024",
      "Analytics & Compliance Reporting Coordinator at E-Cell",
      "Led data governance initiatives across 10,000+ CRM records",
    ],
  },
];
