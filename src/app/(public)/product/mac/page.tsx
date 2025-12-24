import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function MacPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Mac</CardTitle>
          <CardDescription>This page will provide details about the Mac application.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Mac will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
