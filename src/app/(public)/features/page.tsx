import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function FeaturesPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>All Features</CardTitle>
          <CardDescription>This page will provide details about all features.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for All Features will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
