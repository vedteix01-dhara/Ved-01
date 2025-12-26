
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Eye, Timer, BarChart2, Shield } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const howItWorksSteps = [
    {
        icon: <Timer className="h-8 w-8 text-primary" />,
        title: "Start the Timer",
        description: "The employee starts the desktop tracker with a single click to begin monitoring their work activity."
    },
    {
        icon: <Eye className="h-8 w-8 text-primary" />,
        title: "Capture Screenshots",
        description: "The app takes screenshots at random intervals or at fixed times, based on your configured settings."
    },
    {
        icon: <BarChart2 className="h-8 w-8 text-primary" />,
        title: "Review and Analyze",
        description: "Managers can view the screenshots and related activity data in the web dashboard to verify work and track progress."
    }
];

const featureHighlights = [
    {
        icon: <BarChart2 className="h-6 w-6 text-primary" />,
        title: "Activity Rate Tracking",
        description: "Measure productivity through keyboard and mouse activity levels shown on each screenshot.",
    },
    {
        icon: <Shield className="h-6 w-6 text-primary" />,
        title: "Privacy and Control",
        description: "Administrators can enable or disable tracking features, and employees can be given rights to delete their own screenshots.",
    },
    {
        icon: <CheckCircle className="h-6 w-6 text-primary" />,
        title: "Proof of Work",
        description: "Visual evidence of work being done helps build trust and transparency, especially in remote teams.",
    },
];

const faqItems = [
    {
        question: "How are screenshots taken?",
        answer: "Screenshots are captured by our desktop application at random intervals within a 10-minute timeframe. Administrators can also configure fixed-interval captures."
    },
    {
        question: "Is it possible to know when a screenshot is taken?",
        answer: "Yes, a small, unobtrusive notification appears on the employee's screen whenever a screenshot is captured, ensuring transparency."
    },
    {
        question: "What happens if there are multiple monitors?",
        answer: "Our system is equipped to handle multi-monitor setups. It will capture images from all connected displays, providing a complete view of the workspace."
    },
    {
        question: "Are the captured screenshots secure?",
        answer: "Yes, all screenshots are encrypted and stored securely. Access is restricted to authorized personnel (like managers and administrators) as defined by your company's policies."
    }
];

export default function TimeTrackerWithScreenshotsPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Time Tracker with Screenshots
              </h1>
              <p className="text-lg text-muted-foreground">
                Get visual and accurate proof of the work done by your employees with our automated screenshot monitoring feature. Enhance transparency and accountability with ease.
              </p>
              <div className="flex flex-wrap gap-4">
                 <Button size="lg" asChild>
                    <Link href="/signup">Get Started</Link>
                </Button>
              </div>
            </div>
            <div>
              <Image
                src="https://picsum.photos/seed/ttws-hero/800/600"
                alt="Time Tracker with Screenshots Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="dashboard screenshot gallery"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl text-center">
              <h2 className="text-3xl font-bold font-headline mb-4">What is a Time Tracker with Screenshots?</h2>
              <p className="text-lg text-muted-foreground">
                  A time tracker with screenshots is a powerful tool that combines time tracking with visual documentation. While the employee works, the application runs in the background and captures their screen at regular intervals. This provides managers with a clear, unbiased view of the work being performed, ensuring that project hours are accurately logged and team members are focused on their tasks. It's an essential feature for remote and hybrid teams seeking to maintain transparency and accountability.
              </p>
          </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">How Screenshot Monitoring Works</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Our process is simple, transparent, and designed to integrate seamlessly into your team's workflow.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorksSteps.map((step, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-none bg-transparent">
                 <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center mb-6">
                  {step.icon}
                </div>
                <CardHeader className="p-0">
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 pt-4">
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlights Section */}
       <section className="py-20">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                 <div>
                  <Image
                    src="https://picsum.photos/seed/ttws-benefits/800/600"
                    alt="Feature highlights"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="team productivity chart"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">More Than Just Screenshots</h2>
                    <p className="text-lg text-muted-foreground">
                        Our tool provides a rich set of features to give you a complete picture of your team's productivity.
                    </p>
                    <ul className="space-y-4">
                        {featureHighlights.map((feature, index) => (
                            <li key={index} className="flex items-start gap-4">
                                <div className="flex-shrink-0 bg-primary/10 rounded-lg p-3">
                                    {feature.icon}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">{feature.title}</h3>
                                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
       </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, i) => (
                <AccordionItem value={`item-${i}`} key={i} className="bg-background rounded-lg px-6 mb-4 shadow-sm">
                    <AccordionTrigger className="text-lg font-semibold text-left hover:no-underline">
                        {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base pt-2">
                        {item.answer}
                    </AccordionContent>
                </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground text-center p-10 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Get Visual Proof of Work
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Sign up for a free 14-day trial and see how screenshot monitoring can enhance your team's accountability and transparency.
            </p>
            <Button size="lg" variant="secondary" asChild>
                <Link href="/signup">
                    Start Your Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
