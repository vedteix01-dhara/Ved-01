import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CompareRescueTimePage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Compare vs RescueTime</CardTitle>
          <CardDescription>This page compares our product with RescueTime.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for comparing with RescueTime will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
