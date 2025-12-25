
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Eye, BarChart2, Shield, Settings, Monitor, FileText, Filter } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const howItWorksSteps = [
    {
        icon: <Monitor className="h-8 w-8 text-primary" />,
        title: "Start the Tracker",
        description: "The desktop app runs in the background, recording all computer activity without interrupting workflow."
    },
    {
        icon: <FileText className="h-8 w-8 text-primary" />,
        title: "Get Detailed Reports",
        description: "Access comprehensive reports in the web app to see exactly how time is spent."
    },
    {
        icon: <Filter className="h-8 w-8 text-primary" />,
        title: "Categorize Apps",
        description: "Mark applications and websites as productive or unproductive to get accurate productivity metrics."
    }
];

const benefits = [
    "Identify and eliminate time-wasting habits.",
    "Get a clear picture of daily, weekly, and monthly computer usage.",
    "Improve focus by understanding where distractions come from.",
    "Ensure company resources are used for work-related tasks.",
    "Make data-driven decisions to optimize team workflow.",
];


const faqItems = [
    {
        question: "Is it possible to track websites visited in incognito mode?",
        answer: "Yes, our tracker can capture website activity even in incognito or private browsing modes, ensuring a complete picture of time usage. This feature can be managed in the settings."
    },
    {
        question: "Can I disable app and website tracking for certain employees?",
        answer: "Yes, as an administrator, you have full control. You can enable or disable app and website tracking on a per-user or per-team basis from the policy settings page."
    },
    {
        question: "How is the data on app and website usage stored?",
        answer: "All tracked data is encrypted and stored securely in the cloud. We adhere to strict privacy and security standards to protect your data."
    },
    {
        question: "Can we categorize apps and websites as productive or unproductive?",
        answer: "Absolutely. You can create custom categories and assign productivity scores (Productive, Unproductive, or Neutral) to any application or website to tailor the reports to your company's needs."
    }
];

export default function AppWebsiteTrackingPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                App and Website Usage Tracking Software
              </h1>
              <p className="text-lg text-muted-foreground">
                Gain valuable insights into how your team spends their time online. Monitor application and website usage to boost productivity, improve focus, and optimize workflows.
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
                src="https://picsum.photos/seed/app-tracking-hero/800/600"
                alt="App and Website Tracking Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="dashboard usage chart"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">See Where Every Minute Goes</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Our tracking process is simple, automatic, and powerful, giving you a clear overview of your team's digital activity.</p>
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

      {/* Benefits Section */}
       <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                 <div>
                  <Image
                    src="https://picsum.photos/seed/app-usage-benefits/800/600"
                    alt="Benefits of app usage tracking"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="analytics graph"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">Optimize Your Team's Digital Workplace</h2>
                    <p className="text-lg text-muted-foreground">
                        By understanding how your team uses apps and websites, you can foster a more productive and focused environment.
                    </p>
                    <ul className="space-y-4">
                        {benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                <span className="text-foreground">{benefit}</span>
                            </li>
                        ))}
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
              Unlock Productivity Insights Today
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Start your free 14-day trial to see how app and website tracking can transform your team's performance.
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

