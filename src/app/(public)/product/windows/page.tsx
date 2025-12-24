import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function WindowsPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Windows</CardTitle>
          <CardDescription>This page will provide details about the Windows application.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Windows will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
