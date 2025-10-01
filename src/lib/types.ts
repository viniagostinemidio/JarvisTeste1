import type { LucideIcon } from "lucide-react";

export type AIAnalysis = {
  sentiment: 'positive' | 'negative' | 'neutral';
  emotionalState: string;
  recurringThemes: string;
};

export type Activity = {
  id: string;
  date: Date;
  startTime: string;
  endTime:string;
  category: Category;
  notes: string;
  aiAnalysis?: AIAnalysis | null;
};

export type Category = {
  id: string;
  name: string;
  color: string;
  icon: LucideIcon;
};

export type Insight = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Goal = {
    name: string;
    icon: LucideIcon;
    target: number;
    currentProgress: number;
    targetDescription: string;
    progressDescription: string;
};
