import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CompareTimeDoctorPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Compare vs Time Doctor</CardTitle>
          <CardDescription>This page compares our product with Time Doctor.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for comparing with Time Doctor will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
