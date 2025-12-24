import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function BlogPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Blog</CardTitle>
          <CardDescription>This is the company blog.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Blog will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
