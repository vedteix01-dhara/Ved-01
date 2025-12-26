
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, Download, CheckCircle, Clock, Camera, BarChart2, AppWindow, ListTodo, Calendar, WifiOff, Monitor } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const howToSteps = [
    {
        number: "01",
        title: "Download",
        description: "Click the download button to get the installer for your Linux distribution."
    },
    {
        number: "02",
        title: "Install",
        description: "Follow the standard installation procedure for your Linux environment."
    },
    {
        number: "03",
        title: "Start Tracking",
        description: "Log in with your SentinelWatch account and start tracking your work."
    }
];

const features = [
    {
        icon: <Clock className="h-8 w-8 text-primary" />,
        title: "Time Tracking with Screenshots",
        description: "Accurately track your work hours with visual proof through automated screenshots."
    },
    {
        icon: <BarChart2 className="h-8 w-8 text-primary" />,
        title: "Activity Level Tracking",
        description: "Measure productivity with mouse and keyboard activity monitoring."
    },
    {
        icon: <AppWindow className="h-8 w-8 text-primary" />,
        title: "App & Website Usage Tracking",
        description: "Get insights into which applications and websites are used during work hours."
    },
    {
        icon: <ListTodo className="h-8 w-8 text-primary" />,
        title: "Task Management",
        description: "Manage your tasks directly from the desktop app and track time for each."
    },
    {
        icon: <Calendar className="h-8 w-8 text-primary" />,
        title: "Attendance Monitoring",
        description: "Automatically record check-in and check-out times for accurate attendance."
    },
    {
        icon: <WifiOff className="h-8 w-8 text-primary" />,
        title: "Offline Time Tracking",
        description: "Track your time even without an internet connection; data syncs when you're back online."
    }
];

const faqItems = [
    {
        question: "Which Linux distributions are supported?",
        answer: "The SentinelWatch desktop app is officially supported on Ubuntu 18.04 and newer. It may also work on other Debian-based distributions, but we recommend Ubuntu for the best experience."
    },
    {
        question: "Is the application open source?",
        answer: "While we are strong supporters of the open-source community, the SentinelWatch desktop application itself is proprietary. However, we ensure it integrates well with the Linux ecosystem."
    },
    {
        question: "How does the app handle system permissions?",
        answer: "Our Linux tracker requires standard user permissions to run. For features like screen capturing, you may need to grant additional permissions through your desktop environment's settings, which the app will guide you through."
    },
    {
        question: "Can I use the tracker on multiple Linux computers?",
        answer: "Yes, you can install the tracker on multiple computers. Your data will be synced across all devices under your single SentinelWatch account, giving you a unified view of your work."
    }
];

export default function LinuxDownloadPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Monitor className="h-12 w-12 text-yellow-500" />
                <h1 className="text-4xl md:text-5xl font-bold font-headline">
                    Time Tracking for Linux
                </h1>
              </div>
              <p className="text-lg text-muted-foreground">
                Download the SentinelWatch desktop app for Linux to seamlessly track your work hours, monitor productivity, and stay focused on your tasks.
              </p>
               <Button size="lg">
                    <Download className="mr-2 h-5 w-5" />
                    Download for Linux
                </Button>
            </div>
            <div>
              <Image
                src="https://picsum.photos/seed/linux-hero/800/600"
                alt="SentinelWatch on Linux"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="linux desktop interface"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* How it Works Section */}
       <section className="py-20">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-headline">How to get started in 3 easy steps</h2>
            </div>
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 hidden md:block"></div>
                {howToSteps.map((step) => (
                    <div key={step.number} className="relative flex flex-col items-center text-center p-6">
                        <div className="absolute -top-4 md:top-1/2 md:-translate-y-1/2 left-1/2 -translate-x-1/2 h-16 w-16 bg-background border-4 border-border rounded-full flex items-center justify-center text-2xl font-bold text-primary">
                            {step.number}
                        </div>
                        <h3 className="text-xl font-semibold mt-16 md:mt-24">{step.title}</h3>
                        <p className="text-muted-foreground mt-2">{step.description}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>

      {/* Features Section */}
       <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                 <h2 className="text-3xl font-bold font-headline">Powerful Features on Your Linux Desktop</h2>
                <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Our native Linux app brings the full power of SentinelWatch right to your desktop.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item) => (
              <Card key={item.title} className="p-6 border-0 shadow-none bg-transparent">
                 <div className="flex items-center gap-4">
                    <div className="bg-primary/10 rounded-lg p-3">
                      {item.icon}
                    </div>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                 </div>
                <CardContent className="p-0 pt-4">
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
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
              Ready to Start Tracking on Linux?
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Sign up for a free 14-day trial and unlock the full potential of productivity monitoring on your Linux device.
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
