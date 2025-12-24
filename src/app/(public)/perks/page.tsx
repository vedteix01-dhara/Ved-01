
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronRight, Gift, Sparkles, ShieldCheck, Zap, Rocket, Award } from 'lucide-react';
import Link from 'next/link';


const perks = [
    {
        icon: <Gift className="h-10 w-10 text-primary" />,
        title: 'Exclusive Discounts',
        description: 'Get special discounts and offers from our network of partners, including software, services, and hardware.'
    },
    {
        icon: <Sparkles className="h-10 w-10 text-primary" />,
        title: 'Early Access to New Features',
        description: 'Be the first to try out our latest features and provide feedback to shape the future of SentinelWatch.'
    },
    {
        icon: <ShieldCheck className="h-10 w-10 text-primary" />,
        title: 'Priority Support',
        description: 'Enjoy expedited support from our dedicated team, ensuring your questions and issues are resolved quickly.'
    },
    {
        icon: <Zap className="h-10 w-10 text-primary" />,
        title: 'Increased API Limits',
        description: 'Benefit from higher API rate limits to support your custom integrations and large-scale data needs.'
    },
    {
        icon: <Rocket className="h-10 w-10 text-primary" />,
        title: 'Free Onboarding Assistance',
        description: 'Receive personalized onboarding support to help your team get up and running smoothly and effectively.'
    },
    {
        icon: <Award className="h-10 w-10 text-primary" />,
        title: 'Loyalty Rewards',
        description: 'Earn rewards and recognition for being a long-term, valued customer of SentinelWatch.'
    }
]

export default function PerksPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
            SentinelWatch Perks
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            We value our customers. Explore the exclusive benefits and rewards you get as a member of the SentinelWatch community.
          </p>
        </div>
      </section>

      {/* Perks Grid Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {perks.map((perk, index) => (
              <Card key={index} className="flex flex-col text-center items-center p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-20 h-20 flex items-center justify-center">
                  {perk.icon}
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl pt-4">{perk.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{perk.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
       {/* Final CTA Section */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground text-center p-10 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Ready to Enjoy These Perks?
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Join thousands of businesses that trust SentinelWatch. Sign up today and unlock your team's full potential.
            </p>
            <Button size="lg" variant="secondary" asChild>
                <Link href="/signup">
                    Sign Up for Free
                    <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
