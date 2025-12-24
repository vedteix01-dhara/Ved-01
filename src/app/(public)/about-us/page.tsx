import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutUsPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>About Us</CardTitle>
          <CardDescription>This page will provide details about the company.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for About Us will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
