import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ResourcesPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Resources</CardTitle>
          <CardDescription>This page lists all resources.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Resources will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
