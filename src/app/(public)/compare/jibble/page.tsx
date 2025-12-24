import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CompareJibblePage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Compare vs Jibble</CardTitle>
          <CardDescription>This page compares our product with Jibble.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for comparing with Jibble will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
