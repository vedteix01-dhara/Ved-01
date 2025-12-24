import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function PlatformsPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Platforms</CardTitle>
          <CardDescription>This page will provide details about supported platforms.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Platforms will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
