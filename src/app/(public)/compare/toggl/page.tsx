import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CompareTogglPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Compare vs Toggl</CardTitle>
          <CardDescription>This page compares our product with Toggl.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for comparing with Toggl will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
