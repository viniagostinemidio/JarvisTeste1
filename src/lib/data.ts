
import {
  BrainCircuit,
  Briefcase,
  Code,
  Dumbbell,
  BookOpen,
  type LucideIcon,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Languages,
  MonitorPlay,
  VenetianMask,
} from 'lucide-react';
import type { Activity, Category, Insight } from './types';

export const categories: Category[] = [
  { id: 'korean', name: 'Korean', color: 'hsl(var(--chart-1))', icon: Languages },
  { id: 'chinese', name: 'Chinese', color: 'hsl(var(--chart-2))', icon: Languages },
  { id: 'japanese', name: 'Japanese', color: 'hsl(var(--chart-3))', icon: Languages },
  { id: 'french', name: 'French', color: 'hsl(var(--chart-4))', icon: Languages },
  { id: 'italian', name: 'Italian', color: 'hsl(var(--chart-5))', icon: Languages },
  { id: 'sat-prep', name: 'SAT Preparation', color: 'hsl(var(--chart-1))', icon: BookOpen },
  { id: 'economics', name: 'Economics Degree', color: 'hsl(var(--chart-2))', icon: BrainCircuit },
  { id: 'cs-degree', name: 'Computer Science Degree', color: 'hsl(var(--chart-3))', icon: Code },
  { id: 'digital-marketing', name: 'Digital Marketing', color: 'hsl(var(--chart-4))', icon: Briefcase },
  { id: 'youtube', name: 'YouTube Project', color: 'hsl(var(--chart-5))', icon: MonitorPlay },
  { id: 'anki', name: 'Anki', color: 'hsl(var(--chart-1))', icon: VenetianMask },
  { id: 'exercise', name: 'Physical Exercise', color: 'hsl(var(--chart-2))', icon: Dumbbell },
  { id: 'work', name: 'Work', color: 'hsl(var(--chart-3))', icon: Briefcase },
  { id: 'reading', name: 'Reading', color: 'hsl(var(--chart-4))', icon: BookOpen },
  { id: 'learning', name: 'Learning', color: 'hsl(var(--chart-5))', icon: BrainCircuit },
];

export const activities: Activity[] = [];

export const insights: Insight[] = [];
