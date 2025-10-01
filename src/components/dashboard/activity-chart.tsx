
"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { activities } from "@/lib/data"
import { format, subDays, startOfMonth, eachDayOfInterval, isSameDay } from "date-fns"

const chartConfig = {
  hours: {
    label: "Hours",
    color: "hsl(var(--primary))",
  },
}

type ActivityChartProps = {
    period: 'weekly' | 'monthly';
}

export default function ActivityChart({ period }: ActivityChartProps) {
  
  const now = new Date();
  
  const { data, timeUnit } = React.useMemo(() => {
    if (period === 'weekly') {
      const last7Days = Array.from({ length: 7 }).map((_, i) => subDays(now, i)).reverse();
      const weeklyData = last7Days.map(date => {
        const dayActivities = activities.filter(a => isSameDay(a.date, date));
        const totalHours = dayActivities.reduce((sum, activity) => {
          const [startH, startM] = activity.startTime.split(':').map(Number);
          const [endH, endM] = activity.endTime.split(':').map(Number);
          const duration = (endH + endM / 60) - (startH + startM / 60);
          return sum + duration;
        }, 0);
        return {
          date: format(date, 'eee'),
          hours: parseFloat(totalHours.toFixed(1)),
        };
      });
      return { data: weeklyData, timeUnit: 'Day' };
    } else { // monthly
        const daysInMonth = eachDayOfInterval({
            start: startOfMonth(now),
            end: now,
        });
        const monthlyData = daysInMonth.map(date => {
            const dayActivities = activities.filter(a => isSameDay(a.date, date));
            const totalHours = dayActivities.reduce((sum, activity) => {
                const [startH, startM] = activity.startTime.split(':').map(Number);
                const [endH, endM] = activity.endTime.split(':').map(Number);
                const duration = (endH + endM / 60) - (startH + startM / 60);
                return sum + duration;
            }, 0);
            return {
                date: format(date, 'd'),
                hours: parseFloat(totalHours.toFixed(1)),
            };
        });
        return { data: monthlyData, timeUnit: 'Date' };
    }
  }, [period]);

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value}
        />
        <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tickFormatter={(value) => `${value}h`}
        />
        <Tooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey="hours" fill="var(--color-hours)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
