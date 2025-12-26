
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Clock, BarChart2, Camera, FileText } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const whatYouCanDo = [
    {
        icon: <Clock className="h-8 w-8 text-primary" />,
        title: "Track Work Hours",
        description: "Accurately record every minute your remote team works, ensuring fair and precise payroll."
    },
    {
        icon: <BarChart2 className="h-8 w-8 text-primary" />,
        title: "Monitor Activity",
        description: "Measure productivity levels through mouse and keyboard activity tracking without compromising privacy."
    },
    {
        icon: <Camera className="h-8 w-8 text-primary" />,
        title: "Take Screenshots",
        description: "Get visual proof of work with automated screenshots, enhancing transparency and accountability."
    },
    {
        icon: <FileText className="h-8 w-8 text-primary" />,
        title: "Generate Reports",
        description: "Access detailed reports on time usage, productivity, and project progress to make data-driven decisions."
    }
];

const benefits = [
    "Build trust and transparency in your remote team.",
    "Ensure projects stay on track and within budget.",
    "Identify productivity bottlenecks and opportunities for improvement.",
    "Simplify payroll and client billing with accurate time data.",
    "Promote a culture of accountability and self-management.",
];


const faqItems = [
    {
        question: "Is remote employee monitoring legal and ethical?",
        answer: "Yes, when implemented transparently. It is legal in most jurisdictions, provided employees are informed about what is being monitored. We advocate for using monitoring as a tool to foster trust and productivity, not for micromanagement."
    },
    {
        question: "Does the monitoring software work offline?",
        answer: "Yes, our desktop tracker is designed to work offline. It will continue to track time and activity, and all data will be securely synced to the cloud once an internet connection is re-established."
    },
    {
        question: "How does it impact employee privacy?",
        answer: "We prioritize privacy. Features like optional monitoring, screenshot deletion, and tracking only activity counts (not content) give you and your employees control. Policies can be customized to fit your company's culture."
    },
    {
        question: "Can I monitor my team from a mobile device?",
        answer: "Yes, our web-based dashboard is fully responsive, allowing you to access real-time data and reports from any device, including your smartphone or tablet."
    }
];

export default function RemoteEmployeeMonitoringPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Remote Employee Monitoring Software
              </h1>
              <p className="text-lg text-muted-foreground">
                Manage your remote team with confidence. Our powerful monitoring tools help you track productivity, ensure accountability, and maintain seamless workflows, no matter where your team is located.
              </p>
              <div className="flex flex-wrap gap-4">
                 <Button size="lg" asChild>
                    <Link href="/signup">Get Started</Link>
                </Button>
              </div>
            </div>
            <div>
              <Image
                src="https://picsum.photos/seed/remote-hero/800/600"
                alt="Remote Employee Monitoring Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="remote team dashboard"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl text-center">
              <h2 className="text-3xl font-bold font-headline mb-4">What is Remote Employee Monitoring Software?</h2>
              <p className="text-lg text-muted-foreground">
                  Remote employee monitoring software is a tool that helps businesses track the work and productivity of their off-site employees. It provides insights into how time is spent, which applications are used, and overall activity levels. This data empowers managers to ensure that remote team members are engaged, on task, and have the support they need to succeed, fostering a transparent and efficient remote work environment.
              </p>
          </div>
      </section>
      
      {/* What You Can Do Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">What can you do with Remote Employee Monitoring Software?</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Our comprehensive feature set gives you a complete picture of your remote team's productivity.</p>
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
                    src="https://picsum.photos/seed/remote-benefits/800/600"
                    alt="Benefits of remote monitoring"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="team productivity chart"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">Build a High-Performing Remote Team</h2>
                    <p className="text-lg text-muted-foreground">
                        Leverage powerful insights to manage your remote workforce effectively and drive business growth.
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
              Empower Your Remote Team Today
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Start your free 14-day trial and discover a smarter way to manage your remote workforce.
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
