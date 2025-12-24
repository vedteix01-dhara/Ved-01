
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, Award, DollarSign, Handshake, Megaphone, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const howItWorksSteps = [
  {
    icon: <Handshake className="h-10 w-10 text-primary" />,
    title: 'Join the Program',
    description: 'Sign up for our affiliate program in just a few minutes. It\'s free and easy to get started.',
  },
  {
    icon: <Megaphone className="h-10 w-10 text-primary" />,
    title: 'Promote SentinelWatch',
    description: 'Share your unique affiliate link through your blog, social media, or website. We provide all the marketing materials you need.',
  },
  {
    icon: <DollarSign className="h-10 w-10 text-primary" />,
    title: 'Earn Commissions',
    description: 'Earn a recurring commission for every customer who signs up through your link. Get paid for the lifetime of the customer.',
  },
];

const whoCanJoin = [
    { icon: <Users className="h-8 w-8 text-primary" />, title: 'Influencers & Bloggers' },
    { icon: <Users className="h-8 w-8 text-primary" />, title: 'Consultants' },
    { icon: <Users className="h-8 w-8 text-primary" />, title: 'Review Websites' },
    { icon: <Users className="h-8 w-8 text-primary" />, title: 'Existing Customers' },
]

const faqItems = [
    {
        question: "How much can I earn?",
        answer: "You earn a 20% recurring commission for every paying customer you refer. As long as they remain a customer, you keep earning."
    },
    {
        question: "How are referrals tracked?",
        answer: "We use a 90-day cookie to track referrals. Anyone who clicks your unique affiliate link and signs up within 90 days will be attributed to you."
    },
    {
        question: "When and how do I get paid?",
        answer: "Payments are processed monthly via PayPal or bank transfer once your commission balance reaches a minimum of $50."
    },
    {
        question: "Do you provide marketing materials?",
        answer: "Yes, we provide a wide range of marketing materials, including banners, logos, and pre-written content to help you promote SentinelWatch effectively."
    }
]

export default function AffiliateProgramPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Become a SentinelWatch Affiliate and Earn Passive Income
              </h1>
              <p className="text-lg text-muted-foreground">
                Join our affiliate program and earn a recurring 20% commission
                for every customer you refer. It's a simple way to generate
                revenue by recommending a product you trust.
              </p>
              <Button size="lg" asChild>
                <Link href="#">
                  Become an Affiliate <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div>
              <Image
                src="https://picsum.photos/seed/affiliate/800/600"
                alt="Affiliate Program Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="business partnership"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorksSteps.map((step, index) => (
              <Card key={index} className="text-center p-6">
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
      
      {/* Commission Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold font-headline mb-4">Earn 20% Recurring Commission</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">For the lifetime of the customer account. The longer they stay, the more you earn.</p>
             <div className="flex justify-center">
                <Button size="lg" asChild>
                    <Link href="#">Join the Program</Link>
                </Button>
             </div>
        </div>
      </section>


      {/* Who Can Join Section */}
       <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            Who Can Join Our Affiliate Program?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whoCanJoin.map((partner, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center gap-4">
                   <div className="flex-shrink-0 bg-primary/10 rounded-lg p-3">
                        {partner.icon}
                    </div>
                    <h3 className="text-lg font-semibold">{partner.title}</h3>
                </div>
              </Card>
            ))}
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
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground text-center p-10 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Ready to Start Earning?
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Join our affiliate program today and turn your influence into a steady stream of income.
            </p>
            <Button size="lg" variant="secondary" asChild>
                <Link href="#">
                    Become an Affiliate
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
