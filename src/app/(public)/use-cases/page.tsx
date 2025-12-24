import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function UseCasesPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Use Cases</CardTitle>
          <CardDescription>This page will provide details about use cases.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Use Cases will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
