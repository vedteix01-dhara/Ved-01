import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function PayrollTrackingPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Payroll Tracking</CardTitle>
          <CardDescription>This page will provide details about payroll tracking.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Payroll Tracking will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
