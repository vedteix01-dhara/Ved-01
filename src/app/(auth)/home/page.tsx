
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Activity,
  Users,
  GanttChartSquare,
  Camera,
  Bell,
  User,
  Cog,
  Shield,
  LayoutDashboard,
  ArrowRight,
  Zap,
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { TopUpModal } from '@/components/organizer/top-up-modal';
import { useSubscription } from '@/context/SubscriptionContext';


const featureBoxes = [
  {
    icon: <LayoutDashboard className="h-8 w-8 text-primary" />,
    title: 'Organizer Dashboard',
    description: 'Get a high-level overview of your organization.',
    buttonText: 'Open Dashboard',
    href: '/organizer/dashboard',
    roles: ['organizer'],
  },
  {
    icon: <Shield className="h-8 w-8 text-primary" />,
    title: 'Admin Section',
    description: 'Manage users, teams, and policies.',
    buttonText: 'Open Admin',
    href: '/admin',
    roles: ['organizer'],
  },
  {
    icon: <Activity className="h-8 w-8 text-primary" />,
    title: 'Activity Monitoring',
    description: 'Track employee activity in real-time.',
    buttonText: 'Open Activity Monitoring',
    href: '/boss/activity-monitoring',
    roles: ['boss'],
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Team Management',
    description: 'Manage team members and roles.',
    buttonText: 'Open Team Management',
    href: '/admin/teams',
    roles: ['admin', 'organizer'],
  },
  {
    icon: <GanttChartSquare className="h-8 w-8 text-primary" />,
    title: 'Visual Timeline',
    description: 'View daily employee attendance and activity timeline.',
    buttonText: 'Open Visual Timeline',
    href: '/employee/timeline',
    roles: ['employee', 'boss'],
  },
  {
    icon: <Camera className="h-8 w-8 text-primary" />,
    title: 'Auto Screenshot',
    description:
      'System captures screenshots when an employee is idle for 10+ minutes.',
    buttonText: 'View Screenshots',
    href: '/employee/screenshots',
    roles: ['employee', 'boss'],
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'My Team',
    description: 'View team members and assigned tasks.',
    buttonText: 'Open My Team',
    href: '/employee/my-team',
    roles: ['employee'],
  },
  {
    icon: <Bell className="h-8 w-8 text-primary" />,
    title: 'Notifications',
    description: 'See task updates, alerts, and screenshot notifications.',
    buttonText: 'Open Notifications',
    href: '/boss/notifications',
    roles: ['boss'],
  },
  {
    icon: <User className="h-8 w-8 text-primary" />,
    title: 'Profile',
    description: 'Personal, financial & other employee details.',
    buttonText: 'Open Profile',
    href: '/employee/profile',
    roles: ['employee', 'boss', 'admin', 'organizer'],
  },
  {
    icon: <Cog className="h-8 w-8 text-primary" />,
    title: 'Settings',
    description: 'Update theme, alerts, password, preferences.',
    buttonText: 'Open Settings',
    href: '/employee/settings',
    roles: ['employee', 'boss', 'admin', 'organizer'],
  },
];

// This is a mock role. In a real app, you'd get this from your auth system.
const useUserRole = () => {
  // To test different roles, you can change this value
  // For this case, we will default to 'organizer' to show the new features
  return 'organizer';
};

export default function HomePage() {
  const userRole = useUserRole();
  const [showTopUpButton, setShowTopUpButton] = useState(false);
  const [showTopUpModal, setShowTopUpModal] = useState(false);
  const { isSubscribed } = useSubscription();

  useEffect(() => {
    if (userRole === 'organizer' && !isSubscribed) {
      const buttonTimer = setTimeout(() => {
        setShowTopUpButton(true);
      }, 25000); // This timer is longer, kept for the floating button example

      const modalTimer = setTimeout(() => {
        setShowTopUpModal(true);
      }, 10000); // 10 seconds

      return () => {
        clearTimeout(buttonTimer);
        clearTimeout(modalTimer);
      };
    } else {
      // If user is subscribed or not an organizer, ensure modal is hidden
      setShowTopUpModal(false);
      setShowTopUpButton(false);
    }
  }, [userRole, isSubscribed]);

  const accessibleFeatures = featureBoxes.filter((feature) =>
    feature.roles.includes(userRole)
  );

  return (
    <div className="space-y-6">
      {userRole === 'organizer' && (
        <TopUpModal
          isOpen={showTopUpModal}
          onOpenChange={setShowTopUpModal}
          isForced={!isSubscribed}
        />
      )}
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold">
            Welcome to SentinelWatch
          </CardTitle>
          <CardDescription>
            Your central hub for monitoring, management, and productivity.
            Select a feature below to get started.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {accessibleFeatures.map((feature, index) => (
          <Card
            key={index}
            className="flex flex-col rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300"
          >
            <CardHeader className="flex flex-row items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                {feature.icon}
              </div>
              <div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="mt-1 h-10">
                  {feature.description}
                </CardDescription>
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

      {showTopUpButton && userRole === 'organizer' && !isSubscribed && (
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            size="lg"
            className={cn(
              'shadow-lg transition-opacity duration-500 font-bold',
              showTopUpButton ? 'opacity-100' : 'opacity-0'
            )}
            onClick={() => setShowTopUpModal(true)}
          >
            <Zap className="mr-2 h-5 w-5" />
            TOP-UP
          </Button>
        </div>
      )}
    </div>
  );
}
