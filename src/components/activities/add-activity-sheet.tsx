"use client";

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { useActivity } from '@/hooks/use-activity';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose
} from '@/components/ui/sheet';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { categories } from '@/lib/data';
import { AIInsights } from './ai-insights';
import { runAnalysis } from '@/app/actions';
import type { AIAnalysis } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const activitySchema = z.object({
  date: z.date(),
  startTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format'),
  endTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format'),
  categoryId: z.string().min(1, 'Please select a category'),
  notes: z.string().optional(),
});

type ActivityFormValues = z.infer<typeof activitySchema>;

export function AddActivitySheet({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null);
  const [isAnalyzing, startTransition] = useTransition();
  const { toast } = useToast();
  const { addActivity } = useActivity();

  const form = useForm<ActivityFormValues>({
    resolver: zodResolver(activitySchema),
    defaultValues: {
      date: new Date(),
      startTime: '09:00',
      endTime: '10:00',
      categoryId: '',
      notes: '',
    },
  });

  const notes = form.watch("notes");

  const handleAnalyzeNotes = () => {
    if (!notes) return;
    startTransition(async () => {
      const result = await runAnalysis(notes);
      if (result && 'error' in result) {
         toast({
          variant: "destructive",
          title: "AI Analysis Failed",
          description: result.error,
        });
        setAiAnalysis(null);
      } else if (result) {
        setAiAnalysis(result);
      }
    });
  };

  function onSubmit(data: ActivityFormValues) {
    const category = categories.find(c => c.id === data.categoryId);
    if (!category) return;
    
    addActivity({
        id: crypto.randomUUID(),
        date: data.date,
        startTime: data.startTime,
        endTime: data.endTime,
        notes: data.notes || '',
        category,
        aiAnalysis,
    })

    toast({
        title: "Activity Logged",
        description: `Your activity in "${category.name}" has been saved.`,
    });
    setOpen(false);
    form.reset();
    setAiAnalysis(null);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="font-headline">Add Activity</SheetTitle>
          <SheetDescription>
            Fill in the details of your activity below. Click save when you're done.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="startTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Start Time</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="endTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>End Time</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="categoryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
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
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Add any thoughts or details..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {notes && (
                <div>
                    <Button type="button" variant="outline" size="sm" onClick={handleAnalyzeNotes} disabled={isAnalyzing}>
                        Analyze with AI
                    </Button>
                    <AIInsights analysis={aiAnalysis} isLoading={isAnalyzing} />
                </div>
            )}
            <SheetFooter>
                <SheetClose asChild>
                    <Button type="button" variant="ghost">Cancel</Button>
                </SheetClose>
              <Button type="submit">Save Activity</Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
