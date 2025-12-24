import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Privacy Policy</CardTitle>
          <CardDescription>This is our privacy policy.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Privacy Policy will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
