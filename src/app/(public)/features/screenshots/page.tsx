
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Eye, Timer, Hand, UploadCloud } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const howItWorksSteps = [
    {
        icon: <Eye className="h-8 w-8 text-primary" />,
        title: "On Trigger",
        description: "Screenshots are taken when a project or task timer is started, ensuring work is documented from the get-go."
    },
    {
        icon: <Timer className="h-8 w-8 text-primary" />,
        title: "On Interval",
        description: "Set a specific time interval (e.g., every 10 minutes) for screenshots to be taken automatically."
    },
    {
        icon: <Hand className="h-8 w-8 text-primary" />,
        title: "On Command",
        description: "Employees can manually take screenshots whenever they need to document their work or progress."
    },
    {
        icon: <UploadCloud className="h-8 w-8 text-primary" />,
        title: "On Upload",
        description: "Users can upload any image from their computer to their timeline to manually log activity or results."
    }
];

const benefits = [
    "Ensure accountability in remote and hybrid teams.",
    "Provide clear proof of work for clients and stakeholders.",
    "Resolve disputes with a visual record of activity.",
    "Improve project management with visual progress tracking.",
    "Boost transparency and trust between managers and employees.",
];


const faqItems = [
    {
        question: "How is employee privacy protected?",
        answer: "We take privacy seriously. Screenshot monitoring is optional and can be configured by the administrator. Features like screenshot blurring and deletion options for employees provide an extra layer of privacy and control."
    },
    {
        question: "Can employees delete their screenshots?",
        answer: "Yes, administrators can enable a setting that allows employees to delete their own screenshots, giving them control over their data."
    },
    {
        question: "How much storage is provided for screenshots?",
        answer: "Screenshot storage limits vary by plan. Our pricing page has detailed information on the storage allocated for each tier. Additional storage can be purchased if needed."
    },
    {
        question: "Are the screenshots stored securely?",
        answer: "Absolutely. All screenshots are encrypted both in transit and at rest, ensuring that your company's data is always protected."
    }
];

export default function ScreenshotsPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Screenshot Monitoring Software
              </h1>
              <p className="text-lg text-muted-foreground">
                Enhance accountability and transparency with automated screenshot captures. Get visual proof of work and monitor productivity with ease.
              </p>
              <div className="flex flex-wrap gap-4">
                 <Button size="lg" asChild>
                    <Link href="/signup">Get Started</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <Link href="/book-a-demo">Book a Demo</Link>
                </Button>
              </div>
            </div>
            <div>
              <Image
                src="https://picsum.photos/seed/screenshots-hero/800/600"
                alt="Screenshot Monitoring Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="dashboard screenshots gallery"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">4 Screenshot Modes for Full Control</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Customize how and when screenshots are captured to fit your team's workflow and privacy needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
                    src="https://picsum.photos/seed/screenshots-benefits/800/600"
                    alt="Benefits of screenshot monitoring"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="team productivity chart"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">Unlock Greater Transparency and Productivity</h2>
                    <p className="text-lg text-muted-foreground">
                        Our screenshot monitoring tools provide invaluable insights while respecting employee privacy.
                    </p>
                    <ul className="space-y-4">
                        {benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                <span className="text-foreground">{benefit}</span>
                            </li>
                        ))}
                    </ul>
                     <Button variant="link" className="p-0 h-auto" asChild>
                        <Link href="/privacy-policy">
                            Learn More About Our Privacy Features
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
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
              Enhance Your Team's Accountability Today
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Start with a free 14-day trial and see how screenshot monitoring can benefit your workflow.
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
