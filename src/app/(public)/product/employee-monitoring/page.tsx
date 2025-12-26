
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Clock, BarChart2, Camera, FileText, Settings, Shield, Monitor, AppWindow } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const features = [
    {
        icon: <Clock className="h-8 w-8 text-primary" />,
        title: "Time Tracking",
        description: "Accurately track every minute your team works with automated time tracking."
    },
    {
        icon: <Camera className="h-8 w-8 text-primary" />,
        title: "Screenshots",
        description: "Get visual proof of work with optional, automated screenshot captures."
    },
    {
        icon: <BarChart2 className="h-8 w-8 text-primary" />,
        title: "Activity Levels",
        description: "Measure productivity with mouse and keyboard activity tracking."
    },
    {
        icon: <AppWindow className="h-8 w-8 text-primary" />,
        title: "App & Website Usage",
        description: "See which applications and websites your team uses during work hours."
    },
    {
        icon: <FileText className="h-8 w-8 text-primary" />,
        title: "Detailed Reports",
        description: "Generate insightful reports to analyze productivity and work patterns."
    },
    {
        icon: <Settings className="h-8 w-8 text-primary" />,
        title: "Customizable Settings",
        description: "Tailor monitoring policies to fit your company's needs and culture."
    }
];

const howItWorksSteps = [
    {
        number: "01",
        title: "Install the Tracker",
        description: "Employees download and install the lightweight desktop tracker on their computers."
    },
    {
        number: "02",
        title: "Track Time & Activity",
        description: "The tracker runs in the background, securely recording work hours, activity levels, and other metrics."
    },
    {
        number: "03",
        title: "View Insights on Dashboard",
        description: "Managers access real-time data and detailed reports through the web dashboard to gain insights."
    }
];

const businessBenefits = [
    "Increase overall team productivity and focus.",
    "Ensure accountability and transparency in remote and hybrid teams.",
    "Optimize workflows by identifying and eliminating bottlenecks.",
    "Make data-driven decisions to improve resource allocation.",
    "Streamline payroll and client billing with accurate work hour data.",
];

const faqItems = [
    {
        question: "Is employee monitoring legal?",
        answer: "Yes, in most countries it is legal for employers to monitor their employees' activity on company-owned devices, provided they have a clear monitoring policy in place. We always recommend being transparent with your team about what is being monitored."
    },
    {
        question: "How does the software impact employee privacy?",
        answer: "We are committed to privacy. Our software is highly configurable. You can disable features like screenshots, and we never use keyloggers. Employees can also be given access to view their own data to promote transparency."
    },
    {
        question: "Will the monitoring software slow down my employees' computers?",
        answer: "No. Our desktop tracker is lightweight and optimized to have a minimal impact on system performance, so your team can work without interruptions."
    },
    {
        question: "Can I use this software to monitor a remote team?",
        answer: "Absolutely. SentinelWatch is designed for remote, hybrid, and in-office teams. It provides the visibility you need to manage a distributed workforce effectively."
    }
];

export default function EmployeeMonitoringPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Employee Monitoring Software
              </h1>
              <p className="text-lg text-muted-foreground">
                Enhance team productivity, ensure accountability, and gain valuable insights into your workforce with our powerful and transparent employee monitoring solution.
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
                src="https://picsum.photos/seed/emp-monitoring-hero/800/600"
                alt="Employee Monitoring Dashboard"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="dashboard analytics"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl text-center">
              <h2 className="text-3xl font-bold font-headline mb-4">What is Employee Monitoring Software?</h2>
              <p className="text-lg text-muted-foreground">
                  Employee monitoring software is a tool that allows businesses to track and analyze their employees' computer-based activities during work hours. It helps managers understand how time is spent, measures productivity, and ensures that team members are focused on their tasks. By providing clear, data-driven insights, this software fosters a more transparent, efficient, and accountable work environment, whether your team is in-office, remote, or hybrid.
              </p>
          </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">A Complete Monitoring Toolkit</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Everything you need to manage your team's productivity and security in one platform.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item, index) => (
              <Card key={index} className="p-6 border-0 shadow-none bg-transparent">
                 <div className="flex items-center gap-4">
                    <div className="bg-primary/10 rounded-lg p-3">
                      {item.icon}
                    </div>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                 </div>
                <CardContent className="p-0 pt-4">
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

       {/* How it Works Section */}
       <section className="py-20">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-headline">Simple Steps to Get Started</h2>
                <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
                    Our monitoring process is straightforward, transparent, and built for ease of use.
                </p>
            </div>
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 hidden md:block"></div>
                {howItWorksSteps.map((step, index) => (
                    <div key={index} className="relative flex flex-col items-center text-center p-6">
                        <div className="absolute -top-4 md:top-1/2 md:-translate-y-1/2 left-1/2 -translate-x-1/2 h-16 w-16 bg-background border-4 border-border rounded-full flex items-center justify-center text-2xl font-bold text-primary">
                            {step.number}
                        </div>
                        <h3 className="text-xl font-semibold mt-16 md:mt-24">{step.title}</h3>
                        <p className="text-muted-foreground mt-2">{step.description}</p>
                    </div>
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
                    src="https://picsum.photos/seed/emp-mon-benefits/800/600"
                    alt="Team productivity chart"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="business analytics chart"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">Drive Productivity and Growth</h2>
                    <p className="text-lg text-muted-foreground">
                        Leverage monitoring insights to build a more efficient and effective team.
                    </p>
                    <ul className="space-y-4">
                        {businessBenefits.map((benefit, index) => (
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
              Get Complete Visibility Over Your Team's Work
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Start your free 14-day trial and unlock the insights you need to build a more productive and accountable team.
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
