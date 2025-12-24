import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SecurityPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>This page provides details about our security.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Security will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
