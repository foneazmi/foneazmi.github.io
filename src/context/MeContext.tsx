import { createContext, useContext, type ReactNode } from "react";
import type { MeData } from "@/types";

/* eslint-disable react-refresh/only-export-components */

interface MeContextReturnType extends MeData {
  loading: boolean;
  error?: string;
  refetch: () => Promise<void>;
}

const EXPERIENCE_START_YEAR = 2020;
const YEARS_OF_EXPERIENCE = new Date().getFullYear() - EXPERIENCE_START_YEAR;

const STATIC_ME: MeData = {
  contacts: [
    {
      enable: true,
      link: "https://github.com/foneazmi",
      type: "gh",
    },
    {
      enable: true,
      link: "https://www.linkedin.com/in/farkhanazmi/",
      type: "li",
    },
    {
      enable: true,
      link: "mailto:hi@khan.my.id",
      type: "email",
    },
  ],
  description: `Talented software engineer with ${YEARS_OF_EXPERIENCE}+ years of work experience. who always try to challenge and learn some new experiences, knowledge, and skills.`,
  experiences: [
    {
      company: "Appfuxion",
      roles: [
        {
          endDate: "",
          location: "Kuala Lumpur",
          role: "Senior Software Developer",
          startDate: "01/2025",
        },
        {
          endDate: "01/2025",
          location: "Remote",
          role: "Fullstack Developer",
          startDate: "12/2021",
        },
      ],
    },
    {
      company: "GENESYS",
      roles: [
        {
          endDate: "12/2021",
          location: "Remote",
          role: "Senior Frontend Mobile Developer",
          startDate: "03/2021",
        },
      ],
    },
    {
      company: "KAZOKKU",
      roles: [
        {
          endDate: "11/2021",
          location: "Remote",
          role: "Freelance React Native Developer",
          startDate: "09/2021",
        },
      ],
    },
    {
      company: "Birumerah Technology",
      roles: [
        {
          endDate: "03/2021",
          location: "Remote",
          role: "Mobile Application Developer",
          startDate: "04/2020",
        },
      ],
    },
  ],
  job: "Software Engineer",
  name: "Farkhan Azmi",
  photo: "https://avatars.githubusercontent.com/u/26783512?v=4",
  portfolio: [
    {
      description: "Daily Stock Insight",
      icon: "🌐",
      stack: ["React", "Zustand", "Hono", "Cloudflare Worker"],
      title: "Stock Insight",
    },
    {
      description: "Application Tracker",
      icon: "📱",
      stack: ["React", "PocketBase", "Zustand", "TS"],
      title: "AppTrack",
    },
    {
      description: "Catatan keuangan",
      icon: "📱",
      link: "https://play.google.com/store/apps/details?id=com.khan.cake",
      stack: ["React Native", "WatermelonDB", "Zustand", "TS"],
      title: "Cake",
    },
    {
      description: "Online ticketing",
      icon: "💻",
      stack: ["CodeIgniter", "PHP"],
      title: "Scifest",
    },
    {
      description: "Coffee shop app",
      icon: "📱",
      stack: ["React Native", "Laravel", "JS"],
      title: "ByCoffee",
    },
    {
      description: "Whatsapp & Telegram chat bot",
      icon: "🤖",
      link: "https://web.telegram.org/k/#@NamelessxyzBot",
      stack: ["NestJs", "TS"],
      title: "ChatBot",
    },
    {
      description: "Manage your parking area",
      icon: "📱",
      stack: ["React Native", "Firebase", "Redux", "JS"],
      title: "Parking App",
    },
    {
      description: "Yet Another Dark Theme VSCode.",
      icon: "💻",
      link: "https://vscodethemes.com/e/FarkhanAzmi.dark-khan/dark-khan",
      stack: ["VSCode"],
      title: "Dark Khan",
    },
    {
      description: "Add more later",
      icon: "🦄",
      text: "🙉🙊🙈",
      title: "Coming Soon",
    },
  ],
  skills: [
    "React.js",
    "TypeScript",
    "Node.js",
    "Tailwind CSS",
    "React Native",
    "PostgreSQL",
    "MongoDB",
    "Git",
    "GitHub",
    "GitLab",
    "Azure",
    "CI/CD",
    "NestJS",
    "Github Action",
  ],
  year: EXPERIENCE_START_YEAR,
};

const refetchStaticData = (): Promise<void> => Promise.resolve();

const MeContext = createContext<MeContextReturnType | null>(null);
const ME_CONTEXT_VALUE: MeContextReturnType = {
  ...STATIC_ME,
  loading: false,
  error: undefined,
  refetch: refetchStaticData,
};

export const PortfolioProvider = ({ children }: { children: ReactNode }) => (
  <MeContext.Provider value={ME_CONTEXT_VALUE}>{children}</MeContext.Provider>
);

/**
 * Custom hook to access portfolio data
 * Throws error if used outside PortfolioProvider
 */
export const useMe = (): MeContextReturnType => {
  const context = useContext(MeContext);
  if (context === null) {
    throw new Error("useMe must be used within a PortfolioProvider");
  }
  return context;
};
