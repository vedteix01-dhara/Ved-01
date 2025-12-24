import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CompareTimeCampPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Compare vs TimeCamp</CardTitle>
          <CardDescription>This page compares our product with TimeCamp.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for comparing with TimeCamp will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
