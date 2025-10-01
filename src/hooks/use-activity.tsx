
"use client";

import { createContext, useContext, useState, ReactNode } from 'react';
import { Activity } from '@/lib/types';
import { activities as initialActivities } from '@/lib/data';
import { useGoal } from './use-goal';

interface ActivityContextType {
  activities: Activity[];
  addActivity: (activity: Activity) => void;
}

const ActivityContext = createContext<ActivityContextType | undefined>(undefined);

export function ActivityProvider({ children }: { children: ReactNode }) {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const { updateGoalProgress } = useGoal();

  const addActivity = (activity: Activity) => {
    setActivities(prevActivities => [...prevActivities, activity]);
    
    const [startH, startM] = activity.startTime.split(':').map(Number);
    const [endH, endM] = activity.endTime.split(':').map(Number);
    const durationHours = endH - startH;
    const durationMinutes = endM - startM;
    const totalMinutes = durationHours * 60 + durationMinutes;

    updateGoalProgress(activity.category.name, totalMinutes);
    if(activity.category.name === "Anki") {
        updateGoalProgress("Anki (Spaced Repetition Practice)", 1);
    }
  };

  return (
    <ActivityContext.Provider value={{ activities, addActivity }}>
      {children}
    </ActivityContext.Provider>
  );
}

export function useActivity() {
  const context = useContext(ActivityContext);
  if (context === undefined) {
    throw new Error('useActivity must be used within an ActivityProvider');
  }
  return context;
}
