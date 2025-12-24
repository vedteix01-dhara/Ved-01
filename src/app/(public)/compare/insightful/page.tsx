import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CompareInsightfulPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Compare vs Insightful</CardTitle>
          <CardDescription>This page compares our product with Insightful.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for comparing with Insightful will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
