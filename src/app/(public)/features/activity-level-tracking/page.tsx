
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, BarChart, MousePointerClick, Keyboard, Shield } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const howItWorksSteps = [
    {
        icon: <MousePointerClick className="h-8 w-8 text-primary" />,
        title: "Track Mouse Clicks",
        description: "The system records the number of mouse clicks per minute to measure user interaction."
    },
    {
        icon: <Keyboard className="h-8 w-8 text-primary" />,
        title: "Monitor Keystrokes",
        description: "Keystroke frequency is tracked to gauge typing activity. No actual key presses are recorded, only the count."
    },
    {
        icon: <BarChart className="h-8 w-8 text-primary" />,
        title: "Generate Activity Graph",
        description: "The collected data is visualized in an easy-to-understand activity graph, showing productivity levels over time."
    }
];

const benefits = [
    "Get an accurate measure of employee productivity.",
    "Understand work patterns and identify the most productive hours.",
    "Promote accountability and transparency within your team.",
    "Identify signs of burnout or disengagement early.",
    "Make data-driven decisions to optimize team performance.",
];


const faqItems = [
    {
        question: "Is the content of what is typed being recorded?",
        answer: "No, absolutely not. The activity tracker only records the number of keystrokes made per minute. It does not record which keys are pressed, ensuring complete privacy of all typed information."
    },
    {
        question: "How is the activity level percentage calculated?",
        answer: "The activity level is calculated based on an algorithm that considers mouse clicks and keystroke frequency over a set time interval. This is then compared against a baseline to generate a percentage."
    },
    {
        question: "Can employees see their own activity levels?",
        answer: "Yes. Transparency is a key part of our philosophy. Employees have access to their own activity data, empowering them to self-manage their productivity and work habits."
    },
    {
        question: "Can this feature be disabled for certain users?",
        answer: "Yes, administrators have the flexibility to enable or disable activity level tracking for specific users or entire teams through the policy settings."
    }
];

export default function ActivityLevelTrackingPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                Employee Activity Level Tracking
              </h1>
              <p className="text-lg text-muted-foreground">
                Measure productivity with precision by tracking mouse and keyboard activity. Get a clear view of your team's engagement and work patterns without compromising privacy.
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
                src="https://picsum.photos/seed/activity-level-hero/800/600"
                alt="Activity Level Tracking Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="dashboard activity graph"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-headline">How We Measure Activity</h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Our system quantifies activity based on user interactions, providing a simple yet powerful metric for productivity.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                    src="https://picsum.photos/seed/activity-benefits/800/600"
                    alt="Benefits of activity tracking"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="productivity dashboard"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">Actionable Insights for Better Performance</h2>
                    <p className="text-lg text-muted-foreground">
                        Turn raw activity data into meaningful insights that help you build a more productive and engaged team.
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
                            <h2 className="text-3xl font-bold font-headline">Privacy-First Approach</h2>
                        </div>
                        <p className="text-lg text-muted-foreground">
                            We believe in transparency and respect for employee privacy. Our activity tracking feature is designed to be informative without being intrusive.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                <span><strong className="text-foreground">No Keylogging:</strong> We only count keystrokes, we never record what is being typed.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                <span><strong className="text-foreground">Full Transparency:</strong> Employees can view their own activity data at any time.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                <span><strong className="text-foreground">Configurable Settings:</strong> Admins can enable or disable tracking based on company policy.</span>
                            </li>
                        </ul>
                    </div>
                     <div>
                      <Image
                        src="https://picsum.photos/seed/activity-privacy/800/600"
                        alt="Privacy shield illustration"
                        width={800}
                        height={600}
                        className="rounded-lg"
                        data-ai-hint="data privacy security"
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
              Start Measuring What Matters
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Sign up for a free 14-day trial and gain deeper insights into your team's productivity and work habits.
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
