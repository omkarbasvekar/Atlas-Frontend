import {
  BookOpenText,
  ChefHat,
  Code2,
  FileText,
  PencilLine,
  Search,
} from "lucide-react";

export const agents = [
  {
    id: "pdf",
    name: "PDF Agent",
    description: "Upload a document and ask grounded questions about what it says.",
    icon: FileText,
    accent: "from-sky to-mint",
  },
  {
    id: "writing",
    name: "Writing Agent",
    description: "Draft emails, essays, blogs, and rewrites without the blank-page stress.",
    icon: PencilLine,
    accent: "from-peach to-sky",
  },
  {
    id: "code",
    name: "Code Agent",
    description: "Debug, review, and explain code in clear language.",
    icon: Code2,
    accent: "from-mint to-sky",
  },
  {
    id: "research",
    name: "Research Agent",
    description: "Turn broad topics into concise, readable summaries.",
    icon: Search,
    accent: "from-sky to-peach",
  },
  {
    id: "recipe",
    name: "Recipe Agent",
    description: "Find simple recipes from the ingredients already in your kitchen.",
    icon: ChefHat,
    accent: "from-peach to-mint",
  },
  {
    id: "tutor",
    name: "Tutor Agent",
    description: "Learn new topics with friendly explanations and examples.",
    icon: BookOpenText,
    accent: "from-mint to-peach",
  },
];

export const agentMap = Object.fromEntries(agents.map((agent) => [agent.id, agent]));
