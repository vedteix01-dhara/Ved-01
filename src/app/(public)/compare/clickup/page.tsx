import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CompareClickUpPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Compare vs ClickUp</CardTitle>
          <CardDescription>This page compares our product with ClickUp.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for comparing with ClickUp will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
