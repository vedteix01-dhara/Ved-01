import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ScreenshotsPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Screenshots</CardTitle>
          <CardDescription>This page will provide details about screenshots.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Screenshots will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
