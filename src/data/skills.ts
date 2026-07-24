export type SkillCategory = "language" | "framework" | "styling" | "tool";

export interface SkillEntry {
  id: string;
  category: SkillCategory;
  iconSource: "lucide" | "simple-icons";
  iconName: string;
}

export const skills: SkillEntry[] = [
  { id: "javascript", category: "language", iconSource: "simple-icons", iconName: "SiJavascript" },
  { id: "typescript", category: "language", iconSource: "simple-icons", iconName: "SiTypescript" },
  { id: "java", category: "language", iconSource: "simple-icons", iconName: "SiOpenjdk" },
  { id: "php", category: "language", iconSource: "simple-icons", iconName: "SiPhp" },

  { id: "react", category: "framework", iconSource: "simple-icons", iconName: "SiReact" },
  { id: "nextjs", category: "framework", iconSource: "simple-icons", iconName: "SiNextdotjs" },
  { id: "svelte", category: "framework", iconSource: "simple-icons", iconName: "SiSvelte" },
  { id: "redux", category: "framework", iconSource: "simple-icons", iconName: "SiRedux" },
  { id: "lit", category: "framework", iconSource: "simple-icons", iconName: "SiLit" },
  { id: "jquery", category: "framework", iconSource: "simple-icons", iconName: "SiJquery" },

  { id: "tailwindcss", category: "styling", iconSource: "simple-icons", iconName: "SiTailwindcss" },

  { id: "git", category: "tool", iconSource: "simple-icons", iconName: "SiGit" },
  { id: "mysql", category: "tool", iconSource: "simple-icons", iconName: "SiMysql" },
  { id: "storybook", category: "tool", iconSource: "simple-icons", iconName: "SiStorybook" },
];
