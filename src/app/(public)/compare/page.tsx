import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ComparePage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Compare Products</CardTitle>
          <CardDescription>This page lists all product comparisons.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for All Comparisons will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
