import { ImproviseForm } from '@/components/improvise-form';

export const metadata = {
  title: 'Improvisation Tool | Wilderness Aid',
  description:
    'Get AI-powered suggestions for improvising medical tools from your backpack and surroundings.',
};

export default function ImprovisePage() {
  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-8">
      <ImproviseForm />
    </main>
  );
}
