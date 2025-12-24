
'use client';

import { Windows, Apple, Monitor, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const platforms = [
  {
    name: 'Windows',
    icon: <Windows className="h-10 w-10 text-blue-500" />,
    version: 'Supports Windows 7, 8, 10, 11',
    description: 'Track your time seamlessly on your Windows device with our full-featured desktop application.',
  },
  {
    name: 'macOS',
    icon: <Apple className="h-10 w-10" />,
    version: 'Supports macOS 10.13 or higher',
    description: 'A native macOS experience designed for performance and ease of use, fully integrated with the Apple ecosystem.',
  },
  {
    name: 'Linux',
    icon: <Monitor className="h-10 w-10 text-yellow-500" />,
    version: 'Supports Ubuntu 18.04 or higher',
    description: 'Powerful time tracking for Linux users, supporting major distributions with a stable and reliable app.',
  },
];

const faqItems = [
    {
        question: "Is the desktop application free to download?",
        answer: "Yes, the SentinelWatch desktop application is free to download. However, you will need an active SentinelWatch account to log in and start tracking your time. Our plans come with a 14-day free trial."
    },
    {
        question: "Can I use the app on multiple computers?",
        answer: "Absolutely. You can install the SentinelWatch desktop app on as many computers as you need. Your tracked time and data will be synchronized across all your devices through your single account."
    },
    {
        question: "How do I install the application after downloading?",
        answer: "Once the download is complete, locate the file in your downloads folder. For Windows, double-click the .exe file and follow the installation wizard. For macOS, open the .dmg file and drag the SentinelWatch icon into your Applications folder."
    },
    {
        question: "Does the app track my activity when I'm offline?",
        answer: "Yes, the desktop tracker is designed to work offline. It will continue to track your time and take screenshots (if enabled). Once you reconnect to the internet, all the locally stored data will be automatically synced to your account."
    }
]

export default function DownloadPage() {
  return (
    <div className="w-full bg-background">
      {/* Hero Section */}
      <section className="bg-muted/30 py-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold font-headline mb-4">Download SentinelWatch Apps</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Track your time from anywhere you work. Install our desktop application to get the most out of SentinelWatch.
          </p>
        </div>
      </section>

      {/* Download Cards Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {platforms.map((platform) => (
              <Card key={platform.name} className="flex flex-col text-center items-center">
                <CardHeader>
                  <div className="mx-auto bg-muted rounded-full p-4 w-20 h-20 flex items-center justify-center">
                      {platform.icon}
                  </div>
                  <CardTitle className="text-2xl pt-4">{platform.name}</CardTitle>
                  <CardDescription>{platform.version}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{platform.description}</p>
                </CardContent>
                <CardContent className="w-full">
                  <Button className="w-full" size="lg">
                    Download for {platform.name}
                  </Button>
                </CardContent>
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

      {/* Final CTA */}
        <section className="py-20">
            <div className="container mx-auto px-4">
                <Card className="bg-primary text-primary-foreground text-center p-10 md:p-16">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Ready to Start Tracking?</h2>
                    <p className="text-lg max-w-2xl mx-auto mb-8">
                        Join thousands of businesses that trust SentinelWatch to optimize their workflows, enhance productivity, and drive growth.
                    </p>
                    <Button size="lg" variant="secondary">
                        Sign Up for Free
                        <ChevronRight className="ml-2 h-5 w-5" />
                    </Button>
                </Card>
            </div>
        </section>
    </div>
  );
}
