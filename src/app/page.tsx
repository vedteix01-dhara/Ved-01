
'use client';

import { useState } from 'react';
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
  CheckCircle,
} from 'lucide-react';
import Image from 'next/image';
import { LandingFooter } from '@/components/landing/footer';
import { Header } from '@/components/layout/header';

const features = [
  {
    value: 'feature-1',
    icon: <Signal className="h-8 w-8" />,
    title: 'Real-time Status Tracking',
    description:
      'Instantly see who is active, idle, or offline. This helps managers understand team availability and engagement at a glance, ensuring resources are allocated effectively.',
    color: 'bg-blue-100 text-blue-700',
    href: '/real-time-status',
    image: 'https://picsum.photos/seed/realtime/800/600',
    imageAlt: 'Real-time status dashboard',
    aiHint: 'dashboard analytics',
  },
  {
    value: 'feature-2',
    icon: <Camera className="h-8 w-8" />,
    title: 'Automatic Screenshots',
    description:
      'Capture screenshots at customizable intervals to maintain compliance and ensure work is on track. This feature provides a clear, visual record of activity, promoting transparency for both employees and managers.',
    color: 'bg-green-100 text-green-700',
    href: '/automatic-screenshots',
    image: 'https://picsum.photos/seed/screenshots/800/600',
    imageAlt: 'Automatic screenshots gallery',
    aiHint: 'desktop screenshot gallery',
  },
  {
    value: 'feature-3',
    icon: <AppWindow className="h-8 w-8" />,
    title: 'App & Website Usage',
    description:
      'Track which applications and websites employees use during work hours. This data helps identify productivity patterns and ensures that company time is used effectively.',
    color: 'bg-purple-100 text-purple-700',
    href: '/app-usage',
    image: 'https://picsum.photos/seed/app-usage/800/600',
    imageAlt: 'App and website usage chart',
    aiHint: 'usage chart',
  },
  {
    value: 'feature-4',
    icon: <Clock className="h-8 w-8" />,
    title: 'Idle Time Detection',
    description:
      'Receive automatic alerts when an employee is inactive for a configurable period. This helps managers address potential disengagement and supports employees in maintaining focus.',
    color: 'bg-rose-100 text-rose-700',
    href: '/idle-time-detection',
    image: 'https://picsum.photos/seed/idle-time/800/600',
    imageAlt: 'Idle time detection alert',
    aiHint: 'alert notification',
  },
  {
    value: 'feature-5',
    icon: <GanttChartSquare className="h-8 w-8" />,
    title: 'Activity Timeline View',
    description:
      "Visualize an employee's entire workday with a detailed, chronological timeline. This provides a clear overview of active periods, breaks, and idle time, making performance reviews more objective.",
    color: 'bg-amber-100 text-amber-700',
    href: '/activity-timeline',
    image: 'https://picsum.photos/seed/timeline/800/600',
    imageAlt: 'Activity timeline visualization',
    aiHint: 'gantt chart',
  },
  {
    value: 'feature-6',
    icon: <TrendingUp className="h-8 w-8" />,
    title: 'Productivity Trends',
    description:
      'Analyze historical data to identify productivity trends across teams and individuals. These insights empower organizers to make informed decisions for workflow optimization and team well-being.',
    color: 'bg-indigo-100 text-indigo-700',
    href: '/productivity-trends',
    image: 'https://picsum.photos/seed/trends/800/600',
    imageAlt: 'Productivity trends graph',
    aiHint: 'line graph',
  },
];

const aboutFeatures = [
  'Real-time employee monitoring',
  'Automatic screenshots',
  'App & website usage tracking',
  'Idle time alerts',
  'Activity timeline view',
  'Productivity analytics',
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="hero"
          className="relative bg-white pt-20 pb-24 text-center md:pt-32 md:pb-36 overflow-hidden"
        >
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

        {/* About Section */}
        <section id="about" className="bg-gray-50/70 py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="font-headline text-3xl font-bold text-gray-900 md:text-4xl">
                  About Our Platform
                </h2>
                <p className="text-lg text-primary font-semibold">
                  A smart workforce monitoring and productivity management
                  solution.
                </p>
                <p className="text-gray-600">
                  SentinelWatch was created to provide organizations with a
                  clear and ethical way to understand workforce productivity. We
                  solve the challenge of remote and hybrid work management by
                  offering transparent tools that help teams stay focused and
                  efficient. Our platform empowers companies to identify
                  bottlenecks, optimize workflows, and support employees, while
                  providing staff with the data they need to self-manage and
                  grow.
                </p>
                <ul className="space-y-3">
                  {aboutFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Image
                  src="https://picsum.photos/seed/about-platform/800/600"
                  alt="About SentinelWatch Platform"
                  width={800}
                  height={600}
                  className="rounded-lg shadow-lg"
                  data-ai-hint="analytics dashboard"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Feature Section */}
        <section id="features" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <h2 className="font-headline text-3xl font-bold text-gray-900 md:text-4xl">
                Powerful Employee Activity Monitoring
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                From real-time tracking to AI-powered insights, SentinelWatch
                helps you build a more productive and secure workplace.
              </p>
            </div>
            <div className="space-y-20">
              {features.map((feature, index) => (
                 <div key={feature.value} className="grid md:grid-cols-2 gap-12 items-center">
                    <div className={`space-y-6 ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                      <div className='flex items-center gap-4'>
                        <div
                          className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${feature.color}`}
                        >
                          {feature.icon}
                        </div>
                        <h3 className="font-headline text-2xl font-bold text-gray-900 md:text-3xl">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="text-gray-600">
                        {feature.description}
                      </p>
                      <Button asChild variant="outline">
                        <Link href={feature.href}>
                          Open Page <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                    <div>
                      <Image
                        src={feature.image}
                        alt={feature.imageAlt}
                        width={800}
                        height={600}
                        className="rounded-lg shadow-lg"
                        data-ai-hint={feature.aiHint}
                      />
                    </div>
                 </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
