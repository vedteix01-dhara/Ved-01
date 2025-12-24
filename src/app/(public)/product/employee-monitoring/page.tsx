import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function EmployeeMonitoringPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Employee Monitoring</CardTitle>
          <CardDescription>This page will provide details about employee monitoring.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Employee Monitoring will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
