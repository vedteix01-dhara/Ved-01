import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DownloadPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <Card>
        <CardHeader>
          <CardTitle>Download</CardTitle>
          <CardDescription>This page is for downloading the application.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for Download will be implemented here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
