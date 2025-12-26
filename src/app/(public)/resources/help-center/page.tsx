
'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import {
  Search,
  BookOpen,
  CreditCard,
  Settings,
  Shield,
  LifeBuoy,
  ChevronRight,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { helpArticles, helpCategories } from '@/lib/mock-data';

export default function HelpCenterPage() {
  const [searchTerm, setSearchTerm] = React.useState('');
  
  const popularArticles = helpArticles.filter(a => a.isPopular);

  return (
    <div className="w-full bg-background">
      {/* Hero Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold font-headline mb-4">
            How can we help?
          </h1>
          <div className="relative max-w-2xl mx-auto mt-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for articles..."
              className="pl-12 h-14 text-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {helpCategories.map((category) => (
              <Card
                key={category.id}
                className="flex flex-col text-center items-center p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center">
                  {
                    {
                      'getting-started': <BookOpen className="h-10 w-10 text-primary" />,
                      'billing': <CreditCard className="h-10 w-10 text-primary" />,
                      'features': <Settings className="h-10 w-10 text-primary" />,
                      'privacy': <Shield className="h-10 w-10 text-primary" />,
                    }[category.id] || <LifeBuoy className="h-10 w-10 text-primary" />
                  }
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl pt-4">{category.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    <ul className="space-y-2 text-muted-foreground">
                        {category.articles.slice(0, 3).map(articleId => {
                            const article = helpArticles.find(a => a.id === articleId);
                            return article ? <li key={article.id}><Link href={`/resources/help-center/${article.id}`} className="hover:underline">{article.title}</Link></li> : null;
                        })}
                    </ul>
                </CardContent>
                <CardContent>
                  <Button variant="link">
                    See all {category.articles.length} articles{' '}
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Articles Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            Popular Articles
          </h2>
          <div className="space-y-4">
            {popularArticles.map(article => (
                <Link href={`/resources/help-center/${article.id}`} key={article.id} className="block">
                    <Card className="hover:bg-card/80 transition-colors">
                        <CardContent className="p-6 flex items-center justify-between">
                            <h3 className="font-semibold text-lg">{article.title}</h3>
                            <ChevronRight className="h-5 w-5 text-muted-foreground" />
                        </CardContent>
                    </Card>
                </Link>
            ))}
          </div>
        </div>
      </section>

       {/* Final CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto bg-muted/50 border-dashed">
            <CardContent className="p-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <div className="hidden sm:block bg-primary/10 p-4 rounded-full">
                        <LifeBuoy className="h-10 w-10 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold">Can't find the answer you're looking for?</h3>
                        <p className="text-muted-foreground">Our support team is here to help. Contact us for any questions.</p>
                    </div>
                </div>
                <Button asChild>
                    <Link href="/contact-us">
                        Contact Support <ChevronRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
