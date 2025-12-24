import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function RemoteEmployeeMonitoringPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Remote Employee Monitoring</CardTitle>
          <CardDescription>This page will provide details about remote employee monitoring.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Remote Employee Monitoring will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
