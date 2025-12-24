import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function LinuxPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Linux</CardTitle>
          <CardDescription>This page will provide details about the Linux application.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Linux will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
