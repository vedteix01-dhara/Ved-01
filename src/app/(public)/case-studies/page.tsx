import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CaseStudiesPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Case Studies</CardTitle>
          <CardDescription>This page will provide details about case studies.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Case Studies will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
