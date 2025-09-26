import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bot, ListChecks } from 'lucide-react';
import { guides } from '@/lib/guides-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <main className="flex-1 overflow-y-auto p-4 md:p-8">
      <div className="grid gap-8">
        <div className="relative h-64 w-full overflow-hidden rounded-lg md:h-80">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 p-4 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white font-headline md:text-6xl">
              Wilderness Aid
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-neutral-200">
              Your reliable first aid guide for any adventure. Quick,
              accessible, and offline-ready.
            </p>
          </div>
        </div>

        <section>
          <h2 className="mb-4 text-2xl font-bold font-headline">
            Quick Access Guides
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.slice(0, 3).map((guide) => (
              <Card key={guide.id} className="flex flex-col">
                <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {guide.title}
                  </CardTitle>
                  <guide.Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <p className="flex-1 text-xs text-muted-foreground">
                    {guide.description}
                  </p>
                  <Button asChild variant="link" className="mt-2 h-auto justify-start p-0">
                    <Link href={`/guides/${guide.id}`}>
                      View Guide <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold font-headline">Tools</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot /> Improvisation Tool
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-sm text-muted-foreground">
                  Get AI-powered suggestions for improvising medical tools from
                  your backpack and surroundings.
                </p>
                <Button asChild>
                  <Link href="/improvise">
                    Get Advice <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ListChecks /> Emergency Checklist
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-sm text-muted-foreground">
                  Stay prepared with a checklist of essential survival actions
                  and items.
                </p>
                <Button asChild>
                  <Link href="/checklist">
                    View Checklist <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}
