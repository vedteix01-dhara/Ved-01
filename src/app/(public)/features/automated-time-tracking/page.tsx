
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Clock, Edit, FileText, MonitorPlay, MousePointerClick } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const benefits = [
    {
        icon: <MousePointerClick className="h-8 w-8 text-primary" />,
        title: "Track Time with a Single Click",
        description: "Start and stop the timer with one click to easily track your work hours."
    },
    {
        icon: <Edit className="h-8 w-8 text-primary" />,
        title: "Edit Your Time Entries",
        description: "Manually add, edit, or delete time entries to ensure your timesheet is accurate."
    },
    {
        icon: <FileText className="h-8 w-8 text-primary" />,
        title: "Get Detailed Reports",
        description: "Generate comprehensive reports to analyze where your time is going."
    },
    {
        icon: <Clock className="h-8 w-8 text-primary" />,
        title: "Add Time Manually",
        description: "Forgot to track time? No problem. Add time entries manually for any period."
    }
];

const faqItems = [
    {
        question: "How does automated time tracking work?",
        answer: "Our desktop app runs in the background and automatically tracks your computer activity. It logs the time you spend on different applications and websites, providing a detailed breakdown of your workday."
    },
    {
        question: "Can I use the time tracker offline?",
        answer: "Yes, our desktop tracker works offline. It will store your tracked time and activity locally and sync with your account once you reconnect to the internet."
    },
    {
        question: "Is my tracked data secure?",
        answer: "Absolutely. We use industry-standard encryption to protect your data both in transit and at rest. Your privacy and security are our top priorities."
    },
    {
        question: "Can I categorize my tracked time?",
        answer: "Yes, you can assign tracked time to specific projects and tasks, allowing for granular reporting and better project management."
    }
];

export default function AutomatedTimeTrackingPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Automated Time Tracking
              </h1>
              <p className="text-lg text-muted-foreground">
                Effortlessly track your team's work hours with our automated time tracking software. Get accurate data on productivity, attendance, and project timelines without the manual effort.
              </p>
              <div className="flex flex-wrap gap-4">
                 <Button size="lg" asChild>
                    <Link href="/signup">Start Free Trial</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <Link href="/book-a-demo">Book a Demo</Link>
                </Button>
              </div>
            </div>
            <div>
              <Image
                src="https://picsum.photos/seed/time-tracking-hero/800/600"
                alt="Automated Time Tracking Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="dashboard analytics chart"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">Everything You Need for Accurate Time Tracking</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Our feature-rich time tracker is designed to be simple, powerful, and adaptable to any workflow.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-none">
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center mb-6">
                  {benefit.icon}
                </div>
                <CardHeader className="p-0">
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 pt-4">
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
       <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                 <div>
                  <Image
                    src="https://picsum.photos/seed/how-it-works/800/600"
                    alt="How time tracking works"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="desktop application interface"
                  />
                </div>
                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg">
                            <MonitorPlay className="h-8 w-8 text-primary" />
                        </div>
                        <h2 className="text-3xl font-bold font-headline">How Automated Time Tracking Works</h2>
                    </div>
                    <p className="text-lg text-muted-foreground">
                        SentinelWatch simplifies time tracking to its core, making it an effortless part of your day.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                            <span><strong className="text-foreground">Download & Install:</strong> Get the desktop app for your operating system.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                            <span><strong className="text-foreground">Start the Timer:</strong> Simply click the play button to start tracking your activity. The app runs quietly in the background.</span>
                        </li>
                         <li className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                            <span><strong className="text-foreground">View Your Data:</strong> All tracked time is automatically synced to your web account, where you can view detailed reports and timesheets.</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
       </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, i) => (
                <AccordionItem value={`item-${i}`} key={i} className="bg-muted/30 rounded-lg px-6 mb-4">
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
              Start Tracking Time with SentinelWatch Today
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Join thousands of businesses that trust us to optimize their workflows, enhance productivity, and drive growth.
            </p>
            <Button size="lg" variant="secondary" asChild>
                <Link href="/signup">
                    Start Your Free 14-Day Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
