
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const companies = [
  { name: 'Company A', logo: 'A' },
  { name: 'Company B', logo: 'B' },
  { name: 'Company C', logo: 'C' },
  { name: 'Company D', logo: 'D' },
  { name: 'Company E', logo: 'E' },
  { name: 'Company F', logo: 'F' },
  { name: 'Company G', logo: 'G' },
  { name: 'Company H', logo: 'H' },
];

const caseStudies = [
  {
    id: '1',
    company: 'Innovate Inc.',
    logoSeed: 'innovate',
    quote:
      'SentinelWatch transformed our remote workflow, boosting productivity by 40% in just three months. It\'s a game-changer.',
    imageSeed: 'case1',
  },
  {
    id: '2',
    company: 'Quantum Solutions',
    logoSeed: 'quantum',
    quote:
      'The real-time monitoring and detailed reports gave us the insights we needed to optimize our team structure and project timelines.',
    imageSeed: 'case2',
  },
  {
    id: '3',
    company: 'Synergy Corp',
    logoSeed: 'synergy',
    quote:
      'We reduced administrative overhead by 25% thanks to the automated timesheets and payroll features. Highly recommended!',
    imageSeed: 'case3',
  },
   {
    id: '4',
    company: 'Apex Enterprises',
    logoSeed: 'apex',
    quote:
      'The transparency offered by SentinelWatch has fostered a culture of trust and accountability within our hybrid team.',
    imageSeed: 'case4',
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
            Trusted by 1000+ Companies Worldwide
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            From startups to Fortune 500s, businesses of all sizes use
            SentinelWatch to enhance productivity, ensure security, and drive
            growth.
          </p>
          <div className="mt-12">
            <div className="grid grid-cols-4 md:grid-cols-8 gap-8 items-center">
              {companies.map((company) => (
                <div
                  key={company.name}
                  className="flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all"
                >
                  <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-500">
                    {company.logo}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudies.map((study) => (
              <Card key={study.id} className="overflow-hidden group">
                <div className="relative h-64 w-full">
                  <Image
                    src={`https://picsum.photos/seed/${study.imageSeed}/800/400`}
                    alt={`Case study for ${study.company}`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint="office workspace"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                     <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center text-2xl font-bold text-primary mb-4">
                        {study.company.charAt(0)}
                    </div>
                    <h3 className="text-2xl font-bold">{study.company}</h3>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <blockquote className="text-lg text-foreground italic border-l-4 pl-4">
                    "{study.quote}"
                  </blockquote>
                  <Button variant="link" className="p-0 text-primary">
                    Read Case Study <ArrowRight className="ml-2 h-4 w-4" />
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
              Ready to Boost Your Team’s Productivity?
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Join thousands of businesses that trust SentinelWatch to optimize
              their workflows, enhance productivity, and drive growth.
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
