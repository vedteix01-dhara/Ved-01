import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function StatusPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Status</CardTitle>
          <CardDescription>This page will show the system status.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Status will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
