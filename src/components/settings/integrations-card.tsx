import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const integrations = [
    { name: "Google Calendar", description: "Sync your events automatically." },
    { name: "RescueTime", description: "Import your computer usage data." },
];

export default function IntegrationsCard() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Integrations</CardTitle>
                <CardDescription>Connect external tools to automate data collection.</CardDescription>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {integrations.map((integration) => (
                        <li key={integration.name} className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">{integration.name}</p>
                                <p className="text-sm text-muted-foreground">{integration.description}</p>
                            </div>
                            <Button variant="outline">Connect</Button>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}
