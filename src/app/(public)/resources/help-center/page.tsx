import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HelpCenterPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Help Center</CardTitle>
          <CardDescription>This page is the help center.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Help Center will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
