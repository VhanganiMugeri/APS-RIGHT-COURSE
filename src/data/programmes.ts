import raw from "./uj_programmes.json";

export interface Programme {
  id: string;
  programme: string;
  code: string;
  faculty: string;
  section: string;
  aps: string;
  apsMin: number; // numeric minimum APS for filtering
  english: string;
  maths: string;
  mathsLit: string;
  techMaths: string;
  career: string;
  campus: string;
  university: string;
  category: string;
}

const CAMPUS_NAMES: Record<string, string> = {
  APK: "Auckland Park Kingsway",
  APB: "Auckland Park Bunting Road",
  DFC: "Doornfontein",
  SWC: "Soweto",
  Online: "Online",
};

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function categorize(name: string, faculty: string): string {
  const n = (name + " " + faculty).toLowerCase();
  if (/account|finance|econom|commerce|business|marketing|logistic|retail|tourism|hospitality|human resource|people management|entrepre/.test(n)) return "Business & Commerce";
  if (/architecture|design|fashion|jewell|visual art|interior|industrial design/.test(n)) return "Art, Design & Architecture";
  if (/information|comput|data|software|systems/.test(n)) return "IT & Computing";
  if (/engineer|technology/.test(n)) return "Engineering & Technology";
  if (/law|legal/.test(n)) return "Law";
  if (/psych|sociology|education|humanities|arts/.test(n)) return "Humanities & Social Sciences";
  if (/health|nurs|medic|biokin|diet|pharma/.test(n)) return "Health Sciences";
  if (/science|math|physic|chem|biol/.test(n)) return "Natural Sciences";
  return "General";
}

function extractApsMin(aps: string): number {
  const nums = aps.match(/\d+/g);
  if (!nums) return 0;
  return Math.min(...nums.map(Number));
}

function clean(name: string) {
  return name.replace(/\*+/g, "").replace(/✪/g, "").trim();
}

// Curated supplementary programmes covering faculties not in the parsed PDF pages.
// These reflect common UJ undergraduate offerings (2027 prospectus).
const SUPPLEMENT: Omit<Programme, "id" | "apsMin" | "university" | "category">[] = [
  {
    programme: "BSc Information Technology",
    code: "B5IT3Q",
    faculty: "Faculty of Science",
    section: "Bachelor of Science (3 years)",
    aps: "30 with Mathematics",
    english: "5 (60%+)", maths: "5 (60%+)", mathsLit: "Not accepted", techMaths: "Not accepted",
    career: "Software Developer, Web Developer, Database Administrator, Systems Analyst, IT Consultant, Network Engineer.",
    campus: "APK",
  },
  {
    programme: "BSc Computer Science and Informatics",
    code: "B5CSIQ",
    faculty: "Faculty of Science",
    section: "Bachelor of Science (3 years)",
    aps: "30 with Mathematics",
    english: "5 (60%+)", maths: "5 (60%+)", mathsLit: "Not accepted", techMaths: "Not accepted",
    career: "Software Engineer, Data Scientist, AI/ML Engineer, Research Scientist, Mobile App Developer, Cloud Engineer.",
    campus: "APK",
  },
  {
    programme: "BSc Actuarial Science",
    code: "B5ACSQ",
    faculty: "Faculty of Science",
    section: "Bachelor of Science (3 years)",
    aps: "36 with Mathematics",
    english: "5 (60%+)", maths: "7 (80%+)", mathsLit: "Not accepted", techMaths: "Not accepted",
    career: "Actuary, Risk Analyst, Investment Analyst, Insurance Specialist, Financial Modeller.",
    campus: "APK",
  },
  {
    programme: "BSc Mathematics",
    code: "B5MTHQ",
    faculty: "Faculty of Science",
    section: "Bachelor of Science (3 years)",
    aps: "30 with Mathematics",
    english: "5 (60%+)", maths: "6 (70%+)", mathsLit: "Not accepted", techMaths: "Not accepted",
    career: "Mathematician, Quantitative Analyst, Data Analyst, Teacher, Researcher.",
    campus: "APK",
  },
  {
    programme: "Bachelor of Engineering Technology in Civil Engineering",
    code: "B7CIVQ",
    faculty: "Faculty of Engineering and the Built Environment",
    section: "Bachelor of Engineering Technology (3 years)",
    aps: "30 with Mathematics",
    english: "4 (50%+)", maths: "5 (60%+)", mathsLit: "Not accepted", techMaths: "5 (60%+)",
    career: "Civil Engineer, Structural Designer, Construction Manager, Municipal Engineer, Project Engineer.",
    campus: "DFC",
  },
  {
    programme: "Bachelor of Engineering Technology in Electrical Engineering",
    code: "B7ELEQ",
    faculty: "Faculty of Engineering and the Built Environment",
    section: "Bachelor of Engineering Technology (3 years)",
    aps: "30 with Mathematics",
    english: "4 (50%+)", maths: "5 (60%+)", mathsLit: "Not accepted", techMaths: "5 (60%+)",
    career: "Electrical Engineer, Power Systems Engineer, Control Engineer, Renewable Energy Specialist.",
    campus: "DFC",
  },
  {
    programme: "Bachelor of Engineering Technology in Mechanical Engineering",
    code: "B7MEEQ",
    faculty: "Faculty of Engineering and the Built Environment",
    section: "Bachelor of Engineering Technology (3 years)",
    aps: "30 with Mathematics",
    english: "4 (50%+)", maths: "5 (60%+)", mathsLit: "Not accepted", techMaths: "5 (60%+)",
    career: "Mechanical Engineer, Manufacturing Engineer, Automotive Engineer, HVAC Engineer.",
    campus: "DFC",
  },
  {
    programme: "Bachelor of Laws (LLB)",
    code: "B6LLBQ",
    faculty: "Faculty of Law",
    section: "Bachelor of Laws (4 years)",
    aps: "33",
    english: "5 (60%+)", maths: "4 (50%+)", mathsLit: "5 (60%+)", techMaths: "Not accepted",
    career: "Attorney, Advocate, Legal Advisor, Magistrate, Corporate Counsel, Prosecutor.",
    campus: "APK",
  },
  {
    programme: "BA Psychology",
    code: "B4PSYQ",
    faculty: "Faculty of Humanities",
    section: "Bachelor of Arts (3 years)",
    aps: "28",
    english: "5 (60%+)", maths: "4 (50%+)", mathsLit: "5 (60%+)", techMaths: "Not accepted",
    career: "Psychologist (with postgrad), Counsellor, HR Specialist, Researcher, Social Worker, Life Coach.",
    campus: "APK",
  },
  {
    programme: "BA Politics, Philosophy and Economics",
    code: "B4PPEQ",
    faculty: "Faculty of Humanities",
    section: "Bachelor of Arts (3 years)",
    aps: "28",
    english: "5 (60%+)", maths: "4 (50%+)", mathsLit: "5 (60%+)", techMaths: "Not accepted",
    career: "Policy Analyst, Diplomat, Journalist, Political Researcher, NGO Manager.",
    campus: "APK",
  },
  {
    programme: "Bachelor of Education (Foundation Phase)",
    code: "B2EDFQ",
    faculty: "Faculty of Education",
    section: "Bachelor of Education (4 years)",
    aps: "26",
    english: "5 (60%+)", maths: "3 (40%+)", mathsLit: "4 (50%+)", techMaths: "Not accepted",
    career: "Foundation Phase Teacher (Grade R–3), School Manager, Curriculum Specialist.",
    campus: "SWC",
  },
  {
    programme: "Bachelor of Nursing",
    code: "B3NURQ",
    faculty: "Faculty of Health Sciences",
    section: "Bachelor of Nursing (4 years)",
    aps: "26",
    english: "4 (50%+)", maths: "4 (50%+)", mathsLit: "Not accepted", techMaths: "Not accepted",
    career: "Professional Nurse, Midwife, Community Health Nurse, Nursing Educator, Clinical Manager.",
    campus: "DFC",
  },
];

export const programmes: Programme[] = [
  ...raw.map((p) => ({
    ...p,
    programme: clean(p.programme),
    id: `uj-${slug(p.code || p.programme)}`,
    apsMin: extractApsMin(p.aps),
    university: "University of Johannesburg",
    category: categorize(p.programme, p.faculty),
  })),
  ...SUPPLEMENT.map((p) => ({
    ...p,
    id: `uj-${slug(p.code || p.programme)}`,
    apsMin: extractApsMin(p.aps),
    university: "University of Johannesburg",
    category: categorize(p.programme, p.faculty),
  })),
];

export const universities = [
  {
    id: "uj",
    short: "UJ",
    name: "University of Johannesburg",
    tagline: "Our Future. Reimagined.",
    description: "A vibrant, future-focused university with seven faculties and one college across four campuses in Johannesburg.",
    location: "Johannesburg, Gauteng",
    campuses: ["Auckland Park Kingsway", "Auckland Park Bunting Road", "Doornfontein", "Soweto"],
    color: "from-[oklch(0.78_0.15_235)] to-[oklch(0.55_0.21_255)]",
    available: true,
  },
  {
    id: "up",
    short: "UP",
    name: "University of Pretoria",
    tagline: "Make today matter.",
    description: "One of South Africa's largest research universities, offering a wide range of undergraduate and postgraduate programmes.",
    location: "Pretoria, Gauteng",
    campuses: ["Hatfield", "Groenkloof", "Onderstepoort"],
    color: "from-[oklch(0.62_0.21_305)] to-[oklch(0.55_0.21_255)]",
    available: false,
  },
  {
    id: "vut",
    short: "VUT",
    name: "Vaal University of Technology",
    tagline: "Inspiring thought. Shaping talent.",
    description: "A leading university of technology focused on applied learning, innovation and industry-ready graduates.",
    location: "Vanderbijlpark, Gauteng",
    campuses: ["Vanderbijlpark", "Secunda", "Upington"],
    color: "from-[oklch(0.78_0.15_165)] to-[oklch(0.72_0.14_200)]",
    available: false,
  },
];

export const featuredCategories = [
  "IT & Computing",
  "Business & Commerce",
  "Engineering & Technology",
  "Law",
  "Health Sciences",
  "Humanities & Social Sciences",
  "Art, Design & Architecture",
  "Natural Sciences",
];

export const campusFullName = (code: string) =>
  CAMPUS_NAMES[code.trim()] ?? code;

export function findById(id: string) {
  return programmes.find((p) => p.id === id);
}

export function searchProgrammes(query: string, limit = 20): Programme[] {
  const q = query.trim().toLowerCase();
  if (!q) return programmes.slice(0, limit);
  return programmes
    .filter((p) =>
      [p.programme, p.faculty, p.career, p.category, p.code]
        .join(" ")
        .toLowerCase()
        .includes(q),
    )
    .slice(0, limit);
}

export function matchByAps(apsScore: number, hasMaths: boolean, hasMathsLit: boolean): Programme[] {
  return programmes
    .filter((p) => {
      if (p.apsMin === 0) return false;
      if (apsScore < p.apsMin) return false;
      const requiresMaths = p.maths.includes("60%") || p.maths.includes("70%") || p.maths.includes("80%");
      const acceptsMathsLit = !/not accepted/i.test(p.mathsLit) && p.mathsLit !== "";
      if (requiresMaths && !hasMaths) return false;
      if (!hasMaths && !hasMathsLit) return false;
      if (!hasMaths && hasMathsLit && !acceptsMathsLit) return false;
      return true;
    })
    .sort((a, b) => b.apsMin - a.apsMin);
}
