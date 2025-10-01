import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const notificationRules = [
    { id: "neglect", label: "Notify on neglected categories" },
    { id: "streak", label: "Celebrate activity streaks" },
    { id: "summary", label: "Provide weekly summary" },
];

export default function NotificationsCard() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Notifications</CardTitle>
                <CardDescription>Manage your in-app notification preferences.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {notificationRules.map((rule) => (
                        <li key={rule.id} className="flex items-center justify-between">
                            <Label htmlFor={rule.id} className="flex-1">{rule.label}</Label>
                            <Switch id={rule.id} defaultChecked={rule.id !== 'streak'} />
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}
