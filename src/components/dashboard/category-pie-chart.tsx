
"use client"

import * as React from "react"
import { Pie, PieChart } from "recharts"
import { subDays, isAfter, startOfDay } from 'date-fns';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { categories } from "@/lib/data"
import { useActivity } from "@/hooks/use-activity";

type CategoryPieChartProps = {
  period: 'weekly' | 'monthly';
};

export default function CategoryPieChart({ period }: CategoryPieChartProps) {
    const { activities } = useActivity();
    const chartData = React.useMemo(() => {
        const now = new Date();
        const periodStartDate = period === 'weekly' ? subDays(now, 7) : subDays(now, 30);
        
        const filteredActivities = activities.filter(activity => 
            isAfter(startOfDay(activity.date), startOfDay(periodStartDate))
        );

        const categoryTotals = categories.map(category => {
            const totalHours = filteredActivities
                .filter(a => a.category.id === category.id)
                .reduce((sum, activity) => {
                    const [startH, startM] = activity.startTime.split(':').map(Number);
                    const [endH, endM] = activity.endTime.split(':').map(Number);
                    const duration = (endH + endM / 60) - (startH + startM / 60);
                    return sum + duration;
                }, 0);
            return {
                category: category.name,
                hours: parseFloat(totalHours.toFixed(1)),
                fill: category.color,
            };
        }).filter(c => c.hours > 0);

        return categoryTotals;
    }, [period, activities]);

    const chartConfig = React.useMemo(() => Object.fromEntries(
        categories.map(c => [c.name, { label: c.name, color: c.color }])
    ), []);

    if (chartData.length === 0) {
        return (
            <div className="flex items-center justify-center h-[250px] text-muted-foreground">
                No activity data for this period.
            </div>
        );
    }

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[250px]"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="hours"
          nameKey="category"
          innerRadius={60}
          strokeWidth={5}
        />
      </PieChart>
    </ChartContainer>
  )
}
