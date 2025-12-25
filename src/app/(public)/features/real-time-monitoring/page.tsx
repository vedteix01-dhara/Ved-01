
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Eye, Monitor, BarChart2, Shield } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const whatYouCanSee = [
    {
        icon: <Eye className="h-8 w-8 text-primary" />,
        title: "Live Screen Viewing",
        description: "View your employees' screens in real-time to see what they are working on at any given moment."
    },
    {
        icon: <Monitor className="h-8 w-8 text-primary" />,
        title: "Active App & Website",
        description: "Instantly see the exact application or website an employee is currently using."
    },
    {
        icon: <BarChart2 className="h-8 w-8 text-primary" />,
        title: "Real-Time Activity Levels",
        description: "Monitor mouse and keyboard activity levels to understand engagement and focus in real-time."
    }
];

const benefits = [
    "Ensure team members are on track and focused.",
    "Quickly identify and address roadblocks or distractions.",
    "Provide instant support or guidance when needed.",
    "Improve project management with live progress updates.",
    "Enhance security by monitoring for unauthorized activity.",
];


const faqItems = [
    {
        question: "Is real-time monitoring visible to the employee?",
        answer: "Transparency is a core principle of our platform. When a manager is viewing an employee's screen in real-time, the employee receives a notification to ensure they are aware of the monitoring session."
    },
    {
        question: "Can I record live monitoring sessions?",
        answer: "Currently, our platform supports live viewing but not recording of sessions. However, the system continues to take periodic screenshots based on your policy settings, which are stored for later review."
    },
    {
        question: "Does live monitoring affect computer performance?",
        answer: "Our agent is highly optimized to minimize its impact on system performance. While live viewing does use some resources, it is designed to be lightweight and should not interfere with the employee's work."
    },
    {
        question: "Can this feature be disabled for certain team members?",
        answer: "Yes, administrators have granular control. You can enable or disable real-time monitoring capabilities for specific roles, teams, or individual users through the policy settings dashboard."
    }
];

export default function RealTimeMonitoringPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Real-Time Employee Monitoring
              </h1>
              <p className="text-lg text-muted-foreground">
                Get an instant, live view of your team's work activity. See who's working, what they're working on, and how productive they are, all in real-time.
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
                src="https://picsum.photos/seed/real-time-hero/800/600"
                alt="Real-Time Monitoring Dashboard"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="live dashboard grid"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* What You Can See Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">What You Can See in Real-Time</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Gain a complete and immediate understanding of your team's activities as they happen.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whatYouCanSee.map((item, index) => (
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
                    src="https://picsum.photos/seed/real-time-benefits/800/600"
                    alt="Manager viewing team activity"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="manager on computer"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">Empower Managers, Support Teams</h2>
                    <p className="text-lg text-muted-foreground">
                        Real-time monitoring provides managers with the insights they need to lead effectively and support their teams proactively.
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

        {/* Privacy Section */}
        <section className="py-20">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="bg-primary/10 p-3 rounded-lg">
                                <Shield className="h-8 w-8 text-primary" />
                            </div>
                            <h2 className="text-3xl font-bold font-headline">Built on a Foundation of Trust</h2>
                        </div>
                        <p className="text-lg text-muted-foreground">
                            We believe that monitoring should enhance transparency, not undermine trust. Our platform includes features designed to ensure fairness and respect for privacy.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                <span><strong className="text-foreground">Live View Notifications:</strong> Employees are notified when their screen is being viewed live.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                <span><strong className="text-foreground">Access Control:</strong> Administrators can precisely define who can use the live monitoring feature.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                <span><strong className="text-foreground">Audit Logs:</strong> All monitoring sessions are logged for complete accountability.</span>
                            </li>
                        </ul>
                    </div>
                     <div>
                      <Image
                        src="https://picsum.photos/seed/real-time-privacy/800/600"
                        alt="Data privacy and security"
                        width={800}
                        height={600}
                        className="rounded-lg"
                        data-ai-hint="security shield lock"
                      />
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
              Get a Live Look at Productivity
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Sign up for a free 14-day trial and experience the power of real-time monitoring for yourself.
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
