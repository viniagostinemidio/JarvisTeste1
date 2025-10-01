"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PlusCircle } from "lucide-react";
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

const quickAddSchema = z.object({
    notes: z.string().min(1, 'Please enter what you are working on.'),
    categoryId: z.string().min(1, 'Please select a category'),
});

type QuickAddFormValues = z.infer<typeof quickAddSchema>;

export default function QuickAdd() {
    const { addActivity } = useActivity();
    const { toast } = useToast();

    const form = useForm<QuickAddFormValues>({
        resolver: zodResolver(quickAddSchema),
        defaultValues: {
            notes: "",
            categoryId: "",
        }
    });

    function onSubmit(data: QuickAddFormValues) {
        const category = categories.find(c => c.id === data.categoryId);
        if (!category) return;

        const now = new Date();
        const startTime = format(now, 'HH:mm');
        const endTime = format(new Date(now.getTime() + 60 * 60 * 1000), 'HH:mm'); // Default 1 hour duration

        addActivity({
            id: crypto.randomUUID(),
            date: now,
            startTime,
            endTime,
            notes: data.notes,
            category,
            aiAnalysis: null,
        });

        toast({
            title: "Activity Started",
            description: `Timer started for "${data.notes}" in "${category.name}".`,
        });

        form.reset();
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Quick Add Activity</CardTitle>
        <CardDescription>Log a new activity quickly.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 sm:flex-row">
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
      </CardContent>
    </Card>
  );
}
