import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { insights } from "@/lib/data";

export default function InsightCards() {
  return (
    <>
      {insights.map((insight) => (
        <Card key={insight.id}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{insight.title}</CardTitle>
            <insight.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">
                {insight.id === '3' ? '+15%' : insight.description.split(' ')[5]}
            </div>
            <p className="text-xs text-muted-foreground">
              {insight.id !== '3' ? insight.description.replace(insight.description.split(' ')[5], '') : 'vs. last week'}
            </p>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
