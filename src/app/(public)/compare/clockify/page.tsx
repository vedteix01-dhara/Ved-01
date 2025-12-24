import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CompareClockifyPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Compare vs Clockify</CardTitle>
          <CardDescription>This page compares our product with Clockify.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for comparing with Clockify will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
