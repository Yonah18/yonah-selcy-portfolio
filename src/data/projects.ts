export interface Project {
  id: string;
  title: string;
  category: 'AI / ML' | 'Full Stack' | 'Data Analytics';
  description: string;
  longDescription: string;
  techStack: string[];
  features: string[];
  image: string;
  gallery: string[];
  github: string;
  status: 'Completed' | 'In Progress';
  confidential?: boolean; // true means source code is confidential
  featured: boolean;
}

export const projectsData: Project[] = [
  {
    id: "p1",
    title: "Legal Contract Automation System (LACCIS)",
    category: "AI / ML",
    description: "AI-powered enterprise platform automating legal contract drafting, clause generation, and document review end-to-end.",
    longDescription: "Integrated Mistral AI (LLM) for intelligent automated contract generation and applied Sentence-BERT for semantic similarity search and legal clause retrieval. Built an NLP-driven backend with FastAPI and an interactive React web application. Significantly reduces document creation overhead while generating downloadable PDF contracts.",
    techStack: ["Python", "Mistral AI", "Sentence-BERT", "FastAPI", "React", "Tailwind CSS"],
    features: [
      "Automated legal clause drafting via Mistral AI LLM model",
      "Semantic clause similarity & retrieval powered by Sentence-BERT embeddings",
      "Real-time legal risk assessment & deviation tracking",
      "Automated contract generation with downloadable PDF export",
      "Full-stack end-to-end document review workflow"
    ],
    image: import.meta.env.BASE_URL + "images/projects/laccis.png",
    gallery: [
      import.meta.env.BASE_URL + "images/projects/laccis.png"
    ],
    github: "https://github.com/Riyaz2815-Mohammed/LACCIS.git",
    status: "Completed",
    featured: true
  },
  {
    id: "p2",
    title: "KPN Sales and Performance Analysis Dashboard",
    category: "Data Analytics",
    description: "Interactive executive BI dashboard visualizing sales performance, brand distribution, and regional store metrics.",
    longDescription: "Formulated dynamic DAX metrics and KPI measures in Power BI to track total sales revenue, profit velocity, unit volume, and regional store performance. Conducted exploratory data analysis to surface top-selling inventory and seasonal revenue patterns for senior management.",
    techStack: ["Power BI", "DAX", "SQL", "Advanced Excel"],
    features: [
      "Executive KPI summary tracking revenue & profit velocity",
      "Custom DAX calculated columns & dynamic measures",
      "Interactive drill-through by category, store & location",
      "SQL query pipeline for automated data cleaning & transformation"
    ],
    image: import.meta.env.BASE_URL + "images/projects/kpn-sales.png",
    gallery: [
      import.meta.env.BASE_URL + "images/projects/kpn-sales.png"
    ],
    github: "https://github.com/yonahselcy",
    status: "Completed",
    confidential: true,
    featured: true
  },
  {
    id: "p3",
    title: "AI Product Review Sentiment Analyzer",
    category: "AI / ML",
    description: "NLP sentiment classification engine analyzing e-commerce customer feedback to summarize product trends.",
    longDescription: "Engineered an NLP processing pipeline using Python, spaCy, and NLTK to classify customer product reviews into positive, negative, and neutral categories. Automatically summarizes core theme clusters to help product managers make data-backed feature decisions.",
    techStack: ["Python", "spaCy", "NLTK", "FastAPI", "React.js", "Chart.js"],
    features: [
      "Aspect-based sentiment analysis & classification",
      "Automated multi-review text summarization",
      "Interactive visual sentiment distribution analytics",
      "Feature feedback extraction & topic modeling"
    ],
    image: import.meta.env.BASE_URL + "images/projects/review-analyzer.png",
    gallery: [
      import.meta.env.BASE_URL + "images/projects/review-analyzer.png"
    ],
    github: "https://github.com/yonahselcy",
    status: "Completed",
    featured: true
  }
];

export default projectsData;
