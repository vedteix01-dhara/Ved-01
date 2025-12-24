import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Terms of Service</CardTitle>
          <CardDescription>These are our terms of service.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Terms of Service will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
