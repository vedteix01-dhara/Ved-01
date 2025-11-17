'use server';

/**
 * @fileOverview An AI-powered tool that analyzes how adjusting the inactivity threshold affects key company metrics.
 *
 * - analyzeInactivityThreshold - A function that handles the analysis of the inactivity threshold.
 * - AnalyzeInactivityThresholdInput - The input type for the analyzeInactivityThreshold function.
 * - AnalyzeInactivityThresholdOutput - The return type for the analyzeInactivityThreshold function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeInactivityThresholdInputSchema = z.object({
  currentThreshold: z
    .number()
    .describe('The current inactivity threshold in minutes.'),
  proposedThreshold: z
    .number()
    .describe('The proposed inactivity threshold in minutes.'),
  companyMetrics: z.object({
    averageProductivity: z
      .number()
      .describe('The average productivity score of employees.'),
    employeeWellbeing: z
      .number()
      .describe('The average employee wellbeing score.'),
    inactivityAlerts: z
      .number()
      .describe('The number of inactivity alerts triggered per day.'),
  }).describe('Current company metrics.'),
});
export type AnalyzeInactivityThresholdInput = z.infer<
  typeof AnalyzeInactivityThresholdInputSchema
>;

const AnalyzeInactivityThresholdOutputSchema = z.object({
  predictedMetrics: z.object({
    averageProductivity: z
      .number()
      .describe('The predicted average productivity score with the proposed threshold.'),
    employeeWellbeing: z
      .number()
      .describe('The predicted average employee wellbeing score with the proposed threshold.'),
    inactivityAlerts: z
      .number()
      .describe('The predicted number of inactivity alerts triggered per day with the proposed threshold.'),
  }).describe('Predicted company metrics with the proposed threshold.'),
  recommendation: z
    .string()
    .describe(
      'A recommendation on whether to adjust the inactivity threshold, and why.'
    ),
});
export type AnalyzeInactivityThresholdOutput = z.infer<
  typeof AnalyzeInactivityThresholdOutputSchema
>;

export async function analyzeInactivityThreshold(
  input: AnalyzeInactivityThresholdInput
): Promise<AnalyzeInactivityThresholdOutput> {
  return analyzeInactivityThresholdFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeInactivityThresholdPrompt',
  input: {schema: AnalyzeInactivityThresholdInputSchema},
  output: {schema: AnalyzeInactivityThresholdOutputSchema},
  prompt: `You are an AI assistant helping an admin optimize the inactivity threshold for their company.

You will receive the current inactivity threshold, a proposed new threshold, and current company metrics.

Based on this information, you will predict the company metrics if the proposed threshold is applied.

Finally, you will provide a recommendation on whether to adjust the inactivity threshold, and why.

Current Inactivity Threshold: {{{currentThreshold}}} minutes
Proposed Inactivity Threshold: {{{proposedThreshold}}} minutes

Current Company Metrics:
Average Productivity: {{{companyMetrics.averageProductivity}}}
Employee Wellbeing: {{{companyMetrics.employeeWellbeing}}}
Inactivity Alerts: {{{companyMetrics.inactivityAlerts}}}

Output your response as a JSON object.
`,
});

const analyzeInactivityThresholdFlow = ai.defineFlow(
  {
    name: 'analyzeInactivityThresholdFlow',
    inputSchema: AnalyzeInactivityThresholdInputSchema,
    outputSchema: AnalyzeInactivityThresholdOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
