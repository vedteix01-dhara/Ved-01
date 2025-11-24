import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AppUsagePage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>App & Website Usage</CardTitle>
          <CardDescription>This page will provide details about tracking application and website usage.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for App & Website Usage will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
