
'use client';

import Link from 'next/link';
import {
  Activity,
  Users,
  GanttChartSquare,
  Camera,
  Bell,
  User,
  Cog,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const featureBoxes = [
  {
    icon: <Activity className="h-8 w-8 text-primary" />,
    title: 'Activity Monitoring',
    description: 'Track employee activity in real-time.',
    buttonText: 'Open Activity Monitoring',
    href: '/boss/activity-monitoring',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Team Management',
    description: 'Manage team members and roles.',
    buttonText: 'Open Team Management',
    href: '/admin/teams',
  },
  {
    icon: <GanttChartSquare className="h-8 w-8 text-primary" />,
    title: 'Visual Timeline',
    description: 'View daily employee attendance and activity timeline.',
    buttonText: 'Open Visual Timeline',
    href: '/employee/timeline',
  },
  {
    icon: <Camera className="h-8 w-8 text-primary" />,
    title: 'Auto Screenshot',
    description: 'System captures screenshots when an employee is idle for 10+ minutes.',
    buttonText: 'View Screenshots',
    href: '/employee/screenshots',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'My Team',
    description: 'View team members and assigned tasks.',
    buttonText: 'Open My Team',
    href: '/employee/my-team',
  },
  {
    icon: <Bell className="h-8 w-8 text-primary" />,
    title: 'Notifications',
    description: 'See task updates, alerts, and screenshot notifications.',
    buttonText: 'Open Notifications',
    href: '/boss/notifications',
  },
  {
    icon: <User className="h-8 w-8 text-primary" />,
    title: 'Profile',
    description: 'Personal, financial & other employee details.',
    buttonText: 'Open Profile',
    href: '/employee/profile',
  },
  {
    icon: <Cog className="h-8 w-8 text-primary" />,
    title: 'Settings',
    description: 'Update theme, alerts, password, preferences.',
    buttonText: 'Open Settings',
    href: '/employee/settings',
  },
];

export default function HomePage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold">Welcome to SentinelWatch</CardTitle>
          <CardDescription>
            Your central hub for monitoring, management, and productivity. Select a feature below to get started.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featureBoxes.map((feature, index) => (
          <Card key={index} className="flex flex-col rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex flex-row items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                {feature.icon}
              </div>
              <div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="mt-1 h-10">{feature.description}</CardDescription>
              </div>
            </CardHeader>
            <CardFooter className="mt-auto">
              <Button asChild className="w-full">
                <Link href={feature.href}>
                  {feature.buttonText}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
