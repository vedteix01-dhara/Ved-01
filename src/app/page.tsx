'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  Shield,
  Signal,
  Camera,
  AppWindow,
  Clock,
  GanttChartSquare,
  TrendingUp,
  MousePointer,
  Timer,
  Database,
  AlertTriangle,
  FileText,
} from 'lucide-react';
import { FeatureCard } from '@/components/landing/feature-card';
import { LandingHeader } from '@/components/landing/header';
import { LandingFooter } from '@/components/landing/footer';

const features = [
  {
    icon: <Signal className="h-8 w-8" />,
    title: 'Real-time Status Tracking',
    description:
      'Monitor employee status in real-time to see who is active, idle, or offline.',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    icon: <Camera className="h-8 w-8" />,
    title: 'Automatic Screenshots',
    description:
      'Capture screenshots at set intervals to ensure compliance and productivity.',
    color: 'bg-green-100 text-green-700',
  },
  {
    icon: <AppWindow className="h-8 w-8" />,
    title: 'App & Website Usage',
    description:
      'Track application and website usage to categorize productive and unproductive time.',
    color: 'bg-purple-100 text-purple-700',
  },
  {
    icon: <Clock className="h-8 w-8" />,
    title: 'Idle Time Detection',
    description:
      'Get alerts when employees are inactive for longer than the configured threshold.',
    color: 'bg-rose-100 text-rose-700',
  },
  {
    icon: <GanttChartSquare className="h-8 w-8" />,
    title: 'Activity Timeline View',
    description:
      'Visualize an entire workday with a detailed timeline of events and screenshots.',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    icon: <TrendingUp className="h-8 w-8" />,
    title: 'Productivity Trends',
    description:
      'Analyze productivity trends to optimize workflows and employee well-being.',
    color: 'bg-indigo-100 text-indigo-700',
  },
];

const autoScreenshotFeatures = [
  {
    icon: <MousePointer className="h-8 w-8" />,
    title: 'Idle Cursor Detection',
    description: 'The system detects when a user\'s mouse and keyboard are inactive.',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    icon: <Timer className="h-8 w-8" />,
    title: '10-Minute Screenshot Trigger',
    description: 'A screenshot is automatically captured if inactivity exceeds 10 minutes.',
    color: 'bg-green-100 text-green-700',
  },
  {
    icon: <Database className="h-8 w-8" />,
    title: 'Secure Screenshot Storage',
    description: 'All captured screenshots are securely stored and accessible only to authorized managers.',
    color: 'bg-purple-100 text-purple-700',
  },
  {
    icon: <AlertTriangle className="h-8 w-8" />,
    title: 'Real-Time Alerts',
    description: 'Managers receive real-time notifications when an idle-triggered screenshot is taken.',
    color: 'bg-rose-100 text-rose-700',
  },
    {
    icon: <FileText className="h-8 w-8" />,
    title: 'Activity Log Integration',
    description: 'Every idle event and screenshot is logged in the employee\'s activity timeline for review.',
    color: 'bg-amber-100 text-amber-700',
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <LandingHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-white pt-20 pb-24 text-center md:pt-32 md:pb-36 overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-50 rounded-full opacity-50 -translate-x-16 -translate-y-16"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-green-50 rounded-full opacity-50 translate-x-20 translate-y-20"></div>
          <div className="container relative mx-auto px-4">
            <h1 className="font-headline text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
              Monitor, Analyze, and Optimize Productivity
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 md:text-xl">
              SentinelWatch provides the tools you need to ensure team focus,
              security, and peak performance.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="font-semibold">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Feature Section */}
        <section id="features" className="bg-gray-50/70 py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-headline text-3xl font-bold text-gray-900 md:text-4xl">
                Powerful Employee Activity Monitoring
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                From real-time tracking to AI-powered insights, SentinelWatch
                helps you build a more productive and secure workplace.
              </p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <FeatureCard
                  key={feature.title}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  color={feature.color}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Auto Screenshot Section */}
        <section className="py-20 md:py-28">
            <div className="container mx-auto px-4">
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="font-headline text-3xl font-bold text-gray-900 md:text-4xl">
                        Automatic Idle Screenshots
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                      If an employee’s cursor doesn’t move for 10 minutes, the system automatically captures a screenshot for compliance and activity tracking.
                    </p>
                </div>
                <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {autoScreenshotFeatures.map((feature) => (
                        <FeatureCard
                            key={feature.title}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                            color={feature.color}
                        />
                    ))}
                </div>
                 <div className="mt-16 text-center">
                    <Button asChild size="lg">
                        <Link href="/boss/activity-monitoring">
                            View Auto-Screenshot Report <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
