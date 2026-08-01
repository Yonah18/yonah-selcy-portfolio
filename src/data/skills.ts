export interface Skill {
  id: string;
  name: string;
  category: 'Programming' | 'Web' | 'AI' | 'Databases' | 'Tools' | 'Cloud' | 'Soft Skills';
  level: number; // 0-100 percentage
  description?: string;
}

export const skillsData: Skill[] = [
  // Programming
  { id: "s1", name: "Python", category: "Programming", level: 90, description: "Data Analysis, ML models, FastAPI backends, NLP pipelines" },
  { id: "s2", name: "Java", category: "Programming", level: 80, description: "Object-oriented software design, Data Structures & Algorithms" },
  { id: "s3", name: "C", category: "Programming", level: 75, description: "Low-level system concepts & core algorithm implementation" },
  { id: "s4", name: "C++", category: "Programming", level: 72, description: "Standard Template Library (STL) & competitive programming" },
  { id: "s5", name: "TypeScript", category: "Programming", level: 85, description: "Strictly typed full-stack JavaScript application development" },

  // Web
  { id: "s6", name: "React.js", category: "Web", level: 88, description: "Modern component architecture, Hooks, Context, Framer Motion" },
  { id: "s7", name: "JavaScript (ES6+)", category: "Web", level: 86, description: "Asynchronous programming, DOM manipulation, ES modules" },
  { id: "s8", name: "Tailwind CSS", category: "Web", level: 88, description: "Custom UI systems, glassmorphism, responsive grid & flexbox" },
  { id: "s9", name: "FastAPI", category: "Web", level: 84, description: "High-speed Python REST APIs, Pydantic models & OpenAPI" },
  { id: "s10", name: "HTML5 / CSS3", category: "Web", level: 92, description: "Semantic markup, modern CSS layouts, animations & accessibility" },
  { id: "s11", name: "Node.js", category: "Web", level: 78, description: "Backend runtime environment & REST API server integration" },
  { id: "s12", name: "Express.js", category: "Web", level: 76, description: "Web application framework, middleware & JSON endpoints" },

  // AI
  { id: "s13", name: "Mistral AI / LLMs", category: "AI", level: 84, description: "Prompt engineering, LLM API integration & RAG pipelines" },
  { id: "s14", name: "Sentence-BERT & Vector Search", category: "AI", level: 82, description: "Dense text embeddings, semantic similarity search & document retrieval" },
  { id: "s15", name: "Natural Language Processing (NLP)", category: "AI", level: 80, description: "Text classification, sentiment analysis, entity extraction" },
  { id: "s16", name: "Machine Learning (Scikit-Learn)", category: "AI", level: 78, description: "Supervised classification, regression, model evaluation" },
  { id: "s17", name: "spaCy & NLTK", category: "AI", level: 76, description: "Text processing pipelines, tokenization & lemmatization" },

  // Databases
  { id: "s18", name: "MySQL / Relational DB", category: "Databases", level: 86, description: "Relational schema design, complex JOIN queries & indexing" },
  { id: "s19", name: "PostgreSQL", category: "Databases", level: 80, description: "SQL query optimization, transactions & relational constraints" },
  { id: "s20", name: "MongoDB", category: "Databases", level: 74, description: "NoSQL document collections & aggregation frameworks" },
  { id: "s21", name: "Supabase", category: "Databases", level: 72, description: "Realtime backend platform, PostgreSQL auth & storage" },

  // Tools
  { id: "s22", name: "Power BI & DAX", category: "Tools", level: 92, description: "Advanced DAX metrics, KPI dashboards & visual data storytelling" },
  { id: "s23", name: "Advanced Excel", category: "Tools", level: 90, description: "Pivot tables, dynamic formulas (XLOOKUP, INDEX/MATCH), modeling" },
  { id: "s24", name: "Git & GitHub", category: "Tools", level: 86, description: "Version control workflows, branching, PRs & code reviews" },
  { id: "s25", name: "VS Code & Postman", category: "Tools", level: 92, description: "Development workspace customization & REST API testing" },

  // Cloud
  { id: "s26", name: "Vercel / Netlify", category: "Cloud", level: 88, description: "Automated frontend deployment, CI/CD pipelines & custom domain setup" },
  { id: "s27", name: "Render", category: "Cloud", level: 80, description: "Python web service deployment, database hosting & cron jobs" },
  { id: "s28", name: "Docker (Basic)", category: "Cloud", level: 72, description: "Containerized application environments & Dockerfile configuration" },

  // Soft Skills
  { id: "s29", name: "Problem Solving & Analytical Thinking", category: "Soft Skills", level: 94, description: "Deconstructing complex problems into structured engineering steps" },
  { id: "s30", name: "Leadership & Event Management", category: "Soft Skills", level: 90, description: "CSE Association Joint Secretary & Rotaract Club Editor" },
  { id: "s31", name: "Technical Communication", category: "Soft Skills", level: 88, description: "Writing technical documentation & presenting data insights" },
  { id: "s32", name: "Adaptability & Rapid Learning", category: "Soft Skills", level: 92, description: "Mastering new frameworks, tools & AI technologies swiftly" }
];

export default skillsData;
