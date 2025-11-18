import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield } from 'lucide-react';
import { FeatureCard } from '@/components/landing/feature-card';
import { LandingHeader } from '@/components/landing/header';
import { LandingFooter } from '@/components/landing/footer';
import {
    Activity,
    Users,
    ShieldCheck,
    GanttChartSquare,
    Video,
    BarChart,
} from 'lucide-react';

const features = [
  {
    icon: <Activity className="h-8 w-8" />,
    title: 'Activity Monitoring',
    description: 'Track keyboard and mouse activity to ensure productivity during work hours.',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: 'Team Management',
    description: 'Get a real-time overview of your team\'s status and productivity at a glance.',
    color: 'bg-green-100 text-green-700',
  },
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    title: 'Policy Enforcement',
    description: 'Set custom inactivity thresholds and data retention policies for your organization.',
    color: 'bg-purple-100 text-purple-700',
  },
  {
    icon: <GanttChartSquare className="h-8 w-8" />,
    title: 'Visual Timelines',
    description: 'Review employee activity through screenshots and event timelines.',
    color: 'bg-rose-100 text-rose-700',
  },
  {
    icon: <Video className="h-8 w-8" />,
    title: 'Screenshot Analysis',
    description: 'Discreetly capture and review screenshots to ensure compliance and focus.',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    icon: <BarChart className="h-8 w-8" />,
    title: 'Productivity Insights',
    description: 'Leverage AI-driven analytics to optimize workflows and employee well-being.',
    color: 'bg-indigo-100 text-indigo-700',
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
              SentinelWatch provides the tools you need to ensure team focus, security, and peak performance.
            </p>
            <div className="mt-8 flex justify-center gap-4">
                <Link href="/login">
                    <Button size="lg" className="font-semibold">
                        View Demo
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </Link>
                <Link href="/signup">
                    <Button size="lg" variant="outline" className="font-semibold">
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
                A Powerful Suite of Monitoring Tools
              </h2>
               <p className="mt-4 text-lg text-gray-600">
                From activity tracking to AI-powered insights, SentinelWatch helps you build a more productive and secure workplace.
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
      </main>
      <LandingFooter />
    </div>
  );
}
