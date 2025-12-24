import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function FaqPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>FAQ</CardTitle>
          <CardDescription>This page will provide frequently asked questions.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for FAQ will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
