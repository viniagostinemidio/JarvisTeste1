import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import InsightCards from '@/components/dashboard/insight-cards';
import ActivityChart from '@/components/dashboard/activity-chart';
import CategoryPieChart from '@/components/dashboard/category-pie-chart';
import QuickAdd from '@/components/dashboard/quick-add';

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <InsightCards />
       </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Activity Overview</CardTitle>
            <CardDescription>Your logged activity over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <ActivityChart />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
           <CardHeader>
            <CardTitle className="font-headline">Category Distribution</CardTitle>
            <CardDescription>How you've spent your time.</CardDescription>
          </CardHeader>
          <CardContent>
             <CategoryPieChart />
          </CardContent>
        </Card>
      </div>
      <div>
        <QuickAdd />
      </div>
    </div>
  );
}
