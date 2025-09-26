import { guides } from '@/lib/guides-data';
import { notFound } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

type GuidePageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.id,
  }));
}

export async function generateMetadata({ params }: GuidePageProps) {
  const guide = guides.find((g) => g.id === params.slug);

  if (!guide) {
    return {
      title: 'Guide not found',
    };
  }

  return {
    title: `${guide.title} | Wilderness Aid`,
    description: guide.description,
  };
}

export default function GuidePage({ params }: GuidePageProps) {
  const guide = guides.find((g) => g.id === params.slug);

  if (!guide) {
    notFound();
  }

  const { Icon, title, description, steps } = guide;

  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-8">
      <Card>
        <CardHeader>
          <div className="flex items-start gap-4">
            <div className="mt-1 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="h-8 w-8 text-primary" />
            </div>
            <div>
              <CardTitle className="text-3xl font-headline">{title}</CardTitle>
              <CardDescription className="text-lg">{description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue="item-0"
          >
            {steps.map((step, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
                  Step {index + 1}: {step.title}
                </AccordionTrigger>
                <AccordionContent className="prose max-w-none text-base">
                  <p>{step.content}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </main>
  );
}
