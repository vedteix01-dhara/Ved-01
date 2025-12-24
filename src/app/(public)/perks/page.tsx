import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function PerksPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Perks</CardTitle>
          <CardDescription>This page will provide details about perks.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Perks will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
