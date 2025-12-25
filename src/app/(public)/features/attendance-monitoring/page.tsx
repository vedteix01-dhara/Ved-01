
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Clock, CalendarDays, Settings, BarChart2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const whatYouCanDo = [
    {
        icon: <Clock className="h-8 w-8 text-primary" />,
        title: "Track Work Hours",
        description: "Accurately record the exact time employees start and end their workday, including breaks."
    },
    {
        icon: <BarChart2 className="h-8 w-8 text-primary" />,
        title: "View Reports",
        description: "Generate detailed attendance reports to get insights into punctuality, absenteeism, and work hours."
    },
    {
        icon: <CalendarDays className="h-8 w-8 text-primary" />,
        title: "Manage Shifts",
        description: "Easily create and manage work schedules and shifts for your entire team."
    },
    {
        icon: <Settings className="h-8 w-8 text-primary" />,
        title: "Customize Policies",
        description: "Set custom attendance policies, including rules for late arrivals, early departures, and overtime."
    }
];

const businessBenefits = [
    "Eliminate manual time-keeping and buddy punching.",
    "Ensure accurate and fair attendance records for all employees.",
    "Improve team punctuality and discipline.",
    "Streamline payroll with precise work hour data.",
    "Maintain compliance with labor laws through accurate records.",
];


const faqItems = [
    {
        question: "How does the system track attendance?",
        answer: "The system automatically records attendance when an employee starts the SentinelWatch desktop tracker. It logs the time as check-in and continues to monitor activity until the tracker is stopped, which is logged as check-out."
    },
    {
        question: "Can employees view their own attendance records?",
        answer: "Yes, employees have full access to their attendance history, including login/logout times and total hours worked. This transparency helps foster trust and accountability."
    },
    {
        question: "Can the system handle different time zones for remote teams?",
        answer: "Absolutely. Our attendance monitoring system is designed for remote and distributed teams. It accurately records and displays attendance data based on each employee's local time zone."
    },
    {
        question: "Is it possible to edit attendance records?",
        answer: "Yes, managers and administrators can manually edit attendance records to correct any errors or add forgotten entries. All manual changes are logged for auditing purposes."
    }
];

export default function AttendanceMonitoringPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Employee Attendance Monitoring System
              </h1>
              <p className="text-lg text-muted-foreground">
                Simplify attendance tracking for your team. Our automated system ensures accuracy, improves punctuality, and makes payroll a breeze.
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
                src="https://picsum.photos/seed/attendance-hero/800/600"
                alt="Attendance Monitoring Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="attendance dashboard chart"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* What you can do Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">What you can do with Attendance Monitoring</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">From tracking work hours to generating detailed reports, our system gives you full control over your team's attendance.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whatYouCanDo.map((item, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-none bg-transparent">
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
                    src="https://picsum.photos/seed/attendance-benefits/800/600"
                    alt="Benefits of attendance monitoring"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="business analytics"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">Boost Punctuality and Save Time</h2>
                    <p className="text-lg text-muted-foreground">
                        Our automated system takes the hassle out of attendance management, so you can focus on what truly matters.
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
              Modernize Your Attendance System
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Sign up for a free 14-day trial and experience the future of attendance management.
            </p>
            <Button size="lg" variant="secondary" asChild>
                <Link href="/signup">
                    Get Started for Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
