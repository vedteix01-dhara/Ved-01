import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function RoadmapPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Roadmap</CardTitle>
          <CardDescription>This page will show the product roadmap.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Roadmap will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
