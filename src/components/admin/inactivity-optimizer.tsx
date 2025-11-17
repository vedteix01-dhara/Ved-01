'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { analyzeInactivityThreshold } from '@/ai/flows/inactivity-threshold-optimization';
import type {
  AnalyzeInactivityThresholdInput,
  AnalyzeInactivityThresholdOutput,
} from '@/ai/flows/inactivity-threshold-optimization';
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
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Activity, Smile, ShieldAlert } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

const formSchema = z.object({
  currentThreshold: z.coerce.number().min(1, 'Must be at least 1 minute'),
  proposedThreshold: z.coerce.number().min(1, 'Must be at least 1 minute'),
  averageProductivity: z.coerce.number().min(0).max(100, 'Must be between 0 and 100'),
  employeeWellbeing: z.coerce.number().min(0).max(100, 'Must be between 0 and 100'),
  inactivityAlerts: z.coerce.number().min(0, 'Cannot be negative'),
});

type FormData = z.infer<typeof formSchema>;

export function InactivityOptimizer() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeInactivityThresholdOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentThreshold: 10,
      proposedThreshold: 15,
      averageProductivity: 85,
      employeeWellbeing: 75,
      inactivityAlerts: 50,
    },
  });

  async function handleAnalysis(data: FormData) {
    setIsLoading(true);
    setResult(null);

    const input: AnalyzeInactivityThresholdInput = {
      currentThreshold: data.currentThreshold,
      proposedThreshold: data.proposedThreshold,
      companyMetrics: {
        averageProductivity: data.averageProductivity,
        employeeWellbeing: data.employeeWellbeing,
        inactivityAlerts: data.inactivityAlerts,
      },
    };

    try {
      const analysisResult = await analyzeInactivityThreshold(input);
      setResult(analysisResult);
    } catch (error) {
      console.error('AI analysis failed:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'The AI model could not process your request. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <CardTitle className="font-headline text-xl">AI-Powered Inactivity Threshold Optimizer</CardTitle>
        </div>
        <CardDescription>
          Analyze how adjusting the inactivity threshold affects key company metrics.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleAnalysis)}>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="currentThreshold"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Threshold (min)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 10" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="proposedThreshold"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Proposed Threshold (min)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 15" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div>
              <h3 className="mb-4 text-lg font-medium">Current Company Metrics</h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <FormField
                  control={form.control}
                  name="averageProductivity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Avg. Productivity (%)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 85" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="employeeWellbeing"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Wellbeing Score (%)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 75" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="inactivityAlerts"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Daily Alerts</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 50" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Analyze Impact
            </Button>
          </CardFooter>
        </form>
      </Form>
      {(isLoading || result) && (
        <div className="p-6 border-t">
          <h3 className="mb-4 font-headline text-lg font-semibold">AI Analysis Results</h3>
          {isLoading ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
              <Skeleton className="h-28 w-full" />
            </div>
          ) : result ? (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-md mb-2">Predicted Metrics</h4>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Avg. Productivity</CardTitle>
                            <Activity className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{result.predictedMetrics.averageProductivity}%</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Wellbeing Score</CardTitle>
                            <Smile className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{result.predictedMetrics.employeeWellbeing}%</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">Daily Alerts</CardTitle>
                            <ShieldAlert className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{result.predictedMetrics.inactivityAlerts}</div>
                        </CardContent>
                    </Card>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-md mb-2">Recommendation</h4>
                <Card className="bg-primary/5">
                    <CardContent className="pt-6">
                        <p className="text-sm text-foreground">{result.recommendation}</p>
                    </CardContent>
                </Card>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </Card>
  );
}
