import IntegrationsCard from "@/components/settings/integrations-card";
import NotificationsCard from "@/components/settings/notifications-card";

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold font-headline">Settings</h1>
                <p className="text-muted-foreground">
                    Manage your account settings, integrations, and preferences.
                </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
                <IntegrationsCard />
                <NotificationsCard />
            </div>
        </div>
    )
}
