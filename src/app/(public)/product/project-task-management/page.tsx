import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProjectTaskManagementPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Project and Task Management</CardTitle>
          <CardDescription>This page will provide details about project and task management.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Project and Task Management will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
