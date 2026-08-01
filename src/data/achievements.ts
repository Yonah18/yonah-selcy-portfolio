export interface Achievement {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  organization: string;
}

export const achievementsData: Achievement[] = [
  {
    id: "a1",
    title: "Joint Secretary, CSE Association",
    category: "Leadership",
    duration: "2025 - Present",
    organization: "Government College of Technology (GCT)",
    description: "Elected Joint Secretary of the Computer Science & Engineering Association. Led planning and execution of a state-level technical symposium, code sprints, and team events."
  },
  {
    id: "a2",
    title: "Editor & Content Lead",
    category: "Rotaract Club",
    duration: "2024 - Present",
    organization: "Rotaract Club of GCT",
    description: "Headed publication and editorial content for university magazines and community outreach initiatives, showcasing student achievements and social impact projects."
  },
  {
    id: "a3",
    title: "NPTEL Elite Certification in Python & AI",
    category: "Academic Excellence",
    duration: "2025",
    organization: "NPTEL / IIT Ropar",
    description: "Earned elite performance status in competitive NPTEL national certification courses covering Python Programming, Data Structures, and AI Foundations."
  },
  {
    id: "a4",
    title: "State-Level Technical Symposium Organizer",
    category: "Event Management",
    duration: "2024 - 2025",
    organization: "GCT CSE Department",
    description: "Organized a state-level technical symposium under the GCT CSE department, managing event logistics, coordinating with participants, and handling all operational responsibilities to ensure a successful outcome."
  }
];

export default achievementsData;
