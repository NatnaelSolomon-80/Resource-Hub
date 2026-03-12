import { Book, FileText, FileBadge, CheckSquare, Presentation } from "lucide-react";

export const categories = [
  {
    id: "lecture-notes",
    name: "Lecture Notes",
    description: "In-depth chapter transcriptions, professor handouts, and structured daily summaries.",
    icon: Book,
    count: 1200,
    color: "blue"
  },
  {
    id: "past-exams",
    name: "Past Exams",
    description: "Previous years' midterm and final papers with full answer keys to practice your knowledge.",
    icon: FileText,
    count: 850,
    color: "purple"
  },
  {
    id: "assignments",
    name: "Assignments",
    description: "Solved laboratory practices, essay templates, and daily course assignment outlines.",
    icon: CheckSquare,
    count: 540,
    color: "emerald"
  },
  {
    id: "study-guides",
    name: "Study Guides",
    description: "Curated crash-course guides, cheat sheets, and flashcards to help you ace your finals.",
    icon: FileBadge,
    count: 320,
    color: "amber"
  },
  {
    id: "projects",
    name: "Projects",
    description: "Final year research documents, semester presentations, and technical documentation.",
    icon: Presentation,
    count: 410,
    color: "rose"
  }
];