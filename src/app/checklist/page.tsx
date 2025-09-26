import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ListChecks } from 'lucide-react';
import { ChecklistItems } from '@/components/checklist-items';

export const metadata = {
  title: 'Emergency Checklist | Wilderness Aid',
  description:
    'A list of essential items and actions for wilderness survival and first aid.',
};

export default function ChecklistPage() {
  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-3xl font-headline">
            <ListChecks className="h-8 w-8 text-primary" />
            Emergency Checklist
          </CardTitle>
          <CardDescription className="text-lg">
            A list of essential items and actions for wilderness survival and
            first aid.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChecklistItems />
        </CardContent>
      </Card>
    </main>
  );
}
