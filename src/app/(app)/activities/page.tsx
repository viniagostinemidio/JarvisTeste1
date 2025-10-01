"use client";

import { PlusCircle } from "lucide-react";
import { useActivity } from "@/hooks/use-activity";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ActivityDataTable } from "@/components/activities/activity-data-table";
import { columns } from "@/components/activities/columns";
import { AddActivitySheet } from "@/components/activities/add-activity-sheet";


export default function ActivitiesPage() {
    const { activities } = useActivity();
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle className="font-headline">Activities</CardTitle>
                <CardDescription>
                A log of all your recorded activities.
                </CardDescription>
            </div>
            <AddActivitySheet>
                <Button size="sm">
                    <PlusCircle className="h-4 w-4" />
                    Add Activity
                </Button>
            </AddActivitySheet>
        </div>
      </CardHeader>
      <CardContent>
        <ActivityDataTable columns={columns} data={activities} />
      </CardContent>
    </Card>
  );
}
