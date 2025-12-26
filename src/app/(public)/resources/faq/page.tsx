
'use client';

import * as React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, LifeBuoy, ChevronRight } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const faqData = {
  general: [
    {
      question: 'What is SentinelWatch?',
      answer:
        'SentinelWatch is a comprehensive workforce analytics and productivity platform designed to help businesses understand how work gets done. It provides tools for time tracking, activity monitoring, project management, and more.',
    },
    {
      question: 'Is SentinelWatch suitable for remote teams?',
      answer:
        'Yes, absolutely. SentinelWatch is built for remote, hybrid, and in-office teams. It provides the transparency and tools needed to manage a distributed workforce effectively.',
    },
    {
      question: 'Is my data secure?',
      answer:
        'Security is our top priority. We use industry-standard encryption for data in transit and at rest. All your information is stored in secure, cloud-based servers with restricted access.',
    },
  ],
  tracking: [
    {
      question: 'How does time tracking work?',
      answer:
        'Our lightweight desktop app runs in the background, automatically tracking time and activity. Employees can start and stop the timer with a single click, and all data is synced to the web dashboard in real-time.',
    },
    {
      question: 'What happens if I forget to track my time?',
      answer:
        'No problem. You can add manual time entries for any period you missed. These entries can be reviewed and approved by managers to ensure accuracy.',
    },
    {
      question: 'Does the tracker work offline?',
      answer:
        'Yes, our desktop tracker works even when you are not connected to the internet. It will securely store all tracked data on your device and automatically sync it to the server once you are back online.',
    },
  ],
  productivity: [
    {
      question: 'How is productivity measured?',
      answer:
        'Productivity is measured based on the applications and websites used during work hours. Administrators can categorize these as "Productive," "Unproductive," or "Neutral." The productivity score is a percentage based on the time spent on productive activities.',
    },
    {
      question: 'Are keystrokes recorded?',
      answer:
        'No, we never record what you type. Our system only measures keystroke and mouse click frequency to determine activity levels, ensuring complete privacy of your sensitive information.',
    },
  ],
  billing: [
    {
      question: 'What payment methods do you accept?',
      answer:
        'We accept all major credit cards, including Visa, Mastercard, and American Express. We also support PayPal and bank transfers for annual subscriptions.',
    },
    {
      question: 'Can I change my plan?',
      answer:
        'Yes, you can upgrade, downgrade, or cancel your plan at any time through your account settings. Any changes will be pro-rated accordingly.',
    },
    {
      question: 'Is there a free trial?',
      answer:
        'Yes, we offer a 14-day free trial on all our paid plans. No credit card is required to sign up and explore our features.',
    },
  ],
};

type FaqCategory = keyof typeof faqData;

export default function FaqPage() {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [activeTab, setActiveTab] = React.useState<FaqCategory>('general');

  const filteredFaqs = faqData[activeTab].filter((item) =>
    item.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full bg-background">
      {/* Hero Section */}
      <section className="bg-muted/30 py-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold font-headline mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions? We're here to help. Find answers to common
            questions about SentinelWatch.
          </p>
        </div>
      </section>

      {/* FAQ Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto">
            <CardHeader>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search for a question..."
                  className="pl-10 h-12 text-base"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <Tabs
                value={activeTab}
                onValueChange={(value) => setActiveTab(value as FaqCategory)}
              >
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
                  <TabsTrigger value="general">General</TabsTrigger>
                  <TabsTrigger value="tracking">Time Tracking</TabsTrigger>
                  <TabsTrigger value="productivity">Productivity</TabsTrigger>
                  <TabsTrigger value="billing">Billing</TabsTrigger>
                </TabsList>
                <div className="mt-8">
                  {Object.keys(faqData).map((key) => (
                    <TabsContent key={key} value={key}>
                      {filteredFaqs.length > 0 ? (
                        <Accordion
                          type="single"
                          collapsible
                          className="w-full space-y-4"
                        >
                          {filteredFaqs.map((item, index) => (
                            <AccordionItem
                              value={`item-${index}`}
                              key={index}
                              className="border rounded-lg bg-background"
                            >
                              <AccordionTrigger className="px-6 text-lg text-left hover:no-underline">
                                {item.question}
                              </AccordionTrigger>
                              <AccordionContent className="px-6 text-base text-muted-foreground">
                                {item.answer}
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      ) : (
                        <div className="text-center py-12">
                          <p className="text-lg font-semibold">No questions found</p>
                          <p className="text-muted-foreground">
                            Try adjusting your search term.
                          </p>
                        </div>
                      )}
                    </TabsContent>
                  ))}
                </div>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto bg-muted/50 border-dashed">
            <CardContent className="p-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <div className="hidden sm:block bg-primary/10 p-4 rounded-full">
                        <LifeBuoy className="h-10 w-10 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold">Can't find the answer you're looking for?</h3>
                        <p className="text-muted-foreground">Our support team is here to help. Contact us for any questions.</p>
                    </div>
                </div>
                <Button asChild>
                    <Link href="/contact-us">
                        Contact Support <ChevronRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
