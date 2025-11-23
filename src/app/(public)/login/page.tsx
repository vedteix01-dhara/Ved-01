
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Shield } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoginForm } from '@/components/auth/login-form';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

type Role = 'employee' | 'boss' | 'organizer';

const demoCredentials = {
  employee: {
    email: 'employee_demo',
    password: 'emp@123',
    redirect: '/employee',
  },
  boss: {
    email: 'boss_demo',
    password: 'boss@123',
    redirect: '/boss',
  },
  organizer: {
    email: 'organizer_demo',
    password: 'org@123',
    redirect: '/admin',
  },
};

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Role>('employee');

  const handleLogin = (values: { email: string; password: string }) => {
    const creds = demoCredentials[activeTab];
    if (values.email === creds.email && values.password === creds.password) {
      router.push(creds.redirect);
    } else {
      // In a real app, you would show a toast or form error
      alert('Invalid ID or Password. Please try again.');
    }
  };

  return (
    <div className="w-full max-w-md p-6 space-y-6">
      <Card className="shadow-lg">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Shield className="h-6 w-6" />
              </div>
              <span className="font-headline text-2xl font-semibold text-gray-900 dark:text-gray-50">
                SentinelWatch
              </span>
            </Link>
          </div>
          <CardTitle className="text-2xl font-bold">Sign In</CardTitle>
          <CardDescription>
            Select your role to access your dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs
            defaultValue="employee"
            className="w-full"
            onValueChange={(value) => setActiveTab(value as Role)}
          >
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="employee">Employee</TabsTrigger>
              <TabsTrigger value="boss">Boss</TabsTrigger>
              <TabsTrigger value="organizer">Organizer</TabsTrigger>
            </TabsList>
            <TabsContent value="employee">
              <LoginForm
                key="employee"
                defaultValues={demoCredentials.employee}
                onLogin={handleLogin}
              />
            </TabsContent>
            <TabsContent value="boss">
              <LoginForm
                key="boss"
                defaultValues={demoCredentials.boss}
                onLogin={handleLogin}
              />
            </TabsContent>
            <TabsContent value="organizer">
              <LoginForm
                key="organizer"
                defaultValues={demoCredentials.organizer}
                onLogin={handleLogin}
              />
            </TabsContent>
          </Tabs>

          <div className="mt-4 text-center text-xs text-muted-foreground">
            Use demo ID and password for testing
          </div>

          <Separator className="my-6" />
          <div className="space-y-4">
            <div className="mt-4 text-center text-sm">
              Don&apos;t have an account?{' '}
              <Link
                href="/signup"
                className="font-medium text-primary hover:underline"
              >
                Sign up
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
