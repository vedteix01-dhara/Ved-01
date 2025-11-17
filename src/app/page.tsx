import Link from 'next/link';
import { LoginForm } from '@/components/auth/login-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
            <h1 className="font-headline text-3xl font-bold text-primary">
              SentinelWatch
            </h1>
            <CardDescription>
              Sign in to monitor and analyze productivity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="text-lg">Demo Users</CardTitle>
            <CardDescription>
              Use these links to explore different roles.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <Button asChild variant="outline">
              <Link href="/employee">Employee</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/boss">Boss</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/admin">Admin</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/super-admin">Super Admin</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
