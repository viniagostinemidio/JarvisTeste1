"use client"

import * as React from "react"
import { Pie, PieChart, Sector } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { activities, categories } from "@/lib/data"

// Aggregate data for pie chart
const categoryTotals = categories.map(category => {
  const totalHours = activities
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


const chartConfig = Object.fromEntries(
  categoryTotals.map(c => [c.category, { label: c.category, color: c.fill }])
);


export default function CategoryPieChart() {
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
          data={categoryTotals}
          dataKey="hours"
          nameKey="category"
          innerRadius={60}
          strokeWidth={5}
        />
      </PieChart>
    </ChartContainer>
  )
}
