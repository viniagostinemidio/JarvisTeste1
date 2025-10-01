import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, Plus } from "lucide-react";

const suggestions = [
  { text: 'Focus on "Reading" to meet your weekly goal.', category: "Reading" },
  { text: 'Schedule a "Workout" session. You haven\'t logged one today.', category: "Exercise" },
  { text: 'Dedicate time to "Learning". How about some Japanese?', category: "Learning" },
];

export default function SuggestedTasks() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Lightbulb className="text-primary" />
                    Suggested Tasks
                </CardTitle>
                <CardDescription>AI-powered recommendations to help you stay on track.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3">
                    {suggestions.map((suggestion, index) => (
                        <li key={index} className="flex items-center justify-between gap-2 text-sm">
                           <span className="flex-1">{suggestion.text}</span>
                           <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                             <Plus className="h-4 w-4" />
                             <span className="sr-only">Add to schedule</span>
                           </Button>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}
