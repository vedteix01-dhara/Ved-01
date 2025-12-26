
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Clock, FileCheck, Send, BarChart2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const whatYouCanDo = [
    {
        icon: <Clock className="h-8 w-8 text-primary" />,
        title: "Track Time",
        description: "Log hours automatically or add them manually for complete accuracy."
    },
    {
        icon: <Send className="h-8 w-8 text-primary" />,
        title: "Submit for Approval",
        description: "Employees can submit their timesheets for manager review with a single click."
    },
    {
        icon: <FileCheck className="h-8 w-8 text-primary" />,
        title: "Approve or Reject",
        description: "Managers can quickly approve or reject timesheets, with an option to add notes."
    },
    {
        icon: <BarChart2 className="h-8 w-8 text-primary" />,
        title: "View Reports",
        description: "Access detailed reports on hours worked, overtime, and more for payroll and analysis."
    }
];

const managerBenefits = [
    "Streamline the entire timesheet approval process.",
    "Eliminate paperwork and reduce administrative overhead.",
    "Ensure accurate and timely payroll processing.",
    "Get a clear audit trail of all timesheet changes and approvals.",
    "Access real-time data on work hours and project costs.",
];


const faqItems = [
    {
        question: "How do employees submit their timesheets?",
        answer: "Employees can submit their weekly or monthly timesheets directly from their dashboard. Once submitted, the manager receives a notification to review and approve it."
    },
    {
        question: "Can managers edit timesheets?",
        answer: "Yes, managers have the ability to edit time entries if necessary. All changes are logged in an audit trail for complete transparency."
    },
    {
        question: "Can we set up multi-level approval workflows?",
        answer: "Our Enterprise plan supports custom, multi-level approval workflows. You can define a chain of approvers to match your organization's structure."
    },
    {
        question: "How are approved timesheets used for payroll?",
        answer: "Once a timesheet is approved, the data can be seamlessly integrated with our payroll feature or exported to your preferred payroll software, ensuring accurate and fast payment processing."
    }
];

export default function EmployeeTimesheetTrackingPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Online Timesheet for Employees
              </h1>
              <p className="text-lg text-muted-foreground">
                Automate your team's timesheets with our employee timesheet software. Simplify tracking, approvals, and payroll processing.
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
                src="https://picsum.photos/seed/timesheet-hero/800/600"
                alt="Timesheet Software Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="timesheet approval dashboard"
              />
            </div>
          </div>
        </div>
      </section>

       <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl text-center">
              <h2 className="text-3xl font-bold font-headline mb-4">What is an Employee Timesheet?</h2>
              <p className="text-lg text-muted-foreground">
                  An employee timesheet is a record of the time an employee has worked during a specific period. Modern timesheet software automates this process, accurately logging hours, tracking attendance, and streamlining approvals. It eliminates manual data entry, reduces errors, and provides valuable insights for payroll and project management, making it an essential tool for any business.
              </p>
          </div>
      </section>
      
      {/* What you can do Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">What you can do with Online Timesheets</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">From tracking to reporting, our timesheet software covers every step of the process.</p>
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
       <section className="py-20">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                 <div>
                  <Image
                    src="https://picsum.photos/seed/manager-benefits-ts/800/600"
                    alt="Manager reviewing timesheets"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="dashboard analytics"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">Accurate Timesheets for Managers</h2>
                    <p className="text-lg text-muted-foreground">
                        Empower your managers with the tools they need to efficiently manage team timesheets and ensure payroll accuracy.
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
              Simplify Your Timesheet Process Today
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Start your free 14-day trial and discover how easy timesheet management can be.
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
