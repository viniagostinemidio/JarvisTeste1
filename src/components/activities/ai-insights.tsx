import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { AIAnalysis } from "@/lib/types";
import { Bot, Lightbulb, Smile, Frown, Meh } from "lucide-react";

interface AIInsightsProps {
  analysis: AIAnalysis | null;
  isLoading: boolean;
}

const SentimentIcon = ({ sentiment }: { sentiment: AIAnalysis['sentiment']}) => {
    switch (sentiment) {
        case 'positive': return <Smile className="h-4 w-4 text-green-500" />;
        case 'negative': return <Frown className="h-4 w-4 text-red-500" />;
        case 'neutral': return <Meh className="h-4 w-4 text-yellow-500" />;
    }
}

export function AIInsights({ analysis, isLoading }: AIInsightsProps) {
  if (isLoading) {
    return (
      <Card className="mt-4 bg-muted/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Bot className="h-5 w-5 animate-pulse" />
            <span>AI is analyzing...</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
            <div className="h-4 w-1/2 animate-pulse rounded bg-muted-foreground/20"></div>
            <div className="h-4 w-3/4 animate-pulse rounded bg-muted-foreground/20"></div>
            <div className="h-4 w-2/3 animate-pulse rounded bg-muted-foreground/20"></div>
        </CardContent>
      </Card>
    );
  }

  if (!analysis) {
    return null;
  }

  return (
    <Card className="mt-4 border-primary/20 bg-primary/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base font-semibold text-primary">
          <Lightbulb className="h-5 w-5" />
          <span>AI Insights</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="flex items-center gap-2">
            <span className="font-medium">Sentiment:</span>
            <Badge variant={analysis.sentiment === 'positive' ? 'default' : analysis.sentiment === 'negative' ? 'destructive' : 'secondary'} className="capitalize">
                <SentimentIcon sentiment={analysis.sentiment} />
                <span className="ml-1">{analysis.sentiment}</span>
            </Badge>
        </div>
        <div className="flex flex-col gap-1">
            <span className="font-medium">Emotional State:</span>
            <span className="text-muted-foreground">{analysis.emotionalState}</span>
        </div>
         <div className="flex flex-col gap-1">
            <span className="font-medium">Recurring Themes:</span>
            <span className="text-muted-foreground">{analysis.recurringThemes}</span>
        </div>
      </CardContent>
    </Card>
  );
}
