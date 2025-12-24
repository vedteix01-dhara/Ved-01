import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function FeatureRequestsPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Feature Requests</CardTitle>
          <CardDescription>This page is for feature requests.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Feature Requests will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
