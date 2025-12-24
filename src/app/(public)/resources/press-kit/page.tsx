import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function PressKitPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Press Kit</CardTitle>
          <CardDescription>This page is for the press kit.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Press Kit will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
