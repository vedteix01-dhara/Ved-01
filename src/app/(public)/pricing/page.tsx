
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Check, ArrowRight, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const plans = {
  monthly: [
    {
      name: 'Basic',
      price: '$4.99',
      userPerMonth: true,
      description: 'For small teams and startups getting started.',
      features: [
        'Time Tracking',
        'Unlimited Projects',
        'Productivity Reports',
        'Screenshots (5GB/user)',
      ],
      buttonText: 'Get Started',
      variant: 'default'
    },
    {
      name: 'Standard',
      price: '$8.99',
      userPerMonth: true,
      description: 'For growing teams that need more features.',
      features: [
        'Everything in Basic',
        'App & URL Tracking',
        'Payroll',
        'Invoices',
        'Screenshots (10GB/user)',
      ],
      buttonText: 'Get Started',
      variant: 'primary'
    },
    {
      name: 'Premium',
      price: '$14.99',
      userPerMonth: true,
      description: 'For large teams requiring advanced control.',
      features: [
        'Everything in Standard',
        'GPS Tracking',
        'Geofencing',
        'API Access',
        'Screenshots (20GB/user)',
      ],
      buttonText: 'Get Started',
      variant: 'default'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      userPerMonth: false,
      description: 'For organizations with specific security and support needs.',
      features: [
        'Everything in Premium',
        'Dedicated Account Manager',
        'On-premise Deployment',
        'Custom Integrations',
        'SAML/SSO',
      ],
      buttonText: 'Contact Sales',
      variant: 'default'
    },
  ],
  yearly: [
    {
      name: 'Basic',
      price: '$3.99',
      userPerMonth: true,
      description: 'For small teams and startups getting started.',
      features: [
        'Time Tracking',
        'Unlimited Projects',
        'Productivity Reports',
        'Screenshots (5GB/user)',
      ],
      buttonText: 'Get Started',
      variant: 'default'
    },
    {
      name: 'Standard',
      price: '$7.49',
      userPerMonth: true,
      description: 'For growing teams that need more features.',
      features: [
        'Everything in Basic',
        'App & URL Tracking',
        'Payroll',
        'Invoices',
        'Screenshots (10GB/user)',
      ],
      buttonText: 'Get Started',
      variant: 'primary'
    },
    {
      name: 'Premium',
      price: '$12.49',
      userPerMonth: true,
      description: 'For large teams requiring advanced control.',
      features: [
        'Everything in Premium',
        'Dedicated Account Manager',
        'On-premise Deployment',
        'Custom Integrations',
        'SAML/SSO',
      ],
      buttonText: 'Get Started',
      variant: 'default'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      userPerMonth: false,
      description: 'For organizations with specific security and support needs.',
      features: [
        'Everything in Premium',
        'Dedicated Account Manager',
        'On-premise Deployment',
        'Custom Integrations',
        'SAML/SSO',
      ],
      buttonText: 'Contact Sales',
      variant: 'default'
    },
  ],
};

const featureComparison = {
  plans: ['Basic', 'Standard', 'Premium', 'Enterprise'],
  categories: [
    {
      name: 'Time Tracking',
      features: [
        { name: 'Time Tracker with Screenshots', tiers: [true, true, true, true] },
        { name: 'Activity Level Tracking', tiers: [true, true, true, true] },
        { name: 'Idle Time Detection', tiers: [false, true, true, true] },
      ],
    },
    {
      name: 'Productivity',
      features: [
        { name: 'Productivity Reports', tiers: [true, true, true, true] },
        { name: 'App & Website Usage', tiers: [false, true, true, true] },
        { name: 'Productivity Alerts', tiers: [false, false, true, true] },
      ],
    },
     {
      name: 'Management',
      features: [
        { name: 'Project & Task Management', tiers: [true, true, true, true] },
        { name: 'Payroll & Invoicing', tiers: [false, true, true, true] },
        { name: 'Geofencing & GPS', tiers: [false, false, true, true] },
        { name: 'API Access', tiers: [false, false, true, true] },
      ],
    },
  ],
};

const faqItems = [
    {
        question: "Can I change my plan later?",
        answer: "Yes, you can upgrade, downgrade, or cancel your plan at any time from your account settings. Changes will be prorated."
    },
    {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual subscriptions."
    },
    {
        question: "Is there a free trial available?",
        answer: "Yes, all our paid plans come with a 14-day free trial. No credit card is required to start your trial."
    },
    {
        question: "What happens if I exceed my screenshot storage limit?",
        answer: "If you exceed your storage limit, the oldest screenshots will be automatically deleted to make space for new ones. You can upgrade your plan or purchase additional storage at any time."
    }
]

const trustLogos = [
    { name: 'Capterra', rating: 4.8, reviews: '1.2k reviews' },
    { name: 'G2', rating: 4.7, reviews: '980 reviews' },
    { name: 'GetApp', rating: 4.8, reviews: '1.1k reviews' },
]


export default function PricingPage() {
  const [billingCycle, setBillingCycle] = React.useState<'monthly' | 'yearly'>('monthly');

  const currentPlans = plans[billingCycle];

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="py-20 text-center bg-muted/30">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
            Find the Perfect Plan for Your Team
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Start for free and scale as you grow. All plans come with a 14-day
            free trial, no credit card required.
          </p>
          <div className="mt-8 flex justify-center items-center gap-4">
            <span className={cn('font-medium', billingCycle === 'monthly' ? 'text-primary' : 'text-muted-foreground')}>Monthly</span>
            <Switch
              checked={billingCycle === 'yearly'}
              onCheckedChange={(checked) =>
                setBillingCycle(checked ? 'yearly' : 'monthly')
              }
              aria-label="Toggle billing cycle"
            />
            <span className={cn('font-medium', billingCycle === 'yearly' ? 'text-primary' : 'text-muted-foreground')}>Yearly</span>
            <Badge variant="destructive" className="-ml-2">Save 20%</Badge>
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
            {currentPlans.map((plan) => (
              <Card
                key={plan.name}
                className={cn(
                  'flex flex-col h-full',
                  plan.variant === 'primary' && 'border-primary border-2 relative'
                )}
              >
                {plan.variant === 'primary' && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-full">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-extrabold">{plan.price}</span>
                    {plan.userPerMonth && (
                      <span className="text-muted-foreground">/ user / month</span>
                    )}
                  </div>
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-green-500" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant={plan.variant === 'primary' ? 'default' : 'outline'}>
                    {plan.buttonText}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Feature Comparison Table */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-12">
            Compare Our Plans
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left font-semibold p-4">Features</th>
                  {featureComparison.plans.map(plan => (
                    <th key={plan} className="text-center font-semibold p-4">{plan}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-background divide-y">
                {featureComparison.categories.map(category => (
                  <React.Fragment key={category.name}>
                    <tr>
                      <td colSpan={5} className="px-6 py-3 bg-muted font-semibold text-foreground">
                        {category.name}
                      </td>
                    </tr>
                    {category.features.map(feature => (
                      <tr key={feature.name}>
                        <td className="px-6 py-4 text-muted-foreground">{feature.name}</td>
                        {feature.tiers.map((hasFeature, i) => (
                          <td key={i} className="text-center px-6 py-4">
                            {hasFeature ? (
                              <Check className="h-5 w-5 text-green-500 mx-auto" />
                            ) : (
                              <span className="text-muted-foreground">-</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>


        {/* Trust Logos */}
        <section className="py-16">
            <div className="container mx-auto px-4">
                <h3 className="text-center text-lg font-semibold text-muted-foreground mb-8">Trusted by thousands of businesses worldwide</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    {trustLogos.map(logo => (
                        <div key={logo.name} className="flex flex-col items-center">
                            <div className="text-xl font-bold">{logo.name}</div>
                            <div className="flex items-center gap-1 mt-2">
                                <span className="font-bold text-lg">{logo.rating}</span>
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={cn("h-5 w-5", i < Math.floor(logo.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300")} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{logo.reviews}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>


      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-12">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, i) => (
                <AccordionItem value={`item-${i}`} key={i}>
                    <AccordionTrigger className="text-lg font-semibold">{item.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base">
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
              Ready to Boost Your Team's Productivity?
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Join thousands of businesses that trust SentinelWatch to optimize their workflows and drive growth.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/book-a-demo">Book a Demo</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Start Free Trial
              </Button>
            </div>
          </Card>
        </div>
      </section>

    </div>
  );
}
