import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { categories } from '@/lib/data';

export default function QuickAdd() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Quick Add Activity</CardTitle>
                <CardDescription>Log a new activity quickly.</CardDescription>
            </CardHeader>
            <CardContent>
                <form className="flex flex-col gap-4 sm:flex-row">
                    <Input placeholder="What are you working on?" className="flex-1" />
                    <Select>
                        <SelectTrigger className="sm:w-[180px]">
                            <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent>
                            {categories.map(cat => (
                                <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Button type="submit" className="w-full sm:w-auto">
                        <PlusCircle />
                        Start Timer
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}
