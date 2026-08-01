export interface CodingProfile {
  id: string;
  name: string;
  username: string;
  url: string;
  color: string;
  gradient: string;
  badge: string;
  stats: {
    label: string;
    value: string;
  }[];
  pinnedItems?: {
    title: string;
    description: string;
    language: string;
    stars: number;
    url: string;
  }[];
  leetcodeStats?: {
    totalSolved: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
    acceptanceRate: string;
    ranking: string;
  };
}

export const codingProfilesData: CodingProfile[] = [
  {
    id: "github",
    name: "GitHub",
    username: "@Yonah18",
    url: "https://github.com/Yonah18",
    color: "#2ea44f",
    gradient: "from-slate-900 via-gray-900 to-zinc-950",
    badge: "Open Source Contributor",
    stats: [
      { label: "Repositories", value: "10+" },
      { label: "Stars Earned", value: "10+" },
      { label: "Contributions", value: "Active Contributor" }
    ],
    pinnedItems: [
      {
        title: "LACCIS",
        description: "Legal Contract Automation System powered by Mistral AI & Sentence-BERT.",
        language: "Python / React",
        stars: 14,
        url: "https://github.com/Riyaz2815-Mohammed/LACCIS.git"
      },
      {
        title: "Sales-Analytics-PowerBI",
        description: "DAX modeling & executive sales dashboard solution.",
        language: "Power BI / DAX",
        stars: 9,
        url: "https://github.com/Yonah18"
      },
      {
        title: "AI-Review-Analyzer",
        description: "NLP sentiment classification & summarization web pipeline.",
        language: "Python / spaCy",
        stars: 7,
        url: "https://github.com/Yonah18"
      }
    ]
  },
  {
    id: "leetcode",
    name: "LeetCode",
    username: "@yonah_selcy",
    url: "https://leetcode.com/u/yonah_selcy/",
    color: "#FFA116",
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    badge: "Problem Solver",
    stats: [
      { label: "Problems Solved", value: "Actively Solving" },
      { label: "Acceptance Rate", value: "Consistent" },
      { label: "Global Rank", value: "Improving" }
    ],
    leetcodeStats: {
      totalSolved: 50,
      easySolved: 30,
      mediumSolved: 18,
      hardSolved: 2,
      acceptanceRate: "65%",
      ranking: "Active Participant"
    }
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    username: "yonah-selcy",
    url: "https://www.linkedin.com/in/yonah-selcy-58a6852a2",
    color: "#0A66C2",
    gradient: "from-blue-600/20 via-sky-600/10 to-transparent",
    badge: "Open to Connect",
    stats: [
      { label: "Network", value: "Growing" },
      { label: "Endorsements", value: "Skill Verified" },
      { label: "Profile Status", value: "Active" }
    ]
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    username: "@yonahselcy4",
    url: "https://www.hackerrank.com/profile/yonahselcy4",
    color: "#2EC4B6",
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    badge: "Certified Developer",
    stats: [
      { label: "Python Badge", value: "Certified" },
      { label: "SQL Badge", value: "Certified" },
      { label: "Problem Solving", value: "Verified" }
    ]
  }
];

export default codingProfilesData;
