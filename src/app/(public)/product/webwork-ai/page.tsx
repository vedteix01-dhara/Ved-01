
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Zap, Bot, BarChart, Lightbulb } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const features = [
    {
        icon: <Bot className="h-8 w-8 text-primary" />,
        title: "Task Autocompletion",
        description: "The AI suggests and autocompletes task descriptions based on your app usage and previous tasks."
    },
    {
        icon: <BarChart className="h-8 w-8 text-primary" />,
        title: "AI-Powered Reports",
        description: "Get deeper insights with AI-generated summaries and predictions based on your team's productivity data."
    },
    {
        icon: <Zap className="h-8 w-8 text-primary" />,
        title: "Anomaly Detection",
        description: "The system automatically flags unusual activity patterns, helping you identify potential issues early."
    },
    {
        icon: <Lightbulb className="h-8 w-8 text-primary" />,
        title: "Productivity Suggestions",
        description: "Receive personalized recommendations to help team members optimize their workflows and improve focus."
    }
];

const businessBenefits = [
    "Save time with automated task logging and reporting.",
    "Make smarter, data-driven decisions with predictive analytics.",
    "Proactively address productivity dips and employee burnout.",
    "Enhance team efficiency with personalized workflow suggestions.",
    "Improve project estimation accuracy with historical data analysis.",
];


const faqItems = [
    {
        question: "How does the AI learn about our tasks?",
        answer: "The AI analyzes your application usage, window titles, and previously completed tasks to understand context and make relevant suggestions. The more you use it, the smarter it gets."
    },
    {
        question: "Is my data used to train AI models for other customers?",
        answer: "No. Your data is used exclusively to train and improve the AI models for your own team's account. We adhere to strict data privacy and security protocols."
    },
    {
        question: "Can the AI features be disabled?",
        answer: "Yes, administrators have the flexibility to enable or disable AI-powered features for the entire organization or for specific teams through the policy settings."
    },
    {
        question: "How accurate are the AI-powered reports and predictions?",
        answer: "Our AI models use advanced algorithms to provide highly accurate insights. While no prediction is 100% certain, the reports are designed to be a powerful tool for strategic planning and identifying trends."
    }
];

export default function WebWorkAiPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                WebWork AI – AI-Powered Time Tracking
              </h1>
              <p className="text-lg text-muted-foreground">
                Welcome to the future of productivity. Leverage the power of Artificial Intelligence to automate time tracking, gain deeper insights, and optimize your team's performance like never before.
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
                src="https://picsum.photos/seed/webwork-ai-hero/800/600"
                alt="AI-Powered Time Tracking Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="artificial intelligence brain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl text-center">
              <h2 className="text-3xl font-bold font-headline mb-4">What is AI-Powered Time Tracking?</h2>
              <p className="text-lg text-muted-foreground">
                  AI-Powered Time Tracking goes beyond simple clocking in and out. It uses machine learning algorithms to analyze work patterns, automate administrative tasks, and provide predictive insights. By understanding how your team works, our AI can help you identify opportunities for improvement, streamline workflows, and make smarter decisions, all while saving valuable time.
              </p>
          </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">Key AI Features</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Our AI toolkit is designed to make your team smarter, faster, and more efficient.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item, index) => (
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
                    src="https://picsum.photos/seed/ai-benefits/800/600"
                    alt="AI benefits for business"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="business analytics chart"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">Work Smarter, Not Harder</h2>
                    <p className="text-lg text-muted-foreground">
                        Let our AI handle the tedious tasks so your team can focus on what they do best.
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
              Experience the Future of Productivity
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Sign up for a free 14-day trial and unlock the power of AI for your team.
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
