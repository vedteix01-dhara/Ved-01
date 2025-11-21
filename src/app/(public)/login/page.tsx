
'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LoginForm } from '@/components/auth/login-form';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Shield, Info } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function LoginPage() {
  const router = useRouter();

  const handleDemoLogin = () => {
    // In a real app, you might set a demo flag in a global state
    // and then redirect. For this mock, we just redirect.
    router.push('/employee?demo=true');
  };

  const handleBossLogin = () => {
    router.push('/boss?demo=true');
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
          <CardTitle className="text-2xl font-bold">Employee Login</CardTitle>
          <CardDescription>
            Enter your credentials to access your dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
          <Separator className="my-6" />
          <div className="space-y-4">
            <Button variant="outline" className="w-full">
              Sign in with Google
            </Button>
            <Button variant="outline" className="w-full">
              Sign in with Microsoft
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Info className="h-5 w-5 text-primary" />
            Demo Employee Login
          </CardTitle>
          <CardDescription>Use these credentials to explore the employee dashboard in a read-only demo mode.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="demo-email">Email</Label>
              <Input id="demo-email" value="demo@company.com" readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="demo-password">Password</Label>
              <Input id="demo-password" type="password" value="Demo@1234" readOnly />
            </div>
          <Button onClick={handleDemoLogin} className="w-full">
            Login as Demo Employee
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Info className="h-5 w-5 text-primary" />
            Demo Boss Login
          </CardTitle>
          <CardDescription>Use these credentials to explore the boss dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="boss-email">Email</Label>
              <Input id="boss-email" value="boss@company.com" readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="boss-password">Password</Label>
              <Input id="boss-password" type="password" value="Boss@1234" readOnly />
            </div>
          <Button onClick={handleBossLogin} className="w-full">
            Login as Demo Boss
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
