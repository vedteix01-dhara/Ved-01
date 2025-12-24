import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function IntegrationsPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>All Integrations</CardTitle>
          <CardDescription>This page lists all integrations.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for All Integrations will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
