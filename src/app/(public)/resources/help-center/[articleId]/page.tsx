
'use client';

import { notFound } from 'next/navigation';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { helpArticles } from '@/lib/mock-data';

export default function HelpArticlePage({
  params,
}: {
  params: { articleId: string };
}) {
  const article = helpArticles.find((a) => a.id === params.articleId);

  if (!article) {
    notFound();
  }

  return (
    <div className="bg-muted/30">
        <div className="container mx-auto px-4 py-8">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/resources/help-center">Help Center</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{article.title}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
        </div>
        <div className="container mx-auto px-4 pb-20">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl font-headline">{article.title}</CardTitle>
                </CardHeader>
                <CardContent className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: article.content }} />
            </Card>
        </div>
    </div>
  );
}
