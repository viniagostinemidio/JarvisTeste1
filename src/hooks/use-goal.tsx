
"use client";

import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Goal } from '@/lib/types';
import { goals as initialGoals } from '@/lib/goals';

interface GoalContextType {
  goals: Goal[];
  updateGoalProgress: (goalName: string, minutes: number) => void;
}

const GoalContext = createContext<GoalContextType | undefined>(undefined);

export function GoalProvider({ children }: { children: ReactNode }) {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);

  const updateGoalProgress = useCallback((goalName: string, amount: number) => {
    setGoals(prevGoals =>
      prevGoals.map(goal => {
        if (goal.name === goalName) {
          const newProgress = goal.currentProgress + amount;
          const progressDescription = goal.name === "Anki (Spaced Repetition Practice)" 
            ? newProgress >= goal.target ? 'Reviews completed for today' : 'Reviews not completed for today'
            : `${Math.floor(newProgress / 60)} of ${Math.floor(goal.target / 60)} hours tracked`;

          return { ...goal, currentProgress: newProgress, progressDescription };
        }
        return goal;
      })
    );
  }, []);

  return (
    <GoalContext.Provider value={{ goals, updateGoalProgress }}>
      {children}
    </GoalContext.Provider>
  );
}

export function useGoal() {
  const context = useContext(GoalContext);
  if (context === undefined) {
    throw new Error('useGoal must be used within a GoalProvider');
  }
  return context;
}
