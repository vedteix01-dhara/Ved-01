
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Clock, BarChart2, Camera, AppWindow, FileText, Settings, Shield, Monitor } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const features = [
    {
        icon: <AppWindow className="h-8 w-8 text-primary" />,
        title: "App and Website Usage",
        description: "Track the time spent on different apps and websites to understand work patterns."
    },
    {
        icon: <Camera className="h-8 w-8 text-primary" />,
        title: "Screenshots",
        description: "Take optional screenshots as proof of work and to enhance accountability."
    },
    {
        icon: <BarChart2 className="h-8 w-8 text-primary" />,
        title: "Activity Levels",
        description: "Measure productivity based on mouse and keyboard activity levels."
    },
    {
        icon: <Clock className="h-8 w-8 text-primary" />,
        title: "Time Tracking",
        description: "Accurately log every minute worked with automated and manual time entries."
    }
];

const howItWorksSteps = [
    {
        number: "01",
        title: "Start Tracking",
        description: "Employees start the desktop tracker, which runs in the background to capture work activity."
    },
    {
        number: "02",
        title: "Generate Reports",
        description: "The tracker sends data to the web app, generating real-time productivity reports."
    },
    {
        number: "03",
        title: "Analyze & Optimize",
        description: "Managers review the data to gain insights, identify bottlenecks, and optimize workflows."
    }
];

const businessBenefits = [
    "Boost team performance and overall productivity.",
    "Identify and eliminate time-wasting activities.",
    "Ensure projects stay on schedule and within budget.",
    "Promote a culture of transparency and accountability.",
    "Make informed, data-driven decisions for resource management.",
];

const faqItems = [
    {
        question: "How is employee productivity measured?",
        answer: "Productivity is measured through a combination of metrics, including time tracking, activity levels (based on mouse and keyboard usage), and app/website usage. Administrators can classify apps and sites as 'Productive' or 'Unproductive' for accurate reporting."
    },
    {
        question: "Does this software monitor employees' private information?",
        answer: "No. We prioritize employee privacy. The software does not record keystrokes or access personal files. Features like screenshot monitoring are optional and configurable to respect privacy standards."
    },
    {
        question: "Can employees see their own productivity data?",
        answer: "Yes, transparency is key. Employees can access their own data, which empowers them to self-manage their performance and identify areas for improvement."
    },
    {
        question: "Is it possible to customize what is monitored?",
        answer: "Absolutely. Administrators have full control over monitoring settings. You can enable or disable specific features like screenshots or app tracking for individual users, teams, or the entire organization."
    }
];

export default function EmployeeProductivityMonitoringPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Employee Productivity Monitoring Software
              </h1>
              <p className="text-lg text-muted-foreground">
                Boost team performance with our powerful productivity monitoring software. Get actionable insights to optimize workflows, improve focus, and drive growth.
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
                src="https://picsum.photos/seed/productivity-hero/800/600"
                alt="Productivity Monitoring Dashboard"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="dashboard analytics chart"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl text-center">
              <h2 className="text-3xl font-bold font-headline mb-4">What is Employee Productivity Monitoring Software?</h2>
              <p className="text-lg text-muted-foreground">
                  Employee productivity monitoring software is a tool that helps businesses measure and analyze how their employees work. It tracks metrics like time spent on tasks, application usage, and activity levels to provide a clear picture of individual and team performance. This data allows managers to identify top performers, address inefficiencies, and create a more productive and focused work environment.
              </p>
          </div>
      </section>
      
      {/* How it Works Section */}
       <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-headline">Get Insights in 3 Simple Steps</h2>
                <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
                    Our monitoring process is designed for simplicity and power, from data collection to actionable insights.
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

      {/* Toolkit Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">A Complete Productivity Monitoring Toolkit</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Our software provides a comprehensive suite of tools to give you a 360-degree view of your team's productivity.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-none">
                 <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <CardHeader className="p-0">
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 pt-4">
                  <p className="text-muted-foreground">{item.description}</p>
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
                    src="https://picsum.photos/seed/productivity-benefits/800/600"
                    alt="Productivity benefits chart"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="business analytics chart"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">Unlock Your Team's Full Potential</h2>
                    <p className="text-lg text-muted-foreground">
                        Use data-driven insights to foster a culture of high performance and continuous improvement.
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
              Start Monitoring Productivity Today
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Sign up for a free 14-day trial and gain the insights you need to build a more efficient and productive team.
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
