
import { BookOpen, Brain, Briefcase, Code, Dumbbell, Languages, MonitorPlay, VenetianMask } from 'lucide-react';
import type { Goal } from './types';

export const goals: Goal[] = [
    {
        name: 'Korean',
        icon: Languages,
        target: 60, // 1 hour in minutes
        currentProgress: 0,
        targetDescription: '1 hour / week',
        progressDescription: '0 of 60 mins tracked'
    },
    {
        name: 'Chinese',
        icon: Languages,
        target: 60, // 1 hour in minutes
        currentProgress: 0,
        targetDescription: '1 hour / week',
        progressDescription: '0 of 60 mins tracked'
    },
    {
        name: 'Japanese',
        icon: Languages,
        target: 600, // 10 hours in minutes
        currentProgress: 0,
        targetDescription: '10 hours / week',
        progressDescription: '0 of 10 hours tracked'
    },
    {
        name: 'French',
        icon: Languages,
        target: 60, // 1 hour in minutes
        currentProgress: 0,
        targetDescription: '1 hour / week',
        progressDescription: '0 of 60 mins tracked'
    },
    {
        name: 'Italian',
        icon: Languages,
        target: 60, // 1 hour in minutes
        currentProgress: 0,
        targetDescription: '1 hour / week',
        progressDescription: '0 of 60 mins tracked'
    },
    {
        name: 'SAT Preparation',
        icon: BookOpen,
        target: 120, // 2 hours in minutes
        currentProgress: 0,
        targetDescription: '2 hours / week',
        progressDescription: '0 of 120 mins tracked'
    },
    {
        name: 'Economics Degree',
        icon: Brain,
        target: 20, // 20 minutes
        currentProgress: 0,
        targetDescription: '20 mins / day',
        progressDescription: '0 of 20 mins tracked'
    },
    {
        name: 'Computer Science Degree',
        icon: Code,
        target: 240, // 4 hours in minutes
        currentProgress: 0,
        targetDescription: '4 hours / week',
        progressDescription: '0 of 4 hours tracked'
    },
    {
        name: 'Digital Marketing',
        icon: Briefcase,
        target: 120, // 2 hours in minutes
        currentProgress: 0,
        targetDescription: '2 hours / week',
        progressDescription: '0 of 120 mins tracked'
    },
    {
        name: 'YouTube Project',
        icon: MonitorPlay,
        target: 360, // 6 hours in minutes
        currentProgress: 0,
        targetDescription: '6 hours / week',
        progressDescription: '0 of 6 hours tracked'
    },
    {
        name: 'Anki (Spaced Repetition Practice)',
        icon: VenetianMask,
        target: 1, // 1 for complete
        currentProgress: 0,
        targetDescription: 'Complete reviews daily',
        progressDescription: 'Reviews not completed for today'
    },
    {
        name: 'Physical Exercise',
        icon: Dumbbell,
        target: 420, // 7 hours in minutes
        currentProgress: 0,
        targetDescription: '7 hours / week',
        progressDescription: '0 of 7 hours tracked'
    }
];
