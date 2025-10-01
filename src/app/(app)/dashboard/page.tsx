
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import InsightCards from '@/components/dashboard/insight-cards';
import ActivityChart from '@/components/dashboard/activity-chart';
import CategoryPieChart from '@/components/dashboard/category-pie-chart';
import QuickAdd from '@/components/dashboard/quick-add';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <InsightCards />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Tabs defaultValue="weekly" className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="font-headline">Activity Overview</CardTitle>
                  <CardDescription>Your logged activity over time.</CardDescription>
                </div>
                <TabsList>
                  <TabsTrigger value="weekly">Weekly</TabsTrigger>
                  <TabsTrigger value="monthly">Monthly</TabsTrigger>
                </TabsList>
              </div>
            </CardHeader>
            <CardContent>
              <TabsContent value="weekly">
                <ActivityChart period="weekly" />
              </TabsContent>
              <TabsContent value="monthly">
                <ActivityChart period="monthly" />
              </TabsContent>
            </CardContent>
          </Card>
        </Tabs>
        <Tabs defaultValue="weekly" className="lg:col-span-2">
            <Card>
            <CardHeader>
                <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <CardTitle className="font-headline">Category Distribution</CardTitle>
                        <CardDescription>How you've spent your time.</CardDescription>
                    </div>
                    <TabsList>
                        <TabsTrigger value="weekly">Weekly</TabsTrigger>
                        <TabsTrigger value="monthly">Monthly</TabsTrigger>
                    </TabsList>
                </div>
            </CardHeader>
            <CardContent>
                <TabsContent value="weekly">
                    <CategoryPieChart period="weekly" />
                </TabsContent>
                 <TabsContent value="monthly">
                    <CategoryPieChart period="monthly" />
                </TabsContent>
            </CardContent>
            </Card>
        </Tabs>
      </div>
      <div>
        <QuickAdd />
      </div>
    </div>
  );
}
