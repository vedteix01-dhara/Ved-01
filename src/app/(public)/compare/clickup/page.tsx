
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Check, X, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const featureComparison = [
    { feature: "Time Tracking", sentinel: true, competitor: true },
    { feature: "Screenshots", sentinel: true, competitor: false },
    { feature: "App & Website Usage", sentinel: true, competitor: true },
    { feature: "Productivity Reports", sentinel: true, competitor: true },
    { feature: "Payroll", sentinel: true, competitor: false },
    { feature: "GPS Tracking", sentinel: true, competitor: false },
    { feature: "AI-Powered Insights", sentinel: true, competitor: false },
    { feature: "Project Management", sentinel: true, competitor: true },
    { feature: "Team Scheduling", sentinel: true, competitor: true },
]

const pricingComparison = {
    sentinel: {
        name: "SentinelWatch Standard",
        price: "$7.49",
        features: [
            "Time Tracking with Screenshots",
            "App & URL Tracking",
            "Productivity Reports",
            "Payroll & Invoicing"
        ]
    },
    competitor: {
        name: "ClickUp Unlimited",
        price: "$10.00",
         features: [
            "Project Management",
            "Unlimited Storage",
            "Basic Time Tracking",
            "Dashboards & Reporting"
        ]
    }
}

const reviews = [
    {
        quote: "ClickUp is a great project manager, but we needed true productivity monitoring. SentinelWatch combines both, giving us the all-in-one platform we were looking for.",
        author: "Emily Johnson",
        role: "Head of Operations, NexaTech"
    },
    {
        quote: "We switched from ClickUp because SentinelWatch offers payroll and screenshot features that are essential for our remote team. It's more focused and does exactly what we need.",
        author: "Brian Smith",
        role: "Founder, Creative Assembly"
    }
]

export default function ClickUpAlternativePage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            The Best ClickUp Alternative
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4">
            While ClickUp is a powerful project management tool, SentinelWatch offers a dedicated, all-in-one solution for time tracking, employee monitoring, and productivity analysis.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
                <Link href="/signup">
                    Get Started for Free
                </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-12">
                 <h2 className="text-3xl font-bold font-headline">SentinelWatch vs. ClickUp: Feature Comparison</h2>
                 <p className="text-muted-foreground mt-2">See how our specialized features provide deeper insights.</p>
            </div>
            <Card>
                <CardContent className="p-0">
                    <div className="divide-y">
                        <div className="grid grid-cols-3 font-semibold text-lg">
                            <div className="p-4">Feature</div>
                            <div className="p-4 text-center bg-primary/5">SentinelWatch</div>
                            <div className="p-4 text-center">ClickUp</div>
                        </div>
                        {featureComparison.map((item, index) => (
                             <div key={index} className="grid grid-cols-3 items-center">
                                <div className="p-4 font-medium">{item.feature}</div>
                                <div className="p-4 text-center bg-primary/5">
                                    {item.sentinel ? <CheckCircle className="h-6 w-6 text-green-500 mx-auto" /> : <X className="h-6 w-6 text-red-500 mx-auto" />}
                                </div>
                                <div className="p-4 text-center">
                                    {item.competitor ? <CheckCircle className="h-6 w-6 text-green-500 mx-auto" /> : <X className="h-6 w-6 text-red-500 mx-auto" />}
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
      </section>

      {/* Pricing Comparison */}
       <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
             <div className="text-center mb-12">
                 <h2 className="text-3xl font-bold font-headline">A More Focused and Affordable Solution</h2>
                 <p className="text-muted-foreground mt-2">Get a dedicated productivity suite with more relevant features for less.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <Card className="border-primary border-2 relative">
                     <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-full">
                        Our Choice
                    </div>
                    <CardHeader>
                        <CardTitle>{pricingComparison.sentinel.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold mb-4">{pricingComparison.sentinel.price}<span className="text-base font-normal text-muted-foreground">/user/month</span></p>
                        <ul className="space-y-2">
                           {pricingComparison.sentinel.features.map((f, i) => (
                               <li key={i} className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> {f}</li>
                           ))}
                        </ul>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>{pricingComparison.competitor.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold mb-4">{pricingComparison.competitor.price}<span className="text-base font-normal text-muted-foreground">/user/month</span></p>
                         <ul className="space-y-2">
                           {pricingComparison.competitor.features.map((f, i) => (
                               <li key={i} className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> {f}</li>
                           ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
       </section>

       {/* Reviews Section */}
        <section className="py-20">
            <div className="container mx-auto px-4 max-w-4xl">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline">What Our Customers Say</h2>
                    <p className="text-muted-foreground mt-2">Here's why businesses choose SentinelWatch over ClickUp for productivity monitoring.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {reviews.map((review, index) => (
                        <Card key={index} className="p-6">
                            <CardContent className="p-0">
                                <div className="flex mb-2">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />)}
                                </div>
                                <p className="text-muted-foreground italic">"{review.quote}"</p>
                                <div className="mt-4 text-right">
                                    <p className="font-semibold">{review.author}</p>
                                    <p className="text-sm text-muted-foreground">{review.role}</p>
                                </div>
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
              Ready for a Dedicated Productivity Solution?
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Start your free 14-day trial of SentinelWatch and get the powerful employee monitoring features that ClickUp lacks.
            </p>
            <Button size="lg" variant="secondary" asChild>
                <Link href="/signup">
                    Switch to SentinelWatch
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
