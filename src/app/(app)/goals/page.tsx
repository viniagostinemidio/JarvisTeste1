
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useGoal } from "@/hooks/use-goal";
import { CheckCircle } from "lucide-react";

export default function GoalsPage() {
  const { goals } = useGoal();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-headline">Goals</h1>
        <p className="text-muted-foreground">
          Track your progress towards your weekly and daily goals.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Your Goals</CardTitle>
          <CardDescription>An overview of your current objectives.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {goals.map((goal) => (
              <div key={goal.name}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {goal.currentProgress >= goal.target ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                        <goal.icon className="h-5 w-5 text-primary" />
                    )}
                    <span className="font-medium">{goal.name}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{goal.targetDescription}</span>
                </div>
                <Progress value={(goal.currentProgress / goal.target) * 100} />
                <p className="text-xs text-right mt-1 text-muted-foreground">
                  {goal.progressDescription}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
