import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function BookADemoPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Book a Demo</CardTitle>
          <CardDescription>This page is for booking a demo.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Book a Demo will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
