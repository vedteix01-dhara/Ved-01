import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function PricingPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Pricing</CardTitle>
          <CardDescription>This page will provide details about pricing.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Pricing will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
