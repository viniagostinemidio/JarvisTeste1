
"use client";

import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PlusCircle, Square, Timer } from "lucide-react";
import { format } from 'date-fns';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categories } from "@/lib/data";
import { useActivity } from "@/hooks/use-activity";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { type Category } from "@/lib/types";

const quickAddSchema = z.object({
    notes: z.string().min(1, 'Please enter what you are working on.'),
    categoryId: z.string().min(1, 'Please select a category'),
});

type QuickAddFormValues = z.infer<typeof quickAddSchema>;

interface ActiveTimer {
    startTime: number;
    notes: string;
    category: Category;
}

export default function QuickAdd() {
    const { addActivity } = useActivity();
    const { toast } = useToast();
    const [activeTimer, setActiveTimer] = useState<ActiveTimer | null>(null);
    const [elapsedTime, setElapsedTime] = useState("00:00:00");

    const form = useForm<QuickAddFormValues>({
        resolver: zodResolver(quickAddSchema),
        defaultValues: {
            notes: "",
            categoryId: "",
        }
    });

    const formatElapsedTime = useCallback(() => {
        if (!activeTimer) return;
        const now = Date.now();
        const difference = now - activeTimer.startTime;
        const hours = Math.floor(difference / (1000 * 60 * 60)).toString().padStart(2, '0');
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
        const seconds = Math.floor((difference % (1000 * 60)) / 1000).toString().padStart(2, '0');
        setElapsedTime(`${hours}:${minutes}:${seconds}`);
    }, [activeTimer]);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (activeTimer) {
            interval = setInterval(formatElapsedTime, 1000);
        }
        return () => clearInterval(interval);
    }, [activeTimer, formatElapsedTime]);

    function onStart(data: QuickAddFormValues) {
        const category = categories.find(c => c.id === data.categoryId);
        if (!category) return;

        setActiveTimer({
            startTime: Date.now(),
            notes: data.notes,
            category,
        });
        
        toast({
            title: "Timer Started",
            description: `Tracking "${data.notes}" in "${category.name}".`,
        });

        form.reset();
    }

    function onStop() {
        if (!activeTimer) return;

        const endTime = new Date();
        const startTime = new Date(activeTimer.startTime);

        addActivity({
            id: crypto.randomUUID(),
            date: startTime,
            startTime: format(startTime, 'HH:mm'),
            endTime: format(endTime, 'HH:mm'),
            notes: activeTimer.notes,
            category: activeTimer.category,
            aiAnalysis: null,
        });

        toast({
            title: "Activity Logged",
            description: `Your activity "${activeTimer.notes}" has been saved.`,
        });

        setActiveTimer(null);
        setElapsedTime("00:00:00");
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">
            {activeTimer ? "Activity in Progress" : "Quick Add Activity"}
        </CardTitle>
        <CardDescription>
            {activeTimer ? "A timer is currently running for the activity below." : "Log a new activity quickly by starting a timer."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!activeTimer ? (
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onStart)} className="flex flex-col gap-4 sm:flex-row">
                    <FormField
                        control={form.control}
                        name="notes"
                        render={({ field }) => (
                            <FormItem className="flex-1">
                                <FormControl>
                                    <Input placeholder="What are you working on?" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="categoryId"
                        render={({ field }) => (
                            <FormItem className="sm:w-[180px]">
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Category" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {categories.map((cat) => (
                                            <SelectItem key={cat.id} value={cat.id}>
                                                {cat.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" className="w-full sm:w-auto">
                        <PlusCircle />
                        Start Timer
                    </Button>
                </form>
            </Form>
        ) : (
            <div className="flex flex-col items-center gap-4 sm:flex-row">
                <div className="flex flex-1 items-center gap-4">
                    <Timer className="h-6 w-6 text-primary" />
                    <div className="flex-1">
                        <p className="font-bold">{activeTimer.notes}</p>
                        <p className="text-sm text-muted-foreground">{activeTimer.category.name}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <p className="text-2xl font-bold font-mono tracking-widest">{elapsedTime}</p>
                    <Button onClick={onStop} variant="destructive" className="w-full sm:w-auto">
                        <Square className="h-4 w-4" />
                        Stop Timer
                    </Button>
                </div>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
