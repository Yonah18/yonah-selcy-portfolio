export interface ProfileData {
  name: string;
  roles: string[];
  tagline: string;
  summary: string;
  objective: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  leetcode: string;
  hackerrank: string;
  profilePicture: string;
  resumeFile: string;
  currentFocus: string[];
  leadership: string[];
  technicalInterests: string[];
  stats: {
    experienceMonths: string;
    projectsCount: number;
    certificationsCount: number;
    cgpa: number;
  };
}

export const profileData: ProfileData = {
  name: "Yonah Selcy",
  roles: [
    "Software Developer",
    "AI Engineer",
    "Data Analyst",
    "Computer Science Engineer"
  ],
  tagline: "Computer Science Engineering student crafting intelligent software, robust full-stack applications, and data-driven insights.",
  summary: "Driven Computer Science Engineering student with hands-on experience across full-stack software development, data analytics, and applied AI/NLP. Skilled in designing scalable backend APIs with Python and FastAPI, developing intuitive interactive web UIs with React and TypeScript, and engineering DAX-powered Power BI dashboards for executive decision-making. Passionate about solving complex problems by fusing modern software engineering with practical machine learning.",
  objective: "To excel as a Software Engineer / AI Engineer / Data Analyst in a high-impact engineering team, leveraging full-stack proficiency, data analytics mastery, and AI engineering capabilities to build scalable, high-performance systems.",
  email: "yonahselcy4@gmail.com",
  phone: "+91 9944768366",
  location: "Coimbatore, Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/yonah-selcy-58a6852a2",
  github: "https://github.com/Yonah18",
  leetcode: "https://leetcode.com/u/yonah_selcy/",
  hackerrank: "https://www.hackerrank.com/profile/yonahselcy4",
  profilePicture: import.meta.env.BASE_URL + "images/profile/profile.jpg",
  resumeFile: import.meta.env.BASE_URL + "images/resume/resume.pdf",
  currentFocus: [
    "Building LLM-integrated automation pipelines & agentic tools",
    "Advanced Full-Stack Engineering with React, TypeScript & Node.js/FastAPI",
    "End-to-End Data Analytics & DAX modeling in Power BI",
    "Algorithm optimization & System Design pattern mastery"
  ],
  leadership: [
    "Joint Secretary, Computer Science & Engineering Association (CSE Association, GCT)",
    "Editor & Content Lead, Rotaract Club of GCT",
    "Organizer, State-Level Technical Symposium (GCT CSE Department)"
  ],
  technicalInterests: [
    "Full-Stack Web Engineering",
    "Artificial Intelligence & Applied NLP",
    "Large Language Model (LLM) Integration",
    "Business Intelligence & Data Warehousing",
    "Database Architecture & Query Optimization"
  ],
  stats: {
    experienceMonths: "6+ Months",
    projectsCount: 3,
    certificationsCount: 4,
    cgpa: 7.4
  }
};

export default profileData;
