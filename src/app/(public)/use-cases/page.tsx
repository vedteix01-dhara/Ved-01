
'use client';

import {
  Users,
  Building,
  User,
  Paintbrush,
  Code,
  DraftingCompass,
  Briefcase,
  Megaphone,
  BarChart2,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const useCasesByRole = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'For Teams',
    description:
      'Monitor and manage your team’s productivity, track time on projects, and ensure everyone is on the same page.',
  },
  {
    icon: <Building className="h-8 w-8 text-primary" />,
    title: 'For Enterprises',
    description:
      'Get a high-level overview of your organization’s performance with enterprise-grade security and support.',
  },
  {
    icon: <User className="h-8 w-8 text-primary" />,
    title: 'For Freelancers',
    description:
      'Track your billable hours accurately, create invoices, and provide transparent reports to your clients.',
  },
];

const useCasesByIndustry = [
  {
    icon: <Paintbrush className="h-8 w-8 text-primary" />,
    title: 'Designers & Creatives',
    description: 'Track time spent on creative projects and client work.',
  },
  {
    icon: <Code className="h-8 w-8 text-primary" />,
    title: 'Developers',
    description: 'Monitor coding activity and time spent on tasks and bugs.',
  },
  {
    icon: <DraftingCompass className="h-8 w-8 text-primary" />,
    title: 'Architects & Engineers',
    description: 'Log hours on complex projects and manage team resources.',
  },
  {
    icon: <Briefcase className="h-8 w-8 text-primary" />,
    title: 'Consulting Agencies',
    description: 'Ensure accurate billing and project budget management.',
  },
  {
    icon: <Megaphone className="h-8 w-8 text-primary" />,
    title: 'Marketing Teams',
    description: 'Track time on campaigns and analyze team efficiency.',
  },
  {
    icon: <BarChart2 className="h-8 w-8 text-primary" />,
    title: 'Accounting & Financial Services',
    description:
      'Maintain compliance and billable hours for client services.',
  },
];

export default function UseCasesPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
            How SentinelWatch is Used
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover how teams and individuals across various industries leverage
            SentinelWatch to boost productivity, streamline workflows, and
            achieve their goals.
          </p>
        </div>
      </section>

      {/* Use Cases by Role */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            For Every Kind of Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCasesByRole.map((useCase, index) => (
              <Card
                key={index}
                className="text-center p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center">
                  {useCase.icon}
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl pt-4">
                    {useCase.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {useCase.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases by Industry */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            Tailored for Your Industry
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {useCasesByIndustry.map((useCase, index) => (
              <Card key={index} className="flex items-start p-6 gap-6">
                <div className="flex-shrink-0 bg-primary/10 rounded-lg p-3">
                  {useCase.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{useCase.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {useCase.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground text-center p-10 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Ready to See SentinelWatch in Action?
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Explore how our features can be tailored to your specific needs.
              Get started with a free trial or book a personalized demo today.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/book-a-demo">Book a Demo</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                asChild
              >
                <Link href="/signup">Start Free Trial</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
