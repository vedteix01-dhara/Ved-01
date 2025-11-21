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
import { Shield } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="w-full max-w-md p-6">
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
    </div>
  );
}
