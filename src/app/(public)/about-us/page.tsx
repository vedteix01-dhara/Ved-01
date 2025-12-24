
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle, Linkedin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const stats = [
  { value: '1M+', label: 'Users Worldwide' },
  { value: '120+', label: 'Countries' },
  { value: '50M+', label: 'Hours Tracked' },
  { value: '4.8/5', label: 'Capterra Rating' },
];

const teamMembers = [
  { name: 'Alex Ray', role: 'Founder & CEO', avatarSeed: 'ceo' },
  { name: 'Sarah Jones', role: 'CTO', avatarSeed: 'cto' },
  { name: 'Mike Williams', role: 'Head of Product', avatarSeed: 'product' },
  { name: 'Emily Brown', role: 'Head of Marketing', avatarSeed: 'marketing' },
  { name: 'David Lee', role: 'Lead Engineer', avatarSeed: 'lead-eng' },
  { name: 'Jessica Chen', role: 'UI/UX Lead', avatarSeed: 'ui-ux' },
];

export default function AboutUsPage() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline">
                About SentinelWatch
              </h1>
              <p className="text-lg text-muted-foreground">
                We are on a mission to build a more productive and transparent
                work environment for teams of all sizes, everywhere.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-primary" /> For Remote, Hybrid & In-office Teams</li>
                <li className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-primary" /> Full-cycle Employee Monitoring</li>
                <li className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-primary" /> Transparent & Secure</li>
              </ul>
            </div>
            <div>
              <Image
                src="https://picsum.photos/seed/about-hero/800/600"
                alt="Our Team"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint="diverse team working"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-3xl font-bold font-headline mb-4">Our Story</h2>
            <p className="text-lg text-muted-foreground">
                Founded in 2016, SentinelWatch was born out of a desire to create a simple, effective tool for remote teams to track their time and measure productivity. What started as a small project has grown into a global platform serving over a million users. We are dedicated to continuous innovation, helping businesses adapt to the future of work.
            </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
                <Card className="p-8">
                    <CardHeader className="p-0">
                        <CardTitle className="text-2xl font-headline">Our Mission</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 pt-4">
                        <p className="text-muted-foreground">To empower businesses with transparent, fair, and efficient workforce management tools that foster trust and drive productivity, enabling teams to thrive in any work environment.</p>
                    </CardContent>
                </Card>
                <Card className="p-8">
                    <CardHeader className="p-0">
                        <CardTitle className="text-2xl font-headline">Our Vision</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 pt-4">
                        <p className="text-muted-foreground">To be the world's most trusted and intuitive platform for workforce analytics, helping companies and employees achieve a perfect balance of performance, flexibility, and well-being.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <p className="text-4xl font-extrabold text-primary">{stat.value}</p>
                <p className="text-muted-foreground mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
       {/* Team Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center font-headline mb-12">
            Meet the Team Behind SentinelWatch
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center">
                <Image
                  src={`https://picsum.photos/seed/${member.avatarSeed}/200/200`}
                  alt={member.name}
                  width={200}
                  height={200}
                  className="rounded-full w-32 h-32 mx-auto mb-4 shadow-lg"
                  data-ai-hint="professional headshot"
                />
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
                 <Link href="#" className="text-primary hover:text-primary/80 mt-1 inline-block">
                    <Linkedin className="h-5 w-5" />
                 </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

        {/* Join Team CTA */}
        <section className="py-20">
             <div className="container mx-auto px-4">
                <Card className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12">
                    <div className="space-y-4 text-center md:text-left">
                        <h2 className="text-3xl font-bold font-headline">Join Our Team</h2>
                        <p className="text-muted-foreground max-w-xl">We're always looking for talented individuals to join our mission. Explore our open positions and help us shape the future of work.</p>
                    </div>
                    <Button size="lg" asChild className="mt-6 md:mt-0">
                        <Link href="#">View Open Positions</Link>
                    </Button>
                </Card>
             </div>
        </section>


      {/* Final CTA */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground text-center p-10 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Get Started with SentinelWatch
            </h2>
            <p className="text-lg max-w-2xl mx-auto mb-8">
              Join thousands of businesses that trust us to optimize their workflows, enhance productivity, and drive growth.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/signup">Start Free Trial</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                asChild
              >
                <Link href="/book-a-demo">Book a Demo</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
