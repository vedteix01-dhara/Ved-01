import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function IdleTimeDetectionPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Idle Time Detection</CardTitle>
          <CardDescription>This page will provide details about idle time detection and alerts.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Idle Time Detection will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
