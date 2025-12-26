
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle, Plus } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const howToSteps = [
    {
        number: "01",
        title: "Connect Your PayPal Account",
        description: "Go to the Integrations page in your SentinelWatch account and select PayPal. Authorize the connection to link your accounts securely."
    },
    {
        number: "02",
        title: "Set Pay Rates",
        description: "Assign hourly pay rates for your employees within SentinelWatch to automate payment calculations."
    },
    {
        number: "03",
        title: "Pay with One Click",
        description: "Once timesheets are approved, pay your team instantly through PayPal directly from the SentinelWatch dashboard."
    }
];

const keyFeatures = [
    "Make instant, one-click payments to your employees.",
    "Automate payroll calculations based on tracked hours.",
    "Send mass payments to your entire team simultaneously.",
    "Generate and send invoices directly from the platform.",
    "Ensure secure and reliable payment processing.",
];

export default function PaypalIntegrationPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
               <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-3xl font-bold">S</div>
                    <Plus className="h-8 w-8 text-muted-foreground" />
                    <Image src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Paypal_2014_logo.svg" alt="PayPal Logo" width={64} height={64} />
               </div>
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                SentinelWatch & PayPal Integration
              </h1>
              <p className="text-lg text-muted-foreground">
                Pay your employees with a single click using our seamless PayPal integration. Automate payroll, save time, and ensure your team gets paid accurately and on time.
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
                src="https://picsum.photos/seed/paypal-integration/800/600"
                alt="PayPal Integration Illustration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="business payment"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
       <section className="py-20">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-headline">How to Connect SentinelWatch with PayPal</h2>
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

      {/* Key Features Section */}
       <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                 <div>
                  <Image
                    src="https://picsum.photos/seed/paypal-features/800/600"
                    alt="Key features of PayPal integration"
                    width={800}
                    height={600}
                    className="rounded-lg shadow-lg"
                    data-ai-hint="secure online payment"
                  />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline">Streamline Your Payments with PayPal</h2>
                    <p className="text-lg text-muted-foreground">
                        Our integration is designed to make paying your team as simple and efficient as possible.
                    </p>
                    <ul className="space-y-4">
                        {keyFeatures.map((feature, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                <span className="text-foreground">{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
       </section>

      {/* Final CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground text-center p-10 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Simplify Your Payroll with PayPal
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Connect SentinelWatch with PayPal and take the complexity out of paying your team.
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
