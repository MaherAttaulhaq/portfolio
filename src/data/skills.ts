export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export const skills: SkillCategory[] = [
  {
    name: "Frontend",
    skills: [
      { name: "React / Next.js", level: 95, category: "Frontend" },
      { name: "TypeScript", level: 90, category: "Frontend" },
      { name: "Tailwind CSS", level: 92, category: "Frontend" },
      { name: "Framer Motion", level: 85, category: "Frontend" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", level: 90, category: "Backend" },
      { name: "Express", level: 88, category: "Backend" },
      { name: "PostgreSQL", level: 82, category: "Backend" },
      { name: "MongoDB", level: 85, category: "Backend" },
    ],
  },
  {
    name: "Tools & DevOps",
    skills: [
      { name: "Git / GitHub", level: 95, category: "Tools" },
      { name: "Docker", level: 78, category: "DevOps" },
      { name: "AWS", level: 75, category: "DevOps" },
      { name: "Figma", level: 80, category: "Design" },
    ],
  },
];