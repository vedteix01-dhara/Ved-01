
'use client';

import {
  BookOpen,
  HelpCircle,
  Lightbulb,
  MessageSquare,
  Newspaper,
  Presentation,
  Rocket,
  Search,
  Server,
  SitemapIcon,
  Code2,
} from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';

const resources = [
  {
    icon: <Newspaper className="h-8 w-8 text-primary" />,
    title: 'Blog',
    description:
      'Read our latest articles on productivity, team management, and product updates.',
    href: '/resources/blog',
  },
  {
    icon: <HelpCircle className="h-8 w-8 text-primary" />,
    title: 'FAQ',
    description:
      'Find answers to frequently asked questions about SentinelWatch.',
    href: '/resources/faq',
  },
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: 'Help Center',
    description:
      'Explore our comprehensive guides and tutorials to get the most out of our platform.',
    href: '/resources/help-center',
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: 'Feature Requests',
    description:
      'Suggest new features and vote on ideas from our community to help shape our roadmap.',
    href: '/resources/feature-requests',
  },
  {
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
    title: 'Reviews',
    description:
      'See what our customers are saying about us on popular review platforms.',
    href: '/resources/reviews',
  },
  {
    icon: <Presentation className="h-8 w-8 text-primary" />,
    title: 'Press Kit',
    description:
      'Download our official brand assets, logos, and other media resources.',
    href: '/resources/press-kit',
  },
  {
    icon: <Rocket className="h-8 w-8 text-primary" />,
    title: 'Roadmap',
    description:
      "Check out what we're working on and what's coming next for SentinelWatch.",
    href: '/resources/roadmap',
  },
  {
    icon: <Server className="h-8 w-8 text-primary" />,
    title: 'System Status',
    description:
      'View the current status of our services and subscribe to updates on incidents.',
    href: '/resources/status',
  },
  {
    icon: <SitemapIcon className="h-8 w-8 text-primary" />,
    title: 'Sitemap',
    description: 'Get an overview of all the pages available on our website.',
    href: '/resources/sitemap',
  },
   {
    icon: <Code2 className="h-8 w-8 text-primary" />,
    title: 'Rest API',
    description: 'Explore our developer API to build custom integrations and workflows.',
    href: '/resources/rest-api',
  },
];

export default function ResourcesPage() {
  return (
    <div className="w-full bg-background">
      {/* Hero Section */}
      <section className="bg-muted/30 py-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold font-headline mb-4">
            Resources
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your source for all things productivity, time tracking and team management.
          </p>
          <div className="relative max-w-2xl mx-auto mt-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search resources..."
              className="pl-12 h-14 text-lg"
            />
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource) => (
              <Card key={resource.title} className="flex flex-col">
                <CardHeader className="flex-row items-start gap-4">
                   <div className="flex-shrink-0 bg-primary/10 rounded-lg p-3">
                        {resource.icon}
                    </div>
                    <div>
                        <CardTitle>{resource.title}</CardTitle>
                        <CardDescription className="mt-1">{resource.description}</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="mt-auto">
                    <Button variant="link" className="p-0" asChild>
                        <Link href={resource.href}>Learn more →</Link>
                    </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
       {/* Final CTA Section */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground text-center p-10 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Get Started with SentinelWatch
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Join thousands of businesses that trust us to optimize their workflows, enhance productivity, and drive growth.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/signup">Start Free Trial</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                asChild
              >
                <Link href="/book-a-demo">Book a Demo</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>

    </div>
  );
}
