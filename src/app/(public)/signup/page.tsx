import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield } from 'lucide-react';

export default function SignupPage() {
  return (
    <div className="w-full max-w-md p-6">
      <Card className="shadow-lg">
        <CardHeader className="text-center">
            <div className="mb-4 flex justify-center">
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Shield className="h-6 w-6" />
                    </div>
                    <span className="font-headline text-2xl font-semibold text-gray-900 dark:text-gray-50">SentinelWatch</span>
                </Link>
            </div>
          <CardTitle className="text-2xl font-bold">Create Employee Account</CardTitle>
          <CardDescription>
            Join SentinelWatch to start monitoring and optimizing productivity.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="full-name">Full Name</Label>
                <Input id="full-name" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="name@example.com" />
            </div>
             <div className="space-y-2">
                <Label htmlFor="mobile-number">Mobile Number</Label>
                <Input id="mobile-number" type="tel" placeholder="+1 (555) 123-4567" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input id="confirm-password" type="password" />
            </div>
          <Button type="submit" className="w-full">
            Create Account
          </Button>
          <div className="mt-4 text-center text-sm">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-primary hover:underline">
              Sign In
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
