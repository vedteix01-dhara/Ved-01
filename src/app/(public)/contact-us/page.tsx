import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ContactUsPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Contact Us</CardTitle>
          <CardDescription>This page is for contacting us.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Contact Us will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
