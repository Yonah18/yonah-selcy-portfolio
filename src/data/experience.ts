export interface Internship {
  id: string;
  role: string;
  company: string;
  companyLogo: string;
  location: string;
  duration: string;
  startDate: string;
  endDate: string;
  responsibilities: string[];
  technologies: string[];
  certificateUrl: string;
  certificateDownload: string;
  highlights: string[];
}

export const experienceData: Internship[] = [
  {
    id: "exp1",
    role: "Data Analyst Intern",
    company: "Bluekode Consulting",
    companyLogo: import.meta.env.BASE_URL + "images/internships/bluekode/logo.png",
    location: "Coimbatore, Tamil Nadu",
    duration: "Apr 2026 – May 2026",
    startDate: "2026-04-01",
    endDate: "2026-05-31",
    responsibilities: [
      "Extracted, cleansed, and validated large-scale datasets using SQL and Advanced Excel, ensuring complete data consistency and accuracy.",
      "Architected dynamic DAX metrics and custom calculated measures in Power BI to track gross sales revenue, margins, and growth trends.",
      "Engineered interactive multi-page business intelligence dashboards tailored for executive leadership and strategic decision-making.",
      "Collaborated with cross-functional analytical teams to formulate actionable data insights and optimize business reporting workflows."
    ],
    technologies: ["Excel", "SQL", "Power BI", "DAX", "Data Analytics"],
    certificateUrl: import.meta.env.BASE_URL + "images/internships/bluekode/certificate.pdf",
    certificateDownload: import.meta.env.BASE_URL + "images/internships/bluekode/certificate.pdf",
    highlights: [
      "Building production-ready DAX KPI measures for sales velocity analysis",
      "Designing executive BI dashboards delivering actionable market insights",
      "Standardizing automated data cleaning queries using SQL"
    ]
  },
  {
    id: "exp2",
    role: "Full Stack Developer Intern",
    company: "The Yellow Network",
    companyLogo: import.meta.env.BASE_URL + "images/internships/tyn/logo.png",
    location: "Coimbatore, Tamil Nadu",
    duration: "Dec 2025 – Apr 2026",
    startDate: "2025-12-01",
    endDate: "2026-04-30",
    responsibilities: [
      "Engineered resilient backend REST API microservices using Python and FastAPI for intelligent automation and data processing.",
      "Designed and optimized SQL database schemas, query handlers, and secure API endpoints powering document processing pipelines.",
      "Integrated machine learning & LLM models for automated document parsing, classification, and text extraction.",
      "Collaborated with frontend developers to seamlessly connect React interfaces with backend services, improving system performance and UI response times."
    ],
    technologies: ["Python", "FastAPI", "REST APIs", "SQL", "LLM Integration", "React.js"],
    certificateUrl: import.meta.env.BASE_URL + "images/internships/tyn/certificate.pdf",
    certificateDownload: import.meta.env.BASE_URL + "images/internships/tyn/certificate.pdf",
    highlights: [
      "Engineered automated AI document analysis microservice with FastAPI",
      "Optimized database schema and query execution times for production endpoints",
      "Awarded official Internship Completion Certificate for stellar contribution"
    ]
  }
];

export default experienceData;
