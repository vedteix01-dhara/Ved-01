import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function RestApiPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Rest API</CardTitle>
          <CardDescription>This page provides documentation for the Rest API.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Rest API will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
