import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CompareHubstaffPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Compare vs Hubstaff</CardTitle>
          <CardDescription>This page compares our product with Hubstaff.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for comparing with Hubstaff will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
