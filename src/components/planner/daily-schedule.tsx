
"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useActivity } from "@/hooks/use-activity";
import { isToday } from "date-fns";


export default function DailySchedule() {
    const { activities } = useActivity();
    const todayActivities = activities.filter(a => isToday(a.date));

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Today's Schedule</CardTitle>
                <CardDescription>Your planned and logged activities for today.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {todayActivities.map(activity => (
                         <div key={activity.id} className="grid grid-cols-[auto_1fr] items-start gap-4">
                            <div className="text-right text-sm text-muted-foreground">
                                <p>{activity.startTime}</p>
                                <p className="text-xs">to {activity.endTime}</p>
                            </div>
                            <div className="relative">
                               <div className="absolute left-0 top-2 h-full w-0.5 bg-border -translate-x-4"></div>
                               <div className="absolute left-0 top-2 h-3 w-3 rounded-full bg-primary -translate-x-[1.1rem]"></div>
                                <p className="font-semibold">{activity.category.name}</p>
                                <p className="text-sm text-muted-foreground truncate">{activity.notes}</p>
                            </div>
                         </div>
                    ))}
                     {todayActivities.length === 0 && (
                        <div className="text-center text-muted-foreground py-8">
                            No activities scheduled for today.
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
