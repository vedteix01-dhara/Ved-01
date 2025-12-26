
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, DollarSign, Download, Settings, Users, FileText } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const whatYouCanDo = [
    {
        icon: <DollarSign className="h-8 w-8 text-primary" />,
        title: "Set Pay Rates",
        description: "Easily assign hourly pay rates to your employees or projects."
    },
    {
        icon: <Users className="h-8 w-8 text-primary" />,
        title: "Manage Team Payroll",
        description: "View and manage payroll for your entire team from a single dashboard."
    },
    {
        icon: <FileText className="h-8 w-8 text-primary" />,
        title: "Generate Invoices",
        description: "Automatically generate invoices based on tracked hours and pay rates."
    },
    {
        icon: <Download className="h-8 w-8 text-primary" />,
        title: "Export Reports",
        description: "Download payroll data in CSV or PDF format for your accounting software."
    }
];

const businessBenefits = [
    "Save time and reduce administrative overhead.",
    "Ensure accurate, error-free payroll calculations.",
    "Maintain compliance with detailed work hour records.",
    "Improve financial planning with precise labor cost data.",
    "Increase transparency and trust with your employees.",
];


const faqItems = [
    {
        question: "How are payroll hours calculated?",
        answer: "Payroll hours are calculated based on the total time tracked by each employee, including any approved manual time entries. The system automatically applies the assigned pay rate to calculate the total amount payable."
    },
    {
        question: "Can I set different pay rates for different projects?",
        answer: "Yes, our platform is flexible. You can set a default pay rate for an employee and also assign different rates for specific projects they work on."
    },
    {
        question: "Can this integrate with my existing payroll software?",
        answer: "Yes, you can easily export payroll reports in CSV format, which is compatible with most popular accounting and payroll software like QuickBooks, Xero, and more."
    },
    {
        question: "Is the payroll data secure?",
        answer: "Absolutely. All financial and personal data is encrypted and stored with the highest security standards to ensure confidentiality and compliance."
    }
];

export default function EmployeePayrollTrackingPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Employee Payroll Tracker
              </h1>
              <p className="text-lg text-muted-foreground">
                Streamline your payroll process with our accurate and automated payroll hours tracker. Save time, reduce errors, and pay your team with confidence.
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
                src="https://picsum.photos/seed/payroll-hero/800/600"
                alt="Payroll Tracking Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="payroll dashboard chart"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl text-center">
              <h2 className="text-3xl font-bold font-headline mb-4">What is an Employee Payroll Tracker?</h2>
              <p className="text-lg text-muted-foreground">
                An Employee Payroll Tracker is a system that automates the process of calculating employee pay based on their tracked work hours. It accurately logs time, applies predefined pay rates, and generates comprehensive reports, making payroll processing faster, more accurate, and less prone to human error. This tool is essential for businesses looking to streamline their financial operations and ensure fair compensation.
              </p>
          </div>
      </section>
      
      {/* What you can do Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">Automate and Simplify Your Payroll</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Our payroll tracker is packed with features to make your payroll process faster and more accurate.</p>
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
                    src="https://picsum.photos/seed/payroll-benefits/800/600"
                    alt="Business owner managing payroll"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="business analytics"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">A Smarter Way to Handle Payroll</h2>
                    <p className="text-lg text-muted-foreground">
                        Stop wasting hours on manual calculations. Let SentinelWatch do the heavy lifting so you can focus on growing your business.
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
              Take Control of Your Payroll Today
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Sign up for a free 14-day trial and see how effortless payroll can be.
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
