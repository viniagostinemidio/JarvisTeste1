import DailySchedule from "@/components/planner/daily-schedule";
import SuggestedTasks from "@/components/planner/suggested-tasks";

export default function PlannerPage() {
    return (
        <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-1">
                <SuggestedTasks />
            </div>
            <div className="lg:col-span-2">
                <DailySchedule />
            </div>
        </div>
    )
}
