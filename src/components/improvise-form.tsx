'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  improviseFirstAid,
  type ImproviseFirstAidOutput,
} from '@/ai/flows/improvise-first-aid';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from './ui/separator';

const availableResources = [
  { id: 'cloth', label: 'Clean cloth or shirt' },
  { id: 'duct-tape', label: 'Duct tape' },
  { id: 'water-bottle', label: 'Water bottle' },
  { id: 'knife', label: 'Knife or multi-tool' },
  { id: 'stick', label: 'Sturdy stick or branch' },
  { id: 'belt', label: 'Belt' },
  { id: 'shoelaces', label: 'Shoelaces or cord' },
  { id: 'plastic-bag', label: 'Plastic bag or wrap' },
];

const formSchema = z.object({
  injuryType: z.string().min(3, { message: 'Please describe the injury.' }),
  environmentDescription: z
    .string()
    .min(10, { message: 'Please describe your surroundings.' }),
  resources: z.array(z.string()).refine((value) => value.length > 0, {
    message: 'You have to select at least one item.',
  }),
  otherResources: z.string().optional(),
});

export function ImproviseForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ImproviseFirstAidOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      injuryType: '',
      environmentDescription: '',
      resources: [],
      otherResources: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const allResources = [...values.resources];
      if (values.otherResources) {
        // Split by comma and trim whitespace
        const otherItems = values.otherResources
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean);
        allResources.push(...otherItems);
      }

      const response = await improviseFirstAid({
        injuryType: values.injuryType,
        availableResources: allResources,
        environmentDescription: values.environmentDescription,
      });

      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Could not get advice. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-3xl font-headline">
                <Wand2 className="h-8 w-8 text-primary" />
                Improvisation Tool
              </CardTitle>
              <CardDescription className="text-lg">
                Describe the situation and available items to get AI-powered
                first aid advice.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="injuryType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Injury or Illness</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., deep cut on arm, possible broken leg"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Briefly describe the medical issue.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="resources"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel>Available Resources</FormLabel>
                      <FormDescription>
                        Select items you have available.
                      </FormDescription>
                    </div>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                      {availableResources.map((item) => (
                        <FormField
                          key={item.id}
                          control={form.control}
                          name="resources"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={item.id}
                                className="flex flex-row items-start space-x-3 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(item.label)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([
                                            ...field.value,
                                            item.label,
                                          ])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== item.label
                                            )
                                          );
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  {item.label}
                                </FormLabel>
                              </FormItem>
                            );
                          }}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="otherResources"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Other Resources</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., tarp, fishing line, trekking pole"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      List any other potentially useful items, separated by commas.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="environmentDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Environment</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., dense forest, near a river, rocky terrain"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Describe your immediate surroundings.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Get Advice
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {isLoading && (
        <Card className="mt-8">
          <CardContent className="flex flex-col items-center justify-center p-6 text-center">
            <Loader2 className="mb-4 h-12 w-12 animate-spin text-primary" />
            <p className="text-lg font-semibold">Thinking of a solution...</p>
            <p className="text-muted-foreground">
              The AI is analyzing the situation. Please wait.
            </p>
          </CardContent>
        </Card>
      )}

      {result && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>AI-Generated Suggestion</CardTitle>
            <CardDescription>
              Disclaimer: This is AI-generated advice and not a substitute for
              professional medical help. Use with caution.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose max-w-none">
              <h3 className="font-semibold">Improvised Solution</h3>
              <p>{result.improvisedSolution}</p>
            </div>
            <Separator />
            <div className="prose max-w-none">
              <h3 className="font-semibold">Reasoning</h3>
              <p>{result.reasoning}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
