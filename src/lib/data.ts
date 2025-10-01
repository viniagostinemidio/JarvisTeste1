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

const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const yesterday = new Date(today);
yesterday.setDate(yesterday.getDate() - 1);
const dayBefore = new Date(today);
dayBefore.setDate(dayBefore.getDate() - 2);


export const activities: Activity[] = [
  {
    id: '1',
    date: today,
    startTime: '09:00',
    endTime: '12:30',
    category: categories[0], // Work
    notes: 'Worked on the Q2 presentation. Feeling productive but a bit stressed about the deadline.',
    aiAnalysis: {
      sentiment: 'neutral',
      emotionalState: 'Productive, Stressed',
      recurringThemes: 'Deadlines, Presentations',
    },
  },
  {
    id: '2',
    date: today,
    startTime: '13:30',
    endTime: '14:30',
    category: categories[2], // Exercise
    notes: 'Gym session, focused on cardio. Felt great afterwards!',
    aiAnalysis: {
      sentiment: 'positive',
      emotionalState: 'Energized, Accomplished',
      recurringThemes: 'Health, Fitness',
    },
  },
  {
    id: '3',
    date: today,
    startTime: '19:00',
    endTime: '20:30',
    category: categories[4], // Coding
    notes: 'Finally fixed that tricky bug in the Jarvis app. It was frustrating but the relief of solving it is immense.',
     aiAnalysis: {
      sentiment: 'positive',
      emotionalState: 'Relieved, Satisfied',
      recurringThemes: 'Problem Solving, Coding',
    },
  },
    {
    id: '4',
    date: yesterday,
    startTime: '10:00',
    endTime: '11:00',
    category: categories[1], // Learning
    notes: 'Studied Japanese vocabulary. Making slow but steady progress.',
    aiAnalysis: null,
  },
    {
    id: '5',
    date: yesterday,
    startTime: '14:00',
    endTime: '17:00',
    category: categories[0], // Work
    notes: 'Team meeting and planning for the next sprint. Lots of good ideas discussed.',
    aiAnalysis: {
      sentiment: 'positive',
      emotionalState: 'Collaborative, Optimistic',
      recurringThemes: 'Teamwork, Planning',
    },
  },
    {
    id: '6',
    date: dayBefore,
    startTime: '20:00',
    endTime: '21:00',
    category: categories[3], // Reading
    notes: 'Read a chapter of "Dune". The world-building is incredible.',
    aiAnalysis: null,
  },
];

export const insights: Insight[] = [
    {
        id: '1',
        title: 'Most Frequent Activity',
        description: 'Your most logged activity this week is "Work".',
        icon: TrendingUp,
    },
    {
        id: '2',
        title: 'Neglected Category',
        description: 'You haven\'t logged any "Reading" activity in 3 days.',
        icon: AlertTriangle,
    },
    {
        id: '3',
        title: 'Productivity Trend',
        description: 'Your total logged hours are up 15% compared to last week.',
        icon: TrendingUp,
    }
]
