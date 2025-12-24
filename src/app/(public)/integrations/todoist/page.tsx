import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function TodoistIntegrationPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Todoist Integration</CardTitle>
          <CardDescription>This page provides details about Todoist integration.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Todoist Integration will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
