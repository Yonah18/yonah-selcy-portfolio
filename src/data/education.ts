export interface Education {
  id: string;
  level: 'College' | 'Higher Secondary' | 'Secondary';
  institution: string;
  institutionLogo: string;
  degree: string;
  field: string;
  duration: string;
  graduationYear: string;
  score: string;
  scoreLabel: string;
  location: string;
  highlights: string[];
  coursework: string[];
}

export const educationData: Education[] = [
  {
    id: "edu1",
    level: "College",
    institution: "Government College of Technology (GCT)",
    institutionLogo: import.meta.env.BASE_URL + "images/education/gct.png",
    degree: "Bachelor of Engineering (B.E.)",
    field: "Computer Science and Engineering",
    duration: "2023 – 2027",
    graduationYear: "Expected Graduation: May 2027",
    score: "7.4 / 10",
    scoreLabel: "CGPA",
    location: "Coimbatore, Tamil Nadu, India",
    highlights: [
      "Joint Secretary, Computer Science & Engineering Association (CSE Association)",
      "Editor & Content Designer, Rotaract Club of GCT",
      "Organized national & state-level technical symposiums, hackathons & code challenges",
      "Technical paper presenter & active coordinator for student workshops"
    ],
    coursework: [
      "Data Structures & Algorithms",
      "Object Oriented Programming (Java/Python)",
      "Database Management Systems (DBMS)",
      "Operating Systems",
      "Computer Networks",
      "Artificial Intelligence & Machine Learning",
      "Software Engineering & Web Technologies"
    ]
  },
  {
    id: "edu2",
    level: "Higher Secondary",
    institution: "S.A.V Balakrishna Matric. Hr. Sec. School",
    institutionLogo: import.meta.env.BASE_URL + "images/education/school.png",
    degree: "Higher Secondary Certificate (HSC - 12th Standard)",
    field: "Mathematics, Physics, Chemistry & Computer Science",
    duration: "2021 – 2023",
    graduationYear: "Completed: 2023",
    score: "First Class Distinction",
    scoreLabel: "Grade",
    location: "Tamil Nadu, India",
    highlights: [
      "Achieved outstanding marks in Computer Science and Mathematics"
    ],
    coursework: ["Advanced Mathematics", "Physics", "Chemistry", "Computer Science"]
  }
];

export default educationData;
