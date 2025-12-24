import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CompareHarvestPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Compare vs Harvest</CardTitle>
          <CardDescription>This page compares our product with Harvest.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for comparing with Harvest will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
