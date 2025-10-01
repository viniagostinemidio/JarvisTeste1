"use client";

import { type ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { type Activity } from "@/lib/types";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export const columns: ColumnDef<Activity>[] = [
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => format(row.getValue("date"), "PPP"),
  },
  {
    header: "Time",
    cell: ({ row }) => {
        const activity = row.original;
        const [startH, startM] = activity.startTime.split(':').map(Number);
        const [endH, endM] = activity.endTime.split(':').map(Number);
        const durationHours = endH - startH;
        const durationMinutes = endM - startM;
        const totalMinutes = durationHours * 60 + durationMinutes;
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;

        return <span>{`${hours}h ${minutes}m`}</span>
    }
  },
  {
    accessorKey: "category.name",
    header: "Category",
    cell: ({ row }) => {
      const activity = row.original;
      return (
        <Badge
          style={{
            backgroundColor: activity.category.color,
          }}
          className="text-primary-foreground"
        >
          {activity.category.name}
        </Badge>
      );
    },
  },
  {
    accessorKey: "notes",
    header: "Notes",
    cell: ({ row }) => <div className="max-w-[400px] truncate">{row.getValue("notes")}</div>,
  },
  {
    accessorKey: "aiAnalysis.sentiment",
    header: "Sentiment",
    cell: ({ row }) => {
        const sentiment = row.original.aiAnalysis?.sentiment;
        if (!sentiment) return <span className="text-muted-foreground">N/A</span>;
        const variant = sentiment === 'positive' ? 'default' : sentiment === 'negative' ? 'destructive' : 'secondary';
        return <Badge variant={variant}>{sentiment}</Badge>
    }
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const activity = row.original
 
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(activity.id)}
            >
              Copy activity ID
            </DropdownMenuItem>
            <DropdownMenuItem>View details</DropdownMenuItem>
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
];
