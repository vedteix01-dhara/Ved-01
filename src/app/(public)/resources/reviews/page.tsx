import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ReviewsPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Reviews</CardTitle>
          <CardDescription>This page will show customer reviews.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Reviews will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
