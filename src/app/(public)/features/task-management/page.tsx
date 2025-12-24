import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function TaskManagementPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Task Management</CardTitle>
          <CardDescription>This page will provide details about task management.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Task Management will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
