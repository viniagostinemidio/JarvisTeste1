"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { activities } from "@/lib/data"
import { format, subDays } from "date-fns"

// Aggregate data
const last7Days = Array.from({ length: 7 }).map((_, i) => subDays(new Date(), i)).reverse();

const chartData = last7Days.map(date => {
  const dayActivities = activities.filter(a => format(a.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd'));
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

const chartConfig = {
  hours: {
    label: "Hours",
    color: "hsl(var(--primary))",
  },
}

export default function ActivityChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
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
