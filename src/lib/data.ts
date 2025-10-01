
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
} from 'lucide-react';
import type { Activity, Category, Insight } from './types';

export const categories: Category[] = [
  { id: 'work', name: 'Work', color: 'hsl(var(--chart-1))', icon: Briefcase },
  { id: 'learning', name: 'Learning', color: 'hsl(var(--chart-2))', icon: BrainCircuit },
  { id: 'exercise', name: 'Exercise', color: 'hsl(var(--chart-3))', icon: Dumbbell },
  { id: 'reading', name: 'Reading', color: 'hsl(var(--chart-4))', icon: BookOpen },
  { id: 'coding', name: 'Coding', color: 'hsl(var(--chart-5))', icon: Code },
];

export const activities: Activity[] = [];

export const insights: Insight[] = [];
