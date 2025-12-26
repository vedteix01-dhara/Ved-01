
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, CalendarDays, UserCheck, Download, Settings, BarChart2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const whatYouCanDo = [
    {
        icon: <CalendarDays className="h-8 w-8 text-primary" />,
        title: "Create & Manage Shifts",
        description: "Easily build, edit, and publish weekly or monthly shift schedules with a user-friendly interface."
    },
    {
        icon: <UserCheck className="h-8 w-8 text-primary" />,
        title: "View Availability",
        description: "Allow employees to submit their availability, making it simple to schedule the right people at the right time."
    },
    {
        icon: <Settings className="h-8 w-8 text-primary" />,
        title: "Flexible Scheduling",
        description: "Create recurring shifts, use templates, and manage time-off requests, all from one place."
    },
    {
        icon: <Download className="h-8 w-8 text-primary" />,
        title: "Export & Share",
        description: "Export schedules to PDF or CSV and share them with your team, or integrate with your calendar."
    }
];

const managerBenefits = [
    "Save hours on manual shift planning.",
    "Reduce scheduling conflicts and no-shows.",
    "Ensure proper shift coverage at all times.",
    "Improve communication with instant schedule updates.",
    "Empower employees with self-service availability management.",
];


const faqItems = [
    {
        question: "How do I create a new shift schedule?",
        answer: "From the Shift Scheduling dashboard, you can create a new schedule by selecting the date range, adding shifts, and assigning them to employees. You can also save schedules as templates for future use."
    },
    {
        question: "Can employees swap shifts with each other?",
        answer: "Yes, you can enable shift swapping in your policy settings. Employees can request to swap shifts, and managers will be notified to approve or deny the request."
    },
    {
        question: "Does the scheduler handle overtime calculations?",
        answer: "Yes, our system can be configured to automatically track and calculate overtime based on your company's policies, helping you stay compliant and manage labor costs."
    },
    {
        question: "Is it possible to view the schedule on a mobile device?",
        answer: "Absolutely. The shift schedule is fully responsive and can be viewed and managed on any device, ensuring both managers and employees can access it on the go."
    }
];

export default function ShiftSchedulingPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Employee Shift Scheduling Software
              </h1>
              <p className="text-lg text-muted-foreground">
                Create, manage, and share employee schedules in minutes. Our intuitive shift scheduling software simplifies planning and improves team communication.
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
                src="https://picsum.photos/seed/shift-schedule-hero/800/600"
                alt="Shift Scheduling Software Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="calendar schedule planner"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* What you can do Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">The Ultimate Tool for Employee Scheduling</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">From creating schedules to managing time-off, our platform has everything you need to keep your team organized.</p>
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
                    src="https://picsum.photos/seed/scheduling-benefits/800/600"
                    alt="Manager planning shifts"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="business planning meeting"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">A Smarter Way to Schedule Your Team</h2>
                    <p className="text-lg text-muted-foreground">
                        Our powerful scheduling tools help you save time, reduce costs, and improve overall team efficiency.
                    </p>
                    <ul className="space-y-4">
                        {managerBenefits.map((benefit, index) => (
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
              Streamline Your Scheduling Today
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Sign up for a free 14-day trial and take the complexity out of employee scheduling.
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
