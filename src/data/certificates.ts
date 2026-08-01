export interface Certificate {
  id: string;
  title: string;
  organization: string;
  issueDate: string;
  category: 'Programming' | 'Web Development' | 'AI & ML' | 'Internship' | 'All';
  pdfUrl: string;
  downloadUrl: string;
  description: string;
  skills: string[];
}

export const certificatesData: Certificate[] = [
  {
    id: "c1",
    title: "Naan Mudhalvan Skill Development Certification",
    organization: "EBPL & Government of Tamil Nadu",
    issueDate: "2025 - 2026",
    category: "Web Development",
    pdfUrl: import.meta.env.BASE_URL + "images/certificates/certificate1.pdf",
    downloadUrl: import.meta.env.BASE_URL + "images/certificates/certificate1.pdf",
    description: "State-level certification in industry-aligned technical skills, modern web engineering practices, and enterprise technologies under the flagship Naan Mudhalvan initiative.",
    skills: ["Full Stack Engineering", "Web Technologies", "Software Development"]
  },
  {
    id: "c2",
    title: "HTML & CSS Web Development Specialist",
    organization: "Naan Mudhalvan / Technical Skills Academy",
    issueDate: "2025",
    category: "Web Development",
    pdfUrl: import.meta.env.BASE_URL + "images/certificates/certificate2.pdf",
    downloadUrl: import.meta.env.BASE_URL + "images/certificates/certificate2.pdf",
    description: "Comprehensive Web Development certification covering semantic HTML5, modern CSS3 styling, responsive web layouts, cross-browser compatibility, and UI design standards.",
    skills: ["HTML5", "CSS3", "Responsive Web Design", "UI/UX Best Practices"]
  },
  {
    id: "c3",
    title: "Introduction to Artificial Intelligence",
    organization: "NPTEL / IIT",
    issueDate: "2025",
    category: "AI & ML",
    pdfUrl: import.meta.env.BASE_URL + "images/certificates/certificate3.pdf",
    downloadUrl: import.meta.env.BASE_URL + "images/certificates/certificate3.pdf",
    description: "Prestigious NPTEL AI certification covering artificial intelligence core concepts, state-space search algorithms, knowledge representation, machine learning foundation, and natural language understanding.",
    skills: ["Artificial Intelligence", "Search Algorithms", "Machine Learning", "Knowledge Representation"]
  },
  {
    id: "c4",
    title: "The Joy of Computing Using Python",
    organization: "NPTEL / IIT Ropar",
    issueDate: "2025",
    category: "Programming",
    pdfUrl: import.meta.env.BASE_URL + "images/certificates/certificate4.pdf",
    downloadUrl: import.meta.env.BASE_URL + "images/certificates/certificate4.pdf",
    description: "In-depth NPTEL Python programming certification validating advanced problem-solving capabilities, algorithmic analysis, data structures, game theory, and computational thinking.",
    skills: ["Python", "Algorithms", "Data Structures", "Computational Problem Solving"]
  },
  {
    id: "c5",
    title: "Data Analyst Internship Certificate",
    organization: "Bluekode Consulting",
    issueDate: "2026",
    category: "Internship",
    pdfUrl: import.meta.env.BASE_URL + "images/internships/bluekode/certificate.pdf",
    downloadUrl: import.meta.env.BASE_URL + "images/internships/bluekode/certificate.pdf",
    description: "Official internship completion certificate recognizing contributions in data analytics, Power BI dashboard development, SQL data processing, and enterprise BI reporting at Bluekode Consulting.",
    skills: ["Power BI", "DAX", "SQL", "Advanced Excel", "Data Analytics"]
  },
  {
    id: "c6",
    title: "Full Stack Developer Internship Certificate",
    organization: "The Yellow Network (TYN)",
    issueDate: "2026",
    category: "Internship",
    pdfUrl: import.meta.env.BASE_URL + "images/internships/tyn/certificate.pdf",
    downloadUrl: import.meta.env.BASE_URL + "images/internships/tyn/certificate.pdf",
    description: "Official internship completion certificate recognizing outstanding performance in Python backend engineering, FastAPI development, and AI solution deployment.",
    skills: ["Python", "FastAPI", "AI Automation", "REST APIs"]
  }
];

export default certificatesData;
