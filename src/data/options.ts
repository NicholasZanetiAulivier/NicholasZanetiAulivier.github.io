import type { ReactNode } from "react";
export interface OptionData {
  id: string;
  title: string;
  thumbnail?: string | ReactNode;
  route: string;
}

export const formalOptions: OptionData[] = [
  { id: "cv", title: "CV", thumbnail: "CV", route: "cv" },
  { id: "blog", title: "Blog", thumbnail: "B", route: "blog" },
  { id: "formal-placeholder-1", title: "Coming soon", route: "formal-1" },
  { id: "formal-placeholder-2", title: "Coming soon", route: "formal-2" },
  { id: "formal-placeholder-3", title: "Coming soon", route: "formal-3" },
];

export const toolOptions: OptionData[] = [
  { id: "timer", title: "Timer", thumbnail: "T", route: "timer" },
  { id: "tool-placeholder-1", title: "Coming soon", route: "tool-1" },
  { id: "tool-placeholder-2", title: "Coming soon", route: "tool-2" },
  { id: "tool-placeholder-3", title: "Coming soon", route: "tool-3" },
  { id: "tool-placeholder-4", title: "Coming soon", route: "tool-4" },
];
