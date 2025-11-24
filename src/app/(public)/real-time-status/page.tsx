import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function RealTimeStatusPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Real-time Status Tracking</CardTitle>
          <CardDescription>This page will provide details about real-time employee status monitoring.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Real-time Status Tracking will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
